"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { counterpartPath, type Locale } from "@/lib/site-content";

const LANGUAGES = [
  { code: "nl", short: "NL", name: "Nederlands" },
  { code: "en", short: "EN", name: "English" },
] as const;

/**
 * NL | EN switch in the header. It links to the same page in the other language
 * (for example /voorwaarden and /en/terms), so readers never land back on the homepage.
 */
export function LanguageSwitch({ locale }: { locale: Locale }) {
  const pathname = usePathname() ?? (locale === "en" ? "/en" : "/");
  const other = counterpartPath(pathname, locale);

  return (
    <nav
      className="lang-toggle"
      aria-label={locale === "nl" ? "Taal kiezen" : "Choose language"}
    >
      {LANGUAGES.map((language) =>
        language.code === locale ? (
          <span
            key={language.code}
            className="lang-option is-active"
            aria-current="true"
            lang={language.code}
            title={language.name}
          >
            {language.short}
          </span>
        ) : (
          <Link
            key={language.code}
            className="lang-option"
            href={other}
            hrefLang={language.code}
            lang={language.code}
            title={language.name}
            aria-label={language.name}
          >
            {language.short}
          </Link>
        ),
      )}
    </nav>
  );
}
