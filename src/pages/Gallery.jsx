
import { useEffect, useState } from "react";
import "./Gallery.css";

const memories = [
  {
    title: "Worship Services",
    description: "Moments of worship, prayer, and fellowship.",
    image: "/images/gallery/worship.jpg",
  },
  {
    title: "Church Conferences",
    description: "Gatherings that strengthen our faith and community.",
    image: "/images/gallery/conference.jpg",
  },
  {
    title: "Community Outreach",
    description: "Serving others and sharing God's love.",
    image: "/images/gallery/outreach.jpg",
  },
  {
    title: "Youth Activities",
    description: "Young people growing together in faith.",
    image: "/images/gallery/youth.jpg",
  },
  {
    title: "Church Celebrations",
    description: "Celebrating milestones and special occasions.",
    image: "/images/gallery/celebrations.jpg",
  },
  {
    title: "Church Family",
    description: "The people and moments that make our church family special.",
    image: "/images/gallery/church-family.jpg",
  },
];

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (!selectedImage) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  return (
    <main className="gallery-page">
      {/* HERO */}
      <section className="gallery-hero">
        <div className="gallery-hero-content">
          <p className="eyebrow">OUR LIFE TOGETHER</p>
          <h1>Gallery & Memories</h1>
          <p>
            Every moment tells a story. Explore the worship, fellowship,
            celebrations and experiences that make our church family special.
          </p>
          <span className="gallery-hero-line"></span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="gallery-intro">
        <p className="eyebrow">MOMENTS WORTH REMEMBERING</p>
        <h2>Our Journey Together</h2>
        <p>
          From times of worship to special celebrations, these are moments
          that remind us of God's goodness and the blessing of growing
          together as a church family.
        </p>
      </section>

      {/* PHOTO GRID */}
      <section className="gallery-section">
        <div className="gallery-grid" aria-label="Church photo gallery">
          {memories.map((memory, index) => (
            <article className="gallery-card" key={memory.title}>
              <button
                className="gallery-image-button"
                type="button"
                onClick={() => setSelectedImage(memory)}
                aria-label={`Enlarge photo: ${memory.title}`}
              >
                <img
                  src={memory.image}
                  alt={memory.title}
                  loading="lazy"
                />
                <span className="gallery-image-overlay">
                  <span className="gallery-expand-icon" aria-hidden="true">
                    +
                  </span>
                  <span>View photo</span>
                </span>
              </button>

              <div className="gallery-card-content">
                <span className="gallery-card-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2>{memory.title}</h2>
                  <p>{memory.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* INVITATION */}
      <section className="gallery-invitation">
        <p className="eyebrow">BE PART OF OUR STORY</p>
        <h2>More Memories. More Moments. One Church Family.</h2>
        <p>
          We would love to share more moments of faith and fellowship with you.
          Come and be part of our church family.
        </p>
        <a href="/contacts">Get in Touch</a>
      </section>

      {/* IMAGE LIGHTBOX */}
      {selectedImage && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.title}
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="gallery-lightbox-close"
            type="button"
            onClick={() => setSelectedImage(null)}
            aria-label="Close enlarged photo"
          >
            ×
          </button>

          <div
            className="gallery-lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img src={selectedImage.image} alt={selectedImage.title} />
            <div className="gallery-lightbox-caption">
              <h2>{selectedImage.title}</h2>
              <p>{selectedImage.description}</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Gallery;
