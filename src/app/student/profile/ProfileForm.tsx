"use client";

import { useEffect, useState } from "react";
import { readFontSizePreference, writeFontSizePreference } from "@/lib/fontSizePreference";
import { FontSize, StudentProfile } from "@/lib/types";

export function ProfileForm({
  initial,
  studentId,
}: {
  initial: StudentProfile;
  studentId: string;
}) {
  const [form, setForm] = useState(initial);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setForm((current) => ({
      ...current,
      fontSize: readFontSizePreference(current.fontSize),
    }));
  }, []);

  async function save(next = form) {
    const response = await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(next),
    });
    if (!response.ok) {
      setMessage("儲存失敗，請再試一次。");
      return;
    }
    setMessage("已儲存。");
  }

  return (
    <form
      className="grid gap-4 rounded-3xl border border-[#d9e2f2] bg-white p-5"
      onSubmit={async (event) => {
        event.preventDefault();
        await save();
      }}
    >
      <p className="text-sm text-[#5b7190]">學號：{studentId}</p>
      <label className="grid gap-1">
        <span>你的名字或店名</span>
        <input
          className="rounded-2xl border border-[#c9d6ea] px-4 py-3"
          placeholder="例如：小安饅頭店"
          value={form.displayName}
          onChange={(event) => setForm({ ...form, displayName: event.target.value })}
        />
      </label>
      <label className="grid gap-1">
        <span>LINE ID</span>
        <input
          className="rounded-2xl border border-[#c9d6ea] px-4 py-3"
          placeholder="例如：jordan168"
          value={form.lineId}
          onChange={(event) => setForm({ ...form, lineId: event.target.value })}
        />
      </label>
      <label className="grid gap-1">
        <span>聯絡電話</span>
        <input
          className="rounded-2xl border border-[#c9d6ea] px-4 py-3"
          placeholder="LINE ID 和電話填一個就可以"
          value={form.phone}
          onChange={(event) => setForm({ ...form, phone: event.target.value })}
        />
      </label>
      <fieldset className="grid gap-2">
        <legend>字要多大？</legend>
        <div className="grid grid-cols-3 gap-2">
          {(
            [
              ["standard", "標準"],
              ["large", "大"],
              ["xlarge", "特大"],
            ] as Array<[FontSize, string]>
          ).map(([value, label]) => (
            <button
              key={value}
              className={`rounded-2xl px-3 py-3 ${
                form.fontSize === value ? "bg-[#1f4fbf] text-white" : "bg-[#eef3fb]"
              }`}
              onClick={() => {
                const next = { ...form, fontSize: value };
                setForm(next);
                writeFontSizePreference(value);
                void save(next);
              }}
              type="button"
            >
              {label}
            </button>
          ))}
        </div>
      </fieldset>
      <button className="rounded-2xl bg-[#1f4fbf] px-4 py-3 font-semibold text-white" type="submit">
        儲存資料
      </button>
      {message ? <p className="text-sm text-[#1f4fbf]">{message}</p> : null}
    </form>
  );
}
