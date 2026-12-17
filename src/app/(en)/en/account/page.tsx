import { AccountPanel } from "@/components/account-panel";
import { OpenGraph } from "@/components/open-graph";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Account",
  description:
    "Your optional Ultra OV NL account: favourites and settings on all your devices.",
});

export default function AccountPageEn() {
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
        <p>{"An account is optional. Everything works without one."}</p>
      </div>
      <div className="wrap acc-wrap">
        <AccountPanel locale="en" />
      </div>
    </>
  );
}
