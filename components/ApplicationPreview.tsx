const APPLICATIONS = [
  { label: "Powders", href: "/#made-for-your-material", event: "application_powders" },
  { label: "Granules", href: "/#made-for-your-material", event: "application_granules" },
  { label: "Drums / Bins / Boxes", href: "/#what-we-manufacture", event: "application_containers" },
  { label: "Bottles / Bundles", href: "/#what-we-manufacture", event: "application_bottles_bundles" },
  { label: "Pallets / Cartons", href: "/#what-we-manufacture", event: "application_pallets_cartons" },
  { label: "Custom Requirement", href: "/about-contact#quote", event: "application_custom" }
] as const;

/** Stage 4 next section — application-based protection. Continuation of the
    hero, not a card grid: large editorial type, calm industrial tones and a
    film divider that lets the hero membrane "settle" into the section.
    Application items are navigation context only — no recommendation logic.
    Each content element carries a semantic `.app-*` class so the Stage 4
    choreography (HomeTransition) reveals them in a controlled editorial
    sequence: film membrane settles → eyebrow → headline lines → copy →
    options → list. All content is fully visible in SSR / no-JS. */
export function ApplicationPreview() {
  return (
    <section className="application-preview" id="applications" aria-labelledby="applications-title">
      <div className="film-divider" aria-hidden />

      <div className="application-preview-inner">
        <p className="eyebrow app-reveal app-eyebrow">Application-Based Protection</p>

        <h2 id="applications-title" className="application-title">
          <span className="app-reveal app-title-line">Your material is not generic.</span>
          <br />
          <span className="gradient-text app-reveal app-title-line">
            Its protection should not be either.
          </span>
        </h2>

        <p className="application-support app-reveal app-copy">
          Protection configured around your material, handling process and dispatch requirement.
        </p>

        <p className="application-optional app-reveal app-optional">
          From powders and granules to drums, bins, boxes, pallets, bottles and bundles.
        </p>

        <div className="application-prompt app-reveal app-prompt">
          <span className="application-prompt-line" aria-hidden />
          <span>What are you protecting?</span>
        </div>

        <ul className="application-list app-reveal app-list">
          {APPLICATIONS.map((item) => (
            <li key={item.event}>
              <a href={item.href} data-event={item.event}>
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
