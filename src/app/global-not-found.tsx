import type { Metadata } from "next";
import Link from "next/link";
import { OpenGraph } from "@/components/open-graph";
import { RootShell } from "@/components/root-shell";
import { pageMetadata, siteMetadata, siteViewport } from "@/lib/metadata";

const page = pageMetadata({
  title: "Pagina niet gevonden",
  description: "Deze pagina bestaat niet.",
});

export const metadata: Metadata = { ...siteMetadata, ...page };
export const viewport = siteViewport;

/** The 404 page for every unmatched URL, Dutch like the rest of the default site. */
export default function GlobalNotFound() {
  return (
    <RootShell locale="nl">
      <OpenGraph title={page.title} />
      <div className="wrap page-head">
        <h1>Pagina niet gevonden</h1>
        <p>
          {"Deze pagina bestaat niet (meer). "}
          <span lang="en">This page could not be found.</span>
        </p>
      </div>
      <div className="wrap prose">
        <p>
          <Link className="btn btn-primary" href="/">
            Naar de startpagina
          </Link>
        </p>
      </div>
    </RootShell>
  );
}
