// ===== [SECTION: LIB / cached_session] =====
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import type { Profile } from "@/types/database.types";

/** Deduplicates user + profile lookup across layout and page in the same request */
export const getCachedUserAndProfile = cache(async () => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { user: null, profile: null };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return {
    user,
    profile: (profile as Profile) ?? null,
  };
});
// ===== [END SECTION] =====