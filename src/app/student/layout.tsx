import Link from "next/link";
import { requireAccount } from "@/lib/session";
import { MODULE_LABELS, ModuleKey } from "@/lib/types";
import { LogoutButton } from "@/components/LogoutButton";
import { EmbedChrome } from "@/components/EmbedChrome";
import { StudentBottomNav } from "@/components/StudentBottomNav";

export default async function StudentLayout({ children }: { children: React.ReactNode }) {
  const account = await requireAccount();
  const fontClass =
    account.profile.fontSize === "large"
      ? "font-large"
      : account.profile.fontSize === "xlarge"
        ? "font-xlarge"
        : "";

  const allowed = {
    home: account.role === "admin" || account.modules.home,
    inspiration: account.role === "admin" || account.modules.inspiration,
    toolbox: account.role === "admin" || account.modules.toolbox,
    profile: account.role === "admin" || account.modules.profile,
  } satisfies Record<ModuleKey, boolean>;

  return (
    <div className={`min-h-screen bg-[#eef2fb] pb-28 ${fontClass}`}>
      <div className="mx-auto max-w-lg border-x border-[#d9e2f2] bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-[#d9e2f2] px-4 py-2 text-xs text-[#5b7190]">
          <span>Jordan AI 學院｜提示詞小卡</span>
          <div className="flex items-center gap-2">
            {account.role === "admin" ? (
              <Link className="text-[#1f4fbf]" href="/admin">
                後台
              </Link>
            ) : null}
            <LogoutButton />
          </div>
        </div>
        <EmbedChrome fontSize={account.profile.fontSize} />
        <main className="px-4 py-4">{children}</main>
      </div>
      <StudentBottomNav allowed={allowed} />
    </div>
  );
}