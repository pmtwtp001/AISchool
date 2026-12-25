"use client";

import { useCallback, useEffect, useState } from "react";
import { copyText } from "@/lib/clipboard";
import { HOME_CARDS, PromptCard, getHomeCard } from "@/lib/content";
import { PromptBuilder } from "@/components/PromptBuilder";
import { VideoFlowWizard } from "@/components/VideoFlowWizard";
import { OpenAppAfterCopy } from "@/components/AppOpenLinks";
import { IndustrySpriteIcon } from "@/components/IndustrySpriteIcon";

const DRAFT_KEY = "jordan-studio:prompt-draft";
const PRACTICE_TEXT = "這是一段練習用文字。請在 AI 工具裡長按貼上，確認有貼上再刪掉也可以。";

export function HomeClient() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [practiceHint, setPracticeHint] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) setDraft(saved);
    } catch {
      /* ignore */
    }
  }, []);

  const active = activeId ? getHomeCard(activeId) : null;

  const saveDraft = useCallback((text: string) => {
    setDraft(text);
    try {
      if (text.trim()) localStorage.setItem(DRAFT_KEY, text);
      else localStorage.removeItem(DRAFT_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  async function practicePaste() {
    const ok = await copyText(PRACTICE_TEXT);
    setPracticeHint(ok ? "已複製練習文字，請打開 Muse 或 Google Flow 試著貼上。" : "複製失敗，請長按選取後手動複製。");
  }

  if (active) {
    return (
      <div className="grid gap-4">
        <nav className="flex flex-wrap gap-2">
          <button
            className="rounded-full border border-[#c9d6ea] px-4 py-2 text-sm"
            onClick={() => setActiveId(null)}
            type="button"
          >
            ← 上一步
          </button>
          <button
            className="rounded-full border border-[#c9d6ea] px-4 py-2 text-sm"
            onClick={() => setActiveId(null)}
            type="button"
          >
            🏠 首頁
          </button>
        </nav>
        {active.hubSection === "video" ? (
          <VideoFlowWizard card={active} onBack={() => setActiveId(null)} onPromptChange={saveDraft} />
        ) : (
          <PromptBuilder card={active} onPromptChange={saveDraft} />
        )}
      </div>
    );
  }

  return (
    <>
      {practiceHint ? <p className="mb-2 text-sm text-[#1f4fbf]">{practiceHint}</p> : null}
      <HomeHub
        hasDraft={Boolean(draft.trim())}
        onPick={setActiveId}
        onPracticePaste={practicePaste}
        onResume={() => setActiveId("video-10")}
      />
    </>
  );
}

function HomeHub({
  onPick,
  onPracticePaste,
  onResume,
  hasDraft,
}: {
  onPick: (id: string) => void;
  onPracticePaste: () => void;
  onResume: () => void;
  hasDraft: boolean;
}) {
  const videoCards = HOME_CARDS.filter((c) => c.hubSection === "video");
  const imageCards = HOME_CARDS.filter((c) => c.hubSection === "image");

  return (
    <div className="grid gap-6">
      <section className="overflow-hidden rounded-3xl bg-[#050f2a] px-4 py-5 text-white">
        <h1 className="text-3xl font-bold leading-tight">
          用你的照片，
          <br />
          做自己的影片
        </h1>
        <p className="mt-3 text-sm text-[#c5d4f5]">
          點一點、填兩格，
          <br />
          貼到 App 就做好。
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt=""
          className="mx-auto mt-4 max-h-48 w-auto rounded-2xl shadow-lg"
          src="/assets/original/raw/b57b6e3d-29e4-4325-a4af-cdc70e1d5ef1.webp"
        />
        <button
          className="mt-5 w-full rounded-2xl border border-white/80 bg-transparent px-4 py-3 font-semibold text-white"
          onClick={onPracticePaste}
          type="button"
        >
          第一次用？先練習貼上
        </button>
        <p className="mt-4 text-center text-sm text-[#7aa3ff]">往下滑，還有 ⌵</p>
      </section>

      <Section title="製作影片" cards={videoCards} onPick={onPick} />
      <Section title="製作圖片" cards={imageCards} onPick={onPick} />

      <OpenAppAfterCopy />

      {hasDraft ? (
        <button
          className="w-full rounded-2xl border border-[#d9e2f2] bg-[#f4f7fc] px-4 py-3 text-[#16325c]"
          onClick={onResume}
          type="button"
        >
          做到一半不見了？貼回來接著做
        </button>
      ) : null}

      <p className="text-sm leading-6 text-[#5b7190]">
        畫面是示意圖。本站只幫你準備文字，不會收你的照片，也不會替你付款。AI 會出錯，傳出去前請再看一次。
      </p>
    </div>
  );
}

function Section({
  title,
  cards,
  onPick,
}: {
  title: string;
  cards: PromptCard[];
  onPick: (id: string) => void;
}) {
  return (
    <section>
      <h2 className="mb-3 text-xl font-semibold text-[#16325c]">{title}</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {cards.map((card) => (
          <button
            key={card.id}
            className={`rounded-3xl border p-4 text-left shadow-sm ${
              card.hubFeatured
                ? "border-[#1f4fbf] bg-[#1f4fbf] text-white"
                : "border-[#d9e2f2] bg-white text-[#16325c]"
            }`}
            onClick={() => onPick(card.id)}
            type="button"
          >
            {card.hubThumb ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                alt=""
                className="mb-3 h-20 w-full rounded-2xl object-cover object-top"
                src={card.hubThumb}
              />
            ) : card.hubSpriteIndustryId ? (
              <div className="mb-3 flex h-20 items-center justify-center rounded-2xl bg-[#f4f7fc]">
                <IndustrySpriteIcon id={card.hubSpriteIndustryId} size={72} />
              </div>
            ) : null}
            <p className="text-xl font-semibold">{card.title}</p>
            <p className={`mt-1 text-sm ${card.hubFeatured ? "text-blue-100" : "text-[#4d6280]"}`}>
              {card.summary}
            </p>
            {card.hubCta ? (
              <span className="mt-3 inline-block rounded-full bg-white px-4 py-1 text-sm font-semibold text-[#1f4fbf]">
                {card.hubCta}
              </span>
            ) : null}
          </button>
        ))}
      </div>
    </section>
  );
}