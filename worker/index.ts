// Worker entry. Static files are still served straight from ./dist; only
// /api/* reaches this code (see run_worker_first in wrangler.jsonc).

import { handleEnquiry, type EnquirySender } from './enquiry'

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> }
  /** send_email binding locked to info@novatekllc.co.za in wrangler.jsonc. */
  ENQUIRY_EMAIL?: EnquirySender
  /** Secret: set with `npx wrangler secret put TURNSTILE_SECRET_KEY`. */
  TURNSTILE_SECRET_KEY?: string
  ENQUIRY_FROM_ADDRESS?: string
  ENQUIRY_TO_ADDRESS?: string
  ALLOWED_ORIGINS?: string
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)

    if (url.pathname === '/api/enquiry') {
      return handleEnquiry(request, {
        sender: env.ENQUIRY_EMAIL,
        turnstileSecret: env.TURNSTILE_SECRET_KEY,
        fromAddress: env.ENQUIRY_FROM_ADDRESS,
        toAddress: env.ENQUIRY_TO_ADDRESS ?? 'info@novatekllc.co.za',
        allowedOrigins: (env.ALLOWED_ORIGINS ?? '')
          .split(',')
          .map((o) => o.trim())
          .filter(Boolean),
      })
    }

    if (url.pathname.startsWith('/api/')) {
      return new Response('Not found', { status: 404 })
    }

    return env.ASSETS.fetch(request)
  },
}
