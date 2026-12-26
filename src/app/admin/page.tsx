import Link from "next/link";
import { LogoutButton } from "@/components/LogoutButton";
import { rosterEditUrl } from "@/lib/roster";
import { requireAdmin } from "@/lib/session";
import { listAccounts } from "@/lib/store";
import { AdminPanel } from "./AdminPanel";

export default async function AdminPage() {
  const admin = await requireAdmin();
  const accounts = await listAccounts();
  const sheetEditUrl = rosterEditUrl();

  return (
    <div className="min-h-screen">
      <header className="border-b border-[#d9e2f2] bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <div>
            <p className="text-lg font-bold">Jordan 后台</p>
            <p className="text-sm text-[#5b7190]">学号：{admin.studentId}</p>
          </div>
          <div className="flex items-center gap-3">
            <Link className="text-sm text-[#1f4fbf]" href="/student">
              看学员页
            </Link>
            <LogoutButton />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-5 py-6">
        <h1 className="text-3xl font-bold">学员权限</h1>
        <p className="mt-2 text-[#4d6280]">
          可在下方直接新增学员；也可用 Google 试算表维护学号、密码与五个模块开关（含 VIP）。
        </p>
        <AdminPanel initialAccounts={accounts} sheetEditUrl={sheetEditUrl} />
      </main>
    </div>
  );
}