
import { useEffect, useState } from "react";
import "./Gallery.css";

// ALL 29 CHURCH PHOTOS
const memories = Array.from({ length: 29 }, (_, index) => {
  const number = String(index + 1).padStart(2, "0");

  return {
    image: `/images/gallery/memory-${number}.jpeg`,
    alt: `New Covenant Church memory ${number}`,
  };
});

// CHURCH VIDEOS
const videoMemories = [
  {
    title: "Church Memories",
    description: "Moments from our church family.",
    video: "/videos/gallery/church-memory-01.mp4",
  },
  {
    title: "Life Together",
    description: "Celebrating faith, fellowship and community.",
    video: "/videos/gallery/church-memory-02.mp4",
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

      {/* PINTEREST-STYLE PHOTO GALLERY */}
      <section className="gallery-section">

        <div className="gallery-collection-heading">
          <div>
            <p className="eyebrow">CAPTURING OUR JOURNEY</p>
            <h2>Photo Memories</h2>
            <p>
              A collection of moments, experiences and memories shared
              together as one church family.
            </p>
          </div>

          <span className="gallery-photo-count">
            {memories.length} Memories
          </span>
        </div>

        <div className="gallery-grid" aria-label="Church photo memories">
          {memories.map((memory) => (
            <article className="gallery-card" key={memory.image}>
              <button
                className="gallery-image-button"
                type="button"
                onClick={() => setSelectedImage(memory)}
                aria-label="View enlarged church photo"
              >
                <img
                  src={memory.image}
                  alt={memory.alt}
                  loading="lazy"
                />

                <span className="gallery-image-overlay">
                  <span className="gallery-expand-icon" aria-hidden="true">
                    +
                  </span>
                  <span>View photo</span>
                </span>
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* VIDEO MEMORIES */}
      <section className="gallery-videos">
        <div className="gallery-videos-heading">
          <p className="eyebrow">MOMENTS IN MOTION</p>
          <h2>Video Memories</h2>
          <p>
            Relive some of the special moments, worship experiences and
            fellowship we share as a church family.
          </p>
        </div>

        <div className="gallery-video-grid">
          {videoMemories.map((memory, index) => (
            <article className="gallery-video-card" key={memory.video}>
              <video controls preload="metadata" playsInline>
                <source src={memory.video} type="video/mp4" />
                Your browser does not support video playback.
              </video>

              <div className="gallery-video-caption">
                <span className="gallery-card-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3>{memory.title}</h3>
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
          aria-label="Enlarged church photograph"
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
            <img
              src={selectedImage.image}
              alt={selectedImage.alt}
            />
          </div>
        </div>
      )}

    </main>
  );
}

export default Gallery;
