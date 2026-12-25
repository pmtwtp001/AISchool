import { INDUSTRIES } from "@/lib/content";

/** 原站产业图标：单张 5×4 雪碧图（CloudFront） */
export const INDUSTRY_SPRITE_URL =
  "/assets/original/raw/631d960b-b656-4a83-a553-6bbf1ea6d0f1.webp";

export const INDUSTRY_SPRITE_COLS = 5;
export const INDUSTRY_SPRITE_ROWS = 4;

const INDUSTRY_ORDER = INDUSTRIES.map((i) => i.id);

export function industrySpritePosition(id: string) {
  const index = INDUSTRY_ORDER.indexOf(id as (typeof INDUSTRY_ORDER)[number]);
  if (index < 0) return { x: 0, y: 0 };
  const col = index % INDUSTRY_SPRITE_COLS;
  const row = Math.floor(index / INDUSTRY_SPRITE_COLS);
  const x = INDUSTRY_SPRITE_COLS <= 1 ? 0 : (col / (INDUSTRY_SPRITE_COLS - 1)) * 100;
  const y = INDUSTRY_SPRITE_ROWS <= 1 ? 0 : (row / (INDUSTRY_SPRITE_ROWS - 1)) * 100;
  return { x, y };
}

export const DEMO_CHARACTER_URL =
  "/assets/original/raw/b57b6e3d-29e4-4325-a4af-cdc70e1d5ef1.webp";

export const DEMO_KITCHEN_URL =
  "/assets/original/raw/a3dcde6f-117a-4f8b-8168-2ff76740e20e.webp";

/** @deprecated 使用雪碧图 */
export function industryImageSrc(_id: string) {
  return INDUSTRY_SPRITE_URL;
}