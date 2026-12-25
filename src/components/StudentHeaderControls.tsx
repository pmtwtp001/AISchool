"use client";

import { useRouter } from "next/navigation";
import { FontSizeToggle } from "@/components/FontSizeToggle";
import { ToolbarAppLinks } from "@/components/AppOpenLinks";
import { FontSize } from "@/lib/types";

export function StudentHeaderControls({
  fontSize,
  dark = false,
}: {
  fontSize: FontSize;
  dark?: boolean;
}) {
  const router = useRouter();

  async function setFontSize(next: FontSize) {
    await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fontSize: next }),
    });
    router.refresh();
  }

  if (dark) {
    return (
      <div className="flex flex-col items-end gap-2">
        <FontSizeToggle value={fontSize} onChange={setFontSize} light />
        <ToolbarAppLinks dark />
      </div>
    );
  }

  return (
    <div className="grid gap-3 border-b border-[#d9e2f2] bg-[#f8fafc] px-5 py-3">
      <div className="flex items-center justify-between gap-3">
        <ToolbarAppLinks />
        <FontSizeToggle value={fontSize} onChange={setFontSize} />
      </div>
    </div>
  );
}