const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({path: './.env'});
const s = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

async function run() {
  const { data: usersData, error } = await s
    .from('users')
    .select('id, first_name, last_name, email, created_at');

  if (error) return console.log(error);

  const { data: rolesData } = await s
    .from('user_roles')
    .select('user_id, role:roles(name)');

  const users = usersData.map((u) => {
    const userRole = rolesData?.find(r => r.user_id === u.id);
    return {
      id: u.id,
      first_name: u.first_name,
      last_name: u.last_name,
      email: u.email,
      created_at: u.created_at,
      role: userRole?.role?.name || 'Unassigned'
    };
  });

  console.log("Data:", JSON.stringify(users, null, 2));
}
run();
