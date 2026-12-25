import { PromptBuilder } from "@/components/PromptBuilder";
import { TOOLBOX_CARDS } from "@/lib/content";
import { requireModule } from "@/lib/session";

export default async function ToolboxPage() {
  await requireModule("toolbox");
  return (
    <div className="grid gap-5">
      <section>
        <h1 className="text-4xl font-bold">生活百寶箱</h1>
        <p className="mt-3 text-[#4d6280]">選一類，填幾個字，貼給 AI 就會幫你做好。</p>
      </section>
      {TOOLBOX_CARDS.map((card) => (
        <PromptBuilder key={card.id} card={card} />
      ))}
    </div>
  );
}
