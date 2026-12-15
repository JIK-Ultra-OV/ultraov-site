import Link from "next/link";
import { dictionary, type Locale } from "@/lib/site-content";
import { LanguageSwitch } from "./language-switch";
import { SiteNav } from "./site-nav";

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = dictionary[locale];

  return (
    <header className="site-header">
      <div className="wrap">
        <Link className="brand" href={t.homeHref} aria-label={t.homeLabel}>
          {/* biome-ignore lint/performance/noImgElement: keeps the original markup and avoids inline styles that the CSP would block */}
          <img
            src="/assets/img/app-icon-256.png"
            alt=""
            width="36"
            height="36"
          />
          Ultra OV NL
        </Link>
        <div className="header-actions">
          <LanguageSwitch locale={locale} />
          <SiteNav label={t.menuLabel}>
            <ul>
              {t.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </SiteNav>
        </div>
      </div>
    </header>
  );
}
