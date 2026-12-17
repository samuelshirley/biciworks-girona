// Vercel Function: POST /api/contact
// Sends a contact-form message to the shop inbox through Resend.
// Needs RESEND_API_KEY on the Vercel project (see scripts/set-resend-key.sh).

const TO = 'biciworksgirona@gmail.com';
const FROM = 'BiciWorks website <website@biciworksgirona.com>';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

const field = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export async function POST(request: Request) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return json({ error: 'Email is not configured yet.' }, 500);

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Invalid request.' }, 400);
  }

  // Honeypot: real visitors never fill this hidden field.
  if (field(body.company, 200)) return json({ ok: true });

  const name = field(body.name, 100);
  const contact = field(body.contact, 200);
  const message = field(body.message, 5000);
  if (!name || !message) return json({ error: 'Name and message are required.' }, 400);

  const replyTo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) ? contact : undefined;
  const text = `Name: ${name}\nContact: ${contact || '(not given)'}\n\n${message}`;
  const html = `<p><strong>Name:</strong> ${escapeHtml(name)}<br><strong>Contact:</strong> ${escapeHtml(
    contact || '(not given)',
  )}</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: FROM,
      to: [TO],
      subject: `Website enquiry from ${name}`,
      text,
      html,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });

  if (!res.ok) {
    console.error('Resend error', res.status, await res.text());
    return json({ error: 'Could not send the message.' }, 502);
  }
  return json({ ok: true });
}
