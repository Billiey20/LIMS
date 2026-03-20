import { Router } from 'express';
import { supabaseAdmin } from '../lib/supabase';
import { authenticateToken, requireRole } from '../middleware/auth';

const router = Router();

// Get all inventory
router.get('/', authenticateToken, async (req, res) => {
  const { data, error } = await supabaseAdmin
    .from('stock_items')
    .select('*')
    .order('name');

  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
});

// Admin/Lab: Receive new stock
router.post('/transactions/receive', authenticateToken, requireRole(['admin', 'lab_staff']), async (req, res) => {
  const { item_id, quantity, notes } = req.body;

  const { data, error } = await supabaseAdmin
    .from('stock_transactions')
    .insert([{ item_id, transaction_type: 'receive', quantity, notes, performed_by: req.user.id }])
    .select()
    .single();

  if (error) return res.status(400).json({ error: error.message });

  // Update current quantity
  const { data: item } = await supabaseAdmin.from('stock_items').select('current_quantity').eq('id', item_id).single();
  if (item) {
    await supabaseAdmin.from('stock_items').update({ current_quantity: Number(item.current_quantity) + Number(quantity) }).eq('id', item_id);
  }

  res.status(201).json(data);
});

// Auto-deduct via trigger or this API internally
// When an endpoint hits this, we can deduct stock based on standard rules
router.post('/auto-deduct', authenticateToken, requireRole(['lab_staff']), async (req, res) => {
  const { test_id, request_id } = req.body; // Deduct for a given test usage

  // Find all deduction rules for this test
  const { data: rules, error: rulesError } = await supabaseAdmin
    .from('test_stock_rules')
    .select('stock_item_id, quantity_deducted')
    .eq('test_id', test_id);

  if (rulesError || !rules) return res.status(400).json({ error: rulesError?.message || 'No rules found' });

  // For each rule, decrease the stock and record transaction
  const transactions = rules.map(rule => ({
    item_id: rule.stock_item_id,
    transaction_type: 'auto_deduct',
    quantity: rule.quantity_deducted,
    reference_id: request_id, 
    notes: 'Auto-deducted per test rule',
    performed_by: req.user.id
  }));

  const { error: txError } = await supabaseAdmin.from('stock_transactions').insert(transactions);
  if (txError) return res.status(400).json({ error: txError.message });

  // Manually update all quantities (Usually better done with a Postgres Trigger, replicated here for API readiness)
  for (const rule of rules) {
     const { data: item } = await supabaseAdmin.from('stock_items').select('current_quantity, min_alert_level').eq('id', rule.stock_item_id).single();
     if (item) {
       const newQuantity = Number(item.current_quantity) - Number(rule.quantity_deducted);
       await supabaseAdmin.from('stock_items').update({ current_quantity: newQuantity }).eq('id', rule.stock_item_id);

       if (newQuantity <= item.min_alert_level) {
         // Create Alert
         await supabaseAdmin.from('system_alerts').insert([{
           title: 'Low Stock Alert',
           message: `Item has reached low alert level. Current quantity: ${newQuantity}`,
           alert_type: 'low_stock',
           target_role: 'admin'
         }]);
       }
     }
  }

  res.status(200).json({ message: 'Auto-deduction processed successfully' });
});

export default router;
