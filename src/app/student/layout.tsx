import Link from "next/link";
import { requireAccount } from "@/lib/session";
import { ModuleKey } from "@/lib/types";
import { LogoutButton } from "@/components/LogoutButton";
import { EmbedChrome } from "@/components/EmbedChrome";
import { FontSizeDocument } from "@/components/FontSizeDocument";
import { StudentBottomNav } from "@/components/StudentBottomNav";
import { getVipPortalUrl } from "@/lib/vipPortal";

export default async function StudentLayout({ children }: { children: React.ReactNode }) {
  const account = await requireAccount();

  const allowed = {
    home: account.role === "admin" || account.modules.home,
    inspiration: account.role === "admin" || account.modules.inspiration,
    toolbox: account.role === "admin" || account.modules.toolbox,
    vip: account.role === "admin" || account.modules.vip,
    profile: account.role === "admin" || account.modules.profile,
  } satisfies Record<ModuleKey, boolean>;

  return (
    <div className="min-h-screen bg-[#eef2fb] pb-28">
      <FontSizeDocument fontSize={account.profile.fontSize} />
      <div className="mx-auto max-w-lg border-x border-[#d9e2f2] bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-[#d9e2f2] px-4 py-2 text-sm text-[#5b7190]">
          <span>Jordan AI 学院｜提示词小卡</span>
          <div className="flex items-center gap-2">
            {account.role === "admin" ? (
              <Link className="text-[#1f4fbf]" href="/admin">
                后台
              </Link>
            ) : null}
            <LogoutButton />
          </div>
        </div>
        <EmbedChrome fontSize={account.profile.fontSize} />
        <main className="px-4 py-4">{children}</main>
      </div>
      <StudentBottomNav allowed={allowed} vipPortalUrl={getVipPortalUrl()} />
    </div>
  );
}