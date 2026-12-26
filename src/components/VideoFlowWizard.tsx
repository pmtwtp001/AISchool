"use client";

import { useEffect, useMemo, useState } from "react";
import { copyText } from "@/lib/clipboard";
import { INDUSTRIES, PromptCard, fillTemplate } from "@/lib/content";
import { IndustrySpriteIcon } from "@/components/IndustrySpriteIcon";
import { OpenAppAfterCopy } from "@/components/AppOpenLinks";

const HOST_ROW = {
  id: "host",
  title: "Jordan",
  summary: "课程主办单位，产品图和场景图都有",
};

type WizardProps = {
  card: PromptCard;
  onBack: () => void;
  onPromptChange?: (text: string) => void;
};

export function VideoFlowWizard({ card, onBack, onPromptChange }: WizardProps) {
  const [step, setStep] = useState(0);
  const [industryId, setIndustryId] = useState<string | null>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  const industry = INDUSTRIES.find((i) => i.id === industryId);
  const steps = 4;
  const prompt = useMemo(() => fillTemplate(card.template, values), [card.template, values]);

  useEffect(() => {
    onPromptChange?.(prompt);
  }, [onPromptChange, prompt]);

  async function copyPrompt() {
    const ok = await copyText(prompt);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    }
  }

  return (
    <div className="grid gap-4">
      <nav className="flex flex-wrap gap-2">
        <button
          className="rounded-full border border-[#c9d6ea] px-4 py-2 text-sm"
          onClick={() => (step > 0 ? setStep(step - 1) : onBack())}
          type="button"
        >
          ← 上一步
        </button>
        <button className="rounded-full border border-[#c9d6ea] px-4 py-2 text-sm" onClick={onBack} type="button">
          🏠 首页
        </button>
      </nav>

      <div className="rounded-2xl bg-[#eaf0ff] px-4 py-2">
        <p className="font-semibold text-[#16325c]">{card.title}</p>
        <p className="text-sm text-[#4d6280]">
          第 {step + 1} 步，共 {steps} 步
        </p>
        <div className="mt-2 grid grid-cols-4 gap-1">
          {Array.from({ length: steps }).map((_, i) => (
            <div key={i} className={`h-1.5 rounded-full ${i <= step ? "bg-[#1f4fbf]" : "bg-[#c9d6ea]"}`} />
          ))}
        </div>
      </div>

      {step === 0 ? (
        <section>
          <h2 className="text-2xl font-bold text-[#16325c]">选产业</h2>
          <p className="mt-1 text-[#4d6280]">点最接近的一个，就会到下一步。</p>
          <button
            className="mt-4 flex w-full items-center justify-between rounded-2xl border border-[#d9e2f2] bg-white p-4 text-left shadow-sm"
            onClick={() => {
              setIndustryId("host");
              setStep(1);
            }}
            type="button"
          >
            <span>
              <span className="block font-semibold">{HOST_ROW.title}</span>
              <span className="text-sm text-[#4d6280]">{HOST_ROW.summary}</span>
            </span>
            <span className="text-[#1f4fbf]">›</span>
          </button>
          <h3 className="mb-2 mt-6 text-lg font-semibold">我卖东西</h3>
          <div className="grid grid-cols-3 gap-3">
            {INDUSTRIES.filter((i) => i.group === "我卖东西").map((item) => (
              <button
                key={item.id}
                className="flex flex-col items-center gap-1 rounded-2xl border border-[#d9e2f2] bg-white p-2 text-center text-sm"
                onClick={() => {
                  setIndustryId(item.id);
                  setStep(1);
                }}
                type="button"
              >
                <IndustrySpriteIcon id={item.id} />
                {item.title}
              </button>
            ))}
          </div>
          <p className="mt-4 text-center text-sm text-[#1f4fbf]">往下滑，还有 ⌵</p>
          <h3 className="mb-2 mt-4 text-lg font-semibold">我提供服务</h3>
          <div className="grid grid-cols-3 gap-3">
            {INDUSTRIES.filter((i) => i.group === "我提供服务").map((item) => (
              <button
                key={item.id}
                className="flex flex-col items-center gap-1 rounded-2xl border border-[#d9e2f2] bg-white p-2 text-center text-sm"
                onClick={() => {
                  setIndustryId(item.id);
                  setStep(1);
                }}
                type="button"
              >
                <IndustrySpriteIcon id={item.id} />
                {item.title}
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {step === 1 ? (
        <section>
          <h2 className="text-2xl font-bold">你选了：{industry?.title ?? HOST_ROW.title}</h2>
          <p className="mt-1 text-[#4d6280]">下一步，填两格就好。</p>
          <button className="mt-4 w-full rounded-2xl bg-[#1f4fbf] py-3 font-semibold text-white" onClick={() => setStep(2)} type="button">
            继续
          </button>
        </section>
      ) : null}

      {step === 2 ? (
        <section className="rounded-3xl border border-[#d9e2f2] bg-white p-5">
          <h2 className="text-xl font-semibold">{card.title}</h2>
          <div className="mt-4 grid gap-3">
            {card.fields.map((field) => (
              <label key={field.key} className="grid gap-1">
                <span className="font-medium">{field.label}</span>
                <input
                  className="rounded-2xl border border-[#c9d6ea] px-4 py-3"
                  placeholder={field.placeholder}
                  value={values[field.key] ?? ""}
                  onChange={(e) => setValues((c) => ({ ...c, [field.key]: e.target.value }))}
                />
              </label>
            ))}
          </div>
          <button className="mt-4 w-full rounded-2xl bg-[#1f4fbf] py-3 font-semibold text-white" onClick={() => setStep(3)} type="button">
            下一步
          </button>
        </section>
      ) : null}

      {step === 3 ? (
        <section className="rounded-3xl border border-[#d9e2f2] bg-white p-5">
          <pre className="whitespace-pre-wrap rounded-2xl bg-[#f4f7fc] p-4 text-sm leading-6">{prompt}</pre>
          <button className="mt-4 w-full rounded-2xl bg-[#1f4fbf] py-3 font-semibold text-white" onClick={copyPrompt} type="button">
            {copied ? "已复制" : "复制提示词"}
          </button>
          <div className="mt-4">
            <OpenAppAfterCopy />
          </div>
          <p className="mt-4 text-xs text-[#5b7190]">示意图，实际画面由 AI 制作</p>
        </section>
      ) : null}
    </div>
  );
}
