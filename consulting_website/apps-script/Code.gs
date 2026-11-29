/**
 * Drezdan Analytics: resource signup backend (Google Apps Script web app)
 *
 * Receives authenticated JSON POSTs from the Next.js server (never from the
 * browser), keeps the signup log in a private Google Sheet, and sends the access
 * email with MailApp. Setup steps: docs/ai-outside-the-9-to-5.md
 *
 * Script Properties (Project Settings > Script properties):
 *   API_SECRET      shared secret, must equal GOOGLE_SIGNUP_SECRET in Next.js
 *   SPREADSHEET_ID  id of the private signup spreadsheet
 *
 * Operations (all require the secret): createSignup, validateToken,
 * validateSession, recordAccess, resendLink.
 *
 * Raw access tokens are never stored. Only SHA-256 hashes are written to the
 * sheet. Request bodies (which contain the emailed link) are never logged.
 */

var SIGNUP_SHEET = 'Signups';
var SUMMARY_SHEET = 'Summary';
var HEADERS = [
  'Signup ID', 'Email', 'Signup Date', 'Resource ID', 'Token Hash',
  'Token Created Date', 'Access Status', 'Email Sent', 'Sent Date',
  'First Access Date', 'Last Access Date'
];
// 1-based column numbers
var COL = { ID: 1, EMAIL: 2, SIGNUP_DATE: 3, RESOURCE: 4, TOKEN_HASH: 5, TOKEN_DATE: 6,
            STATUS: 7, EMAIL_SENT: 8, SENT_DATE: 9, FIRST: 10, LAST: 11 };

// Keep in sync with lib/resources/config.ts
var ALLOWED_RESOURCES = ['ai-health-assistant'];

var LIMITS = {
  ipPerHour: 10,            // signup/resend attempts per hashed IP per hour
  resendCooldownMinutes: 10, // minimum gap between link emails to the same signup
  minDailyMailQuota: 10     // stop sending when MailApp quota is nearly used up
};
var SENDER_NAME = 'Drezdan | Drezdan Analytics';

// ── ENTRY POINT ──────────────────────────────────────────────────────────────

function doPost(e) {
  var req;
  try {
    req = JSON.parse(e.postData.contents);
  } catch (err) {
    return respond_({ ok: false, status: 'bad_request' });
  }
  if (!authenticated_(req)) return respond_({ ok: false, status: 'unauthorized' });

  try {
    switch (req.op) {
      case 'createSignup':    return respond_(createSignup_(req));
      case 'resendLink':      return respond_(resendLink_(req));
      case 'validateToken':   return respond_(validateToken_(req));
      case 'validateSession': return respond_(validateSession_(req));
      case 'recordAccess':    return respond_(recordAccess_(req));
      default:                return respond_({ ok: false, status: 'bad_request' });
    }
  } catch (err) {
    console.error('Operation failed: ' + (err && err.message)); // no payload in logs
    return respond_({ ok: false, status: 'error' });
  }
}

function respond_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function authenticated_(req) {
  var expected = PropertiesService.getScriptProperties().getProperty('API_SECRET');
  if (!expected || !req || typeof req.secret !== 'string') return false;
  return constantTimeEquals_(req.secret, expected);
}

