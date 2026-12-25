import { requireModule } from "@/lib/session";
import { ProfileForm } from "./ProfileForm";

export default async function ProfilePage() {
  const account = await requireModule("profile");
  return (
    <div className="grid gap-5">
      <section>
        <h1 className="text-4xl font-bold">我的資料</h1>
        <p className="mt-3 text-[#4d6280]">填一次，之後做影片都會用到。資料只存在這個網站。</p>
      </section>
      <ProfileForm initial={account.profile} studentId={account.studentId} />
    </div>
  );
}
