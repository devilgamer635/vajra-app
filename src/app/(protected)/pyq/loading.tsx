// ===== [SECTION: APP / pyq_loading] =====
import React from "react";
import { SkeletonCrystal } from "@/components/ui/SkeletonCrystal";

export default function PyqLoading() {
  return (
    <div className="space-y-6 pb-8">
      <div className="space-y-2">
        <SkeletonCrystal className="h-4 w-32" />
        <SkeletonCrystal className="h-8 w-72" />
        <SkeletonCrystal className="h-4 w-96 max-w-full" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, idx) => (
          <SkeletonCrystal key={idx} className="h-44" />
        ))}
      </div>
    </div>
  );
}
// ===== [END SECTION] =====