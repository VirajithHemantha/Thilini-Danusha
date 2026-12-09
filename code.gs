/**
 * Thilini & Danusha wedding — RSVP + Wishes → Google Sheet
 *
 * Sheet: https://docs.google.com/spreadsheets/d/1YZ6qMcnju6bEvgt2zy3cuvLpf6GejMeovL4VgQWdKx8/edit
 *
 * SETUP (once):
 *  1. Open the sheet above → Extensions → Apps Script.
 *  2. Delete everything in Code.gs, paste this whole file, click Save.
 *  3. Deploy → New deployment → type "Web app"
 *       Execute as:      Me
 *       Who has access:  Anyone
 *     → Deploy → Authorize access (pick your Google account → Advanced → Allow).
 *  4. Copy the "Web app URL" (ends in /exec) and put it in the website's .env:
 *       NEXT_PUBLIC_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/XXXX/exec
 *  5. Open that URL in a browser: it should say {"ok":true,...}. Then redeploy the site.
 *
 * If you edit this script later: Deploy → Manage deployments → ✏️ → Version "New version" → Deploy
 * (the URL stays the same).
 */

var SPREADSHEET_ID = '1YZ6qMcnju6bEvgt2zy3cuvLpf6GejMeovL4VgQWdKx8';

var SHEETS = {
  rsvp: { name: 'RSVP', headers: ['Submitted At', 'Guest Name', 'No. of Guests', 'Event', 'Source'] },
  wish: { name: 'Wishes', headers: ['Submitted At', 'Name', 'Message', 'Event', 'Source'] },
};

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000); // avoid two guests writing the same row at once
  try {
    var body = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var payload = JSON.parse(body);

    var formType = String(payload.formType || '').toLowerCase();
    var config = SHEETS[formType];
    if (!config) throw new Error('Invalid formType. Expected "rsvp" or "wish".');

    var sheet = getSheet_(config);
    var submittedAt = payload.submittedAt ? new Date(payload.submittedAt) : new Date();
    var event = String(payload.event || 'wedding');
    var source = String(payload.source || 'website');

    if (formType === 'rsvp') {
      sheet.appendRow([submittedAt, clean_(payload.name), Number(payload.guests) || clean_(payload.guests), event, source]);
    } else {
      sheet.appendRow([submittedAt, clean_(payload.name), clean_(payload.message), event, source]);
    }

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Health check: open the /exec URL in a browser. */
function doGet() {
  return json_({ ok: true, message: 'Thilini & Danusha RSVP endpoint is live' });
}

function getSheet_(config) {
  var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  var sheet = ss.getSheetByName(config.name) || ss.insertSheet(config.name);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(config.headers);
    sheet.getRange(1, 1, 1, config.headers.length)
      .setFontWeight('bold')
      .setBackground('#f2d89c')
      .setFontColor('#3a3022');
    sheet.setFrozenRows(1);
    sheet.getRange('A:A').setNumberFormat('yyyy-mm-dd hh:mm');
    sheet.setColumnWidth(1, 150);
    sheet.setColumnWidth(2, 220);
    sheet.setColumnWidth(3, config === SHEETS.wish ? 420 : 120);
  }
  return sheet;
}

/** Trim, cap length, and stop text being treated as a spreadsheet formula. */
function clean_(value) {
  var s = String(value == null ? '' : value).trim().slice(0, 2000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
