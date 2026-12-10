// ===== [SECTION: API / profile / update / route] =====
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(req: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const fullName = String(body.fullName || "").trim().slice(0, 60);
    const coachingInstitute = String(body.coachingInstitute || "").trim().slice(0, 80);
    const studentClass = ["11th", "12th", "Dropper"].includes(body.studentClass)
      ? body.studentClass
      : "12th";

    const updates: Record<string, unknown> = {
      coaching_institute: coachingInstitute || "Other / Self-study",
      student_class: studentClass,
    };
    if (fullName.length >= 2) {
      updates.full_name = fullName;
    }

    const admin = createAdminClient();
    const { data, error } = await admin
      .from("profiles")
      .update(updates)
      .eq("id", user.id)
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Also store avatar & displayName in auth user_metadata so it persists across devices
    const metaUpdates: Record<string, unknown> = {};
    if (fullName.length >= 2) metaUpdates.full_name = fullName;
    if (typeof body.avatarDataUrl === "string") {
      metaUpdates.vajra_avatar = body.avatarDataUrl.slice(0, 250000);
    }
    if (Object.keys(metaUpdates).length > 0) {
      await supabase.auth.updateUser({ data: metaUpdates }).catch(() => {});
    }

    return NextResponse.json({ profile: data });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
// ===== [END SECTION] =====