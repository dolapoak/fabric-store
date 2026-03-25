import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://uzrirnpjmucwfhuevftp.supabase.co";
const supabaseKey = "sb_publishable_-o9oS3V7BqFZkvif5FfwAA_phyFajl9";

export const supabase = createClient(supabaseUrl, supabaseKey);
