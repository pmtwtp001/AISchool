import { appendFile, readFile, writeFile } from "fs/promises";
import path from "path";
import { allModules, ModuleKey, MODULES, RosterExtra, UserRole, UserStatus } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const LOCAL_ROSTER_PATH = path.join(DATA_DIR, "roster.csv");
const CACHE_MS = 60_000;

export type RosterRow = {
  studentId: string;
  pin: string;
  name: string;
  role: UserRole;
  status: UserStatus;
  modules: Record<ModuleKey, boolean>;
};

let cache: { loadedAt: number; rows: RosterRow[] } | null = null;

export function invalidateRosterCache() {
  cache = null;
}

function boolCsv(value: boolean) {
  return value ? "yes" : "no";
}

async function mergeStoreRoster(rows: RosterRow[]): Promise<RosterRow[]> {
  const { readStore } = await import("./store");
  const store = await readStore();
  const byId = new Map(rows.map((row) => [row.studentId, { ...row }]));

  for (const extra of Object.values(store.rosterExtras ?? {})) {
    if (!byId.has(extra.studentId)) {
      byId.set(extra.studentId, { ...extra });
    }
  }

  for (const [studentId, pin] of Object.entries(store.pinOverrides ?? {})) {
    const row = byId.get(studentId);
    if (row) {
      byId.set(studentId, { ...row, pin });
    }
  }

  return Array.from(byId.values()).sort((a, b) => a.studentId.localeCompare(b.studentId));
}

export async function updateLocalRosterPin(studentId: string, pin: string) {
  if (process.env.STUDENT_ROSTER_CSV_URL?.trim()) return false;

  const raw = await readFile(LOCAL_ROSTER_PATH, "utf8");
  const lines = raw.replace(/^\uFEFF/, "").split(/\r?\n/);
  if (lines.length < 2) return false;

  const headers = parseCsvLine(lines[0]);
  const idIdx = headerIndex(headers, ["studentid", "学号", "学号", "id", "帐号", "账号"]);
  const pinIdx = headerIndex(headers, ["pin", "密码", "密码", "pass"]);
  if (idIdx < 0 || pinIdx < 0) return false;

  const id = normalizeStudentId(studentId);
  let updated = false;
  const nextLines = [lines[0]];
  for (const line of lines.slice(1)) {
    if (!line.trim()) continue;
    const cells = parseCsvLine(line);
    if (normalizeStudentId(cells[idIdx] ?? "") === id) {
      cells[pinIdx] = pin.trim();
      updated = true;
    }
    nextLines.push(cells.join(","));
  }

  if (!updated) return false;
  await writeFile(LOCAL_ROSTER_PATH, `${nextLines.join("\n")}\n`, "utf8");
  invalidateRosterCache();
  return true;
}

export async function appendLocalRosterRow(extra: RosterExtra) {
  if (process.env.STUDENT_ROSTER_CSV_URL?.trim()) return;
  const line = [
    extra.studentId,
    extra.pin,
    extra.name,
    extra.role,
    extra.status,
    boolCsv(extra.modules.home),
    boolCsv(extra.modules.inspiration),
    boolCsv(extra.modules.toolbox),
    boolCsv(extra.modules.vip),
    boolCsv(extra.modules.profile),
  ].join(",");
  await appendFile(LOCAL_ROSTER_PATH, `\n${line}`, "utf8");
}

export function normalizeStudentId(value: string) {
  return value.trim().toLowerCase();
}

function parseBool(value: string, defaultValue = false) {
  const item = value.trim().toLowerCase();
  if (!item) return defaultValue;
  if (["y", "yes", "1", "true", "是", "开", "on"].includes(item)) return true;
  if (["n", "no", "0", "false", "否", "关", "off"].includes(item)) return false;
  return defaultValue;
}

function parseCsvLine(line: string): string[] {
  const cells: string[] = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }
    if (char === "," && !inQuotes) {
      cells.push(current);
      current = "";
      continue;
    }
    current += char;
  }
  cells.push(current);
  return cells.map((cell) => cell.trim());
}

