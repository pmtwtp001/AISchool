import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "./auth";
import { canUseModule, findAccount } from "./store";
import { MODULES, ModuleKey } from "./types";

const MODULE_HREF: Record<ModuleKey, string> = {
  home: "/student",
  inspiration: "/student/inspiration",
  toolbox: "/student/toolbox",
  vip: "/student/vip",
  profile: "/student/profile",
};

export async function getCurrentAccount() {
  const session = await getServerSession(authOptions);
  const studentId = session?.user?.studentId;
  if (!studentId) return null;
  return findAccount(studentId);
}

export async function requireAccount() {
  const account = await getCurrentAccount();
  if (!account) redirect("/login");
  if (account.status !== "active") redirect("/denied");
  return account;
}

export async function requireAdmin() {
  const account = await requireAccount();
  if (account.role !== "admin") redirect("/student");
  return account;
}

export async function requireModule(moduleKey: ModuleKey) {
  const account = await requireAccount();
  if (!canUseModule(account, moduleKey)) {
    const fallback = MODULES.find((key) => canUseModule(account, key));
    redirect(fallback ? MODULE_HREF[fallback] : "/denied");
  }
  return account;
}

export async function getAdminAccount() {
  const account = await getCurrentAccount();
  if (!account || account.status !== "active" || account.role !== "admin") {
    return null;
  }
  return account;
}