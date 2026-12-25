import Link from "next/link";

export default function DeniedPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col justify-center px-5">
      <h1 className="text-3xl font-bold">這個帳號目前不能使用</h1>
      <p className="mt-3 text-[#4d6280]">請聯絡管理員確認學號是否已開通，或是否已被停用。</p>
      <Link className="mt-6 text-[#1f4fbf]" href="/login">
        回到登入頁
      </Link>
    </main>
  );
}
