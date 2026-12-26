"use client";

import { useState } from "react";
import { Account, DEFAULT_STUDENT_PIN, MODULE_LABELS, MODULES, ModuleKey } from "@/lib/types";

export function AdminPanel({
  initialAccounts,
  sheetEditUrl,
}: {
  initialAccounts: Account[];
  sheetEditUrl: string;
}) {
  const [accounts, setAccounts] = useState(initialAccounts);
  const [message, setMessage] = useState("");
  const [newStudentId, setNewStudentId] = useState("");
  const [newName, setNewName] = useState("");
  const [creating, setCreating] = useState(false);

  async function refresh() {
    setMessage("");
    const response = await fetch("/api/admin/accounts");
    const data = (await response.json()) as { accounts?: Account[]; error?: string };
    if (!response.ok) {
      setMessage(data.error ?? "读取名单失败");
      return;
    }
    setAccounts(data.accounts ?? []);
    setMessage("已从试算表重新载入（约 1 分钟内会同步最新修改）。");
  }

  async function createAccount(event: React.FormEvent) {
    event.preventDefault();
    setCreating(true);
    setMessage("");
    const response = await fetch("/api/admin/accounts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        studentId: newStudentId,
        name: newName,
      }),
    });
    const data = (await response.json()) as {
      accounts?: Account[];
      account?: Account;
      sheetSynced?: boolean;
      error?: string;
    };
    setCreating(false);
    if (!response.ok) {
      setMessage(data.error ?? "新增失败");
      return;
    }
    setNewStudentId("");
    setNewName("");
    const sheetNote = data.sheetSynced
      ? " 已写入 Google 试算表；若列表暂未出现，约 1 分钟内点「重新载入」同步 CSV。"
      : " 已写入本机名单。";
    setMessage(`已新增学员，初始密码为 ${DEFAULT_STUDENT_PIN}。${sheetNote}`);
    if (data.account) {
      setAccounts((prev) => {
        if (prev.some((a) => a.studentId === data.account!.studentId)) {
          return prev;
        }
        return [...prev, data.account!].sort((a, b) => a.studentId.localeCompare(b.studentId));
      });
    } else {
      const list = await fetch("/api/admin/accounts");
      const listData = (await list.json()) as { accounts?: Account[] };
      if (list.ok) setAccounts(listData.accounts ?? []);
    }
  }

  return (
    <div className="mt-6 grid gap-6">
      <form
        className="rounded-3xl border border-[#d9e2f2] bg-white p-5"
        onSubmit={(event) => void createAccount(event)}
      >
        <h2 className="text-xl font-semibold">新增学员账号</h2>
        <p className="mt-2 text-sm text-[#4d6280]">
          填学号与姓名即可开通；初始密码为 <strong>{DEFAULT_STUDENT_PIN}</strong>。使用 Google
          试算表时，须已部署 <strong>Webhook</strong>（含新增学员）才会写入试算表。开通 VIP（试算表
          vip=yes）后，学员底部「VIP」会进入 <strong>/prompts/</strong> 提示词资料库。
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1 text-sm">
            <span>学号（小写英文、数字）</span>
            <input
              className="rounded-2xl border border-[#c9d6ea] px-4 py-3"
              onChange={(event) => setNewStudentId(event.target.value)}
              placeholder="例如：zhang001"
              required
              value={newStudentId}
            />
          </label>
          <label className="grid gap-1 text-sm">
            <span>姓名或店名</span>
            <input
              className="rounded-2xl border border-[#c9d6ea] px-4 py-3"
              onChange={(event) => setNewName(event.target.value)}
              placeholder="显示在后台与学员页"
              required
              value={newName}
            />
          </label>
        </div>
        <button
          className="mt-4 rounded-2xl bg-[#1f4fbf] px-5 py-3 font-semibold text-white disabled:opacity-60"
          disabled={creating}
          type="submit"
        >
          {creating ? "新增中…" : "新增账号"}
        </button>
      </form>

      <div className="rounded-3xl border border-[#d9e2f2] bg-white p-5">
        <p className="text-[#4d6280]">
          也可在 <strong>Google 试算表</strong> 维护学号、密码与模块开关（含 <strong>vip</strong> 列 yes/no）；线上若无法写入服务器，请同步到试算表。
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {sheetEditUrl ? (
            <a
              className="rounded-2xl bg-[#1f4fbf] px-4 py-3 font-semibold text-white"
              href={sheetEditUrl}
              rel="noreferrer"
              target="_blank"
            >
              打开学员试算表
            </a>
          ) : null}
          <button
            className="rounded-2xl border border-[#1f4fbf] px-4 py-3 font-semibold text-[#1f4fbf]"
            onClick={() => void refresh()}
            type="button"
          >
            重新载入名单
          </button>
        </div>
      </div>

      {message ? <p className="text-sm text-[#1f4fbf]">{message}</p> : null}

      <div className="grid gap-4">
        {accounts.map((account) => (
          <article key={account.studentId} className="rounded-3xl border border-[#d9e2f2] bg-white p-5">
            <div>
              <h2 className="text-xl font-semibold">{account.name}</h2>
              <p className="text-sm text-[#5b7190]">学号：{account.studentId}</p>
              <p className="mt-1 text-sm">
                {account.role === "admin" ? "管理员" : "学员"} ·{" "}
                {account.status === "active" ? "可登录" : "已停用"}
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
                  <span>{MODULE_LABELS[moduleKey as ModuleKey]}</span>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}