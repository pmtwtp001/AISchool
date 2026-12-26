import { NextResponse } from "next/server";
import { getCurrentAccount } from "@/lib/session";
import { updateStudentPin, verifyStudentPin } from "@/lib/store";

export async function PATCH(request: Request) {
  const account = await getCurrentAccount();
  if (!account) {
    return NextResponse.json({ error: "没有权限" }, { status: 401 });
  }

  const body = (await request.json()) as { currentPin?: string; newPin?: string };
  const currentPin = body.currentPin?.trim() ?? "";
  const newPin = body.newPin?.trim() ?? "";

  if (!currentPin || !newPin) {
    return NextResponse.json({ error: "请填写目前密码与新密码" }, { status: 400 });
  }

  const ok = await verifyStudentPin(account.studentId, currentPin);
  if (!ok) {
    return NextResponse.json({ error: "目前密码不正确" }, { status: 400 });
  }

  if (currentPin === newPin) {
    return NextResponse.json({ error: "新密码不能与目前密码相同" }, { status: 400 });
  }

  try {
    const result = await updateStudentPin(account.studentId, newPin);
    return NextResponse.json({
      ok: true,
      sheetSynced: result.sheetSynced,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "无法更新密码";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}