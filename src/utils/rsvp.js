/**
 * RSVP submission.
 * - No endpoint configured: waits briefly and resolves (demo mode).
 * - Google Sheets (Apps Script web app URL, script.google.com/macros/...):
 *   sends JSON as text/plain, which Apps Script accepts without a CORS preflight.
 *   See google-apps-script/rsvp.gs for the sheet side.
 * - Formspree (or any JSON endpoint): POSTs the form data as JSON.
 */
export async function submitRSVP(data, endpoint) {
  if (!endpoint) {
    await new Promise((res) => setTimeout(res, 1100))
    console.info('[RSVP demo mode] Received:', data)
    return { ok: true }
  }

  const isAppsScript = endpoint.includes('script.google.com')

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: isAppsScript
      ? { 'Content-Type': 'text/plain;charset=utf-8' }
      : { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(data),
  })
  if (!response.ok) throw new Error('RSVP request failed')

  if (isAppsScript) {
    const result = await response.json().catch(() => null)
    if (!result?.ok) throw new Error(result?.error || 'RSVP was not saved')
  }
  return { ok: true }
}
