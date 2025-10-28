// shared/supabaseClient.js
import { createClient } from "@supabase/supabase-js";

// ใช้ค่า env จากแต่ละโปรเจกต์ (final หรือ admin_shop)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || import.meta.env.SUPABASE_URL;
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.SUPABASE_SERVICE_ROLE_KEY;

// สร้าง client ร่วมกัน
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
