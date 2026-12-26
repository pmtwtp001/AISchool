import { readFile } from "node:fs/promises";
import path from "node:path";
import { rebrandText } from "./brand";

export type LearnTopic = {
  slug: string;
  path: string;
  title: string;
  description: string;
  image: string;
};

const FEATURED_SLUGS = [
  "kids-what-is-ai",
  "kids-say-it-clearly",
  "kids-ai-can-be-wrong",
  "tweens-five-blanks",
  "tweens-tutor-not-ghostwriter",
  "tweens-fact-check",
  "work-long-report",
  "work-email",
  "work-meeting-notes",
  "senior-voice-input",
  "senior-health-rumor",
  "senior-investment-scam",
];

let cache: LearnTopic[] | null = null;

export async function loadLearnTopics(): Promise<LearnTopic[]> {
  if (cache) return cache;
  try {
    const raw = await readFile(path.join(process.cwd(), "data", "learn.json"), "utf8");
    const parsed = JSON.parse(raw) as LearnTopic[];
    cache = parsed.map((row) => ({
      ...row,
      title: rebrandText(row.title),
      description: rebrandText(row.description),
    }));
    return cache;
  } catch {
    return [];
  }
}

export async function getLearnTopic(slug: string) {
  const rows = await loadLearnTopics();
  return rows.find((row) => row.slug === slug) ?? null;
}

export async function featuredLearnTopics() {
  const rows = await loadLearnTopics();
  const map = new Map(rows.map((r) => [r.slug, r]));
  return FEATURED_SLUGS.map((slug) => map.get(slug)).filter(Boolean) as LearnTopic[];
}

export function groupLearnTopics(rows: LearnTopic[]) {
  const groups: Record<string, LearnTopic[]> = {
    "5–8 歲": [],
    "9–12 歲": [],
    "成年人": [],
    "中老年人": [],
    "跨年齡": [],
    其他: [],
  };

  for (const row of rows) {
    const s = row.slug;
    if (s.startsWith("kids-")) groups["5–8 歲"].push(row);
    else if (s.startsWith("tweens-") || s.includes("tween")) groups["9–12 歲"].push(row);
    else if (s.startsWith("senior-") || s.includes("elder")) groups["中老年人"].push(row);
    else if (
      s.startsWith("work-") ||
      s.startsWith("adult-") ||
      s.startsWith("marketing-") ||
      s.includes("adult")
    )
      groups["成年人"].push(row);
    else if (s.includes("cross") || s.includes("all-age")) groups["跨年齡"].push(row);
    else groups["其他"].push(row);
  }

  return Object.entries(groups).filter(([, list]) => list.length > 0);
}