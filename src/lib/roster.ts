import { readFile } from "fs/promises";
import path from "path";
import { allModules, ModuleKey, MODULES, UserRole, UserStatus } from "./types";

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

export function normalizeStudentId(value: string) {
  return value.trim().toLowerCase();
}

function parseBool(value: string, defaultValue = false) {
  const item = value.trim().toLowerCase();
  if (!item) return defaultValue;
  if (["y", "yes", "1", "true", "是", "開", "on"].includes(item)) return true;
  if (["n", "no", "0", "false", "否", "關", "off"].includes(item)) return false;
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
  const idIdx = headerIndex(headers, ["studentid", "学号", "學號", "id", "帳號", "账号"]);
  const pinIdx = headerIndex(headers, ["pin", "密碼", "密码", "pass"]);
  const nameIdx = headerIndex(headers, ["name", "姓名", "名稱", "名称"]);
  const roleIdx = headerIndex(headers, ["role", "角色"]);
  const statusIdx = headerIndex(headers, ["status", "狀態", "状态"]);
  const moduleIdx: Record<ModuleKey, number> = {
    home: headerIndex(headers, ["home", "首頁", "首页"]),
    inspiration: headerIndex(headers, ["inspiration", "靈感庫", "灵感库"]),
    toolbox: headerIndex(headers, ["toolbox", "百寶箱", "百宝箱"]),
    profile: headerIndex(headers, ["profile", "我的資料", "我的资料", "資料"]),
  };

  if (idIdx < 0 || pinIdx < 0) {
    throw new Error("名單 CSV 需要 studentId 與 pin 欄位");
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
      throw new Error(`讀取名單失敗（${response.status}）`);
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
  const rows = parseRosterCsv(raw);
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