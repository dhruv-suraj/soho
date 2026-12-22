import { galleryItems } from "../data";

export function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <div className="section-head">
        <div>
          <p className="eyebrow reveal">The Portfolio</p>
          <h2 className="reveal delay-1">
            Every room,
            <br />a quiet story.
          </h2>
        </div>
      </div>
      <div className="gallery-grid">
        {galleryItems.map((item) => (
          <figure key={item.caption} className="reveal">
            <div className="g-img">
              <img src={item.image} alt={item.alt} loading="lazy" />
            </div>
            <figcaption>{item.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
