export type GoogleSheetFormType = 'rsvp' | 'wish';

interface SubmitPayload {
  formType: GoogleSheetFormType;
  event?: string;
  name: string;
  guests?: string;
  dietary?: string;
  message?: string;
}

/**
 * Apps Script web-app URL (see code.gs for setup). Set in .env:
 *   NEXT_PUBLIC_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/XXXX/exec
 */
const SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL ?? '';

export async function submitToGoogleSheets(payload: SubmitPayload): Promise<void> {
  if (!SCRIPT_URL) throw new Error('NEXT_PUBLIC_GOOGLE_SCRIPT_URL is not set');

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
