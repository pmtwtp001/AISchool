import {
  INDUSTRY_SPRITE_COLS,
  INDUSTRY_SPRITE_ROWS,
  INDUSTRY_SPRITE_URL,
  industrySpritePosition,
} from "@/lib/industryImages";

export function IndustrySpriteIcon({ id, size = 64 }: { id: string; size?: number }) {
  const { x, y } = industrySpritePosition(id);
  return (
    <span
      aria-hidden
      className="inline-block shrink-0 rounded-xl bg-[#f4f7fc]"
      style={{
        width: size,
        height: size,
        backgroundImage: `url(${INDUSTRY_SPRITE_URL})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: `${INDUSTRY_SPRITE_COLS * 100}% ${INDUSTRY_SPRITE_ROWS * 100}%`,
        backgroundPosition: `${x}% ${y}%`,
      }}
    />
  );
}