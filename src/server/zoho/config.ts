import "server-only";

// Zoho CRM credentials, read from the environment on the server only (see .env.example). `import "server-only"`
// makes the build fail if this module is ever pulled into browser code.
export type ZohoConfig = {
  clientId: string;
  clientSecret: string;
  refreshToken: string;
  /** Accounts server of the CRM's data centre, e.g. https://accounts.zoho.com or https://accounts.zoho.in. */
  accountsUrl: string;
};

export function getZohoConfig(): ZohoConfig | null {
  const { ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET, ZOHO_REFRESH_TOKEN, ZOHO_ACCOUNTS_URL } = process.env;
  if (!ZOHO_CLIENT_ID || !ZOHO_CLIENT_SECRET || !ZOHO_REFRESH_TOKEN) return null;
  return {
    clientId: ZOHO_CLIENT_ID,
    clientSecret: ZOHO_CLIENT_SECRET,
    refreshToken: ZOHO_REFRESH_TOKEN,
    accountsUrl: (ZOHO_ACCOUNTS_URL || "https://accounts.zoho.com").replace(/\/+$/, ""),
  };
}

export class ZohoError extends Error {
  constructor(
    message: string,
    readonly code: string,
    readonly status?: number,
    readonly details?: unknown,
  ) {
    super(message);
    this.name = "ZohoError";
  }
}

/** Zoho calls give up after this long, so a slow CRM never leaves a visitor waiting on the form. */
export const ZOHO_TIMEOUT_MS = 10_000;
