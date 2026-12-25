import { NextResponse } from "next/server";
import { loadRosterRows } from "@/lib/roster";
import { getAdminAccount } from "@/lib/session";
import { listAccounts } from "@/lib/store";

function unauthorized() {
  return NextResponse.json({ error: "沒有權限" }, { status: 401 });
}

function sheetOnly() {
  return NextResponse.json(
    { error: "請直接在 Google 試算表修改學員名單，儲存後按後台「重新載入名單」。" },
    { status: 403 },
  );
}

export async function GET() {
  if (!(await getAdminAccount())) return unauthorized();
  await loadRosterRows(true);
  const accounts = await listAccounts();
  return NextResponse.json({ accounts });
}

export async function POST() {
  if (!(await getAdminAccount())) return unauthorized();
  return sheetOnly();
}

export async function PATCH() {
  if (!(await getAdminAccount())) return unauthorized();
  return sheetOnly();
}