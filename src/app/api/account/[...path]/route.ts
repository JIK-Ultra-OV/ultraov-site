import {
  accountApi,
  clearSession,
  newVerifier,
  sessionToken,
  setFlow,
  setSession,
} from "@/lib/account";

// The account pages' only way to the Ultra OV server. Each path is listed here; nothing else is
// passed on, so this is not an open proxy.
type Ctx = { params: Promise<{ path: string[] }> };

const KINDS = new Set(["favourites", "colours", "notes", "settings", "places"]);
const ID = /^[a-z0-9]{1,32}$/;

function reply(status: number, data: unknown) {
  return Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

async function readBody(request: Request): Promise<Record<string, unknown>> {
  const text = await request.text();
  if (text.length > 4096) return {};
  try {
    const value = JSON.parse(text || "{}");
    return value && typeof value === "object" ? value : {};
  } catch {
    return {};
  }
}

export async function GET(_request: Request, ctx: Ctx) {
  const path = (await ctx.params).path.join("/");
  const token = await sessionToken();
  if (!token) return reply(401, { error: "not signed in" });
  if (path === "me") {
    const [me, sessions] = await Promise.all([
      accountApi("GET", "", undefined, token),
      accountApi("GET", "/sessions", undefined, token),
    ]);
    if (me.status === 401) await clearSession();
    if (me.status !== 200) return reply(me.status, me.data);
    return reply(200, { ...me.data, sessions: sessions.data.sessions ?? [] });
  }
  if (path === "export") {
    const r = await accountApi("GET", "/export", undefined, token);
    if (r.status !== 200) return reply(r.status, r.data);
    return new Response(JSON.stringify(r.data, null, 2), {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Content-Disposition":
          'attachment; filename="ultra-ov-nl-account.json"',
        "Cache-Control": "no-store",
      },
    });
  }
  const [kind, name] = path.split("/");
  if (kind === "data" && KINDS.has(name)) {
    const r = await accountApi("GET", `/data/${name}`, undefined, token);
    return reply(r.status, r.data);
  }
  return reply(404, { error: "not found" });
}

export async function POST(request: Request, ctx: Ctx) {
  const path = (await ctx.params).path.join("/");
  const body = await readBody(request);
  const token = await sessionToken();
  const locale = body.locale === "en" ? "en" : "nl";
  if (path === "email/start") {
    const r = await accountApi("POST", "/email/start", {
      email: String(body.email ?? ""),
    });
    return reply(r.status, r.data);
  }
  if (path === "email/verify") {
    const link = body.link === true && !!token;
    const r = await accountApi(
      "POST",
      "/email/verify",
      {
        email: String(body.email ?? ""),
        code: String(body.code ?? ""),
        device: "Website",
        link,
      },
      link ? token : undefined,
    );
    if (r.status === 200 && typeof r.data.token === "string") {
      await setSession(r.data.token);
      return reply(200, { signedIn: true });
    }
    return reply(
      r.status,
      r.status === 200 ? { linked: r.data.linked } : r.data,
    );
  }
  if (path === "discord/start" || path === "google/start") {
    const link = body.link === true && !!token;
    const { verifier, challenge } = newVerifier();
    const r = await accountApi(
      "POST",
      `/${path}`,
      { return: "web", challenge, device: "Website", link },
      link ? token : undefined,
    );
    if (r.status !== 200) return reply(r.status, r.data);
    await setFlow(verifier, locale);
    return reply(200, { url: r.data.url });
  }
  if (path === "logout") {
    if (token)
      await accountApi("DELETE", "/sessions/current", undefined, token);
    await clearSession();
    return reply(200, { signedOut: true });
  }
  return reply(404, { error: "not found" });
}

export async function DELETE(_request: Request, ctx: Ctx) {
  const path = (await ctx.params).path.join("/");
  const token = await sessionToken();
  if (!token) return reply(401, { error: "not signed in" });
  if (path === "account") {
    const r = await accountApi("DELETE", "", undefined, token);
    if (r.status === 200) await clearSession();
    return reply(r.status, r.data);
  }
  const [kind, id] = path.split("/");
  if ((kind === "sessions" || kind === "link") && id && ID.test(id)) {
    const r = await accountApi("DELETE", `/${kind}/${id}`, undefined, token);
    return reply(r.status, r.data);
  }
  return reply(404, { error: "not found" });
}
