// ===== [SECTION: APP / auth_page] =====
import React, { Suspense } from "react";
import { AuthScreen } from "@/components/auth/AuthScreen";
import { SkeletonCrystal } from "@/components/ui/SkeletonCrystal";

export default function AuthPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center p-4">
          <SkeletonCrystal className="h-[460px] w-full max-w-md" />
        </div>
      }
    >
      <AuthScreen />
    </Suspense>
  );
}
// ===== [END SECTION] =====