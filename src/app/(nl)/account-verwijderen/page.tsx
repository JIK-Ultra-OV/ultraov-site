import Link from "next/link";
import { OpenGraph } from "@/components/open-graph";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Account verwijderen",
  description:
    "Zo verwijder je je Ultra OV NL-account en bijbehorende gegevens.",
});

export default function AccountPage() {
  return (
    <>
      <OpenGraph title={metadata.title} />
      <div className="wrap page-head">
        <h1>Account verwijderen</h1>
        <p>
          {
            "Zo verwijder je je Ultra OV NL-account en de gegevens die erbij horen."
          }
        </p>
      </div>
      <div className="wrap prose">
        <p className="notice">
          Een account is optioneel. Gebruik je Ultra OV NL zonder account, dan
          hoef je hier niets te doen: je gegevens staan alleen op je apparaat.
        </p>
        <h2 id="in-de-app">In de app</h2>
        <ol>
          <li>
            Open Ultra OV NL en ga naar <strong>Instellingen</strong>.
          </li>
          <li>
            Kies <strong>Account</strong>
            {" en daarna "}
            <strong>Account verwijderen</strong>.
          </li>
          <li>
            Bevestig. Je account wordt direct verwijderd en je wordt uitgelogd.
          </li>
        </ol>
        <h2 id="op-de-website">Op de website</h2>
        <ol>
          <li>
            {"Ga naar "}
            <Link href="/account">ultraov.nl/account</Link>
            {
              " en log in op dezelfde manier als in de app (e-mailcode, Google of Discord)."
            }
          </li>
          <li>
            Klik op <strong>Account verwijderen</strong>.
          </li>
          <li>
            Bevestig met <strong>Ja, verwijder mijn account</strong>. Je account
            wordt direct verwijderd en je wordt op al je apparaten uitgelogd.
          </li>
        </ol>
        <p>
          Heb je alleen met Apple ingelogd? Dat kan niet op de website:
          verwijder je account dan in de app of per e-mail.
        </p>
        <h2 id="per-mail">Per e-mail</h2>
        <p>
          {"Lukt inloggen niet meer? Stuur dan een mail naar "}
          <a href="mailto:support@ultraov.nl?subject=Account%20verwijderen">
            support@ultraov.nl
          </a>
          {
            ' met als onderwerp "Account verwijderen", vanaf het e-mailadres van je account. We bevestigen het verzoek en verwijderen je account binnen 30 dagen.'
          }
        </p>
        <h2 id="wat">Wat er wordt verwijderd</h2>
        <ul>
          <li>
            Je accountgegevens: e-mailadres, naam (als je die hebt opgegeven) en
            inloggegevens.
          </li>
          <li>Je gesynchroniseerde favorieten en instellingen.</li>
        </ul>
        <h2 id="bewaard">Wat (tijdelijk) bewaard blijft</h2>
        <ul>
          <li>
            Serverlogboeken met technische gegevens, zoals IP-adressen. Die
            worden automatisch na maximaal 30 dagen verwijderd.
          </li>
          <li>
            Back-ups. Daarin kunnen je gegevens nog maximaal 30 dagen staan,
            waarna ze worden overschreven.
          </li>
          <li>
            Je e-mailcontact met support, uiterlijk een jaar nadat je vraag is
            afgehandeld.
          </li>
        </ul>
        <p>
          Favorieten en instellingen die op je apparaat staan, verwijder je door
          de app te verwijderen of de appgegevens te wissen.
        </p>
      </div>
    </>
  );
}
