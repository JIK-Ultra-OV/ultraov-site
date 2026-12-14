import type { Metadata } from "next";
import { CardIcon } from "@/components/card-icon";
import { OpenGraph } from "@/components/open-graph";

export const metadata: Metadata = {
  title: "Ultra OV NL · Your journey. Public transport in detail.",
  description:
    "Plan your journey, check live departures and discover the vehicles behind your ride. Ultra OV NL brings Dutch travel information and public transport details together.",
};

export default function HomePage() {
  return (
    <>
      <OpenGraph title="Ultra OV NL" />
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap">
          <div>
            <span className="eyebrow">Dutch public transport information</span>
            <h1 id="hero-title">
              Your journey.
              <br />
              <span className="gold">Public transport in detail.</span>
            </h1>
            <p className="lead">
              Plan your journey, check live departures and discover the vehicles
              behind your ride. Ultra OV NL brings travel information and public
              transport details together.
            </p>
            <div className="cta-row">
              <a className="btn btn-primary" href="/en/plan">
                Plan your journey
              </a>{" "}
              <a className="btn btn-ghost" href="#features">
                Discover the features
              </a>
            </div>
          </div>
          <figure
            className="board"
            aria-label="Example of a departure board. Sample data, not live."
          >
            <div className="board-head">
              <strong>Utrecht Centraal</strong>{" "}
              <span className="tnum">Departures</span>
            </div>
            <div className="dep">
              <span className="line line-gold">42</span>{" "}
              <span className="dep-main">
                <b>Centrum</b>
                <small>Vehicle: unknown</small>
              </span>{" "}
              <span className="dep-time">
                <b>14:32</b>
                <small className="ok">On time</small>
              </span>
            </div>
            <div className="dep">
              <span className="line line-peach">12</span>{" "}
              <span className="dep-main">
                <b>Science Park</b>
                <small>Vehicle 4127</small>
              </span>{" "}
              <span className="dep-time">
                <b>14:35</b>
                <small className="late">+3 min late</small>
              </span>
            </div>
            <div className="dep">
              <span className="line line-light">IC</span>{" "}
              <span className="dep-main">
                <b>Amsterdam Centraal</b>
                <small>Platform 18 · 6 coaches</small>
              </span>{" "}
              <span className="dep-time">
                <b>14:38</b>
                <small className="ok">On time</small>
              </span>
            </div>
            <figcaption className="sample-label">Sample data - not live</figcaption>
          </figure>
        </div>
      </section>
      <section
        id="features"
        className="section-alt"
        aria-labelledby="features-title"
      >
        <div className="wrap">
          <div className="section-head">
            <h2 id="features-title">See how you travel at a glance</h2>
            <p>
              Everything you need on the way, with destination, time and status
              up front.
            </p>
          </div>
          <div className="grid grid-4">
            <article className="card">
              <CardIcon>
                <circle cx="6" cy="19" r="2" />
                <circle cx="18" cy="5" r="2" />
                <path d="M8 19h7a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h7" />
              </CardIcon>
              <h3>Journey planner</h3>
              <p>
                From, to and optionally via. Choose your departure time, your
                transport (train, bus, tram, metro or ferry) and extra transfer
                time. Also on this website.
              </p>
            </article>
            <article className="card">
              <CardIcon>
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </CardIcon>
              <h3>Live departures</h3>
              <p>
                See departures per stop or station, with updates where live data
                is available.
              </p>
            </article>
            <article className="card">
              <CardIcon>
                <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </CardIcon>
              <h3>Stops nearby</h3>
              <p>
                Find stops around you if you want to, or search for a stop or
                station by name.
              </p>
            </article>
            <article className="card">
              <CardIcon>
                <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
                <path d="M12 9v4M12 17h.01" />
              </CardIcon>
              <h3>Detours and notices</h3>
              <p>
                Detours, skipped stops and cancellations, with source and time
                where available.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section id="enthusiasts" aria-labelledby="enthusiasts-title">
        <div className="wrap">
          <div className="split">
            <div>
              <span className="eyebrow">For transport enthusiasts</span>
              <h2 id="enthusiasts-title">
                Discover what runs behind your ride
              </h2>
              <p className="lead">
                Which bus or train is it? Where data is available, you see the
                vehicle, its model, its block and today's trips. Follow lines and
                browse each operator's fleet.
              </p>
              <ul className="glossary">
                <li>
                  <b>Vehicle number</b>
                  <span>The identification number of the bus or train unit.</span>
                </li>
                <li>
                  <b>Block (omloop)</b>
                  <span>The series of trips a vehicle runs in one day.</span>
                </li>
                <li>
                  <b>Last signal</b>
                  <span>
                    The moment the latest update from the vehicle was received.
                  </span>
                </li>
              </ul>
            </div>
            <figure
              className="vehicle"
              aria-label="Example of vehicle details. Sample data, not live."
            >
              <div className="vehicle-head">
                <div>
                  <h3 className="tnum">Vehicle 4127</h3>
                  <p>Line 12 · Science Park</p>
                </div>
                <span className="pill">
                  <span className="dot dot-live" aria-hidden="true" />
                  Live signal
                </span>
              </div>
              <dl className="facts">
                <div>
                  <dt>Model</dt>
                  <dd>Articulated electric bus</dd>
                </div>
                <div>
                  <dt>Block</dt>
                  <dd className="tnum">1204</dd>
                </div>
                <div>
                  <dt>Trip number</dt>
                  <dd className="tnum">7031</dd>
                </div>
                <div>
                  <dt>Last signal</dt>
                  <dd className="tnum">14:31:52</dd>
                </div>
              </dl>
              <figcaption className="sample">Sample data - not live</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="section-alt" aria-labelledby="honest-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="honest-title">Honest about what we know</h2>
            <p>
              Live, planned, estimated and unknown are different things. Ultra OV
              NL shows the difference in words, not only in colour. A missing
              signal is never shown as a certainty.
            </p>
          </div>
          <ul className="states">
            <li>
              <span className="dot dot-live" aria-hidden="true" />
              Live: current signal received
            </li>
            <li>
              <span className="dot dot-plan" aria-hidden="true" />
              Planned: according to the timetable
            </li>
            <li>
              <span className="dot dot-est" aria-hidden="true" />
              Estimated: calculated, not measured
            </li>
            <li>
              <span className="dot dot-unknown" aria-hidden="true" />
              Unknown: no data received
            </li>
          </ul>
        </div>
      </section>
      <section id="about" aria-labelledby="about-title">
        <div className="wrap">
          <div className="split">
            <div>
              <h2 id="about-title">About the project</h2>
              <p>
                Ultra OV NL is made for Dutch public transport. For travellers who
                want to understand their journey quickly, and for transport
                enthusiasts who also want to know the vehicle behind the ride.
              </p>
              <p>
                The app combines open Dutch public transport data: timetables, live
                trip information, train information and notices. Where live data
                is missing, you can see that too.
              </p>
            </div>
            <div className="grid platforms">
              <div className="card">
                <CardIcon>
                  <rect x="6" y="2" width="12" height="20" rx="3" />
                  <path d="M11 18h2" />
                </CardIcon>
                <div>
                  <h3>Android and Apple</h3>
                  <p>
                    Ultra OV NL is being developed for Android and for Apple
                    devices. Download links will appear here as soon as the apps
                    are available.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="faq" className="section-alt" aria-labelledby="faq-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="faq-title">Frequently asked questions</h2>
          </div>
          <div className="faq">
            <details>
              <summary>Is everything real-time?</summary>
              <p>
                Where live data is available, Ultra OV NL shows updates. Other
                information may come from the timetable or be temporarily
                missing.
              </p>
            </details>
            <details>
              <summary>Why is a vehicle number missing?</summary>
              <p>
                Not every trip has a received vehicle signal. Unknown data is never
                filled in.
              </p>
            </details>
            <details>
              <summary>Are prices final?</summary>
              <p>
                The planner can show fare information and estimates. Check the
                operator's current conditions.
              </p>
            </details>
            <details>
              <summary>Can I buy tickets?</summary>
              <p>
                No. Ultra OV NL provides travel information. Buy tickets from the
                operator or through the usual channels.
              </p>
            </details>
            <details>
              <summary>Do I have to share my location?</summary>
              <p>
                No. Your location is only used when you ask for stops nearby
                yourself. You can also simply search for stops and stations by
                name.
              </p>
            </details>
            <details>
              <summary>Where can I download the app?</summary>
              <p>
                The apps are not publicly available yet. As soon as they are in the
                stores, you will find the links on this page.
              </p>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
