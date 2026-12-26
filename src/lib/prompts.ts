import { readFile } from "node:fs/promises";
import path from "node:path";
import { rebrandText } from "./brand";

export type PromptEntry = {
  slug: string;
  path: string;
  title: string;
  description: string;
  lead?: string;
  style?: string;
  note?: string;
  text?: string;
  image: string;
  related?: string[];
};

let cache: PromptEntry[] | null = null;
let styleCache: string[] | null = null;

function mapPrompt(row: PromptEntry): PromptEntry {
  return {
    ...row,
    title: rebrandText(row.title),
    description: rebrandText(row.description),
    lead: row.lead ? rebrandText(row.lead) : row.lead,
    style: row.style ? rebrandText(row.style) : row.style,
    note: row.note ? rebrandText(row.note) : row.note,
    text: row.text ? rebrandText(row.text) : row.text,
  };
}

export async function loadPrompts(): Promise<PromptEntry[]> {
  if (cache) return cache;
  try {
    const raw = await readFile(path.join(process.cwd(), "data", "prompts.json"), "utf8");
    const parsed = JSON.parse(raw) as PromptEntry[];
    cache = parsed.map(mapPrompt);
    return cache;
  } catch {
    return [];
  }
}

export async function loadPromptStyles(): Promise<string[]> {
  if (styleCache) return styleCache;
  try {
    const raw = await readFile(path.join(process.cwd(), "data", "prompt-styles.json"), "utf8");
    styleCache = JSON.parse(raw) as string[];
    return styleCache;
  } catch {
    const rows = await loadPrompts();
    styleCache = [...new Set(rows.map((row) => row.style).filter(Boolean) as string[])].sort();
    return styleCache;
  }
}

export async function getPrompt(slug: string) {
  const rows = await loadPrompts();
  return rows.find((row) => row.slug === slug) ?? null;
}

export function promptImageSrc(image: string) {
  if (!image) return "";
  if (image.startsWith("/")) return image;
  if (image.startsWith("http")) {
    const name = image.split("/").pop();
    return name ? `/prompt-examples/${name}` : image;
  }
  return `/prompt-examples/${image}`;
}