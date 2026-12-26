"use client";

import { signOut } from "next-auth/react";

export function LogoutButton() {
  return (
    <button className="text-sm text-[#5b7190]" onClick={() => signOut({ callbackUrl: "/login" })} type="button">
      退出
    </button>
  );
}