function constantTimeEquals_(a, b) {
  var diff = a.length ^ b.length;
  var len = Math.max(a.length, b.length);
  for (var i = 0; i < len; i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}

// ── OPERATIONS ───────────────────────────────────────────────────────────────

function createSignup_(req) {
  var input = readSendInput_(req);
  if (!input) return { ok: false, status: 'bad_request' };

  return withLock_(function () {
    if (!underIpLimit_(input.ipHash)) return { ok: false, status: 'rate_limited' };

    var sheet = signupSheet_();
    var rows = readRows_(sheet);
    var idx = findByEmail_(rows, input.email, input.resourceId);
    var now = new Date();

    if (idx === -1) {
      if (!mailQuotaOk_()) return { ok: false, status: 'rate_limited' };
      sheet.appendRow([Utilities.getUuid(), input.email, now, input.resourceId, input.tokenHash,
                       now, 'Active', 'No', '', '', '']);
      var rowNumber = sheet.getLastRow();
      if (sendMail_(input.email, input.mail)) {
        markSent_(sheet, rowNumber);
        return { ok: true, status: 'sent' };
      }
      return { ok: false, status: 'send_failed' };
    }

    var row = rows[idx];
    var rowNum = idx + 2;
    // Revoked, or already successfully delivered: do nothing (no duplicate email,
    // no token replacement). The user can request a new link via resendLink.
    if (row[COL.STATUS - 1] !== 'Active' || row[COL.EMAIL_SENT - 1] === 'Yes') {
      return { ok: true, status: 'existing' };
    }

    // Earlier delivery failed: controlled retry with the newly generated token.
    if (!mailQuotaOk_()) return { ok: false, status: 'rate_limited' };
    sheet.getRange(rowNum, COL.TOKEN_HASH).setValue(input.tokenHash);
    sheet.getRange(rowNum, COL.TOKEN_DATE).setValue(now);
    if (sendMail_(input.email, input.mail)) {
      markSent_(sheet, rowNum);
      return { ok: true, status: 'sent' };
    }
    return { ok: false, status: 'send_failed' };
  });
}

function resendLink_(req) {
  var input = readSendInput_(req);
  if (!input) return { ok: false, status: 'bad_request' };

  return withLock_(function () {
    if (!underIpLimit_(input.ipHash)) return { ok: false, status: 'rate_limited' };

    var sheet = signupSheet_();
    var rows = readRows_(sheet);
    var idx = findByEmail_(rows, input.email, input.resourceId);
    // Unknown email or revoked access: do nothing, and say nothing different.
    if (idx === -1 || rows[idx][COL.STATUS - 1] !== 'Active') return { ok: true, status: 'noop' };

    var row = rows[idx];
    var rowNum = idx + 2;
    var now = new Date();
    var lastIssued = row[COL.TOKEN_DATE - 1];
    if (lastIssued instanceof Date &&
        now.getTime() - lastIssued.getTime() < LIMITS.resendCooldownMinutes * 60000) {
      return { ok: true, status: 'noop' };
    }
    if (!mailQuotaOk_()) return { ok: false, status: 'rate_limited' };

    var prevHash = row[COL.TOKEN_HASH - 1];
    var prevDate = row[COL.TOKEN_DATE - 1];
    // Replace the token (signup date is preserved). Old link stops working.
    sheet.getRange(rowNum, COL.TOKEN_HASH).setValue(input.tokenHash);
    sheet.getRange(rowNum, COL.TOKEN_DATE).setValue(now);
    if (sendMail_(input.email, input.mail)) {
      markSent_(sheet, rowNum);
      return { ok: true, status: 'sent' };
    }
    // Send failed: put the old token back so the user is not locked out.
    sheet.getRange(rowNum, COL.TOKEN_HASH).setValue(prevHash);
    sheet.getRange(rowNum, COL.TOKEN_DATE).setValue(prevDate);
    return { ok: false, status: 'send_failed' };
  });
}

// Does this token hash belong to an Active signup for the resource?
// Returns only an opaque signup id, never email or other signup fields.
function validateToken_(req) {
  if (!validResource_(req.resourceId) || !isHash_(req.tokenHash)) {
    return { ok: true, authorized: false };
  }
  var rows = readRows_(signupSheet_());
  for (var i = 0; i < rows.length; i++) {
    var r = rows[i];
    if (r[COL.RESOURCE - 1] === req.resourceId &&
        r[COL.TOKEN_HASH - 1] === req.tokenHash &&
        r[COL.STATUS - 1] === 'Active') {
      return { ok: true, authorized: true, signupId: r[COL.ID - 1] };
    }
  }
  return { ok: true, authorized: false };
}

// Re-checks that a cookie's signup is still Active (so revoking a row takes effect).
function validateSession_(req) {
  if (!validResource_(req.resourceId) || typeof req.signupId !== 'string') {
    return { ok: true, authorized: false };
  }
  var rows = readRows_(signupSheet_());
  var idx = findById_(rows, req.signupId, req.resourceId);
  return { ok: true, authorized: idx !== -1 && rows[idx][COL.STATUS - 1] === 'Active' };
}

// First Access Date is written once and never overwritten; Last Access Date updates.
function recordAccess_(req) {
  if (!validResource_(req.resourceId) || typeof req.signupId !== 'string') {
    return { ok: false, status: 'bad_request' };
  }
  return withLock_(function () {
    var sheet = signupSheet_();
    var rows = readRows_(sheet);
    var idx = findById_(rows, req.signupId, req.resourceId);
    if (idx === -1 || rows[idx][COL.STATUS - 1] !== 'Active') return { ok: true, status: 'noop' };
    var rowNum = idx + 2;
    var now = new Date();
    if (!rows[idx][COL.FIRST - 1]) sheet.getRange(rowNum, COL.FIRST).setValue(now);
    sheet.getRange(rowNum, COL.LAST).setValue(now);
    return { ok: true, status: 'recorded' };
  });
}

// ── HELPERS ──────────────────────────────────────────────────────────────────

function readSendInput_(req) {
  var email = normalizeEmail_(req.email);
  var mail = req.mail;
  if (!email || !validResource_(req.resourceId) || !isHash_(req.tokenHash)) return null;
  if (!mail || typeof mail.subject !== 'string' || typeof mail.html !== 'string' ||
      typeof mail.text !== 'string' || mail.subject.length > 200 ||
      mail.html.length > 50000 || mail.text.length > 20000) return null;
  return {
    email: email,
    resourceId: req.resourceId,
    tokenHash: req.tokenHash,
    mail: mail,
    ipHash: typeof req.ipHash === 'string' ? req.ipHash.slice(0, 64) : 'unknown'
  };
}

function normalizeEmail_(value) {
  if (typeof value !== 'string') return null;
  var email = value.trim().toLowerCase();
  if (email.length < 5 || email.length > 254) return null;
  return /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/.test(email) ? email : null;
}

function validResource_(id) { return typeof id === 'string' && ALLOWED_RESOURCES.indexOf(id) !== -1; }
function isHash_(h) { return typeof h === 'string' && /^[a-f0-9]{64}$/.test(h); }

function withLock_(fn) {
  var lock = LockService.getScriptLock();
  lock.waitLock(30000); // serializes writes so duplicate signups cannot be created
  try { return fn(); } finally { lock.releaseLock(); }
}

// Durable per-client limit (CacheService is shared by every execution).
function underIpLimit_(ipHash) {
  var cache = CacheService.getScriptCache();
  var key = 'ip:' + ipHash;
  var n = parseInt(cache.get(key) || '0', 10);
  if (n >= LIMITS.ipPerHour) return false;
  cache.put(key, String(n + 1), 3600);
  return true;
}

function mailQuotaOk_() { return MailApp.getRemainingDailyQuota() >= LIMITS.minDailyMailQuota; }

function sendMail_(to, mail) {
  try {
    MailApp.sendEmail({ to: to, subject: mail.subject, body: mail.text, htmlBody: mail.html, name: SENDER_NAME });
    return true;
  } catch (err) {
    console.error('MailApp send failed: ' + (err && err.message));
    return false;
  }
}

function markSent_(sheet, rowNum) {
  sheet.getRange(rowNum, COL.EMAIL_SENT).setValue('Yes');
  sheet.getRange(rowNum, COL.SENT_DATE).setValue(new Date());
}

function signupSheet_() {
  var id = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  var sheet = SpreadsheetApp.openById(id).getSheetByName(SIGNUP_SHEET);
  if (!sheet) throw new Error('Signups sheet missing: run setup()');
  return sheet;
}

function readRows_(sheet) {
  var last = sheet.getLastRow();
  if (last < 2) return [];
  return sheet.getRange(2, 1, last - 1, HEADERS.length).getValues();
}

function findByEmail_(rows, email, resourceId) {
  for (var i = 0; i < rows.length; i++) {
    if (String(rows[i][COL.EMAIL - 1]).toLowerCase() === email &&
        rows[i][COL.RESOURCE - 1] === resourceId) return i;
  }
  return -1;
}

function findById_(rows, signupId, resourceId) {
  for (var i = 0; i < rows.length; i++) {
    if (rows[i][COL.ID - 1] === signupId && rows[i][COL.RESOURCE - 1] === resourceId) return i;
  }
  return -1;
}

// ── ONE-TIME SETUP (run manually from the Apps Script editor) ───────────────

/**
 * Creates the "Signups" and "Summary" sheets in the spreadsheet named by the
 * SPREADSHEET_ID property, and triggers the Gmail/Sheets permission prompts.
 * Safe to run more than once.
 */
function setup() {
  var ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID'));
  MailApp.getRemainingDailyQuota(); // forces the "send email as you" authorization prompt

  var sheet = ss.getSheetByName(SIGNUP_SHEET) || ss.insertSheet(SIGNUP_SHEET);
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
  sheet.setFrozenRows(1);
  // Plain text so long hex hashes and ids are never turned into numbers.
  [COL.ID, COL.EMAIL, COL.RESOURCE, COL.TOKEN_HASH, COL.STATUS, COL.EMAIL_SENT].forEach(function (c) {
    sheet.getRange(2, c, 1000, 1).setNumberFormat('@');
  });
  [COL.SIGNUP_DATE, COL.TOKEN_DATE, COL.SENT_DATE, COL.FIRST, COL.LAST].forEach(function (c) {
    sheet.getRange(2, c, 1000, 1).setNumberFormat('yyyy-mm-dd hh:mm:ss');
  });
  sheet.getRange(2, COL.STATUS, 1000, 1).setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(['Active', 'Revoked'], true).build());
  sheet.getRange(2, COL.EMAIL_SENT, 1000, 1).setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(['Yes', 'No'], true).build());

  var sum = ss.getSheetByName(SUMMARY_SHEET) || ss.insertSheet(SUMMARY_SHEET);
  sum.clear();
  var S = 'Signups!';
  var metrics = [
    ['Metric', 'Value'],
    ['Total signups (one per email + resource)', '=COUNTA(' + S + 'A2:A)'],
    ['Unique emails', '=IFERROR(COUNTUNIQUE(FILTER(' + S + 'B2:B,' + S + 'B2:B<>"")),0)'],
    ['Emails sent', '=COUNTIF(' + S + 'H2:H,"Yes")'],
    ['Failed / outstanding sends', '=COUNTIFS(' + S + 'A2:A,"<>",' + S + 'H2:H,"No")'],
    ['Revoked', '=COUNTIF(' + S + 'G2:G,"Revoked")'],
    ['Signups that accessed the toolkit', '=COUNT(' + S + 'J2:J)'],
    ['Signup-to-access conversion', '=IFERROR(B7/B2,0)'],
    ['First access (earliest)', '=IFERROR(MIN(' + S + 'J2:J),"")'],
    ['Most recent access', '=IFERROR(MAX(' + S + 'K2:K),"")']
  ];
  sum.getRange(1, 1, metrics.length, 2).setFormulas(metrics);
  sum.getRange('A1:B1').setFontWeight('bold');
  sum.getRange('B8').setNumberFormat('0.0%');
  sum.getRange('B9:B10').setNumberFormat('yyyy-mm-dd hh:mm');
  sum.getRange('D1').setFormula('=QUERY(' + S + 'A2:K,"select D, count(A), count(J) where A is not null group by D label D \'Resource\', count(A) \'Signups\', count(J) \'Accessed\'",0)');
  sum.getRange('H1').setFormula('=QUERY(' + S + 'A2:K,"select toDate(C), count(A) where A is not null group by toDate(C) order by toDate(C) label toDate(C) \'Date\', count(A) \'Signups\'",0)');
  sum.setColumnWidth(1, 300);
}
