import Link from "next/link";
import { requireModule } from "@/lib/session";
import { getVipPortalUrl } from "@/lib/vipPortal";

export default async function VipPage() {
  await requireModule("vip");
  const portalUrl = getVipPortalUrl();

  return (
    <div className="grid gap-5">
      <section>
        <h1 className="text-4xl font-bold">VIP 学院</h1>
        <p className="mt-3 leading-7 text-[#4d6280]">
          这里可以进入 Jordan AI 公开学院：提示词库、学习漫画、工具箱等完整内容。
        </p>
      </section>
      {portalUrl ? (
        <a
          className="rounded-2xl bg-[#1f4fbf] px-5 py-4 text-center text-lg font-semibold text-white"
          href={portalUrl}
          rel="noopener noreferrer"
        >
          进入 VIP 学院网页
        </a>
      ) : (
        <div className="rounded-2xl border border-[#d9e2f2] bg-[#f4f7fc] p-4 text-sm text-[#4d6280]">
          管理员尚未设定 VIP 网页网址（<code className="text-xs">NEXT_PUBLIC_VIP_PORTAL_URL</code>
          ）。设定并重新部署后即可从此进入。
        </div>
      )}
      <p className="text-sm text-[#5b7190]">
        <Link className="text-[#1f4fbf]" href="/student">
          返回首页
        </Link>
      </p>
    </div>
  );
}