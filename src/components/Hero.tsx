export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-image">
        <img
          src="/images/soho-14.jpeg"
          alt="Warm contemporary living room by SOHO with a cream sectional, arched wall panelling, and brass pendant lighting"
        />
      </div>
      <div className="hero-content">
        <p className="eyebrow reveal">
          Timeless design.&nbsp;&nbsp;Modern living.
        </p>
        <h1 className="reveal delay-1">
          Spaces,
          <br />
          curated to inspire.
        </h1>
        <p className="hero-sub reveal delay-2">
          An interior design studio crafting calm, considered homes and
          workplaces — designed with integrity and timeless appeal.
        </p>
        <a href="#projects" className="btn-dark reveal delay-3">
          Explore our work <span className="arrow">→</span>
        </a>
      </div>
      <div className="hero-pagination">
        <span>01</span>
        <span className="line" />
        <span>03</span>
      </div>
    </section>
  );
}
