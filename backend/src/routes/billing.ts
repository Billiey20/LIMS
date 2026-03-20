import { Router } from 'express';
import { supabaseAdmin } from '../lib/supabase';
import { authenticateToken, requireRole } from '../middleware/auth';

const router = Router();

// Get all invoices
router.get('/invoices', authenticateToken, requireRole(['billing', 'admin']), async (req, res) => {
  const { data, error } = await supabaseAdmin
    .from('invoices')
    .select(`
      *, 
      patient:patients(first_name, last_name, patient_id),
      request:lab_requests(
        requested_tests(
          test:tests(name, price)
        )
      )
    `)
    .order('created_at', { ascending: false });

  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
});

// Generate invoice for a request
router.post('/invoices', authenticateToken, requireRole(['billing', 'admin']), async (req, res) => {
  const { request_id, patient_id, subtotal, discount, tax } = req.body;
  
  const total = (subtotal - discount) + tax;
  const invoice_number = `INV-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(Math.random() * 1000)}`;

  const { data, error } = await supabaseAdmin
    .from('invoices')
    .insert([{ request_id, patient_id, invoice_number, subtotal, discount, tax, total, created_by: req.user.id }])
    .select()
    .single();

  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json(data);
});

// Record a payment
router.post('/payments', authenticateToken, requireRole(['billing', 'admin']), async (req, res) => {
  const { invoice_id, amount, payment_method, reference_number } = req.body;

  const { data, error } = await supabaseAdmin
    .from('payments')
    .insert([{ invoice_id, amount, payment_method, reference_number, recorded_by: req.user.id }])
    .select()
    .single();

  if (error) return res.status(400).json({ error: error.message });

  // Update Invoice total paid and status
  const { data: invoice } = await supabaseAdmin
    .from('invoices')
    .select('amount_paid, total')
    .eq('id', invoice_id)
    .single();

  if (invoice) {
    const newPaid = Number(invoice.amount_paid) + Number(amount);
    const newStatus = newPaid >= Number(invoice.total) ? 'paid' : 'partial';

    await supabaseAdmin
      .from('invoices')
      .update({ amount_paid: newPaid, status: newStatus })
      .eq('id', invoice_id);
  }

  res.status(201).json(data);
});

export default router;
