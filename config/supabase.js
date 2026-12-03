const { createClient } = require('@supabase/supabase-js');
const url = process.env.SUPABASE_URL;
const anonKey = process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_PUBLISHABLE_KEY;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
if (!url || !anonKey || !serviceKey) throw new Error('Missing Supabase environment variables');
const options = { auth: { persistSession: false, autoRefreshToken: false } };
module.exports = { anon: createClient(url, anonKey, options), admin: createClient(url, serviceKey, options) };
