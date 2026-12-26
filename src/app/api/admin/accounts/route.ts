import { NextResponse } from "next/server";
import { loadRosterRows } from "@/lib/roster";
import { getAdminAccount } from "@/lib/session";
import { createRosterStudent, listAccounts } from "@/lib/store";
import { ModuleAccess, MODULES } from "@/lib/types";

function unauthorized() {
  return NextResponse.json({ error: "没有权限" }, { status: 401 });
}

export async function GET() {
  if (!(await getAdminAccount())) return unauthorized();
  await loadRosterRows(true);
  const accounts = await listAccounts();
  return NextResponse.json({ accounts });
}

export async function POST(request: Request) {
  if (!(await getAdminAccount())) return unauthorized();

  const body = (await request.json()) as {
    studentId?: string;
    name?: string;
    modules?: Partial<ModuleAccess>;
  };

  try {
    const account = await createRosterStudent({
      studentId: body.studentId ?? "",
      name: body.name ?? "",
      modules: body.modules,
    });
    return NextResponse.json({ account });
  } catch (error) {
    const message = error instanceof Error ? error.message : "无法新增学员";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function PATCH() {
  if (!(await getAdminAccount())) return unauthorized();
  return NextResponse.json(
    {
      error:
        "若要改密码或模块，请学员在「我的资料」自行修改密码；名单状态仍可在 Google 试算表维护后按「重新载入」。",
    },
    { status: 403 },
  );
}