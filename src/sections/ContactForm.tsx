import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import { company, enquiryForm, enquiryTopics } from '@/data/site'

// Posts to /api/enquiry (worker/enquiry.ts), which checks Turnstile on the
// server and emails info@. Unlike the old mailto: form, every outcome is shown:
// sent, or failed with the address and phone number to use instead.
//
// Turnstile's script is a third-party script, so it loads only once someone
// starts filling the form. Visitors who never touch the form load nothing from
// Cloudflare's challenge service.

const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY
const TURNSTILE_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

interface TurnstileApi {
  render(
    el: HTMLElement,
    options: {
      sitekey: string
      callback: (token: string) => void
      'expired-callback'?: () => void
      'error-callback'?: () => void
      appearance?: 'always' | 'execute' | 'interaction-only'
      size?: 'normal' | 'flexible' | 'compact'
    },
  ): string
  reset(widgetId?: string): void
  remove(widgetId: string): void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

let turnstileLoader: Promise<TurnstileApi> | null = null

function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile)
  if (turnstileLoader) return turnstileLoader
  turnstileLoader = new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = TURNSTILE_SRC
    script.async = true
    script.onload = () =>
      window.turnstile ? resolve(window.turnstile) : reject(new Error('turnstile missing'))
    script.onerror = () => {
      turnstileLoader = null
      reject(new Error('turnstile failed to load'))
    }
    document.head.appendChild(script)
  })
  return turnstileLoader
}

type Status = 'idle' | 'sending' | 'sent' | 'verification' | 'invalid' | 'failed'
type FieldName = 'name' | 'email' | 'company' | 'country' | 'topic' | 'message'

const inputClass =
  'w-full rounded-sharp border border-slate-200 bg-white px-3.5 py-2.5 text-charcoal placeholder:text-slate-400 transition-colors focus-visible:outline-none focus-visible:border-cobalt-600 focus-visible:ring-2 focus-visible:ring-cobalt-600/30 aria-[invalid=true]:border-red-600'

const labelClass = 'text-micro font-mono uppercase tracking-[0.14em] text-charcoal/60'

