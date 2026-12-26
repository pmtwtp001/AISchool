import Link from "next/link";

export default function DeniedPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col justify-center px-5">
      <h1 className="text-3xl font-bold">这个帐号目前不能使用</h1>
      <p className="mt-3 text-[#4d6280]">请联络管理员确认学号是否已开通，或是否已被停用。</p>
      <Link className="mt-6 text-[#1f4fbf]" href="/login">
        回到登录页
      </Link>
    </main>
  );
}
