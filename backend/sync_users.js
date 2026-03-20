const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({path: './.env'});

const s = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

async function sync() {
  // 1. Get all users from Auth
  const { data: authUsers, error: authError } = await s.auth.admin.listUsers();
  if (authError) {
    console.error("Auth fetch error:", authError);
    return;
  }

  // 2. See who needs to be inserted
  for (const user of authUsers.users) {
    const first_name = user.user_metadata?.first_name || 'Admin';
    const last_name = user.user_metadata?.last_name || 'User';
    
    const { error: insertError } = await s.from('users').upsert({
      id: user.id,
      email: user.email,
      first_name,
      last_name
    });
    
    if (insertError) {
      console.log(`Failed to insert ${user.email}:`, insertError.message);
    } else {
      console.log(`Synced ${user.email}`);
    }
    
    // Assign admin role if none exists
    const { data: roleData } = await s.from('user_roles').select('*').eq('user_id', user.id);
    if (!roleData || roleData.length === 0) {
       const { data: adminRole } = await s.from('roles').select('id').eq('name', 'admin').single();
       if (adminRole) {
          await s.from('user_roles').insert({ user_id: user.id, role_id: adminRole.id });
          console.log(`Assigned admin role to ${user.email}`);
       }
    }
  }
}
sync();
