import { Request, Response, NextFunction } from 'express';
import { supabaseAdmin } from '../lib/supabase';

// Extend Express Request object to include the user object
declare global {
  namespace Express {
    interface Request {
      user?: any;
      userRoles?: string[];
    }
  }
}

export const authenticateToken = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token is required' });
  }

  try {
    // Verify the token with Supabase Auth
    const { data: { user }, error } = await supabaseAdmin.auth.getUser(token);

    if (error || !user) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }

    // Attach user to request
    req.user = user;

    // Fetch user roles
    const { data: rolesData, error: rolesError } = await supabaseAdmin
      .from('user_roles')
      .select('roles(name)')
      .eq('user_id', user.id);

    if (!rolesError && rolesData) {
      // Extract role names into a simple array: ['admin', 'lab_staff']
      req.userRoles = rolesData.map((ur: any) => ur.roles?.name).filter(Boolean);
    } else {
      req.userRoles = [];
    }

    next();
  } catch (err) {
    console.error('Auth middleware error:', err);
    res.status(500).json({ error: 'Internal server error during authentication' });
  }
};

// Middleware to authorize specific roles
// e.g., requireRole(['admin', 'reception'])
export const requireRole = (allowedRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const roles = req.userRoles || [];
    
    // If the user is an admin, they override and can access anything
    if (roles.includes('admin')) {
      return next();
    }

    const hasPermission = allowedRoles.some((role) => roles.includes(role));
    if (!hasPermission) {
      return res.status(403).json({ 
        error: `Insufficient permissions. Requires one of: ${allowedRoles.join(', ')}` 
      });
    }

    next();
  };
};
