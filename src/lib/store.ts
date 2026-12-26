import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { findRosterRow, normalizeStudentId, RosterRow } from "./roster";
import {
  Account,
  DEFAULT_STUDENT_PIN,
  ModuleAccess,
  ModuleKey,
  RosterExtra,
  StoreData,
  StudentProfile,
  allModules,
  emptyProfile,
} from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "store.json");

function emptyStore(): StoreData {
  return { profiles: {}, rosterExtras: {}, pinOverrides: {} };
}

function normalizeStore(data: StoreData): StoreData {
  return {
    profiles: data.profiles ?? {},
    rosterExtras: data.rosterExtras ?? {},
    pinOverrides: data.pinOverrides ?? {},
  };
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
    return normalizeStore(parsed as StoreData);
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
  return { profiles, rosterExtras: {}, pinOverrides: {} };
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
    throw new Error("找不到这名学员");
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

export async function createRosterStudent(input: {
  studentId: string;
  name: string;
  modules?: Partial<ModuleAccess>;
}) {
  const { invalidateRosterCache, loadRosterRows, appendLocalRosterRow } = await import("./roster");
  const studentId = normalizeStudentId(input.studentId);
  const name = input.name.trim();
  if (!studentId || !name) {
    throw new Error("请填写学号与姓名");
  }
  if (!/^[a-z0-9._-]+$/.test(studentId)) {
    throw new Error("学号请用小写英文、数字或 . _ -");
  }

  await loadRosterRows(true);
  const existing = await findRosterRow(studentId);
  if (existing) {
    throw new Error("这个学号已经存在");
  }

  const modules: ModuleAccess = {
    ...allModules(true),
    vip: false,
    ...input.modules,
  };

  const extra: RosterExtra = {
    studentId,
    pin: DEFAULT_STUDENT_PIN,
    name,
    role: "student",
    status: "active",
    modules,
  };

  const usesGoogleSheet = Boolean(process.env.STUDENT_ROSTER_CSV_URL?.trim());
  const { pushAddStudentToGoogleSheet } = await import("./rosterSheetWebhook");

  let sheetSynced = false;
  if (usesGoogleSheet) {
    const sheetPush = await pushAddStudentToGoogleSheet(extra);
    if (sheetPush.mode === "skipped") {
      throw new Error(
        "已使用 Google 试算表名单，但未设定 STUDENT_ROSTER_WEBHOOK_URL。请部署 scripts/google-sheet-roster-webhook.gs（含 addStudent）并填入 Netlify 环境变量，或直接在试算表新增列。",
      );
    }
    if (!sheetPush.ok) {
      throw new Error(`无法写入 Google 试算表：${sheetPush.error}`);
    }
    sheetSynced = true;
  } else {
    await appendLocalRosterRow(extra);
  }

  const store = normalizeStore(await readStore());
  store.rosterExtras![studentId] = extra;
  await writeStore(store);
  invalidateRosterCache();

  await loadRosterRows(true);
  const profile = store.profiles[studentId] ?? emptyProfile();
  const row = (await findRosterRow(studentId)) ?? extra;
  return {
    account: rosterToAccount(row, profile),
    sheetSynced,
  };
}

export async function updateStudentPin(studentId: string, newPin: string) {
  const { invalidateRosterCache, loadRosterRows, updateLocalRosterPin } = await import("./roster");
  const { pushPinToGoogleSheet } = await import("./rosterSheetWebhook");
  const id = normalizeStudentId(studentId);
  const pin = newPin.trim();
  if (pin.length < 4) {
    throw new Error("新密码至少 4 个字符");
  }

  const row = await findRosterRow(id);
  if (!row) {
    throw new Error("找不到这名学员");
  }

  const sheetPush = await pushPinToGoogleSheet(id, pin);
  if (sheetPush.mode === "webhook" && !sheetPush.ok) {
    throw new Error(`无法写入 Google 试算表：${sheetPush.error}`);
  }

  if (sheetPush.mode === "skipped") {
    await updateLocalRosterPin(id, pin);
  }

  const store = normalizeStore(await readStore());
  if (store.rosterExtras?.[id]) {
    store.rosterExtras[id] = { ...store.rosterExtras[id], pin };
  } else {
    store.pinOverrides![id] = pin;
  }
  await writeStore(store);
  invalidateRosterCache();
  await loadRosterRows(true);

  const profile = store.profiles[id] ?? emptyProfile();
  return {
    account: rosterToAccount({ ...row, pin }, profile),
    sheetSynced: sheetPush.mode === "webhook" && sheetPush.ok,
  };
}

export async function verifyStudentPin(studentId: string, pin: string) {
  const row = await findRosterRow(studentId);
  if (!row) return false;
  return row.pin === pin.trim();
}