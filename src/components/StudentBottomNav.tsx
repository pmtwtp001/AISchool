"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MODULE_LABELS, ModuleKey } from "@/lib/types";

const NAV: Array<{
  key: ModuleKey;
  href: string;
  icon: "home" | "bulb" | "briefcase" | "vip" | "user";
  external?: boolean;
}> = [
  { key: "home", href: "/student", icon: "home" },
  { key: "inspiration", href: "/student/inspiration", icon: "bulb" },
  { key: "toolbox", href: "/student/toolbox", icon: "briefcase" },
  { key: "vip", href: "/student/vip", icon: "vip", external: true },
  { key: "profile", href: "/student/profile", icon: "user" },
];

function NavIcon({ kind }: { kind: (typeof NAV)[number]["icon"] }) {
  const stroke = "currentColor";
  if (kind === "home") {
    return (
      <svg aria-hidden className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke={stroke} strokeWidth={1.8}>
        <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === "bulb") {
    return (
      <svg aria-hidden className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke={stroke} strokeWidth={1.8}>
        <path d="M9 18h6M10 22h4M8.5 14a6.5 6.5 0 1 1 7 0c-.9.8-1.5 1.6-1.5 3h-4c0-1.4-.6-2.2-1.5-3Z" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "briefcase") {
    return (
      <svg aria-hidden className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke={stroke} strokeWidth={1.8}>
        <path d="M8 7V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1M4 9h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9Z" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === "vip") {
    return (
      <svg aria-hidden className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke={stroke} strokeWidth={1.8}>
        <path
          d="M12 3.5 14.2 9h5.8l-4.7 3.4 1.8 5.6L12 16.8 6.9 18l1.8-5.6L4 9h5.8L12 3.5Z"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg aria-hidden className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke={stroke} strokeWidth={1.8}>
      <circle cx="12" cy="9" r="3.5" />
      <path d="M6 20c.5-3 2.9-5 6-5s5.5 2 6 5" strokeLinecap="round" />
    </svg>
  );
}

function itemClass(active: boolean) {
  return `flex flex-col items-center gap-0.5 rounded-2xl px-0.5 py-1 text-[11px] font-medium sm:text-xs ${
    active ? "bg-[#eaf0ff] text-[#1f4fbf]" : "text-[#16325c]"
  }`;
}

export function StudentBottomNav({
  allowed,
  vipPortalUrl,
}: {
  allowed: Record<ModuleKey, boolean>;
  vipPortalUrl: string;
}) {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-[#d9e2f2] bg-white pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto grid max-w-lg grid-cols-5 gap-0.5 px-1 py-2">
        {NAV.map((item) => {
          const active =
            pathname === item.href || (item.href !== "/student" && pathname.startsWith(item.href));
          if (!allowed[item.key]) {
            return (
              <span key={item.key} className="flex flex-col items-center gap-0.5 px-0.5 py-1 text-[11px] text-[#9aabc2] sm:text-xs">
                <NavIcon kind={item.icon} />
                <span>{MODULE_LABELS[item.key]}</span>
              </span>
            );
          }

          if (item.key === "vip" && vipPortalUrl) {
            return (
              <a
                key={item.key}
                className={itemClass(false)}
                href={vipPortalUrl}
                rel="noopener noreferrer"
              >
                <NavIcon kind={item.icon} />
                {MODULE_LABELS[item.key]}
              </a>
            );
          }

          return (
            <Link key={item.key} className={itemClass(active)} href={item.href}>
              <NavIcon kind={item.icon} />
              {MODULE_LABELS[item.key]}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}