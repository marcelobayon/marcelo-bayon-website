import { Link } from "react-router-dom";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import MountainBackdrop from "../components/MountainBackdrop";
import { useDocumentHead } from "../lib/useDocumentHead";
import {
  PROFILE,
  EXPERIENCE,
  VENTURES,
  PUBLICATIONS,
} from "../data/resume-content";
import "./HomePage.css";

// A few representative roles for the home page; the full list lives at /resume.
const FEATURED_IDS = ["udaf", "amazon", "braveheart", "taco-fest"];

export default function HomePage() {
  useDocumentHead({
    title:
      "Marcelo Bayon — Software Developer · Salesforce & Omnistudio · Internal Tools",
    description:
      "Marcelo Bayon — software developer in Salt Lake City. Salesforce/Omnistudio, internal tools, and automation. Open to full-time roles — Salt Lake City or remote.",
    canonical: "https://resume.marcelobayon.com/",
  });

  const featured = FEATURED_IDS.map(
    (id) => EXPERIENCE.find((e) => e.id === id)!,
  ).filter(Boolean);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />

      <main id="main">
        {/* Hero */}
        <section className="hero">
          <MountainBackdrop />
          <div className="container hero__inner">
            <p className="eyebrow hero__eyebrow">{PROFILE.location}</p>
            <h1 className="hero__name">{PROFILE.name}</h1>
            <p className="hero__headline">{PROFILE.headline}</p>
            <p className="hero__tagline">{PROFILE.tagline}</p>
            <p className="availability">{PROFILE.availability}</p>
            <div className="hero__actions">
              <a href={`mailto:${PROFILE.email}`} className="btn btn-primary">
                Contact
              </a>
              <Link to="/resume" className="btn btn-ghost">
                View my interactive résumé →
              </Link>
              <Link to="/resume#resume-text" className="btn btn-ghost">
                Read the plain résumé
              </Link>
              <a href="/engineering/interactive" className="btn btn-ghost">
                Interactive engineering toolkit →
              </a>
            </div>
            <p className="hero__hint">
              Explore my career as a 3D mountain railway you can scroll through —
              or read it as a plain page.
            </p>
          </div>
        </section>

        {/* About / focus */}
        <section className="section container">
          <p className="section__lead">{PROFILE.introduction}</p>
          <div className="focus">
            <article className="focus__card">
              <h3>Software &amp; platforms</h3>
              <p>
                Salesforce and Omnistudio platforms, internal tooling, data
                dashboards, and automation — built with JavaScript, Apex, AWS,
                and a test-driven habit.
              </p>
            </article>
            <article className="focus__card">
              <h3>Operations &amp; leadership</h3>
              <p>
                Years of running operations and leading teams — from a 700-person
                support account to a 55-user platform — before and alongside the
                code. I build the software and the process around it.
              </p>
            </article>
          </div>
        </section>

        {/* Selected work */}
        <section className="section container" id="work">
          <header className="section__head">
            <p className="eyebrow">Selected work</p>
            <h2>Where I've shipped</h2>
          </header>
          <div className="work-grid">
            {featured.map((item) => (
              <article key={item.id} className="work-card">
                <div className="work-card__top">
                  <h3>{item.title}</h3>
                  {item.period && (
                    <span className="work-card__period">{item.period}</span>
                  )}
                </div>
                {item.organization && (
                  <p className="work-card__org">{item.organization}</p>
                )}
                <p className="work-card__summary">{item.summary}</p>
                {item.tech && (
                  <ul className="chips" aria-label="Technologies">
                    {item.tech.slice(0, 5).map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
          <Link to="/resume#resume-text" className="section__more">
            See the full résumé →
          </Link>
        </section>

        {/* Ventures */}
        <section className="section container" id="ventures">
          <header className="section__head">
            <p className="eyebrow">Independent projects</p>
            <h2>Built to learn by shipping</h2>
            <p className="section__note">
              Each one a working app on a real problem in finance or real estate.
            </p>
          </header>
          <div className="venture-grid">
            {VENTURES.map((v) => (
              <article key={v.id} className="venture-card">
                <h3>
                  {v.url ? (
                    <a href={v.url} target="_blank" rel="noopener noreferrer">
                      {v.name}
                    </a>
                  ) : (
                    v.name
                  )}
                </h3>
                <p>{v.description}</p>
                {(v.technologies || v.status) && (
                  <p className="venture-card__meta">
                    {[v.technologies?.join(", "), v.status]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Open source */}
        <section className="section container" id="open-source">
          <header className="section__head">
            <p className="eyebrow">Open source</p>
            <h2>The Personal Engineering Kit</h2>
            <p className="section__note">
              The reusable, tested building blocks behind my products — free and
              open source.
            </p>
          </header>
          <div className="focus">
            <article className="focus__card">
              <h3>See how it works</h3>
              <p>
                A plain-English tour of the toolkit as an interactive 3D model —
                watch the same parts snap together to solve different problems. No
                code required.
              </p>
              <Link to="/engineering" className="section__more">
                Explore the kit →
              </Link>
            </article>
            <article className="focus__card">
              <h3>For developers</h3>
              <p>
                Standard-library Python — logging, configuration, resilience, and
                more — pip-installable and reused across every project. Typed,
                tested, MIT-licensed.
              </p>
              <a
                href="https://github.com/marcelobayon/personal_engineering_kit"
                className="section__more"
                target="_blank"
                rel="noopener noreferrer"
              >
                View on GitHub →
              </a>
            </article>
          </div>
        </section>

        {/* Writing */}
        <section className="section container">
          <header className="section__head">
            <p className="eyebrow">Writing</p>
            <h2>Published work</h2>
          </header>
          {PUBLICATIONS.map((p) => (
            <p key={p.id} className="writing">
              {p.summary}
            </p>
          ))}
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
