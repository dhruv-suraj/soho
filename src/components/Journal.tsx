import { stats } from "../data";

export function Journal() {
  return (
    <section className="journal" id="journal">
      <div className="journal-image reveal">
        <img
          src="/images/soho-17-foyer.png"
          alt="Sunlit foyer with a carved mandala wall relief and a stone planter filled with greenery"
          loading="lazy"
        />
      </div>
      <div className="journal-text">
        <p className="eyebrow reveal">The Studio</p>
        <h2 className="reveal delay-1">
          Founded in SoHo.
          <br />
          At home anywhere.
        </h2>
        <p className="reveal delay-2">
          For over a decade we've designed residences, studios, and boutique
          spaces across three continents — always with the same belief:
          restraint is the most generous form of luxury.
        </p>
        <div className="stats reveal delay-3">
          {stats.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
