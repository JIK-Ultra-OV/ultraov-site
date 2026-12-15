// Server-side helpers for the two API routes that pass journey planner requests on to the
// Ultra OV server. The browser only ever talks to this site (CSP default-src 'self'); these
// routes check every parameter and forward nothing else, so they are not an open proxy.

export const API_BASE = (
  process.env.ULTRAOV_API_URL ?? "https://api.ultraov.nl"
).replace(/\/+$/, "");

// A stop id, a station ("STATION:ZL") or "lat,lon".
const PLACE =
  /^(STATION:[A-Za-z0-9]{1,8}|[A-Za-z0-9:_-]{1,40}|-?\d{1,2}(\.\d{1,7})?,-?\d{1,3}(\.\d{1,7})?)$/;
const WHEN = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;
const MODES = new Set(["bus", "train", "tram", "metro", "ferry"]);

/** The query for the server's /api/plan, or null when a parameter is missing or not allowed. */
export function planQuery(params: URLSearchParams): URLSearchParams | null {
  const from = params.get("from") ?? "";
  const to = params.get("to") ?? "";
  if (!PLACE.test(from) || !PLACE.test(to)) return null;
  const query = new URLSearchParams({ from, to });
  const time = params.get("time");
  const arrive = params.get("arrive");
  if (time && arrive) return null;
  for (const [key, value] of [
    ["time", time],
    ["arrive", arrive],
  ] as const) {
    if (!value) continue;
    if (!WHEN.test(value)) return null;
    query.set(key, value);
  }
  const modes = params.get("modes");
  if (modes) {
    const list = modes.split(",");
    if (list.some((mode) => !MODES.has(mode))) return null;
    query.set("modes", list.join(","));
  }
  if (params.get("change") === "extra") query.set("change", "extra");
  return query;
}

export function jsonReply(body: unknown, status: number, cacheControl: string) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": cacheControl },
  });
}

/** GET a path on the Ultra OV server: its JSON, or a ready error reply for the browser. */
export async function fetchServer(
  path: string,
): Promise<{ data: unknown } | { error: Response }> {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: { Accept: "application/json", "User-Agent": "ultraov-site" },
      cache: "no-store",
      signal: AbortSignal.timeout(20_000),
    });
    if (res.status === 429) {
      return { error: jsonReply({ error: "busy" }, 503, "no-store") };
    }
    if (!res.ok) {
      return { error: jsonReply({ error: "server" }, 502, "no-store") };
    }
    return { data: await res.json() };
  } catch {
    return { error: jsonReply({ error: "unreachable" }, 502, "no-store") };
  }
}
