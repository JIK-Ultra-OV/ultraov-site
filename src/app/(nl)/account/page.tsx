import Link from "next/link";
import { AccountPanel } from "@/components/account-panel";
import { OpenGraph } from "@/components/open-graph";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Account",
  description:
    "Je optionele Ultra OV NL-account: favorieten en instellingen op al je apparaten.",
});

export default function AccountPage() {
  return (
    <>
      <OpenGraph title={metadata.title} />
      <link
        rel="stylesheet"
        href="/assets/css/account.css"
        precedence="default"
      />
      <div className="wrap page-head">
        <h1>Account</h1>
        <p>
          {"Een account is optioneel. Zonder account werkt alles gewoon. "}
          <Link
            className="lang-switch"
            href="/en/account"
            hrefLang="en"
            lang="en"
          >
            Read in English
          </Link>
        </p>
      </div>
      <div className="wrap acc-wrap">
        <AccountPanel locale="nl" />
      </div>
    </>
  );
}
