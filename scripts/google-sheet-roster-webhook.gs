/**
 * CS AI 学员站 — 试算表 Webhook（改密码 + 后台新增学员）
 *
 * 1. 打开你的 Google 试算表 → 扩展程序 → Apps Script
 * 2. 贴上此文件全部内容，储存
 * 3. 项目设置 → 脚本属性 → 新增 WEBHOOK_SECRET（随机长字串）
 * 4. 部署 → 管理部署 → 编辑 → 新版本 → 部署（改代码后务必建新版本）
 *    - 类型「网页应用」、执行身份：我、存取：任何人
 * 5. 网页应用 URL → STUDENT_ROSTER_WEBHOOK_URL
 *    同一 secret → STUDENT_ROSTER_WEBHOOK_SECRET（须与脚本属性 WEBHOOK_SECRET 相同）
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

function normalizeId(value) {
  return String(value || "")
    .trim()
    .toLowerCase();
}

function boolYesNo(flag) {
  return flag ? "yes" : "no";
}

function getSheetAndHeaders() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var values = sheet.getDataRange().getValues();
  if (values.length < 1) {
    throw new Error("sheet empty");
  }
  return { sheet: sheet, headers: values[0], values: values };
}

function findStudentRow(values, idIdx, studentId) {
  for (var r = 1; r < values.length; r++) {
    if (normalizeId(values[r][idIdx]) === studentId) {
      return r;
    }
  }
  return -1;
}

function handleUpdatePin(body) {
  var studentId = normalizeId(body.studentId);
  var pin = String(body.pin || "").trim();
  if (!studentId || !pin) {
    return jsonResponse({ ok: false, error: "missing studentId or pin" });
  }

  var pack = getSheetAndHeaders();
  var headers = pack.headers;
  var values = pack.values;
  var idIdx = headerIndex(headers, ["studentid", "学号", "學號", "id", "帐号", "账号", "帳號"]);
  var pinIdx = headerIndex(headers, ["pin", "密码", "密碼", "pass"]);
  if (idIdx < 0 || pinIdx < 0) {
    return jsonResponse({ ok: false, error: "missing studentId or pin column" });
  }

  var rowIndex = findStudentRow(values, idIdx, studentId);
  if (rowIndex < 0) {
    return jsonResponse({ ok: false, error: "student not found" });
  }

  pack.sheet.getRange(rowIndex + 1, pinIdx + 1).setValue(pin);
  return jsonResponse({ ok: true });
}

function cellForHeader(header, student) {
  var key = String(header).trim().toLowerCase();
  var modules = student.modules || {};

  if (["studentid", "学号", "學號", "id", "帐号", "账号", "帳號"].indexOf(key) >= 0) {
    return student.studentId;
  }
  if (["pin", "密码", "密碼", "pass"].indexOf(key) >= 0) {
    return student.pin;
  }
  if (["name", "姓名", "名称", "名稱"].indexOf(key) >= 0) {
    return student.name;
  }
  if (["role", "角色"].indexOf(key) >= 0) {
    return student.role || "student";
  }
  if (["status", "状态", "狀態"].indexOf(key) >= 0) {
    return student.status || "active";
  }
  if (["home", "首页", "首頁"].indexOf(key) >= 0) {
    return boolYesNo(modules.home !== false);
  }
  if (["inspiration", "灵感库", "靈感庫"].indexOf(key) >= 0) {
    return boolYesNo(!!modules.inspiration);
  }
  if (["toolbox", "百宝箱"].indexOf(key) >= 0) {
    return boolYesNo(!!modules.toolbox);
  }
  if (["vip"].indexOf(key) >= 0) {
    return boolYesNo(!!modules.vip);
  }
  if (["profile", "我的资料", "我的資料", "资料", "資料"].indexOf(key) >= 0) {
    return boolYesNo(modules.profile !== false);
  }
  return "";
}

function handleAddStudent(body) {
  var student = body.student;
  if (!student) {
    return jsonResponse({ ok: false, error: "missing student" });
  }

  var studentId = normalizeId(student.studentId);
  var pin = String(student.pin || "").trim();
  var name = String(student.name || "").trim();
  if (!studentId || !pin || !name) {
    return jsonResponse({ ok: false, error: "missing studentId, pin or name" });
  }

  student.studentId = studentId;
  student.pin = pin;
  student.name = name;
  student.role = student.role || "student";
  student.status = student.status || "active";

  var pack = getSheetAndHeaders();
  var headers = pack.headers;
  var idIdx = headerIndex(headers, ["studentid", "学号", "學號", "id", "帐号", "账号", "帳號"]);
  if (idIdx < 0) {
    return jsonResponse({ ok: false, error: "missing studentId column" });
  }

  if (findStudentRow(pack.values, idIdx, studentId) >= 0) {
    return jsonResponse({ ok: false, error: "student already exists" });
  }

  var row = headers.map(function (h) {
    return cellForHeader(h, student);
  });
  pack.sheet.appendRow(row);
  return jsonResponse({ ok: true });
}

function doPost(e) {
  try {
    var props = PropertiesService.getScriptProperties();
    var expectedSecret = props.getProperty("WEBHOOK_SECRET") || "";
    var body = JSON.parse(e.postData.contents);

    if (!expectedSecret || body.secret !== expectedSecret) {
      return jsonResponse({ ok: false, error: "unauthorized" });
    }

    if (body.action === "updatePin") {
      return handleUpdatePin(body);
    }
    if (body.action === "addStudent") {
      return handleAddStudent(body);
    }

    return jsonResponse({ ok: false, error: "unknown action" });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}