import { NextResponse } from "next/server";
import { getCurrentAccount } from "@/lib/session";
import { canUseModule, saveProfile } from "@/lib/store";
import { FontSize } from "@/lib/types";

export async function PATCH(request: Request) {
  const account = await getCurrentAccount();
  if (!account) {
    return NextResponse.json({ error: "没有权限" }, { status: 401 });
  }
  const body = (await request.json()) as {
    displayName?: string;
    lineId?: string;
    phone?: string;
    fontSize?: FontSize;
  };
  const fontSizeOnly =
    body.fontSize !== undefined &&
    body.displayName === undefined &&
    body.lineId === undefined &&
    body.phone === undefined;
  if (!fontSizeOnly && !canUseModule(account, "profile")) {
    return NextResponse.json({ error: "没有权限" }, { status: 401 });
  }
  const saved = await saveProfile(account.studentId, body);
  return NextResponse.json({ profile: saved.profile });
}
