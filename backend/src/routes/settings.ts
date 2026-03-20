import { Router } from 'express';
import { supabaseAdmin } from '../lib/supabase';
import { authenticateToken, requireRole } from '../middleware/auth';

const router = Router();

// Retrieve activity time tracking rules
router.get('/activities', authenticateToken, async (req, res) => {
  const { data, error } = await supabaseAdmin
    .from('activity_rules')
    .select('*')
    .order('event_type');

  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
});

// Update an activity time rule (Admin only)
router.patch('/activities/:event_type', authenticateToken, requireRole(['admin']), async (req, res) => {
  const { event_type } = req.params;
  const { ideal_time_mins, warning_time_mins, alert_time_mins } = req.body;

  const { data, error } = await supabaseAdmin
    .from('activity_rules')
    .update({ ideal_time_mins, warning_time_mins, alert_time_mins, updated_at: new Date().toISOString() })
    .eq('event_type', event_type)
    .select()
    .single();

  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
});

// Retrieve inventory items and stock rules
router.get('/stock', authenticateToken, async (req, res) => {
  const { data, error } = await supabaseAdmin
    .from('inventory_items')
    .select('*')
    .order('name');

  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
});

// Update stock rules for an item (Admin only)
router.patch('/stock/:id', authenticateToken, requireRole(['admin']), async (req, res) => {
  const { id } = req.params;
  const { warning_level, alert_level, quantity } = req.body;

  // Build dynamic update object based on what was provided
  const updates: any = { last_updated: new Date().toISOString() };
  if (warning_level !== undefined) updates.warning_level = warning_level;
  if (alert_level !== undefined) updates.alert_level = alert_level;
  if (quantity !== undefined) updates.quantity = quantity;

  const { data, error } = await supabaseAdmin
    .from('inventory_items')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
});

export default router;
