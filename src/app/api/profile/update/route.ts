// ===== [SECTION: API / profile / update / route] =====
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  CLASS_OPTIONS,
  STREAM_OPTIONS,
  TARGET_EXAM_OPTIONS,
} from "@/config/academics.config";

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
    const coachingInstitute = String(body.coachingInstitute || "")
      .trim()
      .slice(0, 80);

    const allowedClasses = CLASS_OPTIONS as readonly string[];
    const allowedStreams = STREAM_OPTIONS as readonly string[];
    const allowedExams = TARGET_EXAM_OPTIONS as readonly string[];

    const studentClass = allowedClasses.includes(body.studentClass)
      ? body.studentClass
      : "12th";

    const updates: Record<string, unknown> = {
      coaching_institute: coachingInstitute || "Other / Self-study",
      student_class: studentClass,
    };

    if (fullName.length >= 2) {
      updates.full_name = fullName;
    }

    // Only update stream when explicitly sent and valid
    if (
      typeof body.stream === "string" &&
      allowedStreams.includes(body.stream)
    ) {
      updates.stream = body.stream;
    }

    // Only update target_exams when explicitly sent with at least one valid exam
    if (Array.isArray(body.targetExams)) {
      const cleanedExams = Array.from(
        new Set(
          body.targetExams.filter(
            (e: unknown): e is string =>
              typeof e === "string" && allowedExams.includes(e)
          )
        )
      );
      if (cleanedExams.length > 0) {
        updates.target_exams = cleanedExams;
      }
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
    return NextResponse.json(
      { error: (err as Error).message },
      { status: 500 }
    );
  }
}
// ===== [END SECTION] =====