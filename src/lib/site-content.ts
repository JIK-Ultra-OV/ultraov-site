export type Locale = "nl" | "en";

type SiteLink = {
  href: string;
  label: string;
  hrefLang?: string;
  lang?: string;
};

type Dictionary = {
  skipToContent: string;
  homeHref: string;
  homeLabel: string;
  menuLabel: string;
  nav: SiteLink[];
  tagline: string;
  infoHeading: string;
  infoLinks: SiteLink[];
  sourcesHeading: string;
  sourcesText: string;
  sourcesLink: SiteLink;
  disclaimer: string;
};

/** Every page with its Dutch and English address, for the language switch. */
export const pagePairs: ReadonlyArray<{ nl: string; en: string }> = [
  { nl: "/", en: "/en" },
  { nl: "/plannen", en: "/en/plan" },
  { nl: "/privacy", en: "/en/privacy" },
  { nl: "/voorwaarden", en: "/en/terms" },
  { nl: "/support", en: "/en/support" },
  { nl: "/account-verwijderen", en: "/en/delete-account" },
  { nl: "/bronnen", en: "/en/sources" },
];

/** The same page in the other language; the other homepage when there is no match. */
export function counterpartPath(pathname: string, from: Locale): string {
  const path = pathname.replace(/\/index\.html$/, "").replace(/\/+$/, "") || "/";
  const pair = pagePairs.find((p) => p[from] === path);
  if (pair) return from === "nl" ? pair.en : pair.nl;
  return from === "nl" ? "/en" : "/";
}

export const dictionary: Record<Locale, Dictionary> = {
  nl: {
    skipToContent: "Naar de inhoud",
    homeHref: "/",
    homeLabel: "Ultra OV NL, naar de startpagina",
    menuLabel: "Hoofdmenu",
    nav: [
      { href: "/plannen", label: "Reisplanner" },
      { href: "/#functies", label: "Functies" },
      { href: "/#liefhebbers", label: "Voor OV-liefhebbers" },
      { href: "/#over", label: "Over het project" },
      { href: "/#faq", label: "Veelgestelde vragen" },
    ],
    tagline: "Jouw reis. Het OV in detail.",
    infoHeading: "Informatie",
    infoLinks: [
      { href: "/support", label: "Support en contact" },
      { href: "/privacy", label: "Privacybeleid" },
      { href: "/voorwaarden", label: "Gebruiksvoorwaarden" },
      { href: "/account-verwijderen", label: "Account verwijderen" },
      { href: "/bronnen", label: "Bronnen" },
      { href: "/en", label: "English", hrefLang: "en", lang: "en" },
    ],
    sourcesHeading: "Databronnen",
    sourcesText:
      "Reisinformatie op basis van open OV-gegevens, waaronder NDOV Loket, OVapi en NS. Gegevens kunnen afwijken van de werkelijkheid.",
    sourcesLink: { href: "/bronnen", label: "Alle bronnen met links" },
    disclaimer:
      "Geen app van de overheid. Niet verbonden aan NS of andere vervoerders.",
  },
  en: {
    skipToContent: "Skip to content",
    homeHref: "/en",
    homeLabel: "Ultra OV NL, home",
    menuLabel: "Main menu",
    nav: [
      { href: "/en/plan", label: "Journey planner" },
      { href: "/en#features", label: "Features" },
      { href: "/en#enthusiasts", label: "For enthusiasts" },
      { href: "/en#about", label: "About the project" },
      { href: "/en#faq", label: "FAQ" },
    ],
    tagline: "Your journey. Public transport in detail.",
    infoHeading: "Information",
    infoLinks: [
      { href: "/en/support", label: "Support and contact" },
      { href: "/en/privacy", label: "Privacy policy" },
      { href: "/en/terms", label: "Terms of use" },
      { href: "/en/delete-account", label: "Delete your account" },
      { href: "/en/sources", label: "Sources" },
      { href: "/", label: "Nederlands", hrefLang: "nl", lang: "nl" },
    ],
    sourcesHeading: "Data sources",
    sourcesText:
      "Travel information based on open Dutch public transport data, including NDOV Loket, OVapi and NS. Data may differ from reality.",
    sourcesLink: { href: "/en/sources", label: "All sources with links" },
    disclaimer:
      "Not a government app. Not affiliated with NS or any other transport operator.",
  },
};
