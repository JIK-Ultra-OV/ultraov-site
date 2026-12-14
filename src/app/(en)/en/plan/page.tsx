import Link from "next/link";
import { OpenGraph } from "@/components/open-graph";
import { RoutePlanner } from "@/components/route-planner";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Journey planner",
  description:
    "Plan your journey by train, bus, tram, metro and ferry in the Netherlands, with live delays where they are known.",
});

export default function PlannerPage() {
  return (
    <>
      <OpenGraph title={metadata.title} />
      <link rel="stylesheet" href="/assets/css/planner.css" precedence="default" />
      <div className="wrap page-head">
        <h1>Journey planner</h1>
        <p>
          {
            "Plan your journey by train, bus, tram, metro and ferry, with live delays where they are known. "
          }
          <Link className="lang-switch" href="/plannen" hrefLang="nl" lang="nl">
            Lees in het Nederlands
          </Link>
        </p>
      </div>
      <div className="wrap pl-wrap">
        <RoutePlanner locale="en" />
      </div>
      <div className="wrap pl-disclaimer">
        <p className="notice">
          <strong>Not a government app.</strong>
          {
            " Ultra OV NL is independent and not affiliated with the government, NS or any transport operator. The travel information comes from public open data, including NDOV Loket and OVapi. "
          }
          <Link href="/en/sources">All sources with links</Link>
        </p>
      </div>
    </>
  );
}
