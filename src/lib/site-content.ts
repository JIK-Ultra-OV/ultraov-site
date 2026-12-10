export type Locale = "nl" | "en";

type SiteLink = {
  href: string;
  label: string;
  hrefLang?: string;
  lang?: string;
};

type Dictionary = {
  skipToContent: string;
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

export const dictionary: Record<Locale, Dictionary> = {
  nl: {
    skipToContent: "Naar de inhoud",
    homeLabel: "Ultra OV NL, naar de startpagina",
    menuLabel: "Hoofdmenu",
    nav: [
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
      { href: "/en/privacy", label: "English", hrefLang: "en", lang: "en" },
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
    homeLabel: "Ultra OV NL, home",
    menuLabel: "Main menu",
    nav: [
      { href: "/#functies", label: "Features" },
      { href: "/en/privacy", label: "Privacy" },
      { href: "/en/terms", label: "Terms" },
      { href: "/en/support", label: "Support" },
    ],
    tagline: "Your journey. Public transport in detail.",
    infoHeading: "Information",
    infoLinks: [
      { href: "/en/support", label: "Support and contact" },
      { href: "/en/privacy", label: "Privacy policy" },
      { href: "/en/terms", label: "Terms of use" },
      { href: "/en/delete-account", label: "Delete your account" },
      { href: "/en/sources", label: "Sources" },
      { href: "/privacy", label: "Nederlands", hrefLang: "nl", lang: "nl" },
    ],
    sourcesHeading: "Data sources",
    sourcesText:
      "Travel information based on open Dutch public transport data, including NDOV Loket, OVapi and NS. Data may differ from reality.",
    sourcesLink: { href: "/en/sources", label: "All sources with links" },
    disclaimer:
      "Not a government app. Not affiliated with NS or any other transport operator.",
  },
};
