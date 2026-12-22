export function Philosophy() {
  return (
    <section className="philosophy" id="philosophy">
      <div className="philosophy-text">
        <p className="eyebrow light reveal">Our Philosophy</p>
        <h2 className="reveal delay-1">
          Design with
          <br />
          purpose.
        </h2>
        <p className="reveal delay-2">
          We believe a home should quiet the mind. Every project begins with how
          you live — then we shape light, material, and proportion around it.
          Natural materials, honest craftsmanship, and a lasting impact.
        </p>
        <a href="#services" className="text-link light reveal delay-3">
          Learn more <span className="arrow">↗</span>
        </a>
      </div>
      <div className="philosophy-image">
        <img
          src="/images/soho-09.jpeg"
          alt="Terracotta media wall with a blossom mural, carved wood console, and warm cove lighting"
          loading="lazy"
        />
      </div>
    </section>
  );
}
