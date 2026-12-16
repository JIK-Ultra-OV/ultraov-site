"use client";

import { type FormEvent, useCallback, useEffect, useState } from "react";

type Locale = "nl" | "en";

type Session = {
  id: string;
  device: string;
  last_used: number;
  current: boolean;
};
type Account = {
  email: string | null;
  created: number;
  linked: { provider: string; name: string | null }[];
  kinds: Record<string, number>;
  sessions: Session[];
};

const TEXT = {
  nl: {
    intro:
      "Log in om je favorieten, eigen lijnkleuren, notities en instellingen op al je apparaten te hebben.",
    email: "E-mailadres",
    sendCode: "Stuur code",
    codeSent: (e: string) =>
      `We hebben een code van 6 cijfers gestuurd naar ${e}. De code werkt 10 minuten.`,
    code: "Code",
    devCode: "Testversie, er wordt geen mail verstuurd. Je code is:",
    signIn: "Inloggen",
    otherEmail: "Ander e-mailadres",
    or: "of",
    discord: "Inloggen met Discord",
    google: "Inloggen met Google",
    discordJoin:
      "Met Discord word je ook lid van de Discord-server van Ultra OV NL.",
    privacy: "Zie het privacybeleid.",
    privacyHref: "/privacy#discord",
    signedInAs: "Ingelogd",
    noEmail: "Geen e-mailadres gekoppeld",
    methods: "Manieren om in te loggen",
    linkDiscord: "Koppel Discord",
    linkGoogle: "Koppel Google",
    addEmail: "E-mailadres toevoegen",
    unlink: "Ontkoppelen",
    synced: "Gesynchroniseerd",
    nothingSynced:
      "Nog niets gesynchroniseerd. Log in de app in om je favorieten mee te nemen.",
    kinds: {
      favourites: "Favorieten",
      colours: "Eigen lijnkleuren",
      notes: "Notities",
      settings: "Instellingen",
      places: "Recente plaatsen",
    } as Record<string, string>,
    devices: "Apparaten",
    thisDevice: "dit apparaat",
    lastUsed: "laatst gebruikt",
    signOutDevice: "Uitloggen",
    download: "Download mijn gegevens",
    signOut: "Uitloggen",
    delete: "Account verwijderen",
    confirmDelete:
      "Weet je het zeker? Je account, je gesynchroniseerde gegevens en al je apparaten worden direct verwijderd.",
    yesDelete: "Ja, verwijder mijn account",
    cancel: "Annuleren",
    deleted: "Je account is verwijderd.",
    linkedDiscord: "Discord is gekoppeld.",
    linkedGoogle: "Google is gekoppeld.",
    errors: {
      "wrong code": "Die code klopt niet.",
      "code expired, ask for a new one":
        "De code is verlopen. Vraag een nieuwe aan.",
      "invalid email": "Dat e-mailadres klopt niet.",
      "too many codes, try again later":
        "Te veel codes aangevraagd. Probeer het over een uur opnieuw.",
      "this is your only way to sign in":
        "Dit is je enige manier om in te loggen.",
      "this email belongs to another account":
        "Dit e-mailadres hoort al bij een ander account.",
      already_linked:
        "Dit Discord- of Google-account hoort al bij een ander account.",
      cancelled: "Inloggen is geannuleerd.",
      expired: "Inloggen duurde te lang. Probeer het opnieuw.",
      discord: "Discord gaf een fout. Probeer het opnieuw.",
      google: "Google gaf een fout. Probeer het opnieuw.",
    } as Record<string, string>,
    genericError: "Er ging iets mis. Probeer het later opnieuw.",
  },
  en: {
    intro:
      "Sign in to have your favourites, own line colours, notes and settings on all your devices.",
    email: "Email address",
    sendCode: "Send code",
    codeSent: (e: string) =>
      `We sent a 6-digit code to ${e}. It works for 10 minutes.`,
    code: "Code",
    devCode: "Test version, no email is sent. Your code is:",
    signIn: "Sign in",
    otherEmail: "Different email",
    or: "or",
    discord: "Sign in with Discord",
    google: "Sign in with Google",
    discordJoin: "With Discord you also join the Ultra OV NL Discord server.",
    privacy: "See the privacy policy.",
    privacyHref: "/en/privacy#discord",
    signedInAs: "Signed in",
    noEmail: "No email address linked",
    methods: "Ways to sign in",
    linkDiscord: "Link Discord",
    linkGoogle: "Link Google",
    addEmail: "Add email address",
    unlink: "Unlink",
    synced: "Synced",
    nothingSynced:
      "Nothing synced yet. Sign in in the app to bring your favourites along.",
    kinds: {
      favourites: "Favourites",
      colours: "Own line colours",
      notes: "Notes",
      settings: "Settings",
      places: "Recent places",
    } as Record<string, string>,
    devices: "Devices",
    thisDevice: "this device",
    lastUsed: "last used",
    signOutDevice: "Sign out",
    download: "Download my data",
    signOut: "Sign out",
    delete: "Delete account",
    confirmDelete:
      "Are you sure? Your account, your synced data and all your devices are deleted right away.",
    yesDelete: "Yes, delete my account",
    cancel: "Cancel",
    deleted: "Your account has been deleted.",
    linkedDiscord: "Discord is linked.",
    linkedGoogle: "Google is linked.",
    errors: {
      "wrong code": "That code isn't right.",
      "code expired, ask for a new one":
        "The code has expired. Ask for a new one.",
      "invalid email": "That email address isn't valid.",
      "too many codes, try again later":
        "Too many codes requested. Try again in an hour.",
      "this is your only way to sign in": "This is your only way to sign in.",
      "this email belongs to another account":
        "This email address already belongs to another account.",
      already_linked:
        "This Discord or Google account already belongs to another account.",
      cancelled: "Sign-in was cancelled.",
      expired: "Sign-in took too long. Please try again.",
      discord: "Discord returned an error. Please try again.",
      google: "Google returned an error. Please try again.",
    } as Record<string, string>,
    genericError: "Something went wrong. Please try again later.",
  },
};

