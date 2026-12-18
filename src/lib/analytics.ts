// Cookie-free visitor analytics with PostHog.
//
// What this does and does not do (keep PrivacyPage sections 03, 04, 06, 07 and 08 in step):
// - Sets no cookies and writes nothing to localStorage or sessionStorage
//   (cookieless_mode: 'always'). PostHog counts visitors with a hash it makes on its
//   own servers from IP address, browser details and a salt that changes every day,
//   so the same person shows as a new visitor each day.
// - Records page views, time on page and clicks on links and buttons.
// - No session recording, surveys, product tours, chat widget or feature flags.
// - Data goes to PostHog Cloud EU (Frankfurt).
// - Honours the browser's Do Not Track setting.
//
// It only runs in a production build with VITE_POSTHOG_KEY set. With no key, nothing
// loads and no request leaves the browser, so this file is safe to merge before the
// PostHog project exists.
//
// The PostHog project must have "Enable cookieless tracking" switched on
// (Settings > Project > Web analytics), or PostHog ignores every event this sends.

const key = import.meta.env.VITE_POSTHOG_KEY?.trim()
const host = import.meta.env.VITE_POSTHOG_HOST?.trim() || 'https://eu.i.posthog.com'

export function initAnalytics(): void {
  if (!import.meta.env.PROD || !key) return

  // Loaded on demand so visitors without analytics never download the library.
  void import('posthog-js')
    .then(({ default: posthog }) => {
      posthog.init(key, {
        api_host: host,
        ui_host: 'https://eu.posthog.com',
        defaults: '2026-08-30',

        // No cookies, no browser storage, no consent banner needed.
        cookieless_mode: 'always',
        person_profiles: 'identified_only',
        respect_dnt: true,

        // Page views on every route change in this single-page app, plus time on page.
        capture_pageview: 'history_change',
        capture_pageleave: true,
        // Clicks on links and buttons. Typed values in form fields are never captured.
        autocapture: true,

        // Everything below either needs browser storage or is not used on this site.
        disable_session_recording: true,
        disable_surveys: true,
        disable_product_tours: true,
        disable_conversations: true,
        disable_web_experiments: true,
        advanced_disable_flags: true,
      })
    })
    .catch(() => {
      // An ad blocker or a network failure must never break the site.
    })
}
