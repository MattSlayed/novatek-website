// Handles POST /api/enquiry from the contact form.
//
// The site used to have a form that only built a mailto: link, which did nothing
// when the visitor had no mail app, so enquiries were lost without anyone
// knowing. This handler exists so that a submission either reaches the inbox
// or the visitor is told plainly that it did not.
//
// Order of checks: method and origin, body size and shape, hidden field,
// Turnstile (verified here on the server, as Cloudflare requires), then send.
// Nothing is stored: the message exists only as the email it becomes.

export const TOPICS = [
  'NOVACORE demo',
  'Partnership',
  'Contract Analyst',
  'Careers',
  'Other',
] as const

export type Topic = (typeof TOPICS)[number]

export interface Enquiry {
  name: string
  email: string
  company: string
  country: string
  topic: Topic
  message: string
  locale: string
}

/** The one call the handler needs from an email sender. */
export interface EnquirySender {
  send(message: {
    from: { email: string; name: string }
    to: string
    replyTo: { email: string; name: string }
    subject: string
    text: string
  }): Promise<unknown>
}

export interface EnquiryConfig {
  sender: EnquirySender | undefined
  turnstileSecret: string | undefined
  fromAddress: string | undefined
  toAddress: string
  allowedOrigins: string[]
  /** Swappable for tests. */
  fetchFn?: typeof fetch
}

const LIMITS = {
  body: 16_000,
  name: 120,
  email: 254,
  company: 160,
  country: 80,
  message: 2_000,
} as const

// Deliberately loose: the real check is whether a reply arrives.
const EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/

const SITEVERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

function json(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  })
}

/** One line, no control characters: keeps header-bound text single-line. */
function oneLine(value: unknown, max: number): string {
  if (typeof value !== 'string') return ''
  return value
    .replace(/[\u0000-\u001f\u007f]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max)
}

/** Multi-line text: keeps line breaks, drops other control characters. */
function multiLine(value: unknown, max: number): string {
  if (typeof value !== 'string') return ''
  return value
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000b-\u001f\u007f]+/g, '')
    .trim()
    .slice(0, max)
}

export type ParseResult =
  | { ok: true; enquiry: Enquiry; token: string; honeypot: boolean }
  | { ok: false; field: string }

export function parseEnquiry(raw: unknown): ParseResult {
  if (typeof raw !== 'object' || raw === null) return { ok: false, field: 'body' }
  const r = raw as Record<string, unknown>

  const name = oneLine(r.name, LIMITS.name)
  const email = oneLine(r.email, LIMITS.email)
  const company = oneLine(r.company, LIMITS.company)
  const country = oneLine(r.country, LIMITS.country)
  const message = multiLine(r.message, LIMITS.message)
  const topic = TOPICS.find((t) => t === r.topic)
  const locale = r.locale === 'ja' ? 'ja' : 'en'
  const token = typeof r.turnstileToken === 'string' ? r.turnstileToken.slice(0, 2_048) : ''
  const honeypot = typeof r.website === 'string' && r.website.trim() !== ''

  if (!name) return { ok: false, field: 'name' }
  if (!EMAIL_RE.test(email)) return { ok: false, field: 'email' }
  if (!company) return { ok: false, field: 'company' }
  if (!topic) return { ok: false, field: 'topic' }
  if (!message) return { ok: false, field: 'message' }

  return {
    ok: true,
    enquiry: { name, email, company, country, topic, message, locale },
    token,
    honeypot,
  }
}

export function composeEmail(e: Enquiry): { subject: string; text: string } {
  // Already cleaned by parseEnquiry; cleaned again here because the subject is a header.
  const name = oneLine(e.name, LIMITS.name)
  const company = oneLine(e.company, LIMITS.company)
  const from = e.country ? `${company}, ${oneLine(e.country, LIMITS.country)}` : company
  const subject = `${e.locale === 'ja' ? '[JA] ' : ''}Website query: ${e.topic} - ${name} (${company})`
  const text = [
    `New query from the website contact form.`,
    ``,
    `Name:     ${e.name}`,
    `Email:    ${e.email}`,
    `Company:  ${from}`,
    `About:    ${e.topic}`,
    `Page:     ${e.locale === 'ja' ? 'Japanese' : 'English'}`,
    ``,
    `Message:`,
    e.message,
    ``,
    `---`,
    `Press Reply to answer ${e.name} directly.`,
  ].join('\n')
  return { subject: subject.slice(0, 200), text }
}

async function verifyTurnstile(
  token: string,
  secret: string,
  ip: string | null,
  fetchFn: typeof fetch,
): Promise<boolean> {
  if (!token) return false
  const form = new FormData()
  form.append('secret', secret)
  form.append('response', token)
  if (ip) form.append('remoteip', ip)
  try {
    const res = await fetchFn(SITEVERIFY, { method: 'POST', body: form })
    if (!res.ok) return false
    const data = (await res.json()) as { success?: boolean }
    return data.success === true
  } catch {
    // Fail closed: if the check cannot run, the submission is not trusted.
    return false
  }
}

export async function handleEnquiry(request: Request, config: EnquiryConfig): Promise<Response> {
  if (request.method !== 'POST') {
    return new Response(null, { status: 405, headers: { Allow: 'POST' } })
  }

  const origin = request.headers.get('Origin')
  if (!origin || !config.allowedOrigins.includes(origin)) {
    return json(403, { ok: false, error: 'origin' })
  }

  // Not configured yet: say so, so the page shows the email address instead.
  if (!config.sender || !config.turnstileSecret || !config.fromAddress) {
    return json(503, { ok: false, error: 'unavailable' })
  }

  const length = Number(request.headers.get('Content-Length') ?? '0')
  if (length > LIMITS.body) return json(413, { ok: false, error: 'too_large' })

  let raw: unknown
  try {
    const body = await request.text()
    if (body.length > LIMITS.body) return json(413, { ok: false, error: 'too_large' })
    raw = JSON.parse(body)
  } catch {
    return json(400, { ok: false, error: 'invalid' })
  }

  const parsed = parseEnquiry(raw)
  if (!parsed.ok) return json(400, { ok: false, error: 'invalid', field: parsed.field })

  // Bots that fill the hidden field get the same answer as people, and no email.
  if (parsed.honeypot) return json(200, { ok: true })

  const human = await verifyTurnstile(
    parsed.token,
    config.turnstileSecret,
    request.headers.get('CF-Connecting-IP'),
    config.fetchFn ?? fetch,
  )
  if (!human) return json(400, { ok: false, error: 'verification' })

  const { subject, text } = composeEmail(parsed.enquiry)
  try {
    await config.sender.send({
      from: { email: config.fromAddress, name: 'NOVATEK website' },
      to: config.toAddress,
      replyTo: { email: parsed.enquiry.email, name: parsed.enquiry.name },
      subject,
      text,
    })
  } catch (err) {
    const code = (err as { code?: string } | null)?.code ?? 'unknown'
    console.error('enquiry send failed', code)
    return json(502, { ok: false, error: 'send_failed' })
  }

  return json(200, { ok: true })
}
