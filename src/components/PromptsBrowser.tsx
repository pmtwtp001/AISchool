"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { PromptEntry } from "@/lib/prompts";

function thumbSrc(image: string) {
  if (!image) return "";
  if (image.startsWith("/")) return image;
  if (image.startsWith("http")) {
    const name = image.split("/").pop();
    return name ? `/prompt-examples/${name}` : "";
  }
  return `/prompt-examples/${image}`;
}

export function PromptsBrowser({
  items,
  styles,
}: {
  items: PromptEntry[];
  styles: string[];
}) {
  const [q, setQ] = useState("");
  const [style, setStyle] = useState("");

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return items.filter((item) => {
      if (style && item.style !== style) return false;
      if (!needle) return true;
      return (
        item.title.toLowerCase().includes(needle) ||
        item.slug.toLowerCase().includes(needle) ||
        (item.style ?? "").toLowerCase().includes(needle) ||
        item.description.toLowerCase().includes(needle)
      );
    });
  }, [items, q, style]);

  const visible = filtered.slice(0, 150);

  return (
    <>
      <input
        className="prompts-search"
        placeholder="搜尋標題、分類或代號"
        value={q}
        onChange={(event) => setQ(event.target.value)}
      />
      {styles.length ? (
        <select
          className="prompts-search"
          value={style}
          onChange={(event) => setStyle(event.target.value)}
          aria-label="依分類篩選"
        >
          <option value="">全部分類</option>
          {styles.map((label) => (
            <option key={label} value={label}>
              {label}
            </option>
          ))}
        </select>
      ) : null}
      <p className="text-sm text-[#5b7190]">
        顯示 {visible.length} / {filtered.length} 筆（共 {items.length} 組）
      </p>
      <div className="learn-grid">
        {visible.map((item) => (
          <Link key={item.slug} className="learn-card" href={`/prompts/${item.slug}/`}>
            {item.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                alt=""
                className="mb-2 h-28 w-full rounded-xl object-cover"
                src={thumbSrc(item.image)}
              />
            ) : null}
            <h3>{item.title}</h3>
            <p>{item.style || item.lead || item.description}</p>
          </Link>
        ))}
      </div>
    </>
  );
}