import { cookies } from "next/headers";
import {
  accountApi,
  FLOW_COOKIE,
  sessionToken,
  setSession,
} from "@/lib/account";

// Discord sends people back here (through the Ultra OV server, which adds a one-time handoff).
// The verifier in the flow cookie proves this browser started the sign-in.
export async function GET(request: Request) {
  const url = new URL(request.url);
  const jar = await cookies();
  const [verifier = "", locale = "nl"] = (
    jar.get(FLOW_COOKIE)?.value ?? ""
  ).split(".");
  jar.delete({ name: FLOW_COOKIE, path: "/account/callback" });
  const page = locale === "en" ? "/en/account" : "/account";
  const done = (query: string) =>
    new Response(null, {
      status: 303,
      headers: {
        Location: new URL(`${page}${query}`, url).toString(),
        "Cache-Control": "no-store",
      },
    });

  const error = url.searchParams.get("error");
  if (error) return done(`?error=${encodeURIComponent(error.slice(0, 30))}`);
  const handoff = url.searchParams.get("handoff");
  if (!handoff || !verifier) return done("?error=expired");

  const r = await accountApi(
    "POST",
    "/handoff",
    { handoff, verifier },
    await sessionToken(),
  );
  if (r.status !== 200) return done("?error=expired");
  if (typeof r.data.token === "string") await setSession(r.data.token);
  const linked = r.data.linked === "google" ? "google" : "discord";
  return done(r.data.linked ? `?linked=${linked}` : "");
}
