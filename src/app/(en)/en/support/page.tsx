import Link from "next/link";
import { OpenGraph } from "@/components/open-graph";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Support and contact",
  description: "Help, contact and deleting your data at Ultra OV NL.",
});

export default function SupportPage() {
  return (
    <>
      <OpenGraph title={metadata.title} />
      <div className="wrap page-head">
        <h1>Support and contact</h1>
        <p>
          {"Need help, found a bug or have an idea? "}
          <Link className="lang-switch" href="/support" hrefLang="nl" lang="nl">
            Lees in het Nederlands
          </Link>
        </p>
      </div>
      <div className="wrap prose">
        <h2 id="contact">Contact</h2>
        <p>
          Email <a href="mailto:support@ultraov.nl">support@ultraov.nl</a>. If
          something is wrong, tell us which device and app version you use and
          what you were doing when it happened. If it is about a trip or
          vehicle, include the stop, line and time.
        </p>
        <p>
          Ultra OV NL is a small, independent project. We reply as soon as we
          can, usually within a few working days.
        </p>
        <h2 id="vragen">Frequently asked questions</h2>
        <h3>A departure time or vehicle is wrong. How can that be?</h3>
        <p>
          Ultra OV NL uses open Dutch public transport data. Not every trip has
          a live signal, and data sometimes arrives late or incomplete. We never
          fill in unknown data ourselves. If you spot a recurring error, email
          us.
        </p>
        <h3>
          Can I buy a ticket or file a complaint with the operator through the
          app?
        </h3>
        <p>
          No. Ultra OV NL is not affiliated with any transport operator. For
          tickets, refunds and complaints about a journey, contact the operator
          directly.
        </p>
        <h3>Where did my favourites go?</h3>
        <p>
          Without an account, favourites are stored only on your device. They
          are removed when you uninstall the app or clear its data. With an
          account, they are synced.
        </p>
        <h3>How do I turn off location access?</h3>
        <p>
          In your device settings, under the Ultra OV NL app. Searching by name
          keeps working.
        </p>
        <h2 id="gegevens-verwijderen">Deleting your account or data</h2>
        <p>
          {"If you have an account, you can delete it in the app or at "}
          <Link href="/en/delete-account">ultraov.nl/en/delete-account</Link>
          {
            ". Without an account, your data lives on your device: uninstall the app or clear its data. Server logs are deleted automatically after at most 30 days. Read more in the "
          }
          <Link href="/en/privacy">privacy policy</Link>.
        </p>
      </div>
    </>
  );
}
