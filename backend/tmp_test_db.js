const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({path: './.env'});

const s = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

async function run() {
  const { data: usersData, error: usersError } = await s.from('users').select('*').limit(1);
  console.log("Users Table Error:", usersError);

  const { data: roleData, error: roleError } = await s.from('roles').select('*');
  console.log("Roles Data:", roleData, "Roles Error:", roleError);
}
run();
