"use client";

import { useState } from "react";
import { Account, MODULE_LABELS, MODULES } from "@/lib/types";

export function AdminPanel({
  initialAccounts,
  sheetEditUrl,
}: {
  initialAccounts: Account[];
  sheetEditUrl: string;
}) {
  const [accounts, setAccounts] = useState(initialAccounts);
  const [message, setMessage] = useState("");

  async function refresh() {
    setMessage("");
    const response = await fetch("/api/admin/accounts");
    const data = (await response.json()) as { accounts?: Account[]; error?: string };
    if (!response.ok) {
      setMessage(data.error ?? "讀取名單失敗");
      return;
    }
    setAccounts(data.accounts ?? []);
    setMessage("已從試算表重新載入（約 1 分鐘內會同步最新修改）。");
  }

  return (
    <div className="mt-6 grid gap-6">
      <div className="rounded-3xl border border-[#d9e2f2] bg-white p-5">
        <p className="text-[#4d6280]">
          學員名單請在 <strong>Google 試算表</strong> 新增或修改欄位，儲存後網站會自動讀取（稍等約 1 分鐘）。
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {sheetEditUrl ? (
            <a
              className="rounded-2xl bg-[#1f4fbf] px-4 py-3 font-semibold text-white"
              href={sheetEditUrl}
              rel="noreferrer"
              target="_blank"
            >
              打開學員試算表
            </a>
          ) : null}
          <button
            className="rounded-2xl border border-[#1f4fbf] px-4 py-3 font-semibold text-[#1f4fbf]"
            onClick={() => void refresh()}
            type="button"
          >
            重新載入名單
          </button>
        </div>
        {message ? <p className="mt-3 text-sm text-[#1f4fbf]">{message}</p> : null}
      </div>
      <div className="grid gap-4">
        {accounts.map((account) => (
          <article key={account.studentId} className="rounded-3xl border border-[#d9e2f2] bg-white p-5">
            <div>
              <h2 className="text-xl font-semibold">{account.name}</h2>
              <p className="text-sm text-[#5b7190]">學號：{account.studentId}</p>
              <p className="mt-1 text-sm">
                {account.role === "admin" ? "管理員" : "學員"} ·{" "}
                {account.status === "active" ? "可登入" : "已停用"}
              </p>
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {MODULES.map((moduleKey) => (
                <div key={moduleKey} className="flex items-center gap-2 rounded-2xl bg-[#f4f7fc] px-3 py-2">
                  <input
                    checked={account.role === "admin" ? true : account.modules[moduleKey]}
                    disabled
                    readOnly
                    type="checkbox"
                  />
                  <span>{MODULE_LABELS[moduleKey]}</span>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}