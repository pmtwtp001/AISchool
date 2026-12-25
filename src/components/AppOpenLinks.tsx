import { COPY_THEN_OPEN_LABEL, OPEN_APP_LINKS, TOOLBAR_APP_LINKS } from "@/lib/content";

export function ToolbarAppLinks({ dark = false }: { dark?: boolean }) {
  const linkClass = dark
    ? "rounded-full border border-white/30 bg-white/10 px-2 py-1 text-xs font-medium text-white"
    : "rounded-full border border-[#b8c9e8] bg-white px-4 py-2 text-sm font-medium text-[#1f4fbf]";
  return (
    <div className="flex flex-wrap justify-end gap-1">
      {TOOLBAR_APP_LINKS.map((item) => (
        <a
          key={item.name}
          className={linkClass}
          href={item.href}
          rel="noreferrer"
          target="_blank"
        >
          {item.name}
        </a>
      ))}
    </div>
  );
}

export function OpenAppAfterCopy() {
  return (
    <div>
      <p className="text-sm text-[#4d6280]">{COPY_THEN_OPEN_LABEL}</p>
      <div className="mt-2 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
        {OPEN_APP_LINKS.map((item) => (
          <a
            key={item.name}
            className="rounded-2xl border border-[#b8c9e8] bg-[#eaf0ff] px-4 py-3 text-center font-medium text-[#1f4fbf]"
            href={item.href}
            rel="noreferrer"
            target="_blank"
          >
            {item.name}
          </a>
        ))}
      </div>
    </div>
  );
}