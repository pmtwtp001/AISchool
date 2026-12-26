/** 学员 VIP 入口：独立门户站（jordan-ai-portal）根路径，请在环境变量设完整网址。 */
export function getVipPortalUrl(): string {
  const raw = process.env.NEXT_PUBLIC_VIP_PORTAL_URL?.trim();
  if (!raw) return "";
  return raw.endsWith("/") ? raw : `${raw}/`;
}