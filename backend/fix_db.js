const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({path: './.env'});

const s = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

async function run() {
  const { data, error } = await s.rpc('exec_sql', { 
    sql: `
      CREATE TABLE IF NOT EXISTS public.users (
          id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
          first_name VARCHAR(100) NOT NULL,
          last_name VARCHAR(100) NOT NULL,
          email VARCHAR(150) UNIQUE NOT NULL,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );
      
      ALTER TYPE request_status ADD VALUE IF NOT EXISTS 'awaiting_results';
      ALTER TYPE request_status ADD VALUE IF NOT EXISTS 'awaiting_review';
      ALTER TYPE request_status ADD VALUE IF NOT EXISTS 'awaiting_validation';
    `
  });
  console.log("RPC Error:", error);
  console.log("RPC Data:", data);
}
run();
