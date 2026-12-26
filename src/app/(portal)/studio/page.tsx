import Link from "next/link";
import { Breadcrumb, HubHero } from "@/components/HubPage";

export default function StudioPage() {
  return (
    <div className="page-view">
      <div className="wrap hub">
        <Breadcrumb current="CS AI Studio" />
        <HubHero
          title="CS AI Studio｜AI 创意与自动化外包"
          lead="企業與品牌委託製作：AI 行銷影片製作（首波主力）、AI 行銷企劃、網站開發與自動化整合。"
        />
        <section className="section">
          <p>此頁對齊原站 Studio 外包入口；之後可接上表單與作品集。</p>
          <p>
            暫時預覽原站內容：
            <Link href="https://ak-wealth-global.vercel.app/ecosystem/ai-studio/" rel="noreferrer" target="_blank">
              開啟參考頁
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
}