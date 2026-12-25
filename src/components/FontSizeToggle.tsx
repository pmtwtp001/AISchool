"use client";

import { FontSize } from "@/lib/types";

const ORDER: FontSize[] = ["standard", "large", "xlarge"];

const LABELS: Record<FontSize, string> = {
  standard: "標準",
  large: "大",
  xlarge: "特大",
};

export function FontSizeToggle({
  value,
  onChange,
  light = false,
}: {
  value: FontSize;
  onChange: (next: FontSize) => void;
  light?: boolean;
}) {
  function cycle() {
    const index = ORDER.indexOf(value);
    const next = ORDER[(index + 1) % ORDER.length];
    onChange(next);
  }

  return (
    <button
      className={
        light
          ? "rounded-full border border-white/40 bg-white/10 px-3 py-1.5 text-sm font-medium text-white"
          : "rounded-full border border-[#c9d6ea] bg-white px-3 py-2 text-sm font-medium text-[#16325c]"
      }
      onClick={cycle}
      type="button"
    >
      字：{LABELS[value]}
    </button>
  );
}