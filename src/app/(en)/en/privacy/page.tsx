import Link from "next/link";
import { OpenGraph } from "@/components/open-graph";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy policy",
  description: "How Ultra OV NL handles your data.",
});

export default function PrivacyPage() {
  return (
    <>
      <OpenGraph title={metadata.title} />
      <div className="wrap page-head">
        <h1>Privacy policy</h1>
        <p>
          {"Last updated: 16 December 2026 · "}
          <Link className="lang-switch" href="/privacy" hrefLang="nl" lang="nl">
            Lees in het Nederlands
          </Link>
        </p>
      </div>
      <div className="wrap prose">
        <p className="notice">
          In short: Ultra OV NL has no ads and no trackers. An account is
          optional. Without one, your favourites and settings stay on your own
          device. We only use your location when you ask for nearby stops
          yourself.
        </p>
        <p>
          {
            'This privacy policy covers the Ultra OV NL apps for Android and Apple devices and the website ultraov.nl (together: "Ultra OV NL"). It explains what data we process, why, and what rights you have. The '
          }
          <Link href="/privacy" hrefLang="nl">
            Dutch version
          </Link>
          {" is the original; if the two differ, the Dutch version applies."}
        </p>
        <h2 id="who">Who we are</h2>
        <p>
          {
            "Ultra OV NL is the controller for the processing of personal data described in this policy. You can reach us at "
          }
          <a href="mailto:support@ultraov.nl">support@ultraov.nl</a>.
        </p>
        <h2 id="data">What data we process</h2>
        <h3>Data that stays on your device</h3>
        <p>
          Without an account, your favourite stops and vehicles, language,
          theme, layout and visible tabs are stored only on your own device. We
          do not receive this data. If you uninstall the app, it is removed as
          well.
        </p>
        <h3>Optional account</h3>
        <p>
          You can use Ultra OV NL without an account. If you do create one, we
          process:
        </p>
        <ul>
          <li>
            your email address, if you sign in with an emailed code (we store no
            passwords);
          </li>
          <li>
            if you connect Discord: your Discord user ID and Discord name;
          </li>
          <li>
            if you sign in with Google: your Google user ID and your name (no
            email address);
          </li>
          <li>if you sign in with Apple: a user ID from Apple;</li>
          <li>
            the favourites, own line colours, notes, settings and recent places
            you choose to sync between your devices;
          </li>
          <li>
            the devices you are signed in on (a name such as &quot;Website&quot;
            or your device type) and when you last used them;
          </li>
          <li>when your account was created.</li>
        </ul>
        <p>
          A sign-in code works for 10 minutes and is then deleted. A device you
          have not used for 90 days is signed out automatically. We keep your
          account data for as long as your account exists. You can download your
          data and delete your account at any time: see{" "}
          <Link href="/en/delete-account">Delete your account</Link>.
        </p>
        <h3 id="discord">Connecting Discord</h3>
        <p>
          When you sign in with Discord or connect Discord to your account, you
          consent to joining the Ultra OV NL Discord server. Discord asks you
          for this itself as well (&quot;join servers for you&quot;). We use
          that permission only to add you to our server once, at the moment you
          connect. We do not keep Discord&apos;s access token. You can leave the
          server at any time, and you can disconnect Discord on your account
          page.
        </p>
        <p>
          If your account has both a confirmed email address and Discord
          connected, our Discord bot can see which Discord account belongs to
          that email address. We use this only to give beta testers the
          Bèta-tester role automatically. The bot never sees email addresses,
          only a hashed form of them.
        </p>
        <h3>Requests to our server</h3>
        <p>
          To show travel information, the app sends requests to our server.
          Depending on what you do, a request contains:
        </p>
        <ul>
          <li>
            a search term, or the stop, station, line, trip or vehicle you look
            up;
          </li>
          <li>
            the origin and destination (and an optional via point), departure
            time and travel preferences when you plan a journey;
          </li>
          <li>
            your location (coordinates), only when you ask for nearby stops or
            choose your current location as origin or destination.
          </li>
        </ul>
        <p>
          We use this data only to answer your request. As with almost any
          internet service, the server also receives technical data: your IP
          address, the time, the requested address and the type of app or
          browser.
        </p>
        <h3>Location</h3>
        <p>
          The app only asks for location access when you use a feature that
          needs it, such as nearby stops. You can refuse, or turn it off later
          in your device settings; searching by name keeps working. We do not
          track your location in the background and do not build a location
          history.
        </p>
        <h3>Server logs</h3>
        <p>
          Our server keeps a log of requests (with the technical data above,
          including IP address and the requested address). We use it only to fix
          problems and prevent abuse. Logs are deleted automatically after at
          most 30 days. We do not link them to a person and do not use them for
          profiling or advertising.
        </p>
        <h3>Contacting support</h3>
        <p>
          If you email us, we use your email address and message to help you. We
          keep this correspondence no longer than needed, and at most one year
          after your question has been resolved.
        </p>
        <h3>The website</h3>
        <p>
          This website uses no cookies, no analytics and no trackers. When you
          visit it, the same technical data is processed as described under
          server logs.
        </p>
        <h2 id="not">What we don't do</h2>
        <ul>
          <li>We show no ads and do not use an advertising ID.</li>
          <li>
            We use no third-party analytics or tracking services in the app or
            on the website.
          </li>
          <li>We do not sell your data or share it for marketing.</li>
          <li>
            You don't need an account. Without one, we never ask for your name,
            email address or phone number.
          </li>
        </ul>
        <h2 id="legal-basis">Legal basis</h2>
        <table>
          <thead>
            <tr>
              <th>Purpose</th>
              <th>Data</th>
              <th>Legal basis (GDPR)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Showing the travel information you ask for</td>
              <td>Searches, journey details, location (if you choose)</td>
              <td>Performance of the service you use (Art. 6(1)(b))</td>
            </tr>
            <tr>
              <td>Your account and syncing favourites</td>
              <td>Account data, favourites, settings</td>
              <td>Performance of the service you use (Art. 6(1)(b))</td>
            </tr>
            <tr>
              <td>Security, troubleshooting and abuse prevention</td>
              <td>Server logs</td>
              <td>
                Legitimate interest in a safe, working service (Art. 6(1)(f))
              </td>
            </tr>
            <tr>
              <td>Answering your questions</td>
              <td>Email address and message</td>
              <td>Legitimate interest in helping you (Art. 6(1)(f))</td>
            </tr>
          </tbody>
        </table>
        <h2 id="storage">Where your data is stored</h2>
        <p>
          Ultra OV NL runs on a privately operated server. The website and
          server are reached through Cloudflare, which routes traffic and
          protects against attacks. In doing so, Cloudflare processes technical
          data such as your IP address on our behalf. Cloudflare may process
          data outside the European Economic Area; appropriate safeguards apply,
          such as the European Commission's standard contractual clauses and the
          EU-US Data Privacy Framework.
        </p>
        <h2 id="sources">Third-party data</h2>
        <p>
          The travel information in the app comes from open Dutch public
          transport data sources, including NDOV Loket, OVapi, GTFS and NS. This
          is data about timetables, trips and vehicles, not personal data about
          you. The app does not send any data about you to these sources.
        </p>
        <p>
          You download the app from Google Play or the App Store. Google and
          Apple process data under their own privacy policies.
        </p>
        <h2 id="children">Children</h2>
        <p>
          Ultra OV NL is meant for a general audience and is not specifically
          aimed at children. We do not knowingly collect personal data from
          children under 16 beyond what is described above.
        </p>
        <h2 id="rights">Your rights</h2>
        <p>
          You have the right to access, correct or delete your data, restrict
          processing, object, and receive your data in a portable format. If you
          have an account, email us from that account's address. Data without an
          account, such as server logs, can only be linked to you with your
          help, for example your IP address and the time.
        </p>
        <p>
          {"Send your request to "}
          <a href="mailto:support@ultraov.nl">support@ultraov.nl</a>
          {
            ". We reply within one month. If you are unhappy with how we handle your data, you can complain to the Dutch Data Protection Authority, the "
          }
          <a href="https://www.autoriteitpersoonsgegevens.nl/en">
            Autoriteit Persoonsgegevens
          </a>
          .
        </p>
        <h2 id="delete">Deleting your data</h2>
        <ul>
          <li>
            <strong>Your account:</strong>
            {" delete it in the app under Settings, or follow the steps on "}
            <Link href="/en/delete-account">Delete your account</Link>. Your
            account data and synced favourites are then deleted; they disappear
            from backups within 30 days.
          </li>
          <li>
            <strong>On your device:</strong> clear the app's data or uninstall
            the app. Your favourites and settings are then gone.
          </li>
          <li>
            <strong>On our server:</strong>
            {
              " server logs are deleted automatically after at most 30 days. If you want them deleted sooner, email "
            }
            <a href="mailto:support@ultraov.nl">support@ultraov.nl</a>.
          </li>
        </ul>
        <p>
          {"More details are on the "}
          <Link href="/en/support#gegevens-verwijderen">
            Support and contact
          </Link>
          {" page."}
        </p>
        <h2 id="security">Security</h2>
        <p>
          All connections between the app, the website and our server are
          encrypted (HTTPS). Passwords are only stored hashed. Access to the
          server, account data and logs is limited to the administrator of Ultra
          OV NL.
        </p>
        <h2 id="changes">Changes</h2>
        <p>
          If the app changes, for example when we add a feature that uses
          different data, we update this policy before that change goes live.
          The date at the top shows when it was last updated.
        </p>
      </div>
    </>
  );
}
