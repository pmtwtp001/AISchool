import { requireModule } from "@/lib/session";
import { InspirationClient } from "./InspirationClient";

export default async function InspirationPage() {
  const account = await requireModule("inspiration");
  return <InspirationClient contact={account.profile.lineId || account.profile.phone} />;
}
