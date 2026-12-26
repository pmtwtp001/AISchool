"use client";

import { FontSize } from "@/lib/types";

const OPTIONS: Array<{ value: FontSize; label: string }> = [
  { value: "standard", label: "标准" },
  { value: "large", label: "大" },
  { value: "xlarge", label: "特大" },
];

export function FontSizeToggle({
  value,
  onChange,
  light = false,
}: {
  value: FontSize;
  onChange: (next: FontSize) => void;
  light?: boolean;
}) {
  return (
    <div
      className={`flex shrink-0 items-center gap-1.5 ${
        light ? "text-white" : "text-[#16325c]"
      }`}
    >
      <span className={`text-xs font-medium ${light ? "text-white/85" : "text-[#5b7190]"}`}>
        字级
      </span>
      <div
        className={
          light
            ? "flex rounded-full border border-white/35 bg-white/10 p-0.5"
            : "flex rounded-full border border-[#c9d6ea] bg-white p-0.5"
        }
        role="group"
        aria-label="字大小"
      >
      {OPTIONS.map((option) => {
        const active = value === option.value;
        return (
          <button
            key={option.value}
            className={
              light
                ? `min-h-9 min-w-[2.75rem] rounded-full px-2 text-xs font-semibold ${
                    active ? "bg-white text-[#050f2a]" : "text-white"
                  }`
                : `min-h-10 min-w-[3rem] rounded-full px-2.5 text-sm font-medium ${
                    active ? "bg-[#1f4fbf] text-white" : "text-[#16325c]"
                  }`
            }
            type="button"
            aria-pressed={active}
            onClick={() => {
              if (option.value !== value) onChange(option.value);
            }}
          >
            {option.label}
          </button>
        );
      })}
      </div>
    </div>
  );
}