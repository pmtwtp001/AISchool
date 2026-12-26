import { redirect } from "next/navigation";
import { requireModule } from "@/lib/session";

export default async function VipPage() {
  await requireModule("vip");
  redirect("/prompts/");
}