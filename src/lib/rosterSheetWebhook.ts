import { normalizeStudentId } from "./roster";

export type SheetPushResult =
  | { mode: "skipped" }
  | { mode: "webhook"; ok: true }
  | { mode: "webhook"; ok: false; error: string };

/** 透过 Google 试算表 Apps Script Webhook 更新 pin 栏（需先部署脚本）。 */
export async function pushPinToGoogleSheet(studentId: string, pin: string): Promise<SheetPushResult> {
  const url = process.env.STUDENT_ROSTER_WEBHOOK_URL?.trim();
  if (!url) {
    return { mode: "skipped" };
  }

  const secret = process.env.STUDENT_ROSTER_WEBHOOK_SECRET?.trim() ?? "";

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "updatePin",
        secret,
        studentId: normalizeStudentId(studentId),
        pin: pin.trim(),
      }),
      cache: "no-store",
    });

    const text = await response.text();
    let data: { ok?: boolean; error?: string } = {};
    try {
      data = JSON.parse(text) as { ok?: boolean; error?: string };
    } catch {
      data = { error: text.slice(0, 200) || `HTTP ${response.status}` };
    }

    if (!response.ok || !data.ok) {
      return {
        mode: "webhook",
        ok: false,
        error: data.error ?? `试算表回传失败（${response.status}）`,
      };
    }

    return { mode: "webhook", ok: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : "无法连接试算表 Webhook";
    return { mode: "webhook", ok: false, error: message };
  }
}