/**
 * 读取 data/original-image-urls.json（字符串 URL 或 css url("...") 或 data URI）
 * 下载到 public/assets/original/raw/
 */
import { mkdir, writeFile, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const listPath = path.join(root, "data", "original-image-urls.json");
const outDir = path.join(root, "public", "assets", "original", "raw");

function normalizeEntry(entry) {
  if (typeof entry !== "string") return null;
  let s = entry.trim();
  const css = s.match(/^url\(["']?([^"')]+)["']?\)$/i);
  if (css) s = css[1];
  if (s.startsWith("data:")) return { kind: "data", value: s };
  if (/^https?:\/\//i.test(s)) return { kind: "http", value: s };
  return null;
}

async function saveDataUri(dataUri, file) {
  const match = dataUri.match(/^data:([^;]+);base64,(.+)$/);
  if (!match) throw new Error("unsupported data URI");
  const buf = Buffer.from(match[2], "base64");
  await writeFile(file, buf);
}

async function main() {
  const raw = JSON.parse(await readFile(listPath, "utf8"));
  const entries = [...raw].map(normalizeEntry).filter(Boolean);
  const unique = [];
  const seen = new Set();
  for (const e of entries) {
    const key = e.value.slice(0, 120);
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(e);
  }

  await mkdir(outDir, { recursive: true });
  let index = 0;
  for (const e of unique) {
    index += 1;
    if (e.kind === "data") {
      const file = path.join(outDir, `img-${String(index).padStart(3, "0")}.webp`);
      await saveDataUri(e.value, file);
      console.log("saved data", file);
      continue;
    }
    const url = e.value;
    const ext = url.includes(".png") ? "png" : url.includes(".webp") ? "webp" : "jpg";
    const file = path.join(outDir, `img-${String(index).padStart(3, "0")}.${ext}`);
    const res = await fetch(url);
    if (!res.ok) {
      console.warn("skip", url, res.status);
      continue;
    }
    await writeFile(file, Buffer.from(await res.arrayBuffer()));
    console.log("saved", file);
  }
  console.log("done", unique.length);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});