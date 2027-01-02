import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  getStoreItem,
  packStoreMetadata,
  parseStoreMetadata,
} from "@/config/store.config";

export async function GET() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const admin = createAdminClient();
    const [{ data: profile }, { data: authUser }] = await Promise.all([
      admin.from("profiles").select("vajra_gems_balance, daily_streak").eq("id", user.id).maybeSingle(),
      admin.auth.admin.getUserById(user.id),
    ]);

    const storeState = parseStoreMetadata(authUser?.user?.user_metadata?.vajra_store);

    return NextResponse.json({
      balance: Number(profile?.vajra_gems_balance ?? 0),
      dailyStreak: Number(profile?.daily_streak ?? 0),
      storeState,
    });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = (await req.json()) as { action?: string; itemId?: string };
    const action = body.action === "equip" ? "equip" : "buy";
    const itemId = typeof body.itemId === "string" ? body.itemId.trim() : "";
    const item = getStoreItem(itemId);

    if (!item) {
      return NextResponse.json({ error: "Store item not found." }, { status: 400 });
    }

    const admin = createAdminClient();
    const [{ data: profile }, { data: authData }] = await Promise.all([
      admin.from("profiles").select("vajra_gems_balance").eq("id", user.id).maybeSingle(),
      admin.auth.admin.getUserById(user.id),
    ]);

    const currentMeta = (authData?.user?.user_metadata || {}) as Record<string, unknown>;
    const storeState = parseStoreMetadata(currentMeta.vajra_store);
    let balance = Number(profile?.vajra_gems_balance ?? 0);

    if (action === "equip") {
      if (item.category === "powerup") {
        return NextResponse.json({ error: "Power-ups activate automatically." }, { status: 400 });
      }
      if (!storeState.owned.includes(item.id)) {
        return NextResponse.json({ error: "Unlock this item before equipping it." }, { status: 403 });
      }
      if (item.category === "frame") storeState.equippedFrame = item.id;
      if (item.category === "title") storeState.equippedTitle = item.id;
      if (item.category === "accent") storeState.equippedAccent = item.id;

      await admin.auth.admin.updateUserById(user.id, {
        user_metadata: { ...currentMeta, vajra_store: packStoreMetadata(storeState) },
      });

      return NextResponse.json({
        ok: true,
        message: `Equipped ${item.name}!`,
        balance,
        storeState,
      });
    }

    // Buy flow
    if (item.category === "powerup") {
      const cap = item.maxStack ?? 5;
      if (storeState.streakFreezes >= cap) {
        return NextResponse.json(
          { error: `You already hold the maximum ${cap} Streak Freezes.` },
          { status: 400 }
        );
      }
    } else if (storeState.owned.includes(item.id)) {
      return NextResponse.json({ error: "You already own this item." }, { status: 400 });
    }

    if (balance < item.price) {
      return NextResponse.json(
        {
          error: `Need ${item.price} VAJRA Gems (your balance: ${balance}). Solve Daily 5 or PYQs to earn more!`,
        },
        { status: 402 }
      );
    }

    balance = Math.max(0, balance - item.price);
    const { error: balErr } = await admin
      .from("profiles")
      .update({ vajra_gems_balance: balance })
      .eq("id", user.id);

    if (balErr) {
      return NextResponse.json({ error: "Could not deduct Gems. Please retry." }, { status: 500 });
    }

    if (item.category === "powerup") {
      storeState.streakFreezes += 1;
    } else {
      storeState.owned.push(item.id);
      if (item.category === "frame") storeState.equippedFrame = item.id;
      if (item.category === "title") storeState.equippedTitle = item.id;
      if (item.category === "accent") storeState.equippedAccent = item.id;
    }

    await admin.auth.admin.updateUserById(user.id, {
      user_metadata: { ...currentMeta, vajra_store: packStoreMetadata(storeState) },
    });

    return NextResponse.json({
      ok: true,
      message:
        item.category === "powerup"
          ? `Purchased ${item.name}! You now have ${storeState.streakFreezes} freeze(s) active.`
          : `Unlocked & equipped ${item.name}!`,
      balance,
      storeState,
    });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
