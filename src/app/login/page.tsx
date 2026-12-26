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
      <p className="text-sm tracking-[0.2em] text-[#5b7190]">JORDAN AI 学院</p>
      <h1 className="mt-3 text-4xl font-bold">学员登录</h1>
      <p className="mt-3 text-[#4d6280]">输入管理员给你的学号与密码。</p>
      <LoginForm />
    </main>
  );
}