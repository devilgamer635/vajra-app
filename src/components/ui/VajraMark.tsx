import React from "react";
import { VajraLogo } from "./VajraLogo";

export function VajraMark({ className }: { className?: string }) {
  return <VajraLogo size="sm" showText={false} className={className} />;
}
