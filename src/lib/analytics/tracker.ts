// ===== [SECTION: LIB / analytics_tracker] =====
import { createClient } from "@/lib/supabase/client";

/** Privacy-friendly analytics logger (no PII, non-blocking) */
export async function trackEvent(eventName: string, payload: Record<string, unknown> = {}) {
  try {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    await supabase.from("analytics_events").insert({
      user_id: user.id,
      event_name: eventName,
      payload,
    });
  } catch {
    // Analytics must never interrupt student UX
  }
}
// ===== [END SECTION] =====