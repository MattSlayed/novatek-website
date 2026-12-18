/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** PostHog project API key (starts with phc_). Leave unset to ship the site with no analytics. */
  readonly VITE_POSTHOG_KEY?: string
  /** PostHog ingestion host. Defaults to PostHog Cloud EU. */
  readonly VITE_POSTHOG_HOST?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
