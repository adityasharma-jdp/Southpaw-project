/**
 * Southpaw Fight Club — Google Apps Script Web App
 *
 * Spreadsheet Tab: "Leads"
 * Columns:
 * A: Inquiry ID
 * B: Date & Time
 * C: Customer Name
 * D: Phone Number
 * E: Email
 * F: Interested Membership
 * G: Interested Program
 * H: Message
 *
 * Setup Instructions:
 * 1. Open your Google Sheet and rename/create a tab named "Leads".
 * 2. Open Extensions -> Apps Script and paste this file into Code.gs.
 * 3. (Recommended) Set a Script Property named APPS_SCRIPT_SECRET matching
 *    GOOGLE_APPS_SCRIPT_SECRET in your Next.js environment variables.
 * 4. Click Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone (requests are still validated by Next.js + optional secret)
 * 5. Copy the Web App URL into GOOGLE_APPS_SCRIPT_URL in .env.local and Vercel.
 */

const SHEET_NAME = "Leads";
const HEADERS = [
  "Inquiry ID",
  "Date & Time",
  "Customer Name",
  "Phone Number",
  "Email",
  "Interested Membership",
  "Interested Program",
  "Message",
];

const ALLOWED_MEMBERSHIPS = [
  "Monthly Membership ₹700",
  "Yearly Membership ₹8,200",
];

const ALLOWED_PROGRAMS = [
  "Boxing Training",
  "Weight Training",
  "Personal Training",
  "Strength & Conditioning",
];

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function cleanString(value, maxLength) {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, maxLength);
}

function generateInquiryId(now) {
  const datePart = Utilities.formatDate(now, "Asia/Kolkata", "yyyyMMdd");
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return "SFC-" + datePart + "-" + randomPart;
}

function getOrCreateLeadsSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#121212");
    headerRange.setFontColor("#FFFFFF");
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: "Empty request body." });
    }

    const data = JSON.parse(e.postData.contents);

    // Optional shared secret verification
    const expectedSecret =
      PropertiesService.getScriptProperties().getProperty(
        "APPS_SCRIPT_SECRET"
      );
    if (expectedSecret && data.secret !== expectedSecret) {
      return jsonResponse({ ok: false, error: "Unauthorized request." });
    }

    const fullName = cleanString(data.fullName, 100);
    const phone = cleanString(data.phone, 24);
    const email = cleanString(data.email, 140);
    const membership = cleanString(data.membership, 80);
    const program = cleanString(data.program, 80);
    const message = cleanString(data.message, 1000);

    if (!fullName || fullName.length < 2) {
      return jsonResponse({ ok: false, error: "Customer Name is required." });
    }

    const digitsOnly = phone.replace(/\D/g, "");
    if (!phone || digitsOnly.length < 10) {
      return jsonResponse({ ok: false, error: "Valid Phone Number is required." });
    }

    if (ALLOWED_MEMBERSHIPS.indexOf(membership) === -1) {
      return jsonResponse({ ok: false, error: "Invalid membership option." });
    }

    if (ALLOWED_PROGRAMS.indexOf(program) === -1) {
      return jsonResponse({ ok: false, error: "Invalid training program." });
    }

    lock.waitLock(10000);

    const sheet = getOrCreateLeadsSheet();
    const now = new Date();
    const inquiryId = generateInquiryId(now);
    const formattedDateTime = Utilities.formatDate(
      now,
      "Asia/Kolkata",
      "yyyy-MM-dd HH:mm:ss 'IST'"
    );

    sheet.appendRow([
      inquiryId,
      formattedDateTime,
      fullName,
      phone,
      email,
      membership,
      program,
      message,
    ]);

    return jsonResponse({
      ok: true,
      inquiryId: inquiryId,
      timestamp: formattedDateTime,
    });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: "Failed to record inquiry: " + err.message,
    });
  } finally {
    if (lock.hasLock()) {
      lock.releaseLock();
    }
  }
}

function doGet() {
  return jsonResponse({
    ok: true,
    service: "Southpaw Fight Club Leads Webhook",
  });
}
