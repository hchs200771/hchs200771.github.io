// 網站表單後端：AI 課程報名意願、接案詢問，各自寫進獨立的試算表。
// 每筆回覆產生編號（C-0001／S-0001），並寄信通知站主。
// 部署：在 Apps Script 編輯器執行一次 setup()，再部署為網頁應用程式
// （執行身分：我；存取權：所有人）。

const FORMS = {
  course: {
    file: '網站表單｜AI 課程報名意願',
    title: 'AI 課程報名意願',
    prefix: 'C',
    fields: [
      { key: 'goals', label: '想用 AI 解決的事', required: true, multi: true, options: ['整理資料與報表', '回覆訊息與客服', '寫文案與社群貼文', '整理會議與筆記', '自動化重複流程', '其他'] },
      { key: 'oneThing', label: '最希望課程幫忙做到的一件事', max: 300 },
      { key: 'level', label: '目前使用 AI 的程度', required: true, options: ['還沒用過', '偶爾問 ChatGPT', '每天都在用', '寫過程式或自動化'] },
      { key: 'format', label: '偏好的上課方式', required: true, multi: true, options: ['實體工作坊', '一對一陪跑', '線上課程'] },
      { key: 'intent', label: '開課時是否參加', required: true, options: ['想，有開就報名', '可能，看時間和內容', '先了解看看'] },
      { key: 'time', label: '方便的時段', multi: true, options: ['平日白天', '平日晚上', '週末'] },
      { key: 'name', label: '稱呼', required: true, max: 50 },
      { key: 'email', label: 'Email', required: true, max: 120, email: true },
      { key: 'line', label: 'LINE ID', max: 50 },
      { key: 'note', label: '想補充的事', max: 1000 },
    ],
  },
  service: {
    file: '網站表單｜接案詢問',
    title: '接案詢問',
    prefix: 'S',
    fields: [
      { key: 'needs', label: '需求類型', required: true, multi: true, options: ['形象網站', '電商網站', '金流串接', '技術 SEO', '資安健檢', '既有網站改版或維護', '其他'] },
      { key: 'status', label: '目前狀況', required: true, options: ['還沒有網站', '有網站，想改版', '用開店平台，想換自架', '只需要單一功能', '其他'] },
      { key: 'url', label: '現有網站網址', max: 300 },
      { key: 'goal', label: '網站最重要的目標', required: true, options: ['建立品牌信任', '接到詢問或預約', '線上銷售', '其他'] },
      { key: 'budget', label: '預算區間', required: true, options: ['2 萬以下', '2–5 萬', '5–15 萬', '15 萬以上', '還不確定'] },
      { key: 'timeline', label: '希望上線時間', required: true, options: ['1 個月內', '1–3 個月', '3 個月以上', '還不確定'] },
      { key: 'fixedDate', label: '上線日期不能延後', options: ['是'] },
      { key: 'content', label: '文字和照片', options: ['都準備好了', '部分準備', '需要協助'] },
      { key: 'maintenance', label: '上線後維護', options: ['需要', '不需要', '還不確定'] },
      { key: 'reference', label: '參考網站或風格', max: 500 },
      { key: 'name', label: '稱呼', required: true, max: 50 },
      { key: 'email', label: 'Email', required: true, max: 120, email: true },
      { key: 'company', label: '公司／品牌', max: 100 },
      { key: 'detail', label: '補充說明', max: 2000 },
      { key: 'source', label: '從哪裡知道我', options: ['Google 搜尋', '朋友介紹', '校友會', '社群媒體', '其他'] },
    ],
  },
};

const SHEET_NAME = '回覆';
const RATE_LIMIT = 30; // 每 10 分鐘最多幾筆（兩份表單合計）

