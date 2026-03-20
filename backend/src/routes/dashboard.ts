import { Router } from 'express';
import { supabaseAdmin } from '../lib/supabase';
import { authenticateToken } from '../middleware/auth';

const router = Router();

router.get('/stats', authenticateToken, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayStr = today.toISOString();

    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString();

    // 1. Total Registrations Today
    const { count: regToday, error: e1 } = await supabaseAdmin
      .from('patients')
      .select('id', { count: 'exact', head: true })
      .gte('created_at', todayStr);

    const { count: regYesterday } = await supabaseAdmin
      .from('patients')
      .select('id', { count: 'exact', head: true })
      .gte('created_at', yesterdayStr)
      .lt('created_at', todayStr);

    // 2. Pending Samples (Lab requests that are new/pending)
    const { count: pendingToday } = await supabaseAdmin
      .from('lab_requests')
      .select('id', { count: 'exact', head: true })
      .eq('status', 'pending');

    // 3. Samples for review (Assuming status is 'completed' to mean results entered)
    const { count: forReview } = await supabaseAdmin
      .from('lab_requests')
      .select('id', { count: 'exact', head: true })
      .eq('status', 'completed'); 

    // 4. Results to authorize (Assuming status is 'reviewed')
    const { count: forAuth } = await supabaseAdmin
      .from('lab_requests')
      .select('id', { count: 'exact', head: true })
      .eq('status', 'reviewed'); 

    res.json({
      registrations: {
        value: regToday || 0,
        trend: regYesterday ? Math.round(((regToday || 0) - regYesterday) / regYesterday * 100) : ((regToday||0) > 0 ? 100 : 0)
      },
      pendingSamples: {
        value: pendingToday || 0,
        trend: 0 // Simplification since pending is an absolute current state
      },
      samplesForReview: {
        value: forReview || 0,
        trend: 0
      },
      resultsToAuthorize: {
        value: forAuth || 0,
        trend: 0
      }
    });
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

router.get('/activities', authenticateToken, async (req, res) => {
  const { data, error } = await supabaseAdmin
    .from('activity_logs')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(20);

  if (error) return res.status(400).json({ error: error.message });
  res.json(data || []);
});

router.get('/alerts', authenticateToken, async (req, res) => {
  try {
    const alerts: any[] = [];
    
    // 1. Generate Stock Alerts
    const { data: stockItems } = await supabaseAdmin
      .from('inventory_items')
      .select('name, quantity, warning_level, alert_level');
      
    if (stockItems) {
      stockItems.forEach(item => {
        if (item.quantity <= item.alert_level) {
          alerts.push({ id: `stock-alert-${item.name}`, priority: 'red', itemCategory: 'Stock', message: `${item.name} stock critically low`, units: `${item.quantity}`, time: new Date() });
        } else if (item.quantity <= item.warning_level) {
          alerts.push({ id: `stock-warn-${item.name}`, priority: 'orange', itemCategory: 'Stock', message: `${item.name} stock level is low`, units: `${item.quantity}`, time: new Date() });
        }
      });
    }

    // 2. Generate SLA Alerts
    const { data: rules } = await supabaseAdmin.from('activity_rules').select('*');
    const { data: pendingRequests } = await supabaseAdmin.from('lab_requests').select('*, patients(first_name, last_name)').eq('status', 'pending');

    if (rules && pendingRequests) {
      const collectionRule = rules.find((r: any) => r.event_type === 'sample_collection');
      if (collectionRule) {
        pendingRequests.forEach((req: any) => {
          const reqTime = new Date(req.created_at).getTime();
          const now = Date.now();
          const diffMins = Math.floor((now - reqTime) / 60000);

          let patientName = 'Unknown Patient';
          if (Array.isArray(req.patients) && req.patients.length > 0) patientName = `${req.patients[0].first_name} ${req.patients[0].last_name}`;
          else if (req.patients?.first_name) patientName = `${req.patients.first_name} ${req.patients.last_name}`;

          if (diffMins >= collectionRule.alert_time_mins) {
            alerts.push({ id: `sla-alert-${req.id}`, priority: 'red', itemCategory: 'Sample Collection', message: `${patientName} waiting for collection`, units: `${diffMins} mins`, time: new Date() });
          } else if (diffMins >= collectionRule.warning_time_mins) {
            alerts.push({ id: `sla-warn-${req.id}`, priority: 'orange', itemCategory: 'Sample Collection', message: `${patientName} waiting for collection`, units: `${diffMins} mins`, time: new Date() });
          }
        });
      }
    }

    res.json(alerts);
  } catch (error) {
    console.error('Alerts error:', error);
    res.status(500).json({ error: 'Failed to fetch alerts' });
  }
});

// Helper endpoint for logging activities from the frontend
router.post('/log', authenticateToken, async (req, res) => {
  const { activity_type, description, reference_id } = req.body;
  const { error } = await supabaseAdmin.from('activity_logs').insert([
    { activity_type, description, reference_id, user_id: req.user?.id }
  ]);
  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json({ success: true });
});

export default router;
