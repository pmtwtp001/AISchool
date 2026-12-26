"use client";

import { useState } from "react";

export function ChangePasswordForm() {
  const [currentPin, setCurrentPin] = useState("");
  const [newPin, setNewPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [show, setShow] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setMessage("");
    if (newPin !== confirmPin) {
      setError("两次输入的新密码不一致");
      return;
    }
    setSaving(true);
    const response = await fetch("/api/profile/password", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currentPin, newPin }),
    });
    const data = (await response.json()) as { ok?: boolean; error?: string; sheetSynced?: boolean };
    setSaving(false);
    if (!response.ok) {
      setError(data.error ?? "更新失败");
      return;
    }
    setCurrentPin("");
    setNewPin("");
    setConfirmPin("");
    setMessage("密码已更新，下次登录请使用新密码。");
  }

  return (
    <form className="grid gap-4 rounded-3xl border border-[#d9e2f2] bg-white p-5" onSubmit={(e) => void onSubmit(e)}>
      <label className="grid gap-1">
        <span>目前密码</span>
        <input
          autoComplete="current-password"
          className="rounded-2xl border border-[#c9d6ea] px-4 py-3"
          onChange={(e) => setCurrentPin(e.target.value)}
          required
          type={show ? "text" : "password"}
          value={currentPin}
        />
      </label>
      <label className="grid gap-1">
        <span>新密码</span>
        <input
          autoComplete="new-password"
          className="rounded-2xl border border-[#c9d6ea] px-4 py-3"
          minLength={4}
          onChange={(e) => setNewPin(e.target.value)}
          required
          type={show ? "text" : "password"}
          value={newPin}
        />
      </label>
      <label className="grid gap-1">
        <span>再输入一次新密码</span>
        <input
          autoComplete="new-password"
          className="rounded-2xl border border-[#c9d6ea] px-4 py-3"
          minLength={4}
          onChange={(e) => setConfirmPin(e.target.value)}
          required
          type={show ? "text" : "password"}
          value={confirmPin}
        />
      </label>
      <button
        className="justify-self-start text-sm font-medium text-[#1f4fbf]"
        onClick={() => setShow((v) => !v)}
        type="button"
      >
        {show ? "隐藏密码" : "显示密码"}
      </button>
      <button
        className="rounded-2xl bg-[#1f4fbf] px-4 py-3 font-semibold text-white disabled:opacity-60"
        disabled={saving}
        type="submit"
      >
        {saving ? "保存中…" : "更新密码"}
      </button>
      {error ? <p className="text-sm text-[#b42318]">{error}</p> : null}
      {message ? <p className="text-sm text-[#1f4fbf]">{message}</p> : null}
    </form>
  );
}