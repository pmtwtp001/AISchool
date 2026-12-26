/**
 * CS AI 学员站 — 试算表密码回写（Apps Script）
 *
 * 1. 打开你的 Google 试算表 → 扩展程序 → Apps Script
 * 2. 贴上此文件全部内容，储存
 * 3. 项目设置 → 脚本属性 → 新增 WEBHOOK_SECRET（随机长字串）
 * 4. 部署 → 新增部署 → 类型「网页应用」
 *    - 执行身份：我
 *    - 存取：任何人（匿名可呼叫；靠 secret 验证）
 * 5. 复制网页应用 URL → 填入 Netlify 环境变量 STUDENT_ROSTER_WEBHOOK_URL
 *    同一 secret → STUDENT_ROSTER_WEBHOOK_SECRET
 */

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

function headerIndex(headers, names) {
  var normalized = headers.map(function (h) {
    return String(h).trim().toLowerCase();
  });
  for (var i = 0; i < names.length; i++) {
    var idx = normalized.indexOf(String(names[i]).toLowerCase());
    if (idx >= 0) return idx;
  }
  return -1;
}

function doPost(e) {
  try {
    var props = PropertiesService.getScriptProperties();
    var expectedSecret = props.getProperty("WEBHOOK_SECRET") || "";
    var body = JSON.parse(e.postData.contents);

    if (!expectedSecret || body.secret !== expectedSecret) {
      return jsonResponse({ ok: false, error: "unauthorized" });
    }

    if (body.action !== "updatePin") {
      return jsonResponse({ ok: false, error: "unknown action" });
    }

    var studentId = String(body.studentId || "")
      .trim()
      .toLowerCase();
    var pin = String(body.pin || "").trim();
    if (!studentId || !pin) {
      return jsonResponse({ ok: false, error: "missing studentId or pin" });
    }

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    var range = sheet.getDataRange();
    var values = range.getValues();
    if (values.length < 2) {
      return jsonResponse({ ok: false, error: "sheet empty" });
    }

    var headers = values[0];
    var idIdx = headerIndex(headers, ["studentid", "学号", "學號", "id", "帐号", "账号", "帳號"]);
    var pinIdx = headerIndex(headers, ["pin", "密码", "密碼", "pass"]);
    if (idIdx < 0 || pinIdx < 0) {
      return jsonResponse({ ok: false, error: "missing studentId or pin column" });
    }

    for (var r = 1; r < values.length; r++) {
      var rowId = String(values[r][idIdx] || "")
        .trim()
        .toLowerCase();
      if (rowId === studentId) {
        sheet.getRange(r + 1, pinIdx + 1).setValue(pin);
        return jsonResponse({ ok: true });
      }
    }

    return jsonResponse({ ok: false, error: "student not found" });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}