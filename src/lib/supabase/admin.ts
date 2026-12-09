// ===== [SECTION: SUPABASE / admin_client] =====
import { createClient } from "@supabase/supabase-js";

/** Server-only service_role client for writing to gem_ledger & user_stats */
export function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}
// ===== [END SECTION] =====
