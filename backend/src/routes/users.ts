import { Router } from 'express';
import { supabaseAdmin } from '../lib/supabase';
import { authenticateToken, requireRole } from '../middleware/auth';

const router = Router();

// Get all staff users (Admin only)
router.get('/', authenticateToken, requireRole(['admin']), async (req, res) => {
  const { data: usersData, error } = await supabaseAdmin
    .from('users')
    .select('id, first_name, last_name, email, created_at');

  if (error) return res.status(400).json({ error: error.message });

  // Get user roles
  const { data: rolesData } = await supabaseAdmin
    .from('user_roles')
    .select('user_id, role:roles(name)');

  // Flatten the response for easier frontend mapping
  const users = usersData.map((u: any) => {
    // Find role for this user
    const userRole = rolesData?.find((r: any) => r.user_id === u.id);
    return {
      id: u.id,
      first_name: u.first_name,
      last_name: u.last_name,
      email: u.email,
      created_at: u.created_at,
      role: (userRole?.role as any)?.name || 'Unassigned'
    };
  });

  res.json(users);
});

// Create a new staff user (Admin only)
router.post('/', authenticateToken, requireRole(['admin']), async (req, res) => {
  const { email, password, first_name, last_name, role_name } = req.body;

  if (!email || !password || !first_name || !last_name || !role_name) {
    return res.status(400).json({ error: 'Missing required fields.' });
  }

  try {
    // 1. Fetch the role id from public.roles
    const { data: role, error: roleError } = await supabaseAdmin
      .from('roles')
      .select('id')
      .eq('name', role_name)
      .single();

    if (roleError || !role) {
      return res.status(400).json({ error: `Role '${role_name}' not found.` });
    }

    // 2. Create the user in Supabase Auth via Admin API
    const { data: authUser, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { first_name, last_name }
    });

    if (authError || !authUser.user) {
      return res.status(400).json({ error: authError?.message || 'Failed to create Supabase Auth User.' });
    }

    const userId = authUser.user.id;

    // 3. Insert into public.users
    const { error: userError } = await supabaseAdmin
      .from('users')
      .insert([{ id: userId, email, first_name, last_name }]);

    if (userError) {
      // Rollback auth user creation if public.users fails
      await supabaseAdmin.auth.admin.deleteUser(userId);
      return res.status(400).json({ error: `Failed to insert user profile: ${userError.message}` });
    }

    // 4. Assign role in public.user_roles
    const { error: assignError } = await supabaseAdmin
      .from('user_roles')
      .insert([{ user_id: userId, role_id: role.id }]);

    if (assignError) {
       // Proceed anyway, we can manually fix or add functionality later
       console.error('Role assignment error:', assignError);
    }

    res.status(201).json({ message: 'User created successfully', id: userId });

  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
