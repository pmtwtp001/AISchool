"use client";

import { useEffect, useState } from "react";
import { FontSizeToggle } from "@/components/FontSizeToggle";
import { ToolbarAppLinks } from "@/components/AppOpenLinks";
import {
  readFontSizePreference,
  subscribeFontSizePreference,
  writeFontSizePreference,
} from "@/lib/fontSizePreference";
import { FontSize } from "@/lib/types";

export function StudentHeaderControls({
  fontSize,
  dark = false,
}: {
  fontSize: FontSize;
  dark?: boolean;
}) {
  const [displaySize, setDisplaySize] = useState(fontSize);

  useEffect(() => {
    setDisplaySize(readFontSizePreference(fontSize));
    return subscribeFontSizePreference(setDisplaySize);
  }, [fontSize]);

  async function setFontSize(next: FontSize) {
    setDisplaySize(next);
    writeFontSizePreference(next);
    try {
      await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fontSize: next }),
      });
    } catch {
      /* 線上主機可能無法寫入 store；本機已套用字級 */
    }
  }

  if (dark) {
    return (
      <div className="flex flex-col items-end gap-2">
        <FontSizeToggle value={displaySize} onChange={setFontSize} light />
        <ToolbarAppLinks dark />
      </div>
    );
  }

  return (
    <div className="grid gap-3 border-b border-[#d9e2f2] bg-[#f8fafc] px-5 py-3">
      <div className="flex items-center justify-between gap-3">
        <ToolbarAppLinks />
        <FontSizeToggle value={displaySize} onChange={setFontSize} />
      </div>
    </div>
  );
}