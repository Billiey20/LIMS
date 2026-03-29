require('dotenv').config({ path: './.env' });
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

const ADMIN_EMAIL = 'admin@biopassion.com';
const ADMIN_PASSWORD = 'password123';
const ADMIN_FIRST_NAME = 'Super';
const ADMIN_LAST_NAME = 'Admin';

async function createAdminUser() {
  console.log('1. Checking if admin user already exists in Auth...');
  const { data: existingUsers, error: fetchErr } = await supabase.auth.admin.listUsers();
  
  if (fetchErr) {
    console.error('Failed to fetch users:', fetchErr);
    return;
  }

  let user = existingUsers.users.find(u => u.email === ADMIN_EMAIL);

  if (!user) {
    console.log(`2. User not found. Creating user ${ADMIN_EMAIL}...`);
    const { data: newUserData, error: createErr } = await supabase.auth.admin.createUser({
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      email_confirm: true,
      user_metadata: {
        first_name: ADMIN_FIRST_NAME,
        last_name: ADMIN_LAST_NAME,
      }
    });

    if (createErr) {
      console.error('Failed to create user:', createErr);
      return;
    }
    user = newUserData.user;
    console.log('User created successfully in Auth!');
  } else {
    console.log('2. User already exists in Auth.');
  }

  console.log('3. Syncing user to public.users table...');
  const { error: upsertErr } = await supabase.from('users').upsert({
    id: user.id,
    email: user.email,
    first_name: user.user_metadata?.first_name || ADMIN_FIRST_NAME,
    last_name: user.user_metadata?.last_name || ADMIN_LAST_NAME,
  });

  if (upsertErr) {
    console.error('Failed to upsert user in public.users:', upsertErr);
    return;
  }
  console.log('Successfully synced public.users.');

  console.log('4. Assigning admin role...');
  // Ensure the admin role exists
  let { data: adminRole, error: roleSearchErr } = await supabase.from('roles').select('id').eq('name', 'admin').single();

  if (!adminRole) {
    console.log('  Admin role not found in roles table. Creating it now...');
    const { data: newRole, error: roleCreateErr } = await supabase.from('roles').insert({ name: 'admin', description: 'System Administrator' }).select('id').single();
    if (roleCreateErr) {
       console.error('Failed to create admin role:', roleCreateErr);
       return;
    }
    adminRole = newRole;
  }

  // Assign user to role
  const { data: existingAssignment } = await supabase.from('user_roles').select('*').eq('user_id', user.id).eq('role_id', adminRole.id);

  if (!existingAssignment || existingAssignment.length === 0) {
    const { error: assignErr } = await supabase.from('user_roles').insert({
      user_id: user.id,
      role_id: adminRole.id
    });
    
    if (assignErr) {
      console.error('Failed to assign admin role:', assignErr);
    } else {
      console.log('Successfully assigned admin role!');
    }
  } else {
    console.log('User already has the admin role.');
  }

  console.log('--- DONE ---');
  console.log(`You can now log in with: \nEmail: ${ADMIN_EMAIL}\nPassword: ${ADMIN_PASSWORD}`);
}

createAdminUser();
