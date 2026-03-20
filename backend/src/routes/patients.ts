import { Router } from 'express';
import { supabaseAdmin } from '../lib/supabase';
import { authenticateToken, requireRole } from '../middleware/auth';

const router = Router();

// Retrieve all patients
router.get('/', authenticateToken, requireRole(['reception', 'lab_staff', 'billing']), async (req, res) => {
  const { data, error } = await supabaseAdmin
    .from('patients')
    .select('*')
    .order('registered_at', { ascending: false });

  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
});

// Create a new patient
router.post('/', authenticateToken, requireRole(['reception']), async (req, res) => {
  const { first_name, last_name, dob, gender, phone, email, address } = req.body;
  
  // Generate a mock Patient ID (in production, use a sequence or trigger)
  const patient_id = `PAT-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;

  const { data, error } = await supabaseAdmin
    .from('patients')
    .insert([
      { 
        patient_id, 
        first_name, 
        last_name, 
        dob, 
        gender, 
        phone, 
        email, 
        address, 
        registered_by: req.user.id 
      }
    ])
    .select()
    .single();

  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json(data);
});

// Get patient by id
router.get('/:id', authenticateToken, async (req, res) => {
  const { data, error } = await supabaseAdmin
    .from('patients')
    .select('*')
    .eq('id', req.params.id)
    .single();

  if (error) return res.status(404).json({ error: 'Patient not found' });
  res.json(data);
});

export default router;