const PROVIDERS: Record<string, string> = {
  email: "E-mail",
  discord: "Discord",
  google: "Google",
  apple: "Apple",
};

async function call(method: string, path: string, body?: unknown) {
  const res = await fetch(`/api/account/${path}`, {
    method,
    headers:
      body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

function when(seconds: number, locale: Locale) {
  return new Date(seconds * 1000).toLocaleDateString(
    locale === "nl" ? "nl-NL" : "en-GB",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    },
  );
}

export function AccountPanel({ locale }: { locale: Locale }) {
  const t = TEXT[locale];
  const [account, setAccount] = useState<Account | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [addingEmail, setAddingEmail] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const fail = useCallback(
    (data: { error?: string }) =>
      setError(t.errors[data?.error ?? ""] ?? t.genericError),
    [t],
  );

  const load = useCallback(async () => {
    const r = await call("GET", "me");
    setAccount(r.ok ? (r.data as Account) : null);
    setLoading(false);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const err = params.get("error");
    if (err) setError(t.errors[err] ?? t.genericError);
    if (params.get("linked") === "discord") setMessage(t.linkedDiscord);
    if (params.get("linked") === "google") setMessage(t.linkedGoogle);
    if (err || params.has("linked"))
      window.history.replaceState(null, "", window.location.pathname);
    load();
  }, [load, t]);

  async function oauth(provider: "discord" | "google", link: boolean) {
    setError(null);
    const r = await call("POST", `${provider}/start`, { link, locale });
    if (r.ok) window.location.assign(r.data.url);
    else fail(r.data);
  }

  async function act(method: string, path: string) {
    setError(null);
    const r = await call(method, path);
    if (!r.ok) return fail(r.data);
    await load();
  }

  if (loading) return <p className="acc-muted">…</p>;

  if (!account) {
    return (
      <div className="acc-card">
        {message && <p className="notice">{message}</p>}
        <p>{t.intro}</p>
        <EmailCode
          t={t}
          link={false}
          onDone={load}
          onError={fail}
          clearError={() => setError(null)}
        />
        <p className="acc-or">{t.or}</p>
        <button
          type="button"
          className="btn btn-ghost acc-wide"
          onClick={() => oauth("google", false)}
        >
          {t.google}
        </button>
        <button
          type="button"
          className="btn btn-ghost acc-wide"
          onClick={() => oauth("discord", false)}
        >
          {t.discord}
        </button>
        <p className="acc-muted acc-small">
          {t.discordJoin} <a href={t.privacyHref}>{t.privacy}</a>
        </p>
        {error && (
          <p className="acc-error" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }

  const linked = new Set(account.linked.map((l) => l.provider));
  const syncedKinds = Object.keys(account.kinds);

  return (
    <div className="acc-grid">
      {(message || error) && (
        <p className={error ? "acc-error" : "notice"} role="alert">
          {error ?? message}
        </p>
      )}
      <section className="acc-card">
        <h2>{t.signedInAs}</h2>
        <p className="acc-big">{account.email ?? t.noEmail}</p>
        <h3>{t.methods}</h3>
        <ul className="acc-list">
          {account.linked.map((l) => (
            <li key={l.provider}>
              <span>
                <strong>{PROVIDERS[l.provider] ?? l.provider}</strong>
                {l.name
                  ? ` · ${l.name}`
                  : l.provider === "email" && account.email
                    ? ` · ${account.email}`
                    : ""}
              </span>
              {account.linked.length > 1 && (
                <button
                  type="button"
                  className="acc-link"
                  onClick={() => act("DELETE", `link/${l.provider}`)}
                >
                  {t.unlink}
                </button>
              )}
            </li>
          ))}
        </ul>
        <div className="acc-actions">
          {!linked.has("discord") && (
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => oauth("discord", true)}
            >
              {t.linkDiscord}
            </button>
          )}
          {!linked.has("google") && (
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => oauth("google", true)}
            >
              {t.linkGoogle}
            </button>
          )}
          {!linked.has("email") && !addingEmail && (
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setAddingEmail(true)}
            >
              {t.addEmail}
            </button>
          )}
        </div>
        {!linked.has("discord") && (
          <p className="acc-muted acc-small">
            {t.discordJoin} <a href={t.privacyHref}>{t.privacy}</a>
          </p>
        )}
        {addingEmail && (
          <EmailCode
            t={t}
            link
            onDone={() => {
              setAddingEmail(false);
              load();
            }}
            onError={fail}
            clearError={() => setError(null)}
          />
        )}
      </section>

      <section className="acc-card">
        <h2>{t.synced}</h2>
        {syncedKinds.length === 0 ? (
          <p className="acc-muted">{t.nothingSynced}</p>
        ) : (
          <ul className="acc-list">
            {syncedKinds.map((k) => (
              <li key={k}>
                <span>{t.kinds[k] ?? k}</span>
                <span className="acc-muted">
                  {when(account.kinds[k] / 1000, locale)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="acc-card">
        <h2>{t.devices}</h2>
        <ul className="acc-list">
          {account.sessions.map((s) => (
            <li key={s.id}>
              <span>
                <strong>{s.device}</strong>
                {s.current ? ` (${t.thisDevice})` : ""}
                <span className="acc-muted">
                  {" "}
                  · {t.lastUsed} {when(s.last_used, locale)}
                </span>
              </span>
              {!s.current && (
                <button
                  type="button"
                  className="acc-link"
                  onClick={() => act("DELETE", `sessions/${s.id}`)}
                >
                  {t.signOutDevice}
                </button>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="acc-card">
        <div className="acc-actions">
          <a className="btn btn-ghost" href="/api/account/export" download>
            {t.download}
          </a>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={async () => {
              await call("POST", "logout");
              setAccount(null);
            }}
          >
            {t.signOut}
          </button>
        </div>
        {!confirming ? (
          <button
            type="button"
            className="acc-danger"
            onClick={() => setConfirming(true)}
          >
            {t.delete}
          </button>
        ) : (
          <div className="acc-confirm">
            <p>{t.confirmDelete}</p>
            <div className="acc-actions">
              <button
                type="button"
                className="btn acc-danger-btn"
                onClick={async () => {
                  const r = await call("DELETE", "account");
                  if (!r.ok) return fail(r.data);
                  setConfirming(false);
                  setAccount(null);
                  setMessage(t.deleted);
                }}
              >
                {t.yesDelete}
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setConfirming(false)}
              >
                {t.cancel}
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

function EmailCode({
  t,
  link,
  onDone,
  onError,
  clearError,
}: {
  t: (typeof TEXT)["nl"];
  link: boolean;
  onDone: () => void;
  onError: (data: { error?: string }) => void;
  clearError: () => void;
}) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [devCode, setDevCode] = useState<string | null>(null);

  async function start(event: FormEvent) {
    event.preventDefault();
    clearError();
    setBusy(true);
    const r = await call("POST", "email/start", { email });
    setBusy(false);
    if (r.ok) {
      setSent(true);
      setDevCode(typeof r.data.dev_code === "string" ? r.data.dev_code : null);
    } else onError(r.data);
  }

  async function verify(event: FormEvent) {
    event.preventDefault();
    clearError();
    setBusy(true);
    const r = await call("POST", "email/verify", { email, code, link });
    setBusy(false);
    if (r.ok) onDone();
    else onError(r.data);
  }

  if (!sent) {
    return (
      <form className="acc-form" onSubmit={start}>
        <label>
          {t.email}
          <input
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {t.sendCode}
        </button>
      </form>
    );
  }
  return (
    <form className="acc-form" onSubmit={verify}>
      <p>{t.codeSent(email)}</p>
      {devCode && (
        <p className="notice">
          {t.devCode} <strong className="tnum">{devCode}</strong>
        </p>
      )}
      <label>
        {t.code}
        <input
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="[0-9 ]{6,7}"
          required
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
      </label>
      <div className="acc-actions">
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {t.signIn}
        </button>
        <button
          type="button"
          className="acc-link"
          onClick={() => setSent(false)}
        >
          {t.otherEmail}
        </button>
      </div>
    </form>
  );
}
