export type GoogleSheetFormType = 'rsvp' | 'wish';

interface SubmitPayload {
  formType: GoogleSheetFormType;
  event?: string;
  name: string;
  guests?: string;
  dietary?: string;
  message?: string;
}

/** Apps Script web app for the Thilini & Danusha sheet (see code.gs). */
const SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbx5pXRdlYXTluc5W9Nwa5GLKzmrA4HbGBauozPpI2PYCWYSj-GnEUkmvE6KWJb1Ek-6DA/exec';

export async function submitToGoogleSheets(payload: SubmitPayload): Promise<void> {
  // no-cors: Apps Script doesn't send CORS headers, so the response is opaque.
  // text/plain keeps it a "simple" request (no preflight).
  await fetch(SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({
      ...payload,
      submittedAt: new Date().toISOString(),
      source: 'wedding-site',
    }),
  });
}
