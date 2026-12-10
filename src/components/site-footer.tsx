import Link from "next/link";
import { dictionary, type Locale } from "@/lib/site-content";

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = dictionary[locale];

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link className="brand" href="/">
              {/* biome-ignore lint/performance/noImgElement: keeps the original markup and avoids inline styles that the CSP would block */}
              <img
                src="/assets/img/app-icon-256.png"
                alt=""
                width="36"
                height="36"
                loading="lazy"
              />
              Ultra OV NL
            </Link>
            <p>{t.tagline}</p>
          </div>
          <div>
            <h2>{t.infoHeading}</h2>
            <ul>
              {t.infoLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    hrefLang={link.hrefLang}
                    lang={link.lang}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>{t.sourcesHeading}</h2>
            <p>
              {`${t.sourcesText} `}
              <Link href={t.sourcesLink.href}>{t.sourcesLink.label}</Link>
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Ultra OV NL</span>
          <span>{t.disclaimer}</span>
        </div>
      </div>
    </footer>
  );
}
