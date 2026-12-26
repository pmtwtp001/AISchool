import { normalizeStudentId } from "./roster";
import { RosterExtra } from "./types";

export type SheetPushResult =
  | { mode: "skipped" }
  | { mode: "webhook"; ok: true }
  | { mode: "webhook"; ok: false; error: string };

function webhookConfigured() {
  return Boolean(process.env.STUDENT_ROSTER_WEBHOOK_URL?.trim());
}

async function postWebhook(body: Record<string, unknown>): Promise<SheetPushResult> {
  const url = process.env.STUDENT_ROSTER_WEBHOOK_URL!.trim();
  const secret = process.env.STUDENT_ROSTER_WEBHOOK_SECRET?.trim() ?? "";

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...body, secret }),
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

/** 透过 Google 试算表 Apps Script Webhook 更新 pin 栏。 */
export async function pushPinToGoogleSheet(studentId: string, pin: string): Promise<SheetPushResult> {
  if (!webhookConfigured()) {
    return { mode: "skipped" };
  }

  return postWebhook({
    action: "updatePin",
    studentId: normalizeStudentId(studentId),
    pin: pin.trim(),
  });
}

/** 后台新增学员时，追加一行到 Google 试算表。 */
export async function pushAddStudentToGoogleSheet(student: RosterExtra): Promise<SheetPushResult> {
  if (!webhookConfigured()) {
    return { mode: "skipped" };
  }

  return postWebhook({
    action: "addStudent",
    student: {
      studentId: normalizeStudentId(student.studentId),
      pin: student.pin.trim(),
      name: student.name.trim(),
      role: student.role,
      status: student.status,
      modules: student.modules,
    },
  });
}