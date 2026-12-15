// Supabase browser client. Use only the project's publishable/anon key here.
const SUPABASE_URL = "https://ctzovxzwliwjnlciftdr.supabase.co";
const SUPABASE_KEY = "sb_publishable_Y4F0l6Q9fHwPpHV7WbBdRw_AeMlmVXj";

window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

(async function testSupabaseConnection() {
  console.log("Supabase client:", !!window.supabaseClient);
  const { error } = await window.supabaseClient.from("profiles").select("id").limit(1);
  if (error) console.error("Ошибка Supabase:", error.message);
  else console.log("Supabase подключён! Таблица profiles доступна.");
})();
