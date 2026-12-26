import type { Metadata } from "next";
import { AkStyles } from "@/components/AkStyles";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { SITE, rebrandText } from "@/lib/brand";
import { requireModule } from "@/lib/session";
import "./portal-globals.css";

export const metadata: Metadata = {
  title: SITE.name,
  description: rebrandText(
    "CS AI 学院：用「CS · 漫画学 AI」看懂观念，再到工具箱使用提示词数据库与 AI 工具推荐动手实作。",
  ),
};

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  await requireModule("vip");

  return (
    <div className="portal-shell">
      <AkStyles />
      <a href="#portal-main" className="skip-link">
        跳到主要内容
      </a>
      <SiteHeader minimal />
      <main id="portal-main">{children}</main>
      <SiteFooter />
    </div>
  );
}