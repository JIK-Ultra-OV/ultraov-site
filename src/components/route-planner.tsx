"use client";

import {
  type FormEvent,
  type KeyboardEvent,
  useEffect,
  useId,
  useState,
} from "react";
import type { Locale } from "@/lib/site-content";

// The journey planner on /plannen and /en/plan. It talks only to this site's own
// /api/stops and /api/plan routes, which pass the request on to the Ultra OV server.
// Line colours are set through React's style prop after a search, which goes through the
// CSSOM and is allowed by the site's style-src 'self' policy.

type Place = { id: string; name: string; town: string | null; type: string | null };

type LineInfo = {
  public?: string;
  color?: string | null;
  text_color?: string | null;
  colors?: { color?: string | null; text_color?: string | null };
};

type Leg = {
  type: "ride" | "walk";
  mode?: string;
  line?: string;
  headsign?: string;
  agency?: string;
  color?: string | null;
  text_color?: string | null;
  from?: { name?: string };
  to?: { name?: string };
  departure?: string;
  arrival?: string;
  expected_departure?: string;
  expected_arrival?: string;
  seconds?: number;
  stops?: { name: string; time: string }[];
  line_info?: LineInfo;
  cancelled?: boolean;
};

type Journey = {
  departure: string;
  arrival: string;
  expected_departure?: string;
  expected_arrival?: string;
  duration_min: number;
  transfers: number;
  legs: Leg[];
  price?: number | null;
  price_estimate?: boolean;
};

type PlanReply = {
  ready?: boolean;
  journeys?: Journey[];
  walk_min?: number;
  error?: string;
};

type Status =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "done"; reply: PlanReply };

const MODES = ["train", "bus", "tram", "metro", "ferry"] as const;
type Mode = (typeof MODES)[number];

