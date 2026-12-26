import Link from "next/link";
import { rebrandText, SITE } from "@/lib/brand";

/** minimal：VIP 暂只开提示词库，隐藏学院首页/漫画/工具箱导览 */
export function SiteHeader({ minimal }: { minimal?: boolean }) {
  return (
    <header className="header">
      <Link
        className="brand-lockup"
        aria-label={minimal ? "提示词资料库" : `${SITE.name} 首頁`}
        href={minimal ? "/prompts/" : "/ai/"}
      >
        <strong>{minimal ? "提示词资料库" : SITE.name}</strong>
      </Link>
      {minimal ? (
        <div className="header-actions portal-back-student">
          <Link className="text-link" href="/student">
            返回学员
          </Link>
        </div>
      ) : (
        <>
          <nav className="desktop-nav" aria-label="桌面版主要導覽">
            <Link href="/ai/">{SITE.name}</Link>
            <Link href="/learn/">漫畫學 AI</Link>
            <Link href="/ai/toolbox/">工具箱</Link>
            <Link href="/prompts/">提示詞</Link>
          </nav>
          <div className="header-actions">
            <Link className="icon-button" aria-label="搜尋知識庫" href="/learn/#search">
              搜尋
            </Link>
          </div>
        </>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <p className="footer-note">
        {rebrandText(
          "金融分類內容僅供一般教育用途，不提供保證收益或個別投資建議。© 2026 CS AI STUDIO. All Rights Reserved.",
        )}
      </p>
    </footer>
  );
}

export function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="主要導覽">
      <Link href="/ai/">首頁</Link>
      <Link href="/learn/">漫畫</Link>
      <Link href="/ai/toolbox/">工具箱</Link>
      <Link href="/prompts/">提示詞</Link>
    </nav>
  );
}