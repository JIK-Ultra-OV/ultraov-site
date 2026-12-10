import Link from "next/link";
import { OpenGraph } from "@/components/open-graph";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Support en contact",
  description:
    "Hulp, contact en het verwijderen van je gegevens bij Ultra OV NL.",
});

export default function SupportPage() {
  return (
    <>
      <OpenGraph title={metadata.title} />
      <div className="wrap page-head">
        <h1>Support en contact</h1>
        <p>
          {"Hulp nodig, een fout gevonden of een idee? "}
          <Link
            className="lang-switch"
            href="/en/support"
            hrefLang="en"
            lang="en"
          >
            Read in English
          </Link>
        </p>
      </div>
      <div className="wrap prose">
        <h2 id="contact">Contact</h2>
        <p>
          Mail naar <a href="mailto:support@ultraov.nl">support@ultraov.nl</a>.
          Vermeld bij een probleem welk apparaat en welke versie van de app je
          gebruikt, en wat je deed toen het misging. Gaat het om een rit of
          voertuig, noem dan de halte, lijn en het tijdstip.
        </p>
        <p>
          Ultra OV NL is een klein, onafhankelijk project. We reageren zo snel
          mogelijk, meestal binnen een paar werkdagen.
        </p>
        <h2 id="vragen">Veelgestelde vragen</h2>
        <h3>Een vertrektijd of voertuig klopt niet. Hoe kan dat?</h3>
        <p>
          Ultra OV NL gebruikt open OV-gegevens. Niet elke rit heeft een live
          signaal, en soms komen gegevens te laat of onvolledig binnen.
          Onbekende gegevens vullen we niet zelf in. Zie je een vaste fout, mail
          ons dan.
        </p>
        <h3>
          Kan ik via de app een kaartje kopen of een klacht bij de vervoerder
          indienen?
        </h3>
        <p>
          Nee. Ultra OV NL is niet verbonden aan vervoerders. Voor tickets,
          restitutie en klachten over een reis ga je naar de vervoerder zelf.
        </p>
        <h3>Waar zijn mijn favorieten gebleven?</h3>
        <p>
          Zonder account staan favorieten alleen op je apparaat. Ze verdwijnen
          als je de app verwijdert of de appgegevens wist. Met een account
          worden ze gesynchroniseerd.
        </p>
        <h3>Hoe zet ik locatietoegang uit?</h3>
        <p>
          Via de instellingen van je apparaat, bij de app Ultra OV NL. Zoeken op
          naam blijft werken.
        </p>
        <h2 id="gegevens-verwijderen">Je account of gegevens verwijderen</h2>
        <p>
          {"Heb je een account, dan kun je het verwijderen in de app of via "}
          <Link href="/account-verwijderen">
            ultraov.nl/account-verwijderen
          </Link>
          {
            ". Zonder account staan je gegevens op je apparaat: verwijder de app of wis de appgegevens. Serverlogboeken verdwijnen automatisch na maximaal 30 dagen. Meer hierover lees je in het "
          }
          <Link href="/privacy">privacybeleid</Link>.
        </p>
      </div>
    </>
  );
}