const TEXT = {
  nl: {
    from: "Van",
    to: "Naar",
    placeholder: "Station of halte",
    swap: "Wissel van en naar",
    when: "Wanneer",
    now: "Nu vertrekken",
    depart: "Vertrek om",
    arrive: "Aankomst om",
    date: "Datum",
    time: "Tijd",
    modes: "Vervoer",
    mode: {
      train: "Trein",
      bus: "Bus",
      tram: "Tram",
      metro: "Metro",
      ferry: "Veerboot",
    } as Record<Mode, string>,
    extraChange: "Extra overstaptijd",
    plan: "Plan je reis",
    planning: "Bezig met plannen…",
    noMatch: "Geen station of halte gevonden.",
    pickBoth: "Kies een vertrekpunt en een bestemming uit de lijst.",
    noModes: "Kies minstens één soort vervoer.",
    none: "Geen reizen gevonden. Probeer een ander tijdstip of ander vervoer.",
    notReady: "De planner start net op. Probeer het over een minuut opnieuw.",
    busy: "Het is even druk. Probeer het over een minuut opnieuw.",
    failed: "De planner is nu niet bereikbaar. Probeer het later opnieuw.",
    results: "Reismogelijkheden",
    direct: "Direct",
    transfers: (n: number) => (n === 1 ? "1 overstap" : `${n} overstappen`),
    duration: (m: number) =>
      m < 60 ? `${m} min` : `${Math.floor(m / 60)} u ${m % 60} min`,
    walk: (m: number) => `Lopen, ${m} min`,
    walkAll: (m: number) => `Lopend ben je er in ${m} min.`,
    towards: "richting",
    stops: (n: number) => (n === 1 ? "1 tussenstop" : `${n} tussenstops`),
    approx: "ca.",
    planned: "gepland",
    cancelled: "Rijdt niet",
    note: "Tijden zijn live waar de vervoerder dat doorgeeft, anders volgens de dienstregeling. Prijzen zijn een indicatie; een prijs met ca. is geschat.",
    numberLocale: "nl-NL",
  },
  en: {
    from: "From",
    to: "To",
    placeholder: "Station or stop",
    swap: "Swap from and to",
    when: "When",
    now: "Leave now",
    depart: "Depart at",
    arrive: "Arrive by",
    date: "Date",
    time: "Time",
    modes: "Transport",
    mode: {
      train: "Train",
      bus: "Bus",
      tram: "Tram",
      metro: "Metro",
      ferry: "Ferry",
    } as Record<Mode, string>,
    extraChange: "Extra transfer time",
    plan: "Plan your journey",
    planning: "Planning…",
    noMatch: "No station or stop found.",
    pickBoth: "Choose a start and a destination from the list.",
    noModes: "Choose at least one kind of transport.",
    none: "No journeys found. Try another time or other transport.",
    notReady: "The planner is just starting. Try again in a minute.",
    busy: "It's busy right now. Try again in a minute.",
    failed: "The planner can't be reached right now. Please try again later.",
    results: "Journey options",
    direct: "Direct",
    transfers: (n: number) => (n === 1 ? "1 transfer" : `${n} transfers`),
    duration: (m: number) =>
      m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`,
    walk: (m: number) => `Walk, ${m} min`,
    walkAll: (m: number) => `Walking takes ${m} min.`,
    towards: "towards",
    stops: (n: number) => (n === 1 ? "1 stop in between" : `${n} stops in between`),
    approx: "approx.",
    planned: "planned",
    cancelled: "Cancelled",
    note: "Times are live where the operator shares them, otherwise from the timetable. Prices are a guide; a price marked approx. is an estimate.",
    numberLocale: "en-GB",
  },
};

type Text = (typeof TEXT)[Locale];

const HEX = /^[0-9A-Fa-f]{6}$/;

/** "2026-12-14T16:41:00" -> "16:41". The server sends Dutch local times without an offset. */
function hhmm(value?: string) {
  return value ? value.slice(11, 16) : "";
}

/** Today's date and time in the Netherlands, as "YYYY-MM-DD" and "HH:MM". */
function amsterdamNow() {
  const parts = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Amsterdam",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(new Date());
  const [date, time] = parts.split(" ");
  return { date, time };
}

function placeLabel(place: Place) {
  return place.town && !place.name.startsWith(place.town)
    ? `${place.town}, ${place.name}`
    : place.name;
}

function PlaceField({
  label,
  initial,
  onChange,
  t,
}: {
  label: string;
  initial: Place | null;
  onChange: (place: Place | null) => void;
  t: Text;
}) {
  const id = useId();
  const listId = `${id}-list`;
  const [text, setText] = useState(initial ? placeLabel(initial) : "");
  const [chosen, setChosen] = useState(initial !== null);
  const [options, setOptions] = useState<Place[]>([]);
  const [searched, setSearched] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const q = text.trim();
    if (chosen || q.length < 2) {
      setOptions([]);
      setSearched(false);
      return;
    }
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const res = await fetch(`/api/stops?q=${encodeURIComponent(q)}`, {
          signal: controller.signal,
        });
        const data: unknown = res.ok ? await res.json() : [];
        setOptions(Array.isArray(data) ? (data as Place[]).slice(0, 8) : []);
        setActive(-1);
        setSearched(true);
      } catch {
        // aborted by the next keystroke, or offline: keep the old list
      }
    }, 250);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [text, chosen]);

  function choose(place: Place) {
    setText(placeLabel(place));
    setChosen(true);
    setOptions([]);
    setOpen(false);
    onChange(place);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" && options.length) {
      event.preventDefault();
      setOpen(true);
      setActive((i) => (i + 1) % options.length);
    } else if (event.key === "ArrowUp" && options.length) {
      event.preventDefault();
      setActive((i) => (i <= 0 ? options.length - 1 : i - 1));
    } else if (event.key === "Enter" && open && options.length) {
      event.preventDefault();
      choose(options[Math.max(active, 0)]);
    } else if (event.key === "Escape") {
      setOpen(false);
    }
  }

  const showList = open && options.length > 0;
  const showNoMatch =
    open && searched && !chosen && options.length === 0 && text.trim().length >= 2;

  return (
    <div className="pl-field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="text"
        role="combobox"
        aria-expanded={showList}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={
          showList && active >= 0 ? `${listId}-${active}` : undefined
        }
        autoComplete="off"
        spellCheck={false}
        placeholder={t.placeholder}
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          setOpen(true);
          if (chosen) {
            setChosen(false);
            onChange(null);
          }
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={onKeyDown}
      />
      {showList && (
        <ul id={listId} role="listbox" className="pl-options">
          {options.map((place, i) => (
            <li
              key={place.id}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              onMouseDown={(event) => {
                event.preventDefault();
                choose(place);
              }}
            >
              <span className="pl-option-name">{place.name}</span>
              {place.town && <span className="pl-option-town">{place.town}</span>}
            </li>
          ))}
        </ul>
      )}
      {showNoMatch && <p className="pl-hint">{t.noMatch}</p>}
    </div>
  );
}

function LineBadge({ leg, t }: { leg: Leg; t: Text }) {
  const info = leg.line_info;
  const bg = info?.colors?.color ?? info?.color ?? leg.color ?? null;
  const fg = info?.colors?.text_color ?? info?.text_color ?? leg.text_color ?? null;
  const mode = (leg.mode ?? "").toLowerCase();
  const label =
    info?.public ?? leg.line ?? (t.mode as Record<string, string>)[mode] ?? leg.mode ?? "";
  const style =
    bg && HEX.test(bg)
      ? { background: `#${bg}`, color: fg && HEX.test(fg) ? `#${fg}` : "#ffffff" }
      : undefined;
  return (
    <span className="pl-badge" style={style}>
      {label}
    </span>
  );
}

function Time({ planned, expected, t }: { planned: string; expected?: string; t: Text }) {
  const late = expected && hhmm(expected) !== hhmm(planned);
  if (!late) return <span className="tnum">{hhmm(planned)}</span>;
  return (
    <span className="tnum">
      <s aria-label={`${t.planned} ${hhmm(planned)}`}>{hhmm(planned)}</s>{" "}
      <span className="pl-late">{hhmm(expected)}</span>
    </span>
  );
}

function JourneyCard({ journey, t, today }: { journey: Journey; t: Text; today: string }) {
  const rides = journey.legs.filter((leg) => leg.type === "ride");
  const day = journey.departure.slice(0, 10);
  const dayLabel =
    day !== today
      ? new Intl.DateTimeFormat(t.numberLocale, {
          weekday: "short",
          day: "numeric",
          month: "short",
          timeZone: "UTC",
        }).format(new Date(`${day}T12:00:00Z`))
      : null;
  const price =
    typeof journey.price === "number"
      ? new Intl.NumberFormat(t.numberLocale, { style: "currency", currency: "EUR" }).format(
          journey.price,
        )
      : null;

  return (
    <li className="pl-journey">
      <details>
        <summary>
          <span className="pl-times">
            {dayLabel && <span className="pl-day">{dayLabel}</span>}
            <Time planned={journey.departure} expected={journey.expected_departure} t={t} />
            <span aria-hidden="true">{" → "}</span>
            <Time planned={journey.arrival} expected={journey.expected_arrival} t={t} />
          </span>
          <span className="pl-meta">
            {t.duration(journey.duration_min)}
            {" · "}
            {journey.transfers === 0 ? t.direct : t.transfers(journey.transfers)}
            {price && ` · ${journey.price_estimate ? `${t.approx} ` : ""}${price}`}
          </span>
          <span className="pl-badges">
            {rides.map((leg, i) => (
              <LineBadge key={`${leg.line}-${i}`} leg={leg} t={t} />
            ))}
          </span>
        </summary>
        <ol className="pl-legs">
          {journey.legs.map((leg, i) => {
            if (leg.type === "walk") {
              const minutes = Math.max(1, Math.round((leg.seconds ?? 0) / 60));
              return (
                <li key={`walk-${i}`} className="pl-leg pl-leg-walk">
                  {t.walk(minutes)}
                  {leg.to?.name && leg.to.name !== leg.from?.name ? ` → ${leg.to.name}` : ""}
                </li>
              );
            }
            const between = Math.max(0, (leg.stops?.length ?? 2) - 2);
            return (
              <li key={`ride-${i}`} className="pl-leg">
                <div className="pl-leg-head">
                  <LineBadge leg={leg} t={t} />
                  <span>
                    {[leg.agency, leg.headsign && `${t.towards} ${leg.headsign}`]
                      .filter(Boolean)
                      .join(" · ")}
                  </span>
                  {leg.cancelled && <span className="pl-late">{t.cancelled}</span>}
                </div>
                <div className="pl-stop">
                  <Time planned={leg.departure ?? ""} expected={leg.expected_departure} t={t} />
                  <span>{leg.from?.name}</span>
                </div>
                {between > 0 && <div className="pl-between">{t.stops(between)}</div>}
                <div className="pl-stop">
                  <Time planned={leg.arrival ?? ""} expected={leg.expected_arrival} t={t} />
                  <span>{leg.to?.name}</span>
                </div>
              </li>
            );
          })}
        </ol>
      </details>
    </li>
  );
}

export function RoutePlanner({ locale }: { locale: Locale }) {
  const t = TEXT[locale];
  const [from, setFrom] = useState<Place | null>(null);
  const [to, setTo] = useState<Place | null>(null);
  const [swaps, setSwaps] = useState(0);
  const [when, setWhen] = useState<"now" | "depart" | "arrive">("now");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [modes, setModes] = useState<Set<Mode>>(() => new Set(MODES));
  const [extra, setExtra] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [today, setToday] = useState("");

  useEffect(() => {
    const now = amsterdamNow();
    setDate(now.date);
    setTime(now.time);
    setToday(now.date);
  }, []);

  function toggleMode(mode: Mode) {
    setModes((current) => {
      const next = new Set(current);
      if (next.has(mode)) next.delete(mode);
      else next.add(mode);
      return next;
    });
  }

  async function plan(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!from || !to) {
      setStatus({ kind: "error", message: t.pickBoth });
      return;
    }
    if (modes.size === 0) {
      setStatus({ kind: "error", message: t.noModes });
      return;
    }
    const query = new URLSearchParams({ from: from.id, to: to.id });
    if (when !== "now" && date && time) {
      query.set(when === "arrive" ? "arrive" : "time", `${date}T${time}`);
    }
    if (modes.size < MODES.length) {
      query.set("modes", MODES.filter((m) => modes.has(m)).join(","));
    }
    if (extra) query.set("change", "extra");
    setStatus({ kind: "loading" });
    try {
      const res = await fetch(`/api/plan?${query}`);
      if (res.status === 503) {
        setStatus({ kind: "error", message: t.busy });
        return;
      }
      if (!res.ok) {
        setStatus({ kind: "error", message: t.failed });
        return;
      }
      const reply = (await res.json()) as PlanReply;
      if (reply.ready === false) {
        setStatus({ kind: "error", message: t.notReady });
        return;
      }
      setToday(amsterdamNow().date);
      setStatus({ kind: "done", reply });
    } catch {
      setStatus({ kind: "error", message: t.failed });
    }
  }

  const journeys = status.kind === "done" ? (status.reply.journeys ?? []) : [];

  return (
    <div className="pl">
      <form className="pl-form card" onSubmit={plan} noValidate>
        <div className="pl-places">
          <PlaceField
            key={`from-${swaps}`}
            label={t.from}
            initial={from}
            onChange={setFrom}
            t={t}
          />
          <button
            type="button"
            className="pl-swap"
            aria-label={t.swap}
            title={t.swap}
            onClick={() => {
              setFrom(to);
              setTo(from);
              setSwaps((n) => n + 1);
            }}
          >
            ⇅
          </button>
          <PlaceField key={`to-${swaps}`} label={t.to} initial={to} onChange={setTo} t={t} />
        </div>

        <fieldset className="pl-when">
          <legend>{t.when}</legend>
          <div className="pl-segments">
            {(["now", "depart", "arrive"] as const).map((option) => (
              <label key={option} className="pl-segment">
                <input
                  type="radio"
                  name="when"
                  value={option}
                  checked={when === option}
                  onChange={() => setWhen(option)}
                />
                <span>{t[option]}</span>
              </label>
            ))}
          </div>
          {when !== "now" && (
            <div className="pl-datetime">
              <label>
                <span>{t.date}</span>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </label>
              <label>
                <span>{t.time}</span>
                <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
              </label>
            </div>
          )}
        </fieldset>

        <fieldset className="pl-modes">
          <legend>{t.modes}</legend>
          <div className="pl-chips">
            {MODES.map((mode) => (
              <label key={mode} className="pl-chip">
                <input
                  type="checkbox"
                  checked={modes.has(mode)}
                  onChange={() => toggleMode(mode)}
                />
                <span>{t.mode[mode]}</span>
              </label>
            ))}
          </div>
          <label className="pl-check">
            <input type="checkbox" checked={extra} onChange={(e) => setExtra(e.target.checked)} />
            <span>{t.extraChange}</span>
          </label>
        </fieldset>

        <button type="submit" className="btn btn-primary pl-submit" disabled={status.kind === "loading"}>
          {status.kind === "loading" ? t.planning : t.plan}
        </button>
      </form>

      <div className="pl-results" aria-live="polite">
        {status.kind === "error" && <p className="notice">{status.message}</p>}
        {status.kind === "done" && journeys.length === 0 && (
          <p className="notice">
            {status.reply.walk_min ? t.walkAll(status.reply.walk_min) : t.none}
          </p>
        )}
        {journeys.length > 0 && (
          <>
            <h2>{t.results}</h2>
            {status.kind === "done" && status.reply.walk_min ? (
              <p className="pl-hint">{t.walkAll(status.reply.walk_min)}</p>
            ) : null}
            <ol className="pl-list">
              {journeys.map((journey) => (
                <JourneyCard
                  key={`${journey.departure}-${journey.arrival}-${journey.legs.length}`}
                  journey={journey}
                  t={t}
                  today={today}
                />
              ))}
            </ol>
            <p className="pl-note">{t.note}</p>
          </>
        )}
      </div>
    </div>
  );
}
