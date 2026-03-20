import { Router } from 'express';
import { supabaseAdmin } from '../lib/supabase';
import { authenticateToken, requireRole } from '../middleware/auth';

const router = Router();

// Get all tests with their departments
router.get('/', authenticateToken, async (req, res) => {
  const { data, error } = await supabaseAdmin
    .from('tests')
    .select(`
      *,
      department:departments(name)
    `)
    .order('name');

  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
});

// Admin: Create a new test and its pricing
router.post('/', authenticateToken, requireRole(['admin']), async (req, res) => {
  const { code, name, description, sample_type, price, tat_minutes, department_id } = req.body;

  const { data, error } = await supabaseAdmin
    .from('tests')
    .insert([
      { code, name, description, sample_type, price, tat_minutes, department_id }
    ])
    .select()
    .single();

  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json(data);
});

// Admin: Update an existing test (e.g. price)
router.patch('/:id', authenticateToken, requireRole(['admin']), async (req, res) => {
  const { price } = req.body;
  const test_id = req.params.id;

  const { data, error } = await supabaseAdmin
    .from('tests')
    .update({ price })
    .eq('id', test_id)
    .select()
    .single();

  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
});

// Admin: Add parameters to a test
router.post('/:id/parameters', authenticateToken, requireRole(['admin']), async (req, res) => {
  const { name, unit, reference_low, reference_high, is_numeric, options } = req.body;
  const test_id = req.params.id;

  const { data, error } = await supabaseAdmin
    .from('test_parameters')
    .insert([
      { test_id, name, unit, reference_low, reference_high, is_numeric, options }
    ])
    .select()
    .single();

  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json(data);
});

// Get parameters for a specific test
router.get('/:id/parameters', authenticateToken, async (req, res) => {
  const { data, error } = await supabaseAdmin
    .from('test_parameters')
    .select('*')
    .eq('test_id', req.params.id)
    .order('sort_order');

  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
});

export default router;
