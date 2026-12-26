import Link from "next/link";
import { requireModule } from "@/lib/session";
import { ChangePasswordForm } from "../profile/ChangePasswordForm";

export default async function PasswordPage() {
  await requireModule("profile");
  return (
    <div className="grid gap-5">
      <section>
        <p className="text-sm text-[#1f4fbf]">
          <Link href="/student/profile">← 返回我的资料</Link>
        </p>
        <h1 className="mt-2 text-4xl font-bold">修改密码</h1>
        <p className="mt-3 text-[#4d6280]">密码仅用于登录本站，修改后立即生效。</p>
      </section>
      <ChangePasswordForm />
    </div>
  );
}