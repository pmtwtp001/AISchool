"use client";

import { useEffect, useMemo, useState } from "react";
import { copyText } from "@/lib/clipboard";
import { PromptCard, fillTemplate } from "@/lib/content";
import { OpenAppAfterCopy } from "@/components/AppOpenLinks";

export function PromptBuilder({
  card,
  onPromptChange,
}: {
  card: PromptCard;
  onPromptChange?: (prompt: string) => void;
}) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");
  const prompt = useMemo(() => fillTemplate(card.template, values), [card.template, values]);

  useEffect(() => {
    onPromptChange?.(prompt);
  }, [onPromptChange, prompt]);

  async function copyPrompt() {
    setCopyError("");
    const ok = await copyText(prompt);
    if (!ok) {
      setCopyError("複製失敗，請長按上方文字手動複製。");
      return;
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <section className="rounded-3xl border border-[#d9e2f2] bg-white p-5 shadow-sm">
      <h2 className="text-2xl font-semibold text-[#16325c]">{card.title}</h2>
      <p className="mt-1 text-[#4d6280]">{card.summary}</p>
      <div className="mt-4 grid gap-3">
        {card.fields.map((field) => (
          <label key={field.key} className="grid gap-1">
            <span className="font-medium text-[#16325c]">{field.label}</span>
            <input
              className="rounded-2xl border border-[#c9d6ea] px-4 py-3 outline-none focus:border-[#2f6fed]"
              placeholder={field.placeholder}
              value={values[field.key] ?? ""}
              onChange={(event) =>
                setValues((current) => ({ ...current, [field.key]: event.target.value }))
              }
            />
          </label>
        ))}
      </div>
      <pre className="mt-4 whitespace-pre-wrap rounded-2xl bg-[#f4f7fc] p-4 text-sm leading-6 text-[#24364f]">
        {prompt}
      </pre>
      <button
        className="mt-4 w-full rounded-2xl bg-[#1f4fbf] px-4 py-3 font-semibold text-white"
        onClick={copyPrompt}
        type="button"
      >
        {copied ? "已複製" : "複製提示詞"}
      </button>
      {copyError ? <p className="mt-2 text-sm text-[#b42318]">{copyError}</p> : null}
      <div className="mt-4">
        <OpenAppAfterCopy />
      </div>
    </section>
  );
}
