import "server-only";
import { getZohoConfig, ZOHO_TIMEOUT_MS, ZohoError } from "./config";

// OAuth for Zoho: the long-lived refresh token (a secret in the environment) is exchanged for a short-lived access
// token, which is what the CRM API accepts. Zoho allows only a handful of these exchanges per ten minutes, so the
// access token is kept in memory until shortly before it expires and concurrent requests share one exchange.
export type ZohoSession = {
  accessToken: string;
  /** API host for this account's data centre, e.g. https://www.zohoapis.com (returned with the token). */
  apiDomain: string;
};

const EXPIRY_MARGIN_MS = 60_000;
let cached: (ZohoSession & { expiresAt: number }) | null = null;
let pending: Promise<ZohoSession> | null = null;

async function refresh(): Promise<ZohoSession> {
  const config = getZohoConfig();
  if (!config) throw new ZohoError("Zoho CRM credentials are not set", "NOT_CONFIGURED");

  const response = await fetch(`${config.accountsUrl}/oauth/v2/token`, {
    method: "POST",
    // In the body, not the URL, so the secrets stay out of access logs.
    body: new URLSearchParams({
      grant_type: "refresh_token",
      client_id: config.clientId,
      client_secret: config.clientSecret,
      refresh_token: config.refreshToken,
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(ZOHO_TIMEOUT_MS),
  });
  const body = (await response.json().catch(() => null)) as {
    access_token?: string;
    api_domain?: string;
    expires_in?: number;
    error?: string;
  } | null;
  // Zoho reports a bad client or refresh token as { error } — sometimes with a 200 status.
  if (!response.ok || !body?.access_token) {
    throw new ZohoError("Zoho did not issue an access token", body?.error || "TOKEN_REFUSED", response.status);
  }

  const session = { accessToken: body.access_token, apiDomain: body.api_domain || "https://www.zohoapis.com" };
  cached = { ...session, expiresAt: Date.now() + (body.expires_in ?? 3600) * 1000 - EXPIRY_MARGIN_MS };
  return session;
}

/** A valid access token and API host. Pass `force` after Zoho rejects a token to fetch a fresh one. */
export function getZohoSession({ force = false } = {}): Promise<ZohoSession> {
  if (!force && cached && cached.expiresAt > Date.now()) return Promise.resolve(cached);
  pending ??= refresh().finally(() => {
    pending = null;
  });
  return pending;
}