export function ContactForm({ locale = 'en' }: { locale?: 'en' | 'ja' }) {
  const [status, setStatus] = useState<Status>('idle')
  const [badField, setBadField] = useState<FieldName | null>(null)
  const tokenRef = useRef('')
  const widgetRef = useRef<HTMLDivElement>(null)
  const widgetId = useRef<string | null>(null)
  const started = useRef(false)

  const startTurnstile = useCallback(() => {
    if (started.current || !SITE_KEY) return
    started.current = true
    loadTurnstile()
      .then((ts) => {
        if (!widgetRef.current) return
        widgetId.current = ts.render(widgetRef.current, {
          sitekey: SITE_KEY,
          appearance: 'interaction-only',
          size: 'flexible',
          callback: (t: string) => {
            tokenRef.current = t
          },
          'expired-callback': () => {
            tokenRef.current = ''
          },
          'error-callback': () => {
            tokenRef.current = ''
          },
        })
      })
      .catch(() => {
        started.current = false
      })
  }, [])

  useEffect(() => {
    return () => {
      if (widgetId.current && window.turnstile) window.turnstile.remove(widgetId.current)
    }
  }, [])

  // The check usually finishes in the background while the visitor types. If
  // they press Send first, wait a few seconds for it rather than failing.
  async function waitForToken(ms = 8000): Promise<string> {
    const until = Date.now() + ms
    while (!tokenRef.current && Date.now() < until) {
      await new Promise((r) => setTimeout(r, 200))
    }
    return tokenRef.current
  }

  const resetTurnstile = () => {
    tokenRef.current = ''
    if (widgetId.current && window.turnstile) window.turnstile.reset(widgetId.current)
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setBadField(null)

    setStatus('sending')
    startTurnstile()
    const token = await waitForToken()
    if (!token) {
      setStatus('verification')
      return
    }

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          company: data.get('company'),
          country: data.get('country'),
          topic: data.get('topic'),
          message: data.get('message'),
          website: data.get('website'),
          locale,
          turnstileToken: token,
        }),
      })
      const body = (await res.json().catch(() => ({}))) as {
        ok?: boolean
        error?: string
        field?: FieldName
      }

      if (res.ok && body.ok) {
        form.reset()
        resetTurnstile()
        setStatus('sent')
        return
      }
      resetTurnstile()
      if (body.error === 'verification') return setStatus('verification')
      if (body.error === 'invalid' && body.field) {
        setBadField(body.field)
        return setStatus('invalid')
      }
      setStatus('failed')
    } catch {
      resetTurnstile()
      setStatus('failed')
    }
  }

  // No site key at build time: the form can't pass the spam check, so it is
  // not shown, and the plain address below it does the job on its own.
  if (!SITE_KEY) return null

  if (status === 'sent') {
    return (
      <div role="status" className="flex flex-col items-start gap-4">
        <p className="text-body-lg text-navy-500">{enquiryForm.sent}</p>
        <Button type="button" variant="ghost" size="sm" onClick={() => setStatus('idle')}>
          {enquiryForm.sendAnother}
        </Button>
      </div>
    )
  }

  const f = enquiryForm.fields
  const invalid = (name: FieldName) => (badField === name ? true : undefined)

  return (
    <form
      onSubmit={onSubmit}
      onFocusCapture={startTurnstile}
      className="flex flex-col gap-5"
      aria-labelledby="enquiry-heading"
    >
      <h3 id="enquiry-heading" className="font-display text-h3 text-navy-500 tracking-tight">
        {enquiryForm.heading}
      </h3>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className={labelClass}>{f.name}</span>
          <input
            name="name"
            required
            maxLength={120}
            autoComplete="name"
            className={inputClass}
            aria-invalid={invalid('name')}
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className={labelClass}>{f.email}</span>
          <input
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            className={inputClass}
            aria-invalid={invalid('email')}
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className={labelClass}>{f.company}</span>
          <input
            name="company"
            required
            maxLength={160}
            autoComplete="organization"
            className={inputClass}
            aria-invalid={invalid('company')}
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className={labelClass}>{f.country}</span>
          <input
            name="country"
            maxLength={80}
            autoComplete="country-name"
            className={inputClass}
            aria-invalid={invalid('country')}
          />
        </label>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className={labelClass}>{f.topic}</span>
        <select
          name="topic"
          required
          defaultValue=""
          className={inputClass}
          aria-invalid={invalid('topic')}
        >
          <option value="" disabled>
            {f.topicPlaceholder}
          </option>
          {enquiryTopics.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1.5">
        <span className={labelClass}>{f.message}</span>
        <textarea
          name="message"
          required
          rows={5}
          maxLength={2000}
          placeholder={enquiryForm.messageHint}
          className={cn(inputClass, 'resize-y')}
          aria-invalid={invalid('message')}
        />
      </label>

      {/* Hidden from people and screen readers; only bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div ref={widgetRef} />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500 leading-relaxed">
          {enquiryForm.privacyNote} See our{' '}
          <Link to="/privacy" className="underline hover:text-cobalt-600 transition-colors">
            Privacy Policy
          </Link>
          .
        </p>
        <Button type="submit" withArrow disabled={status === 'sending'} className="shrink-0">
          {status === 'sending' ? enquiryForm.sending : enquiryForm.submit}
        </Button>
      </div>

      <div role="alert" aria-live="assertive" className="text-sm">
        {status === 'verification' && <p className="text-red-700">{enquiryForm.verification}</p>}
        {status === 'invalid' && <p className="text-red-700">{enquiryForm.invalid}</p>}
        {status === 'failed' && (
          <p className="text-red-700">
            {enquiryForm.failed}{' '}
            <a href={`mailto:${company.email}`} className="underline">
              {company.email}
            </a>{' '}
            or{' '}
            <a href={`tel:${company.phone.replace(/[^+\d]/g, '')}`} className="underline">
              {company.phone}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  )
}
