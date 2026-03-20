import { Router } from 'express';
import { supabaseAdmin } from '../lib/supabase';
import { authenticateToken, requireRole } from '../middleware/auth';

const router = Router();

// Get all lab requests with their nested tests
router.get('/requests', authenticateToken, async (req, res) => {
  const { data, error } = await supabaseAdmin
    .from('lab_requests')
    .select(`
      id, request_number, status, priority, created_at,
      patient:patients(patient_id, first_name, last_name, phone, email, dob, gender),
      tests:requested_tests(id, status, sample_collected_at, completed_at, test:tests(name, sample_type)),
      invoices(status)
    `)
    .order('created_at', { ascending: false });

  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
});

// Reception/Admin: Create a new lab request
router.post('/requests', authenticateToken, requireRole(['reception', 'admin']), async (req, res) => {
  const { patient_id, priority, clinical_notes, referring_physician, tests } = req.body;
  
  const request_number = `REQ-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(Math.random() * 1000)}`;

  // Create the main request
  const { data: request, error: reqError } = await supabaseAdmin
    .from('lab_requests')
    .insert([{ patient_id, request_number, priority, clinical_notes, referring_physician, created_by: req.user.id }])
    .select()
    .single();

  if (reqError || !request) return res.status(400).json({ error: reqError?.message || 'Failed to create request' });

  // Map requested tests
  const requestedTests = tests.map((test_id: string) => ({
    request_id: request.id,
    test_id
  }));

  const { error: lineError } = await supabaseAdmin
    .from('requested_tests')
    .insert(requestedTests);

  if (lineError) return res.status(400).json({ error: lineError.message });

  // Calculate total price and create invoice
  let total = 0;
  if (tests && tests.length > 0) {
    const { data: testPrices } = await supabaseAdmin
      .from('tests')
      .select('price')
      .in('id', tests);
      
    if (testPrices) {
      total = testPrices.reduce((sum, t) => sum + (Number(t.price) || 0), 0);
    }
  }

  const invoice_number = `INV-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(Math.random() * 1000)}`;

  await supabaseAdmin
    .from('invoices')
    .insert([{ 
      request_id: request.id, 
      patient_id, 
      invoice_number, 
      subtotal: total, 
      discount: 0, 
      tax: 0, 
      total, 
      created_by: req.user.id 
    }]);

  res.status(201).json(request);
});

// Lab Staff: Mark sample as collected
router.post('/samples/:requestedTestId/collect', authenticateToken, requireRole(['lab_staff']), async (req, res) => {
  const { requestedTestId } = req.params;

  const { data, error } = await supabaseAdmin
    .from('requested_tests')
    .update({ 
      status: 'processing', 
      sample_collected_at: new Date().toISOString() 
    })
    .eq('id', requestedTestId)
    .select()
    .single();

  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
});

// Lab Staff: Mark test as completed mechanically, waiting for data entry
router.post('/samples/:requestedTestId/complete', authenticateToken, requireRole(['lab_staff']), async (req, res) => {
  const { requestedTestId } = req.params;

  const { data, error } = await supabaseAdmin
    .from('requested_tests')
    .update({ 
      status: 'awaiting_results' 
    })
    .eq('id', requestedTestId)
    .select()
    .single();

  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
});

// Lab Staff: Enter results
router.post('/results/:requestedTestId', authenticateToken, requireRole(['lab_staff']), async (req, res) => {
  const { requestedTestId } = req.params;
  const { results } = req.body; 
  // results is an array: [{ parameter_id: 'uuid', value: 'Positive', numeric_value: null, flag: 'normal' }]

  if (!results || results.length === 0) return res.status(400).json({ error: 'Results data is required' });

  const resultsToInsert = results.map((r: any) => ({
    ...r,
    requested_test_id: requestedTestId,
    entered_by: req.user.id,
    entered_at: new Date().toISOString()
  }));

  const { data, error } = await supabaseAdmin
    .from('results')
    .insert(resultsToInsert)
    .select();

  if (error) return res.status(400).json({ error: error.message });

  // Update requested_test status to awaiting_review
  await supabaseAdmin
    .from('requested_tests')
    .update({ status: 'awaiting_review' })
    .eq('id', requestedTestId);

  res.status(201).json(data);
});

// Review -> Validation
router.post('/results/:requestedTestId/review', authenticateToken, requireRole(['lab_staff', 'admin']), async (req, res) => {
  const { requestedTestId } = req.params;
  const { data, error } = await supabaseAdmin
    .from('requested_tests')
    .update({ status: 'awaiting_validation' })
    .eq('id', requestedTestId)
    .select().single();
  
  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
});

// Validate -> Completed
router.post('/results/:requestedTestId/validate', authenticateToken, requireRole(['lab_staff', 'admin']), async (req, res) => {
  const { requestedTestId } = req.params;
  const { data, error } = await supabaseAdmin
    .from('requested_tests')
    .update({ status: 'completed', completed_at: new Date().toISOString() })
    .eq('id', requestedTestId)
    .select().single();
  
  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
});

export default router;
