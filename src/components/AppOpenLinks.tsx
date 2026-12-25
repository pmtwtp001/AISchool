"use client";

import { useState } from "react";
import { copyText } from "@/lib/clipboard";
import { COPY_THEN_OPEN_LABEL, OPEN_APP_LINKS, TOOLBAR_APP_LINKS } from "@/lib/content";
import { readPromptDraft } from "@/lib/promptDraft";

async function copyDraftThenOpen(href: string) {
  const text = readPromptDraft();
  if (text.trim()) {
    await copyText(text);
  }
  window.open(href, "_blank", "noopener,noreferrer");
  return text.trim().length > 0;
}

export function ToolbarAppLinks({ dark = false }: { dark?: boolean }) {
  const [hint, setHint] = useState("");
  const linkClass = dark
    ? "rounded-full border border-white/30 bg-white/10 px-2 py-1 text-xs font-medium text-white"
    : "rounded-full border border-[#b8c9e8] bg-white px-4 py-2 text-sm font-medium text-[#1f4fbf]";

  async function openApp(name: string, href: string) {
    const copied = await copyDraftThenOpen(href);
    setHint(
      copied
        ? `已複製提示詞，正在打開 ${name}。請在 App 裡長按貼上。`
        : `已打開 ${name}。請先完成下方選項，再按一次就會自動複製提示詞。`,
    );
    window.setTimeout(() => setHint(""), 3200);
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <div className="flex flex-wrap justify-end gap-1">
        {TOOLBAR_APP_LINKS.map((item) => (
          <button
            key={item.name}
            className={linkClass}
            onClick={() => void openApp(item.name, item.href)}
            type="button"
          >
            {item.name}
          </button>
        ))}
      </div>
      {hint ? (
        <p className={`max-w-[14rem] text-right text-[10px] leading-snug ${dark ? "text-[#c5d4f5]" : "text-[#4d6280]"}`}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function OpenAppAfterCopy() {
  const [hint, setHint] = useState("");

  async function openApp(name: string, href: string) {
    const copied = await copyDraftThenOpen(href);
    setHint(
      copied
        ? `已複製提示詞，正在打開 ${name}。`
        : `已打開 ${name}。若還沒複製，請先按「複製提示詞」。`,
    );
    window.setTimeout(() => setHint(""), 3200);
  }

  return (
    <div>
      <p className="text-sm text-[#4d6280]">{COPY_THEN_OPEN_LABEL}</p>
      <div className="mt-2 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
        {OPEN_APP_LINKS.map((item) => (
          <button
            key={item.name}
            className="rounded-2xl border border-[#b8c9e8] bg-[#eaf0ff] px-4 py-3 text-center font-medium text-[#1f4fbf]"
            onClick={() => void openApp(item.name, item.href)}
            type="button"
          >
            {item.name}
          </button>
        ))}
      </div>
      {hint ? <p className="mt-2 text-sm text-[#1f4fbf]">{hint}</p> : null}
    </div>
  );
}