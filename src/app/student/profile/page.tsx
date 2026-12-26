import Link from "next/link";
import { requireModule } from "@/lib/session";
import { ProfileForm } from "./ProfileForm";

export default async function ProfilePage() {
  const account = await requireModule("profile");
  return (
    <div className="grid gap-5">
      <section>
        <h1 className="text-4xl font-bold">我的资料</h1>
        <p className="mt-3 text-[#4d6280]">填一次，之后做影片都会用到。资料只存在这个网站。</p>
      </section>
      <p>
        <Link className="text-sm font-medium text-[#1f4fbf]" href="/student/password">
          修改登录密码 →
        </Link>
      </p>
      <ProfileForm initial={account.profile} studentId={account.studentId} />
    </div>
  );
}
