import { Breadcrumb, HubCardList, HubHero } from "@/components/HubPage";
import { TOOLBOX_CARDS } from "@/lib/hub";
import { SITE, rebrandText } from "@/lib/brand";

export default function ToolboxHubPage() {
  return (
    <div className="page-view">
      <div className="wrap hub">
        <Breadcrumb current="工具箱" />
        <HubHero
          title={`${SITE.name}工具箱`}
          lead={rebrandText(
            "學完漫畫，接著用工具把想法做出來：先挑一組提示詞，再選一個適合任務的 AI 工具；若需要專人代製，可前往 CS AI Studio。",
          )}
        />
        <h2 className="hub-step">
          {SITE.name}工具箱的 <strong>3</strong> 個入口
        </h2>
        <HubCardList cards={TOOLBOX_CARDS} />
      </div>
    </div>
  );
}