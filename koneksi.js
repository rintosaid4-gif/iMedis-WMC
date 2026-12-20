const SUPABASE_URL = "https://triegfkonjsixzhbyqte.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_7F5OWpb0w_scr-d5W-S7iQ_dqAMTbpI";
const SUPABASE_KEY = SUPABASE_ANON_KEY;
var supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
window.supabaseClient = supabaseClient;
