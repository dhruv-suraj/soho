import { services } from "../data";

export function Services() {
  return (
    <section className="services" id="services">
      <div className="section-head">
        <div>
          <p className="eyebrow reveal">What we do</p>
          <h2 className="reveal delay-1">
            From first sketch
            <br />
            to final styling.
          </h2>
        </div>
      </div>
      <div className="service-list">
        {services.map((service, i) => (
          <div key={service.title} className="service-row reveal">
            <span className="num">{String(i + 1).padStart(2, "0")}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <span className="arrow">→</span>
          </div>
        ))}
      </div>
    </section>
  );
}
