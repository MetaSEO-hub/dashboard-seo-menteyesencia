/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly GOOGLE_SERVICE_ACCOUNT_JSON: string;
  readonly GSC_SITE_URL: string;
  readonly GA4_PROPERTY_ID: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
