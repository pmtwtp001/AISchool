import { StudentHeaderControls } from "@/components/StudentHeaderControls";
import { FontSize } from "@/lib/types";

/** 學員頁頂部：對齊原站嵌入 App 的深藍橫幅（Jordan 品牌，無 AK logo） */
export function EmbedChrome({ fontSize }: { fontSize: FontSize }) {
  return (
    <header className="border-b border-[#0b1d45] bg-[#050f2a] text-white">
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3 px-4 py-3">
        <span>
          <span className="block text-sm font-semibold tracking-wide">Jordan AI 學院</span>
          <span className="block text-sm text-[#9eb4e8]">提示詞小卡</span>
        </span>
        <StudentHeaderControls fontSize={fontSize} dark />
      </div>
    </header>
  );
}