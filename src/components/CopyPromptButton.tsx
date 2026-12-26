"use client";

import { useState } from "react";

export function CopyPromptButton({ text }: { text: string }) {
  const [hint, setHint] = useState("");

  async function copy() {
    if (!text.trim()) {
      setHint("此筆尚無提示詞內文，請重新執行匯入腳本。");
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      setHint("已複製提示詞");
    } catch {
      setHint("複製失敗，請長按下方文字手動複製。");
    }
    window.setTimeout(() => setHint(""), 3200);
  }

  return (
    <div className="section">
      <button className="button primary" type="button" onClick={() => void copy()}>
        一鍵複製提示詞
      </button>
      {hint ? <p className="text-sm">{hint}</p> : null}
    </div>
  );
}