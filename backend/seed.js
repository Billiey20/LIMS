require('dotenv').config({ path: './.env' });
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

const departments = [
  { name: 'Hematology', description: 'Blood related tests' },
  { name: 'Chemistry', description: 'Chemical analysis of bodily fluids' },
  { name: 'Microbiology', description: 'Microorganisms and cultures' },
  { name: 'Immunology', description: 'Immune system tests' }
];

const labTests = [
  { code: 'FHG', name: 'Full Haemogram / Complete Blood Count', dept: 'Hematology', sample_type: 'edta', price: 1500, tat_minutes: 60 },
  { code: 'BS', name: 'Blood Slide for Malaria Parasites', dept: 'Microbiology', sample_type: 'edta', price: 500, tat_minutes: 30 },
  { code: 'UEC', name: 'Urea, Electrolytes & Creatinine', dept: 'Chemistry', sample_type: 'serum', price: 2000, tat_minutes: 120 },
  { code: 'LFT', name: 'Liver Function Tests', dept: 'Chemistry', sample_type: 'serum', price: 2500, tat_minutes: 120 },
  { code: 'URINE', name: 'Urinalysis', dept: 'Microbiology', sample_type: 'urine', price: 400, tat_minutes: 45 },
  { code: 'HIV', name: 'HIV 1 & 2 Antibody Test', dept: 'Immunology', sample_type: 'serum', price: 600, tat_minutes: 30 }
];

async function seed() {
  console.log('Seeding departments...');
  const { data: depts, error: dErr } = await supabase
    .from('departments')
    .insert(departments)
    .select();
  
  if (dErr) { console.error(dErr); return; }

  const deptMap = {};
  depts.forEach(d => deptMap[d.name] = d.id);

  console.log('Seeding tests...');
  const testsToInsert = labTests.map(t => ({
    code: t.code,
    name: t.name,
    description: t.name,
    department_id: deptMap[t.dept],
    sample_type: t.sample_type,
    price: t.price,
    tat_minutes: t.tat_minutes
  }));

  const { error: tErr } = await supabase.from('tests').insert(testsToInsert);
  if (tErr) console.error(tErr);
  else console.log('Successfully seeded tests!');
}

seed();
