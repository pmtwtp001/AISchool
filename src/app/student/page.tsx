import { HomeClient } from "@/components/HomeClient";
import { requireModule } from "@/lib/session";

export default async function StudentHomePage() {
  await requireModule("home");
  return <HomeClient />;
}
