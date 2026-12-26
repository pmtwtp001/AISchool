import { StudentHeaderControls } from "@/components/StudentHeaderControls";
import { FontSize } from "@/lib/types";

/** 学员页顶部：对齐原站嵌入 App 的深蓝横幅（Jordan 品牌，无 AK logo） */
export function EmbedChrome({ fontSize }: { fontSize: FontSize }) {
  return (
    <header className="border-b border-[#0b1d45] bg-[#050f2a] text-white">
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3 px-4 py-3">
        <span>
          <span className="block text-sm font-semibold tracking-wide">Jordan AI 学院</span>
          <span className="block text-sm text-[#9eb4e8]">提示词小卡</span>
        </span>
        <StudentHeaderControls fontSize={fontSize} dark />
      </div>
    </header>
  );
}