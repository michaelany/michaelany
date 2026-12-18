/// <reference types="vite/client" />
/// <reference types="vite-plugin-svgr/client" />

interface ViteTypeOptions {
  strictImportMetaEnv: unknown
}

interface ImportMetaEnv {
  readonly VITE_EMAIL_JS_SERVICE_ID: string
  readonly VITE_EMAIL_JS_TEMPLATE_ID: string
  readonly VITE_EMAIL_JS_USER_ID: string
  readonly VITE_GOOGLE_API_KEY: string
  readonly VITE_GOOGLE_RECAPTCHA_KEY: string
  readonly VITE_NEW_YEAR_MODE?: string
}
