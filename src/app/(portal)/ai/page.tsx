import { redirect } from "next/navigation";

/** VIP 学院暂只开放提示词库，学院首页重定向 */
export default function AiHubPage() {
  redirect("/prompts/");
}