import { parseEnquiry } from "@/lib/enquiry";
import { allowRequest } from "@/server/rate-limit";
import { getZohoConfig, ZohoError } from "@/server/zoho/config";
import { createLeadFromEnquiry } from "@/server/zoho/leads";

// POST /api/enquiry — the enquiry form posts here (scripts/site.js) and this creates the Lead in Zoho CRM.
// It runs on the site's Node.js server, so the Zoho credentials never reach the browser.
export const runtime = "nodejs";

const MAX_BODY_BYTES = 20_000;
const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const hostOf = (url: string) => {
  try {
    return new URL(url).host;
  } catch {
    return "";
  }
};

export async function POST(request: Request) {
  // Only the site's own pages may post: a browser sends Origin, which must match the host it is talking to.
  const origin = request.headers.get("origin");
  const hosts = [request.headers.get("x-forwarded-host"), request.headers.get("host")];
  if (origin && !hosts.includes(hostOf(origin))) return json({ error: "forbidden" }, 403);

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return json({ error: "too_large" }, 413);
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ error: "invalid_json" }, 400);
  }

  // "website" is a field people never see; a value means a bot filled in everything. Answer as if it worked.
  if (body?.website) return json({ ok: true });

  // The visitor's address: set by the reverse proxy in front of the server, or by Next.js itself when there is none.
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim();
  if (ip && !allowRequest(ip)) return json({ error: "rate_limited" }, 429);

  const parsed = parseEnquiry(body);
  if (!parsed.ok) return json({ error: "invalid", fields: parsed.fields }, 422);

  if (!getZohoConfig()) {
    console.warn("[enquiry] Zoho CRM is not configured (see .env.example); enquiry not stored.");
    return json({ error: "crm_not_configured" }, 503);
  }

  try {
    const id = await createLeadFromEnquiry(parsed.enquiry);
    console.info(`[enquiry] Lead ${id} created in Zoho CRM`);
    return json({ ok: true }, 201);
  } catch (error) {
    // Log the cause for whoever runs the server; the visitor only learns that it did not go through.
    if (error instanceof ZohoError) console.error(`[enquiry] Zoho ${error.code} (HTTP ${error.status ?? "-"}): ${error.message}`, error.details ?? "");
    else console.error("[enquiry] Zoho request failed:", error);
    return json({ error: "crm_unavailable" }, 502);
  }
}
