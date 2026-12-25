import { redirect } from "next/navigation";
import { LoginForm } from "./LoginForm";
import { getCurrentAccount } from "@/lib/session";

export default async function LoginPage() {
  const account = await getCurrentAccount();
  if (account?.status === "active") {
    redirect(account.role === "admin" ? "/admin" : "/student");
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col justify-center px-5 py-10">
      <p className="text-sm tracking-[0.2em] text-[#5b7190]">JORDAN AI 學院</p>
      <h1 className="mt-3 text-4xl font-bold">學員登入</h1>
      <p className="mt-3 text-[#4d6280]">
        輸入管理員給你的學號與密碼。名單由 Google 試算表管理，開通後即可進入。
      </p>
      <LoginForm />
    </main>
  );
}