import Link from "next/link";
import { AkResourcesStyles } from "@/components/AkStyles";
import { Breadcrumb, HubHero } from "@/components/HubPage";
import { rebrandText } from "@/lib/brand";

export default function ToolsResourcesPage() {
  return (
    <div className="page-view">
      <AkResourcesStyles />
      <div className="wrap hub">
        <Breadcrumb current="AI 工具推薦" />
        <HubHero
          title={rebrandText("CS AI 工具推荐")}
          lead="依任務挑選 AI 工具，附計價比較與安全提醒。內容對齊原站工具推薦頁（已去除 Alice 品牌字樣）。"
        />
        <section className="section">
          <p>
            完整互動版可先參考原站排版（文字已可在本站上逐步搬運）：
            <Link href="https://ak-wealth-global.vercel.app/resources/alice/" rel="noreferrer" target="_blank">
              開啟參考頁
            </Link>
          </p>
          <p>
            <Link className="button primary" href="/ai/toolbox/">
              回到工具箱
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
}