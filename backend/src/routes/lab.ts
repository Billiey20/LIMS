import { Router } from 'express';
import { supabaseAdmin } from '../lib/supabase';
import { authenticateToken, requireRole } from '../middleware/auth';

const router = Router();

// Get all lab requests with their nested tests
router.get('/requests', authenticateToken, async (req, res) => {
  const { data, error } = await supabaseAdmin
    .from('lab_requests')
    .select(`
      id, request_number, status, priority,
      patient:patients(patient_id, first_name, last_name),
      tests:requested_tests(id, status, test:tests(name, sample_type))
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

// Lab Staff: Enter results
router.post('/results/:requestedTestId', authenticateToken, requireRole(['lab_staff']), async (req, res) => {
  const { requestedTestId } = req.params;
  const { results } = req.body; 
  // results is an array: [{ parameter_id: 'uuid', value: 'Positive', numeric_value: null, flag: 'normal' }]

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

  // Update requested_test status to completed
  await supabaseAdmin
    .from('requested_tests')
    .update({ status: 'completed', completed_at: new Date().toISOString() })
    .eq('id', requestedTestId);

  res.status(201).json(data);
});

export default router;
