// Panier priorities: saves the delivery dates chosen on the public page.
// Paste this into Extensions > Apps Script of a Google Sheet, then
// Deploy > New deployment > Web app, Execute as: Me, Who has access: Anyone.

const SHEET = 'Delivery dates';

function sheet_() {
  const ss = SpreadsheetApp.getActive();
  const s = ss.getSheetByName(SHEET) || ss.insertSheet(SHEET);
  if (s.getLastRow() === 0) s.appendRow(['Item', 'Delivery date', 'Updated']);
  return s;
}

function all_() {
  const out = {};
  sheet_().getDataRange().getDisplayValues().slice(1).forEach(function (r) {
    if (r[0] && /^\d{4}-\d{2}-\d{2}$/.test(r[1])) out[r[0]] = r[1];
  });
  return out;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return json_(all_());
}

function doPost(e) {
  let b = {};
  try { b = JSON.parse(e.postData.contents); } catch (_) {}
  const id = String(b.id || ''), date = String(b.date || '');
  if (!/^[a-z0-9-]{1,60}$/.test(id) || (date && !/^\d{4}-\d{2}-\d{2}$/.test(date))) return json_({ error: 'bad request' });
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const s = sheet_();
    const ids = s.getRange(1, 1, s.getLastRow(), 1).getValues().map(function (r) { return r[0]; });
    let row = ids.indexOf(id) + 1;
    if (!row) { s.appendRow([id, '', '']); row = s.getLastRow(); }
    s.getRange(row, 2).setNumberFormat('@').setValue(date);
    s.getRange(row, 3).setValue(new Date());
  } finally {
    lock.releaseLock();
  }
  return json_(all_());
}
