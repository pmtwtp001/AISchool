"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";

export function LoginForm() {
  const [studentId, setStudentId] = useState("");
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPin, setShowPin] = useState(false);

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
          callbackUrl: "/student",
          redirect: false,
        });
        setLoading(false);
        if (result?.error) {
          setError("学号或密码不对，或此账号尚未开通。");
          return;
        }
        // 登录一律进学员/后台首页，不沿用可能指向 /ai 的 callback
        window.location.href = "/";
      }}
    >
      <label className="grid gap-1">
        <span className="font-medium">学号</span>
        <input
          className="rounded-2xl border border-[#c9d6ea] px-4 py-3"
          autoComplete="username"
          placeholder="请输入学号"
          value={studentId}
          onChange={(event) => setStudentId(event.target.value)}
        />
      </label>
      <label className="grid gap-1">
        <span className="font-medium">密码</span>
        <div className="relative">
          <input
            className="w-full rounded-2xl border border-[#c9d6ea] px-4 py-3 pr-24"
            autoComplete="current-password"
            placeholder="管理员给你的密码"
            type={showPin ? "text" : "password"}
            value={pin}
            onChange={(event) => setPin(event.target.value)}
          />
          <button
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-sm font-medium text-[#1f4fbf] hover:bg-[#eef3fc]"
            type="button"
            aria-pressed={showPin}
            onClick={() => setShowPin((visible) => !visible)}
          >
            {showPin ? "隐藏" : "显示"}
          </button>
        </div>
      </label>
      <p className="text-sm text-[#4d6280]">登录成功后会记住这台设备，一般不必每次重打学号与密码。</p>
      <button
        className="rounded-2xl bg-[#1f4fbf] px-4 py-3 font-semibold text-white disabled:opacity-60"
        disabled={loading}
        type="submit"
      >
        {loading ? "登录中…" : "进入学院"}
      </button>
      {error ? <p className="text-sm text-[#b42318]">{error}</p> : null}
    </form>
  );
}