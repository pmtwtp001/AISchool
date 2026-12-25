import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { findRosterRow, normalizeStudentId, RosterRow } from "./roster";
import {
  Account,
  ModuleKey,
  StoreData,
  StudentProfile,
  emptyProfile,
} from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "store.json");

function emptyStore(): StoreData {
  return { profiles: {} };
}

async function ensureStore() {
  try {
    await mkdir(DATA_DIR, { recursive: true });
    try {
      await readFile(STORE_PATH, "utf8");
    } catch {
      await writeFile(STORE_PATH, JSON.stringify(emptyStore(), null, 2), "utf8");
    }
  } catch {
    // Netlify / serverless may use a read-only filesystem; login still works from roster.
  }
}

function migrateLegacyStore(parsed: unknown): StoreData {
  if (!parsed || typeof parsed !== "object") return emptyStore();
  if ("profiles" in parsed && typeof (parsed as StoreData).profiles === "object") {
    return parsed as StoreData;
  }
  const legacy = parsed as { accounts?: Array<{ email: string; profile?: StudentProfile }> };
  const profiles: StoreData["profiles"] = {};
  for (const account of legacy.accounts ?? []) {
    const localPart = account.email.includes("@")
      ? account.email.split("@")[0]
      : account.email;
    const studentId = normalizeStudentId(localPart);
    profiles[studentId] = {
      ...(account.profile ?? emptyProfile()),
      updatedAt: new Date().toISOString(),
    };
  }
  return { profiles };
}

export async function readStore(): Promise<StoreData> {
  try {
    const raw = await readFile(STORE_PATH, "utf8");
    return migrateLegacyStore(JSON.parse(raw) as unknown);
  } catch {
    await ensureStore();
    try {
      const raw = await readFile(STORE_PATH, "utf8");
      return migrateLegacyStore(JSON.parse(raw) as unknown);
    } catch {
      return emptyStore();
    }
  }
}

async function writeStore(data: StoreData) {
  try {
    await ensureStore();
    await writeFile(STORE_PATH, JSON.stringify(data, null, 2), "utf8");
  } catch {
    // Netlify / serverless: read-only disk; caller still returns roster-backed data.
  }
}

function rosterToAccount(row: RosterRow, profile: StudentProfile & { updatedAt?: string }): Account {
  const now = new Date().toISOString();
  return {
    studentId: row.studentId,
    name: row.name,
    role: row.role,
    status: row.status,
    modules: row.modules,
    profile,
    createdAt: now,
    updatedAt: profile.updatedAt ?? now,
  };
}

export async function getProfile(studentId: string): Promise<StudentProfile & { updatedAt?: string }> {
  const store = await readStore();
  const key = normalizeStudentId(studentId);
  return store.profiles[key] ?? { ...emptyProfile(), updatedAt: undefined };
}

export async function findAccount(studentId: string): Promise<Account | null> {
  const row = await findRosterRow(studentId);
  if (!row) return null;
  const profile = await getProfile(row.studentId);
  return rosterToAccount(row, profile);
}

export async function listAccounts(): Promise<Account[]> {
  const { loadRosterRows } = await import("./roster");
  const rows = await loadRosterRows();
  const store = await readStore();
  return rows.map((row) => {
    const profile = store.profiles[row.studentId] ?? emptyProfile();
    return rosterToAccount(row, profile);
  });
}

export async function saveProfile(studentId: string, profile: Partial<StudentProfile>) {
  const row = await findRosterRow(studentId);
  if (!row) {
    throw new Error("找不到這個學員");
  }
  const store = await readStore();
  const key = normalizeStudentId(studentId);
  const current = store.profiles[key] ?? emptyProfile();
  const next = {
    ...current,
    ...profile,
    updatedAt: new Date().toISOString(),
  };
  store.profiles[key] = next;
  await writeStore(store);
  return rosterToAccount(row, next);
}

export function canUseModule(account: Account, moduleKey: ModuleKey) {
  if (account.status !== "active") return false;
  if (account.role === "admin") return true;
  return Boolean(account.modules[moduleKey]);
}