"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";

export function LoginForm() {
  const [studentId, setStudentId] = useState("");
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  return (
    <form
      className="mt-8 grid gap-4 rounded-3xl border border-[#d9e2f2] bg-white p-5"
      onSubmit={async (event) => {
        event.preventDefault();
        setError("");
        setLoading(true);
        const result = await signIn("student", {
          studentId: studentId.trim(),
          pin,
          callbackUrl: "/",
          redirect: false,
        });
        setLoading(false);
        if (result?.error) {
          setError("學號或密碼不對，或此帳號尚未開通。");
          return;
        }
        window.location.href = result?.url ?? "/";
      }}
    >
      <label className="grid gap-1">
        <span className="font-medium">學號</span>
        <input
          className="rounded-2xl border border-[#c9d6ea] px-4 py-3"
          autoComplete="username"
          placeholder="例如：alice2025"
          value={studentId}
          onChange={(event) => setStudentId(event.target.value)}
        />
      </label>
      <label className="grid gap-1">
        <span className="font-medium">密碼</span>
        <input
          className="rounded-2xl border border-[#c9d6ea] px-4 py-3"
          autoComplete="current-password"
          placeholder="管理員給你的密碼"
          type="password"
          value={pin}
          onChange={(event) => setPin(event.target.value)}
        />
      </label>
      <p className="text-sm text-[#4d6280]">登入成功後會記住這台裝置，一般不必每次重打學號與密碼。</p>
      <button
        className="rounded-2xl bg-[#1f4fbf] px-4 py-3 font-semibold text-white disabled:opacity-60"
        disabled={loading}
        type="submit"
      >
        {loading ? "登入中…" : "進入學院"}
      </button>
      {error ? <p className="text-sm text-[#b42318]">{error}</p> : null}
    </form>
  );
}