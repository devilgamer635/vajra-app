// ===== [SECTION: LIB / cached_session] =====
import { cache } from "react";
import { unstable_cache } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Profile } from "@/types/database.types";

const getCachedProfileById = unstable_cache(
  async (userId: string): Promise<Profile | null> => {
    const admin = createAdminClient();
    const { data } = await admin.from("profiles").select("*").eq("id", userId).single();
    return (data as Profile) ?? null;
  },
  ["VIRTUS-user-profile-v1"],
  { revalidate: 60 }
);

/** Fast local JWT session decode + 60s cached profile lookup (eliminates 2 network round-trips per click) */
export const getCachedUserAndProfile = cache(async () => {
  const supabase = await createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  const user = session?.user ?? null;
  if (!user) {
    return { user: null, profile: null };
  }

  const profile = await getCachedProfileById(user.id);
  return { user, profile };
});
// ===== [END SECTION] =====