function headerIndex(headers: string[], names: string[]) {
  const normalized = headers.map((h) => h.trim().toLowerCase());
  for (const name of names) {
    const idx = normalized.indexOf(name.toLowerCase());
    if (idx >= 0) return idx;
  }
  return -1;
}

function parseRosterCsv(raw: string): RosterRow[] {
  const lines = raw
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  if (lines.length < 2) return [];

  const headers = parseCsvLine(lines[0]);
  const idIdx = headerIndex(headers, ["studentid", "学号", "学号", "id", "帐号", "账号"]);
  const pinIdx = headerIndex(headers, ["pin", "密码", "密码", "pass"]);
  const nameIdx = headerIndex(headers, ["name", "姓名", "名称", "名称"]);
  const roleIdx = headerIndex(headers, ["role", "角色"]);
  const statusIdx = headerIndex(headers, ["status", "状态", "状态"]);
  const moduleIdx: Record<ModuleKey, number> = {
    home: headerIndex(headers, ["home", "首页", "首页"]),
    inspiration: headerIndex(headers, ["inspiration", "灵感库", "灵感库"]),
    toolbox: headerIndex(headers, ["toolbox", "百宝箱", "百宝箱"]),
    vip: headerIndex(headers, ["vip", "VIP"]),
    profile: headerIndex(headers, ["profile", "我的资料", "我的资料", "资料"]),
  };

  if (idIdx < 0 || pinIdx < 0) {
    throw new Error("名单 CSV 需要 studentId 与 pin 列");
  }

  const rows: RosterRow[] = [];
  for (const line of lines.slice(1)) {
    const cells = parseCsvLine(line);
    const studentId = normalizeStudentId(cells[idIdx] ?? "");
    const pin = (cells[pinIdx] ?? "").trim();
    if (!studentId || !pin) continue;

    const roleRaw = (roleIdx >= 0 ? cells[roleIdx] : "student").trim().toLowerCase();
    const role: UserRole = roleRaw === "admin" ? "admin" : "student";
    const statusRaw = (statusIdx >= 0 ? cells[statusIdx] : "active").trim().toLowerCase();
    const status: UserStatus =
      statusRaw === "disabled" || statusRaw === "停用" ? "disabled" : "active";

    const modules = role === "admin" ? allModules(true) : allModules(false);
    for (const key of MODULES) {
      const idx = moduleIdx[key];
      if (idx >= 0) {
        modules[key] = parseBool(cells[idx] ?? "", modules[key]);
      } else if (role === "student") {
        modules[key] = key === "home" || key === "profile";
      }
    }

    rows.push({
      studentId,
      pin,
      name: (nameIdx >= 0 ? cells[nameIdx] : studentId).trim() || studentId,
      role,
      status,
      modules,
    });
  }

  return rows;
}

async function loadRosterCsvRaw(): Promise<string> {
  const url = process.env.STUDENT_ROSTER_CSV_URL?.trim();
  if (url) {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`读取名单失败（${response.status}）`);
    }
    return response.text();
  }
  return readFile(LOCAL_ROSTER_PATH, "utf8");
}

export async function loadRosterRows(force = false): Promise<RosterRow[]> {
  if (!force && cache && Date.now() - cache.loadedAt < CACHE_MS) {
    return cache.rows;
  }
  const raw = await loadRosterCsvRaw();
  const parsed = parseRosterCsv(raw);
  const rows = await mergeStoreRoster(parsed);
  cache = { loadedAt: Date.now(), rows };
  return rows;
}

export async function findRosterRow(studentId: string) {
  const rows = await loadRosterRows();
  return rows.find((row) => row.studentId === normalizeStudentId(studentId)) ?? null;
}

export async function verifyStudentLogin(studentId: string, pin: string) {
  const row = await findRosterRow(studentId);
  if (!row || row.status !== "active") return null;
  if (row.pin !== pin.trim()) return null;
  return row;
}

export function rosterEditUrl() {
  return process.env.STUDENT_ROSTER_EDIT_URL?.trim() ?? "";
}