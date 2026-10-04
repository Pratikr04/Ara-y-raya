import { createClient } from "@supabase/supabase-js";
export const supabaseUrl = "https://zklrtykfliwvloafherx.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InprbHJ0eWtmbGl3dmxvYWZoZXJ4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk3MjIzNTAsImV4cCI6MjEwNTI5ODM1MH0.hbOjYsj4WgUzakUDmoMK2B1T7De7Z9SCeheIlsUVQr4";

const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;


// v1 = https://zklrtykfliwvloafherx.supabase.co
// v2 = https://zklrtykfliwvloafherx.supabase.co/rest/v1/