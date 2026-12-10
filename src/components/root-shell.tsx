import type { ReactNode } from "react";
import type { Locale } from "@/lib/site-content";
import { dictionary } from "@/lib/site-content";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

/**
 * The document shell shared by both root layouts. The Dutch and English sections are
 * separate root layouts only because <html lang> differs between them.
 *
 * The stylesheet is linked from public/ instead of imported: Next's CSS pipeline rewrites
 * it (it drops the standard backdrop-filter and rounds colours), so this is the only way
 * to ship the original CSS byte for byte.
 */
export function RootShell({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <html lang={locale} data-scroll-behavior="smooth">
      {/* biome-ignore lint/style/noHeadElement: root layouts in the App Router render <head> themselves; next/head is Pages Router only */}
      <head>
        <link rel="stylesheet" href="/assets/css/site.css" />
      </head>
      <body>
        <a className="skip" href="#inhoud">
          {dictionary[locale].skipToContent}
        </a>
        <SiteHeader locale={locale} />
        <main id="inhoud">{children}</main>
        <SiteFooter locale={locale} />
      </body>
    </html>
  );
}
