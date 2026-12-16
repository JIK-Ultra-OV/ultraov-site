// Server-side helpers for the account pages. The browser talks only to this site; the session
// token from the Ultra OV server lives in an httpOnly cookie and is never readable by scripts.
import { createHash, randomBytes } from "node:crypto";
import { cookies, headers } from "next/headers";
import { API_BASE } from "@/lib/planner";

export const ACCOUNT_API = (
  process.env.ULTRAOV_ACCOUNT_API_URL ?? API_BASE
).replace(/\/+$/, "");

export const SESSION_COOKIE = "uov_session";
export const FLOW_COOKIE = "uov_flow";
const SESSION_AGE = 90 * 86400;

const secure = process.env.NODE_ENV === "production";

export async function sessionToken(): Promise<string | undefined> {
  const value = (await cookies()).get(SESSION_COOKIE)?.value;
  return value?.startsWith("uov_") ? value : undefined;
}

export async function setSession(token: string) {
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_AGE,
  });
}

export async function clearSession() {
  (await cookies()).delete(SESSION_COOKIE);
}

/** A fresh PKCE-style pair: the verifier stays in a cookie, the challenge goes to the server. */
export function newVerifier() {
  const verifier = randomBytes(32).toString("base64url");
  const challenge = createHash("sha256").update(verifier).digest("base64url");
  return { verifier, challenge };
}

export async function setFlow(verifier: string, locale: "nl" | "en") {
  (await cookies()).set(FLOW_COOKIE, `${verifier}.${locale}`, {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/account/callback",
    maxAge: 600,
  });
}

/** Call the account API on the Ultra OV server. Returns its status and JSON body. */
export async function accountApi(
  method: "GET" | "POST" | "PUT" | "DELETE",
  path: string,
  body?: unknown,
  token?: string,
): Promise<{ status: number; data: Record<string, unknown> }> {
  try {
    // With a shared key, the accounts API limits per visitor instead of per Vercel server.
    const webKey = process.env.ULTRAOV_ACCOUNT_WEB_KEY;
    const visitor = webKey
      ? ((await headers()).get("x-forwarded-for") ?? "")
          .split(",")[0]
          .trim()
          .slice(0, 64)
      : "";
    const res = await fetch(`${ACCOUNT_API}/api/account${path}`, {
      method,
      headers: {
        Accept: "application/json",
        "User-Agent": "ultraov-site",
        ...(webKey && visitor
          ? { "X-UltraOV-Web-Key": webKey, "X-UltraOV-Client-IP": visitor }
          : {}),
        ...(body === undefined ? {} : { "Content-Type": "application/json" }),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(20_000),
    });
    const data = (await res.json().catch(() => ({}))) as Record<
      string,
      unknown
    >;
    return { status: res.status, data };
  } catch {
    return { status: 502, data: { error: "unreachable" } };
  }
}
