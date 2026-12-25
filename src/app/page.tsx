import { redirect } from "next/navigation";
import { getCurrentAccount } from "@/lib/session";

export default async function HomePage() {
  const account = await getCurrentAccount();
  if (!account) redirect("/login");
  if (account.role === "admin") redirect("/admin");
  redirect("/student");
}
