/**
 * RSVP submission.
 * - No endpoint configured: waits briefly and resolves (demo mode).
 * - Formspree (or any JSON endpoint): POSTs the form data.
 * Swap this function out to integrate Google Forms, Airtable, Supabase, etc.
 */
export async function submitRSVP(data, endpoint) {
  if (!endpoint) {
    await new Promise((res) => setTimeout(res, 1100))
    console.info('[RSVP demo mode] Received:', data)
    return { ok: true }
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(data),
  })
  if (!response.ok) throw new Error('The RSVP could not be sent. Check your connection and try again.')
  return { ok: true }
}
