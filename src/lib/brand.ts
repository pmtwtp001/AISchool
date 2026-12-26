export const SITE = {
  name: "CS AI 学院",
  tagline: "把想法，做成作品",
  host: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  lineId: "@cs168",
  vocusUrl: "https://vocus.cc/salon/AKWealthGlobal_AI",
} as const;

/** UI 文案去品牌化：移除 Alice / AK / ePlusOne，改为 CS。 */
export function rebrandText(input: string): string {
  let text = input;
  text = text.replace(/ePlusOne/gi, "");
  text = text.replace(/eplusone/gi, "");
  text = text.replace(/Alice AI 學院/g, SITE.name);
  text = text.replace(/Alice AI 学院/g, SITE.name);
  text = text.replace(/Alice · 漫畫學 AI/g, "CS · 漫画学 AI");
  text = text.replace(/Alice AI Studio/g, "CS AI Studio");
  text = text.replace(/Alice AI 工具推薦/g, "CS AI 工具推荐");
  text = text.replace(/Alice AI 工具推荐/g, "CS AI 工具推荐");
  text = text.replace(/｜Alice AI 學院/g, `｜${SITE.name}`);
  text = text.replace(/Alice AI/g, "CS AI");
  text = text.replace(/Alice/g, "CS");
  text = text.replace(/Alice × Ken/g, "CS 互动");
  text = text.replace(/Ken 財商/g, "CS 财商");
  text = text.replace(/Ken 的日常/g, "CS 的日常");
  text = text.replace(/Ken季秉澤/g, "CS");
  text = text.replace(/（Ken）/g, "（CS）");
  text = text.replace(/\(Ken\)/g, "(CS)");
  text = text.replace(/\bKen\b/g, "CS");
  text = text.replace(/AK Wealth Global/g, "CS");
  text = text.replace(/AK WEALTH GLOBAL/g, "CS");
  text = text.replace(/Jordan AI 學院/g, SITE.name);
  text = text.replace(/Jordan AI 学院/g, SITE.name);
  text = text.replace(/Jordan · 漫畫學 AI/g, "CS · 漫画学 AI");
  text = text.replace(/Jordan · 漫画学 AI/g, "CS · 漫画学 AI");
  text = text.replace(/Jordan AI Studio/g, "CS AI Studio");
  text = text.replace(/Jordan AI 工具推薦/g, "CS AI 工具推荐");
  text = text.replace(/Jordan AI 工具推荐/g, "CS AI 工具推荐");
  text = text.replace(/Jordan AI/g, "CS AI");
  text = text.replace(/Jordan/g, "CS");
  text = text.replace(/JORDAN/g, "CS");
  text = text.replace(/\s{2,}/g, " ").trim();
  return text;
}

/** 本站静态资源路径（不依赖外站 CDN）。 */
export function localAsset(assetPath: string) {
  if (!assetPath) return "";
  if (assetPath.startsWith("http")) return assetPath;
  return assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
}

/** 漫画等尚未镜像的 /media 资源（之后可改为纯本地）。 */
export function mediaUrl(assetPath: string) {
  if (!assetPath) return "";
  if (assetPath.startsWith("http")) return assetPath;
  if (assetPath.startsWith("/prompt-examples/")) return assetPath;
  if (assetPath.startsWith("/media/")) {
    const origin = process.env.NEXT_PUBLIC_MEDIA_ORIGIN ?? "https://ak-wealth-global.vercel.app";
    return `${origin}${assetPath}`;
  }
  return localAsset(assetPath);
}