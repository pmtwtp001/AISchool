"use client";

import { useEffect, useMemo, useState } from "react";
import { writePromptDraft, readPromptDraft } from "@/lib/promptDraft";
import { copyText } from "@/lib/clipboard";
import {
  INDUSTRIES,
  INSPIRATION_TASKS,
  INSPIRATION_TASK_APP_LINKS,
  InspirationTaskId,
  industryPrompt,
  inspirationTaskPrompt,
  COPY_THEN_OPEN_LABEL,
} from "@/lib/content";
import { INDUSTRY_PRODUCT_IDEAS } from "@/lib/inspirationProducts";
import { IndustrySpriteIcon } from "@/components/IndustrySpriteIcon";

function TaskAppLinks({ task }: { task: InspirationTaskId }) {
  const [hint, setHint] = useState("");
  const links = INSPIRATION_TASK_APP_LINKS[task];

  async function openApp(name: string, href: string) {
    const text = readPromptDraft();
    if (text.trim()) {
      await copyText(text);
    }
    window.open(href, "_blank", "noopener,noreferrer");
    setHint(
      text.trim()
        ? `已复制提示词，正在打开 ${name}。`
        : `已打开 ${name}。请先按「复制提示词」。`,
    );
    window.setTimeout(() => setHint(""), 3200);
  }

  return (
    <div>
      <p className="text-sm text-[#4d6280]">{COPY_THEN_OPEN_LABEL}</p>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {links.map((item) => (
          <button
            key={item.name}
            className="rounded-2xl border border-[#b8c9e8] bg-[#eaf0ff] px-2 py-3 text-center text-sm font-medium text-[#1f4fbf]"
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

export function InspirationClient({ contact }: { contact: string }) {
  const [selected, setSelected] = useState<(typeof INDUSTRIES)[number] | null>(null);
  const [product, setProduct] = useState("");
  const [task, setTask] = useState<InspirationTaskId>("image");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");

  const productLabel = product.trim() || "（未填商品或服务）";
  const prompt = useMemo(() => {
    if (!selected) return "";
    return inspirationTaskPrompt(task, selected.title, productLabel, contact);
  }, [contact, productLabel, selected, task]);

  const allInOnePrompt = useMemo(() => {
    if (!selected) return "";
    return industryPrompt(selected.title, productLabel, contact);
  }, [contact, productLabel, selected]);

  useEffect(() => {
    if (prompt.trim()) writePromptDraft(prompt);
  }, [prompt]);

  const groups = ["我卖东西", "我提供服务"] as const;
  const ideas = selected ? INDUSTRY_PRODUCT_IDEAS[selected.id] ?? [] : [];

  function pickIndustry(item: (typeof INDUSTRIES)[number]) {
    setSelected(item);
    setProduct("");
    setTask("image");
  }

  return (
    <div className="grid gap-5">
      <section>
        <h1 className="text-4xl font-bold">产业灵感库</h1>
        <p className="mt-3 text-[#4d6280]">
          想不到怎么拍，就先选产业，再点下面的商品或服务连结。接着选「做图、写脚本、想开场」，复制后打开 App 贴上即可。
        </p>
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
                onClick={() => pickIndustry(item)}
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

          <h3 className="mt-4 text-sm font-semibold text-[#16325c]">点选今天要拍的项目</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {ideas.map((idea) => (
              <button
                key={idea}
                className={`rounded-full border px-3 py-2 text-sm ${
                  product === idea
                    ? "border-[#1f4fbf] bg-[#1f4fbf] text-white"
                    : "border-[#b8c9e8] bg-[#f4f7fc] text-[#1f4fbf]"
                }`}
                onClick={() => setProduct(idea)}
                type="button"
              >
                {idea}
              </button>
            ))}
          </div>

          <label className="mt-4 grid gap-1">
            <span>或自己输入商品、服务名称</span>
            <input
              className="rounded-2xl border border-[#c9d6ea] px-4 py-3"
              placeholder="例如：草莓蛋糕、到府清洁"
              value={product}
              onChange={(event) => setProduct(event.target.value)}
            />
          </label>

          <h3 className="mt-5 text-sm font-semibold text-[#16325c]">要 AI 帮你做什么？</h3>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {INSPIRATION_TASKS.map((item) => (
              <button
                key={item.id}
                className={`flex flex-col rounded-2xl border px-2 py-3 text-center ${
                  task === item.id
                    ? "border-[#1f4fbf] bg-[#eaf0ff]"
                    : "border-[#d9e2f2] bg-white"
                }`}
                onClick={() => setTask(item.id)}
                type="button"
              >
                <span className="font-semibold text-[#16325c]">{item.label}</span>
                <span className="mt-1 text-[10px] leading-snug text-[#4d6280]">{item.summary}</span>
              </button>
            ))}
          </div>

          <pre className="mt-4 whitespace-pre-wrap rounded-2xl bg-[#f4f7fc] p-4 text-sm leading-6">{prompt}</pre>
          <button
            className="mt-4 w-full rounded-2xl bg-[#1f4fbf] px-4 py-3 font-semibold text-white"
            onClick={async () => {
              setCopyError("");
              const ok = await copyText(prompt);
              if (!ok) {
                setCopyError("复制失败，请长按上方文字手动复制。");
                return;
              }
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1600);
            }}
            type="button"
          >
            {copied ? "已复制" : "复制提示词"}
          </button>
          {copyError ? <p className="mt-2 text-sm text-[#b42318]">{copyError}</p> : null}
          <div className="mt-3">
            <TaskAppLinks task={task} />
          </div>
          <details className="mt-4 rounded-2xl border border-[#e2e8f4] bg-[#f8fafc] px-4 py-3">
            <summary className="cursor-pointer text-sm font-medium text-[#4d6280]">一次要开场图 + 口播 + 开场白</summary>
            <pre className="mt-3 whitespace-pre-wrap text-sm leading-6 text-[#16325c]">{allInOnePrompt}</pre>
            <button
              className="mt-3 w-full rounded-2xl border border-[#1f4fbf] px-4 py-2 text-sm font-semibold text-[#1f4fbf]"
              onClick={async () => {
                writePromptDraft(allInOnePrompt);
                await copyText(allInOnePrompt);
              }}
              type="button"
            >
              复制这一条（三项一起）
            </button>
          </details>
        </section>
      ) : null}
    </div>
  );
}