import Link from "next/link";
import { OpenGraph } from "@/components/open-graph";
import { RoutePlanner } from "@/components/route-planner";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Reisplanner",
  description:
    "Plan je reis met trein, bus, tram, metro en veerboot in Nederland, met live vertragingen waar die bekend zijn.",
});

export default function PlannerPage() {
  return (
    <>
      <OpenGraph title={metadata.title} />
      <link rel="stylesheet" href="/assets/css/planner.css" precedence="default" />
      <div className="wrap page-head">
        <h1>Reisplanner</h1>
        <p>
          {
            "Plan je reis met trein, bus, tram, metro en veerboot, met live vertragingen waar die bekend zijn. "
          }
          <Link className="lang-switch" href="/en/plan" hrefLang="en" lang="en">
            Read in English
          </Link>
        </p>
      </div>
      <div className="wrap pl-wrap">
        <RoutePlanner locale="nl" />
      </div>
      <div className="wrap pl-disclaimer">
        <p className="notice">
          <strong>Geen app van de overheid.</strong>
          {
            " Ultra OV NL is onafhankelijk en niet verbonden aan de overheid, NS of een vervoerder. De reisinformatie komt uit openbare open data, onder andere van NDOV Loket en OVapi. "
          }
          <Link href="/bronnen">Alle bronnen met links</Link>
        </p>
      </div>
    </>
  );
}
