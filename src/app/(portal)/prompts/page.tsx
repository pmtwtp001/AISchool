import { AkPromptsStyles } from "@/components/AkStyles";
import { Breadcrumb, HubHero } from "@/components/HubPage";
import { PromptsBrowser } from "@/components/PromptsBrowser";
import { loadPromptStyles, loadPrompts } from "@/lib/prompts";

export default async function PromptsIndexPage() {
  const items = await loadPrompts();
  const styles = await loadPromptStyles();

  return (
    <div className="page-view">
      <AkPromptsStyles />
      <div className="wrap hub">
        <Breadcrumb current="提示詞資料庫" />
        <HubHero
          title="提示詞資料庫"
          lead="1088 組圖片生成提示詞與示範圖，涵蓋人像、海報、資訊圖表與教育卡、分鏡廣告、風格場景及電商產品創作。"
        />
        <section className="section">
          {items.length ? (
            <PromptsBrowser items={items} styles={styles} />
          ) : (
            <p>
              尚未匯入提示詞清單。請執行：<code>node scripts/import-from-ak.mjs prompts</code>
            </p>
          )}
        </section>
      </div>
    </div>
  );
}