function doPost(e) {
  let lock;
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (data.website) return json_({ ok: true, ref: '' }); // 機器人陷阱欄位
    const form = FORMS[data.type];
    if (!form) return json_({ ok: false, error: 'unknown_form' });
    const row = validate_(form, data.fields || {});
    if (rateLimited_()) return json_({ ok: false, error: 'rate_limited' });

    lock = LockService.getScriptLock();
    lock.waitLock(10000);
    const ss = spreadsheet_(data.type);
    const sheet = ss.getSheetByName(SHEET_NAME);
    const ref = form.prefix + '-' + String(sheet.getLastRow()).padStart(4, '0');
    sheet.appendRow([ref, new Date()].concat(row.map(sheetText_)));
    lock.releaseLock();
    lock = null;

    notify_(form, row, ref, ss.getUrl());
    return json_({ ok: true, ref: ref });
  } catch (err) {
    return json_({ ok: false, error: err.message === 'invalid' ? 'invalid' : 'server_error' });
  } finally {
    if (lock) lock.releaseLock();
  }
}

function doGet() {
  return json_({ ok: true, forms: Object.keys(FORMS) });
}

// 在編輯器手動執行一次：命名試算表、建立第二份試算表、記下通知信箱。重複執行不會覆蓋已有資料。
function setup() {
  const props = PropertiesService.getScriptProperties();
  props.setProperty('NOTIFY_EMAIL', Session.getEffectiveUser().getEmail());
  Object.keys(FORMS).forEach((type, i) => {
    const form = FORMS[type];
    let ss = null;
    const id = props.getProperty('SHEET_' + type);
    if (id) ss = SpreadsheetApp.openById(id);
    if (!ss) ss = i === 0 ? SpreadsheetApp.getActiveSpreadsheet() : SpreadsheetApp.create(form.file);
    ss.rename(form.file);
    props.setProperty('SHEET_' + type, ss.getId());
    prepare_(ss, form);
  });
}

function prepare_(ss, form) {
  const sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
  sheet.setName(SHEET_NAME);
  if (sheet.getLastRow() <= 1) {
    sheet.clear();
    sheet.appendRow(['編號', '送出時間'].concat(form.fields.map((f) => f.label)));
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, form.fields.length + 2).setFontWeight('bold');
  }
  // 清掉舊版留下、沒有資料的工作表
  ss.getSheets().forEach((s) => {
    if (s.getSheetId() !== sheet.getSheetId() && s.getLastRow() <= 1) ss.deleteSheet(s);
  });
}

function spreadsheet_(type) {
  return SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET_' + type));
}

function validate_(form, input) {
  return form.fields.map((f) => {
    let v = input[f.key];
    if (f.multi) {
      v = Array.isArray(v) ? v.map(cleanText_).filter(Boolean) : [];
      if (v.some((x) => f.options.indexOf(x) === -1)) throw new Error('invalid');
      if (f.required && !v.length) throw new Error('invalid');
      return v.join('、');
    }
    v = cleanText_(v);
    if (f.required && !v) throw new Error('invalid');
    if (v && f.options && f.options.indexOf(v) === -1) throw new Error('invalid');
    if (f.max && v.length > f.max) throw new Error('invalid');
    if (v && f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) throw new Error('invalid');
    return v;
  });
}

function rateLimited_() {
  const cache = CacheService.getScriptCache();
  const count = Number(cache.get('submits') || 0);
  if (count >= RATE_LIMIT) return true;
  cache.put('submits', String(count + 1), 600);
  return false;
}

function notify_(form, row, ref, url) {
  const to = PropertiesService.getScriptProperties().getProperty('NOTIFY_EMAIL');
  if (!to) return;
  const get = (key) => row[form.fields.findIndex((f) => f.key === key)];
  const lines = [`編號：${ref}`].concat(form.fields.map((f, i) => `${f.label}：${row[i] || '（未填）'}`));
  lines.push('', `試算表：${url}`);
  MailApp.sendEmail({
    to: to,
    replyTo: get('email'),
    subject: `[網站表單] ${form.title} ${ref}：${get('name')}`,
    body: lines.join('\n'),
  });
}

function cleanText_(value) {
  return String(value == null ? '' : value).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim();
}

// 避免以 = + - @ 開頭的內容被試算表當成公式
function sheetText_(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function json_(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}
