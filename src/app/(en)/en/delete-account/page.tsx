import Link from "next/link";
import { OpenGraph } from "@/components/open-graph";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Delete your account",
  description: "How to delete your Ultra OV NL account and its data.",
});

export default function DeleteAccountPage() {
  return (
    <>
      <OpenGraph title={metadata.title} />
      <div className="wrap page-head">
        <h1>Delete your account</h1>
        <p>
          {
            "How to delete your Ultra OV NL account and the data that belongs to it."
          }
        </p>
      </div>
      <div className="wrap prose">
        <p className="notice">
          An account is optional. If you use Ultra OV NL without one, there is
          nothing to do here: your data is stored only on your device.
        </p>
        <h2 id="in-app">In the app</h2>
        <ol>
          <li>
            Open Ultra OV NL and go to <strong>Settings</strong>.
          </li>
          <li>
            Choose <strong>Account</strong>
            {", then "}
            <strong>Delete account</strong>.
          </li>
          <li>
            Confirm. Your account is deleted immediately and you are signed out.
          </li>
        </ol>
        <h2 id="on-the-website">On the website</h2>
        <ol>
          <li>
            {"Go to "}
            <Link href="/en/account">ultraov.nl/en/account</Link>
            {
              " and sign in the same way as in the app (email code, Google or Discord)."
            }
          </li>
          <li>
            Click <strong>Delete account</strong>.
          </li>
          <li>
            Confirm with <strong>Yes, delete my account</strong>. Your account
            is deleted immediately and you are signed out on all your devices.
          </li>
        </ol>
        <p>
          Only signed in with Apple? That doesn't work on the website, so delete
          your account in the app or by email instead.
        </p>
        <h2 id="by-email">By email</h2>
        <p>
          {"Can't sign in anymore? Email "}
          <a href="mailto:support@ultraov.nl?subject=Delete%20account">
            support@ultraov.nl
          </a>
          {
            ' with the subject "Delete account", from your account\'s email address. We confirm the request and delete your account within 30 days.'
          }
        </p>
        <h2 id="deleted">What is deleted</h2>
        <ul>
          <li>
            Your account details: email address, name (if you provided one) and
            sign-in details.
          </li>
          <li>Your synced favourites and settings.</li>
        </ul>
        <h2 id="kept">What is kept (temporarily)</h2>
        <ul>
          <li>
            Server logs with technical data, such as IP addresses. These are
            deleted automatically after at most 30 days.
          </li>
          <li>
            Backups. Your data may remain in them for up to 30 days, after which
            they are overwritten.
          </li>
          <li>
            Your email conversations with support, for at most one year after
            your question was resolved.
          </li>
        </ul>
        <p>
          Favourites and settings stored on your device are removed when you
          uninstall the app or clear its data.
        </p>
      </div>
    </>
  );
}
