"use client";

import { useEffect, useMemo, useState } from "react";
import { writePromptDraft } from "@/lib/promptDraft";
import { copyText } from "@/lib/clipboard";
import { INDUSTRIES, industryPrompt } from "@/lib/content";
import { OpenAppAfterCopy } from "@/components/AppOpenLinks";
import { IndustrySpriteIcon } from "@/components/IndustrySpriteIcon";

export function InspirationClient({ contact }: { contact: string }) {
  const [selected, setSelected] = useState<(typeof INDUSTRIES)[number] | null>(null);
  const [product, setProduct] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");
  const prompt = useMemo(
    () => (selected ? industryPrompt(selected.title, product || "（未填商品或服務）", contact) : ""),
    [contact, product, selected],
  );

  useEffect(() => {
    if (prompt.trim()) writePromptDraft(prompt);
  }, [prompt]);

  const groups = ["我賣東西", "我提供服務"] as const;

  return (
    <div className="grid gap-5">
      <section>
        <h1 className="text-4xl font-bold">產業靈感庫</h1>
        <p className="mt-3 text-[#4d6280]">想不到怎麼拍，就先選產業，再寫今天要介紹的商品或服務。</p>
      </section>
      {groups.map((group) => (
        <section key={group}>
          <h2 className="mb-3 text-xl font-semibold">{group}</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {INDUSTRIES.filter((item) => item.group === group).map((item) => (
              <button
                key={item.id}
                className={`flex flex-col items-center gap-2 rounded-2xl border px-3 py-4 text-center ${
                  selected?.id === item.id
                    ? "border-[#1f4fbf] bg-[#eaf0ff]"
                    : "border-[#d9e2f2] bg-white"
                }`}
                onClick={() => setSelected(item)}
                type="button"
              >
                <IndustrySpriteIcon id={item.id} size={48} />
                {item.title}
              </button>
            ))}
          </div>
        </section>
      ))}
      {selected ? (
        <section className="rounded-3xl border border-[#d9e2f2] bg-white p-5">
          <h2 className="text-2xl font-semibold">{selected.title}</h2>
          <label className="mt-4 grid gap-1">
            <span>今天要拍的商品或服務</span>
            <input
              className="rounded-2xl border border-[#c9d6ea] px-4 py-3"
              placeholder="例如：草莓蛋糕、到府清潔"
              value={product}
              onChange={(event) => setProduct(event.target.value)}
            />
          </label>
          <pre className="mt-4 whitespace-pre-wrap rounded-2xl bg-[#f4f7fc] p-4 text-sm leading-6">{prompt}</pre>
          <button
            className="mt-4 w-full rounded-2xl bg-[#1f4fbf] px-4 py-3 font-semibold text-white"
            onClick={async () => {
              setCopyError("");
              const ok = await copyText(prompt);
              if (!ok) {
                setCopyError("複製失敗，請長按上方文字手動複製。");
                return;
              }
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1600);
            }}
            type="button"
          >
            {copied ? "已複製" : "複製提示詞"}
          </button>
          {copyError ? <p className="mt-2 text-sm text-[#b42318]">{copyError}</p> : null}
          <div className="mt-3">
            <OpenAppAfterCopy />
          </div>
        </section>
      ) : null}
    </div>
  );
}
