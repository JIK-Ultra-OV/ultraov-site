import type { Metadata } from "next";
import { CardIcon } from "@/components/card-icon";
import { OpenGraph } from "@/components/open-graph";

const ANDROID_TEST_FORM = "https://forms.gle/QMiEMEkxHbZ9HE7t6";

export const metadata: Metadata = {
  title: "Ultra OV NL · Jouw reis. Het OV in detail.",
  description:
    "Plan je reis, bekijk actuele vertrektijden en ontdek de voertuigen achter jouw rit. Ultra OV NL brengt reisinfo en OV-details samen.",
};

export default function HomePage() {
  return (
    <>
      <OpenGraph title="Ultra OV NL" />
      <section className="hero" aria-labelledby="hero-titel">
        <div className="wrap">
          <div>
            <span className="eyebrow">Nederlandse OV-informatie</span>
            <h1 id="hero-titel">
              Jouw reis.
              <br />
              <span className="gold">Het OV in detail.</span>
            </h1>
            <p className="lead">
              Plan je reis, bekijk actuele vertrektijden en ontdek de voertuigen
              achter jouw rit. Ultra OV NL brengt reisinfo en OV-details samen.
            </p>
            <div className="cta-row">
              <a className="btn btn-primary" href={ANDROID_TEST_FORM}>
                Test de Android-app
              </a>{" "}
              <a className="btn btn-ghost" href="#functies">
                Ontdek de functies
              </a>
            </div>
          </div>
          <figure
            className="board"
            aria-label="Voorbeeld van een vertrekbord. Voorbeeldgegevens, niet live."
          >
            <div className="board-head">
              <strong>Utrecht Centraal</strong>{" "}
              <span className="tnum">Vertrekken</span>
            </div>
            <div className="dep">
              <span className="line line-gold">42</span>{" "}
              <span className="dep-main">
                <b>Centrum</b>
                <small>Voertuig: onbekend</small>
              </span>{" "}
              <span className="dep-time">
                <b>14:32</b>
                <small className="ok">Op tijd</small>
              </span>
            </div>
            <div className="dep">
              <span className="line line-peach">12</span>{" "}
              <span className="dep-main">
                <b>Science Park</b>
                <small>Voertuig 4127</small>
              </span>{" "}
              <span className="dep-time">
                <b>14:35</b>
                <small className="late">+3 min vertraagd</small>
              </span>
            </div>
            <div className="dep">
              <span className="line line-light">IC</span>{" "}
              <span className="dep-main">
                <b>Amsterdam Centraal</b>
                <small>Spoor 18 · 6 bakken</small>
              </span>{" "}
              <span className="dep-time">
                <b>14:38</b>
                <small className="ok">Op tijd</small>
              </span>
            </div>
            <figcaption className="sample-label">
              Voorbeeldgegevens - niet live
            </figcaption>
          </figure>
        </div>
      </section>
      <section
        id="functies"
        className="section-alt"
        aria-labelledby="functies-titel"
      >
        <div className="wrap">
          <div className="section-head">
            <h2 id="functies-titel">Snel zien hoe je reist</h2>
            <p>
              Alles wat je onderweg nodig hebt, met bestemming, tijd en status
              voorop.
            </p>
          </div>
          <div className="grid grid-4">
            <article className="card">
              <CardIcon>
                <circle cx="6" cy="19" r="2" />
                <circle cx="18" cy="5" r="2" />
                <path d="M8 19h7a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h7" />
              </CardIcon>
              <h3>Reisplanner</h3>
              <p>
                Van, naar en optioneel via. Kies je vertrektijd, je vervoer
                (trein, bus, tram, metro of veer) en extra overstaptijd.
              </p>
            </article>
            <article className="card">
              <CardIcon>
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </CardIcon>
              <h3>Actuele vertrektijden</h3>
              <p>
                Bekijk vertrekken per halte of station, met updates waar actuele
                gegevens beschikbaar zijn.
              </p>
            </article>
            <article className="card">
              <CardIcon>
                <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </CardIcon>
              <h3>Haltes in de buurt</h3>
              <p>
                Vind haltes om je heen als je dat wilt, of zoek zelf een halte
                of station op naam.
              </p>
            </article>
            <article className="card">
              <CardIcon>
                <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
                <path d="M12 9v4M12 17h.01" />
              </CardIcon>
              <h3>Omleidingen en meldingen</h3>
              <p>
                Omleidingen, overgeslagen haltes en uitval, met bron en tijd
                waar die beschikbaar zijn.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section id="liefhebbers" aria-labelledby="liefhebbers-titel">
        <div className="wrap">
          <div className="split">
            <div>
              <span className="eyebrow">Voor OV-liefhebbers</span>
              <h2 id="liefhebbers-titel">
                Ontdek wat er achter jouw rit rijdt
              </h2>
              <p className="lead">
                Welke bus of trein rijdt er? Waar gegevens beschikbaar zijn, zie
                je het voertuig, het model, de omloop en de ritten van vandaag.
                Volg lijnen en bekijk wagenparken per vervoerder.
              </p>
              <ul className="glossary">
                <li>
                  <b>Voertuignummer</b>
                  <span>
                    Het herkenningsnummer van de bus of het materieel.
                  </span>
                </li>
                <li>
                  <b>Omloop</b>
                  <span>
                    De reeks ritten die een voertuig op een dag rijdt.
                  </span>
                </li>
                <li>
                  <b>Laatste signaal</b>
                  <span>
                    Het moment van de laatst ontvangen update van het voertuig.
                  </span>
                </li>
              </ul>
            </div>
            <figure
              className="vehicle"
              aria-label="Voorbeeld van voertuigdetails. Voorbeeldgegevens, niet live."
            >
              <div className="vehicle-head">
                <div>
                  <h3 className="tnum">Voertuig 4127</h3>
                  <p>Lijn 12 · Science Park</p>
                </div>
                <span className="pill">
                  <span className="dot dot-live" aria-hidden="true" />
                  Live signaal
                </span>
              </div>
              <dl className="facts">
                <div>
                  <dt>Model</dt>
                  <dd>Gelede elektrische bus</dd>
                </div>
                <div>
                  <dt>Omloop</dt>
                  <dd className="tnum">1204</dd>
                </div>
                <div>
                  <dt>Ritnummer</dt>
                  <dd className="tnum">7031</dd>
                </div>
                <div>
                  <dt>Laatste signaal</dt>
                  <dd className="tnum">14:31:52</dd>
                </div>
              </dl>
              <figcaption className="sample">
                Voorbeeldgegevens - niet live
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="section-alt" aria-labelledby="eerlijk-titel">
        <div className="wrap">
          <div className="section-head">
            <h2 id="eerlijk-titel">Eerlijk over wat we weten</h2>
            <p>
              Live, gepland, geschat en onbekend zijn verschillende dingen.
              Ultra OV NL laat het verschil zien, in woorden en niet alleen met
              kleur. Een ontbrekend signaal tonen we nooit als zekerheid.
            </p>
          </div>
          <ul className="states">
            <li>
              <span className="dot dot-live" aria-hidden="true" />
              Live: actueel signaal ontvangen
            </li>
            <li>
              <span className="dot dot-plan" aria-hidden="true" />
              Gepland: volgens de dienstregeling
            </li>
            <li>
              <span className="dot dot-est" aria-hidden="true" />
              Geschat: berekend, niet gemeten
            </li>
            <li>
              <span className="dot dot-unknown" aria-hidden="true" />
              Onbekend: geen gegevens ontvangen
            </li>
          </ul>
        </div>
      </section>
      <section id="over" aria-labelledby="over-titel">
        <div className="wrap">
          <div className="split">
            <div>
              <h2 id="over-titel">Over het project</h2>
              <p>
                Ultra OV NL is gemaakt voor het Nederlandse openbaar vervoer.
                Voor reizigers die snel hun reis willen begrijpen, en voor
                OV-liefhebbers die ook het voertuig achter de rit willen kennen.
              </p>
              <p>
                De app combineert open OV-gegevens uit Nederland:
                dienstregelingen, actuele ritinformatie, treininformatie en
                meldingen. Waar actuele gegevens ontbreken, zie je dat ook.
              </p>
            </div>
            <div className="grid platforms">
              <div className="card">
                <CardIcon>
                  <rect x="6" y="2" width="12" height="20" rx="3" />
                  <path d="M11 18h2" />
                </CardIcon>
                <div>
                  <h3>Android en Apple</h3>
                  <p>
                    Ultra OV NL wordt ontwikkeld voor Android en voor
                    Apple-apparaten. Downloadlinks verschijnen hier zodra de
                    apps beschikbaar zijn.
                  </p>
                  <p>
                    Heb je een Android-telefoon? Meld je aan als tester en
                    probeer de app nu al.
                  </p>
                  <p>
                    <a className="btn btn-primary" href={ANDROID_TEST_FORM}>
                      Aanmelden als tester
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="faq" className="section-alt" aria-labelledby="faq-titel">
        <div className="wrap">
          <div className="section-head">
            <h2 id="faq-titel">Veelgestelde vragen</h2>
          </div>
          <div className="faq">
            <details>
              <summary>Is alles realtime?</summary>
              <p>
                Waar actuele gegevens beschikbaar zijn, toont Ultra OV NL
                updates. Andere informatie kan uit de dienstregeling komen of
                tijdelijk ontbreken.
              </p>
            </details>
            <details>
              <summary>Waarom ontbreekt een voertuignummer?</summary>
              <p>
                Niet iedere rit heeft een ontvangen voertuigsignaal. Onbekende
                gegevens worden niet ingevuld.
              </p>
            </details>
            <details>
              <summary>Zijn prijzen definitief?</summary>
              <p>
                De planner kan prijsinformatie en schattingen tonen. Controleer
                de geldende voorwaarden bij de vervoerder.
              </p>
            </details>
            <details>
              <summary>Kan ik tickets kopen?</summary>
              <p>
                Nee. Ultra OV NL geeft reisinformatie. Tickets koop je bij de
                vervoerder of via de gebruikelijke kanalen.
              </p>
            </details>
            <details>
              <summary>Moet ik mijn locatie delen?</summary>
              <p>
                Nee. Je locatie wordt alleen gebruikt als je zelf haltes in de
                buurt opvraagt. Je kunt haltes en stations ook gewoon op naam
                zoeken.
              </p>
            </details>
            <details>
              <summary>Waar kan ik de app downloaden?</summary>
              <p>
                De apps zijn nog niet openbaar beschikbaar. Zodra ze in de
                winkels staan, vind je de links op deze pagina.
              </p>
            </details>
            <details>
              <summary>Kan ik de Android-app nu al testen?</summary>
              <p>
                Ja. Vul het{" "}
                <a href={ANDROID_TEST_FORM}>aanmeldformulier voor testers</a> in
                met het Google-account dat je in de Play Store gebruikt. Je hebt
                een telefoon met Android 8 of nieuwer nodig. We vragen je de app
                minstens 14 dagen geïnstalleerd te houden en af en toe te
                gebruiken. Zodra je toegang klaarstaat, krijg je een e-mail met
                een link om mee te doen.
              </p>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
