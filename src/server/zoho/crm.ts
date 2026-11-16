import "server-only";
import { ZOHO_TIMEOUT_MS, ZohoError } from "./config";
import { getZohoSession } from "./token";

// Zoho CRM REST API (v8). Only what the site needs: inserting one record into a module.
const API_VERSION = "v8";

type ZohoRecordResult = {
  code: string;
  status: "success" | "error";
  message: string;
  details?: { id?: string } & Record<string, unknown>;
};

async function post(path: string, payload: unknown, retry = true): Promise<Response> {
  const session = await getZohoSession({ force: !retry });
  const response = await fetch(`${session.apiDomain}/crm/${API_VERSION}/${path}`, {
    method: "POST",
    headers: { Authorization: `Zoho-oauthtoken ${session.accessToken}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    cache: "no-store",
    signal: AbortSignal.timeout(ZOHO_TIMEOUT_MS),
  });
  // The token can be revoked or expire early on Zoho's side: get a new one and try once more.
  if (response.status === 401 && retry) return post(path, payload, false);
  return response;
}

/** Inserts one record into a CRM module (e.g. "Leads") and returns its Zoho record id. */
export async function createRecord(module: string, fields: Record<string, unknown>): Promise<string> {
  const response = await post(module, { data: [fields] });
  const body = (await response.json().catch(() => null)) as { data?: ZohoRecordResult[]; code?: string; message?: string } | null;
  const result = body?.data?.[0];
  if (response.ok && result?.status === "success" && result.details?.id) return result.details.id;
  throw new ZohoError(
    result?.message || body?.message || `Zoho CRM rejected the ${module} record`,
    result?.code || body?.code || "REQUEST_FAILED",
    response.status,
    result?.details,
  );
}
