import fs from "node:fs";
import path from "node:path";
import { Converter } from "opencc-js";

const converter = Converter({ from: "tw", to: "cn" });

const roots = [
  path.join(process.cwd(), "src"),
  path.join(process.cwd(), "data", "roster.csv"),
];

const skipName = /node_modules|\.next/;

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  const stat = fs.statSync(dir);
  if (stat.isFile()) {
    if (/\.(tsx?|csv|md)$/.test(dir)) out.push(dir);
    return out;
  }
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (skipName.test(full)) continue;
    walk(full, out);
  }
  return out;
}

const files = roots.flatMap((root) => walk(root));
for (const file of files) {
  const raw = fs.readFileSync(file, "utf8");
  const next = converter(raw);
  if (next !== raw) {
    fs.writeFileSync(file, next, "utf8");
    console.log("converted", path.relative(process.cwd(), file));
  }
}