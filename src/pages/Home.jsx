
import { Link } from "react-router-dom";
import "./Home.css";

const ministries = [
  {
    number: "01",
    title: "Worship",
    description:
      "Gathering together in worship, prayer, and praise.",
  },
  {
    number: "02",
    title: "Youth",
    description:
      "Encouraging young people to grow in faith and purpose.",
  },
  {
    number: "03",
    title: "Children",
    description:
      "Helping children learn about God and grow in faith.",
  },
  {
    number: "04",
    title: "Community Outreach",
    description:
      "Sharing God's love and serving others in our community.",
  },
];

function Home() {
  return (
    <main className="page home-page">

      {/* Hero */}
      <section className="home-hero">
        <div className="home-hero-content">
          <p className="eyebrow">NEW COVENANT CHURCH UAE</p>

          <h1>
            Making Disciples
            <span> of All Nations</span>
          </h1>

          <p className="home-hero-description">
            A place to grow in faith, build meaningful relationships,
            and serve God together. We welcome you to be part of
            our church family.
          </p>

          <div className="home-actions">
            <Link className="button-primary" to="/become-a-member">
              Connect With Us
            </Link>

            <Link className="button-secondary" to="/about">
              Discover Our Story
            </Link>
          </div>
        </div>

        <div className="home-hero-decoration" aria-hidden="true">
          <div className="hero-circle hero-circle-one" />
          <div className="hero-circle hero-circle-two" />

          <div className="hero-message">
            <span>OUR FOUNDATION</span>
            <p>Faith</p>
            <p>Fellowship</p>
            <p>Discipleship</p>
          </div>
        </div>

        <div className="home-hero-bottom">
          <span>FAITH</span>
          <span className="hero-bottom-line" />
          <span>COMMUNITY</span>
          <span className="hero-bottom-line" />
          <span>PURPOSE</span>
        </div>
      </section>

      {/* Welcome */}
      <section className="home-about">
        <div className="home-section-inner home-about-inner">
          <div className="home-about-heading">
            <p className="eyebrow">WELCOME TO OUR CHURCH</p>
            <h2>A Church Family Growing Together</h2>
          </div>

          <div className="home-about-content">
            <p>
              New Covenant Church UAE is a Christian church community
              committed to worship, fellowship, spiritual growth,
              and making disciples of all nations.
            </p>

            <p>
              We invite you to discover our journey, connect with
              our community, and grow in your walk with God.
            </p>

            <Link className="text-link" to="/about">
              Discover Our Church <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Ministries */}
      <section className="home-ministries">
        <div className="home-section-inner">
          <div className="home-section-heading">
            <div>
              <p className="eyebrow">GROW AND SERVE</p>
              <h2>Discover Our Ministries</h2>
            </div>

            <p className="section-description">
              Explore opportunities to grow in faith, build relationships,
              and serve God alongside our church family.
            </p>
          </div>

          <div className="home-ministry-grid">
            {ministries.map((ministry) => (
              <article
                className="home-ministry-card"
                key={ministry.title}
              >
                <span className="ministry-number">
                  {ministry.number}
                </span>

                <h3>{ministry.title}</h3>

                <p>{ministry.description}</p>

                <Link to="/ministries" aria-label={`Explore ${ministry.title}`}>
                  Explore ministry <span>→</span>
                </Link>
              </article>
            ))}
          </div>

          <div className="home-ministry-footer">
            <Link className="text-link" to="/ministries">
              Explore All Ministries <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Our story */}
      <section className="home-story">
        <div className="home-story-content">
          <p className="eyebrow">OUR JOURNEY</p>

          <h2>A Story of Faith, Vision and God's Guidance</h2>

          <p>
            From a vision received in Nairobi to the first church
            meeting in Dubai on 1 January 2010, New Covenant Church
            UAE has a story rooted in faith and God's direction.
          </p>

          <Link className="button-primary" to="/about">
            Read Our Story
          </Link>
        </div>

        <div className="home-story-date">
          <span>OUR JOURNEY BEGAN</span>
          <strong>2010</strong>
          <span>DUBAI, UAE</span>
        </div>
      </section>

      {/* Visit us */}
      <section className="home-visit">
        <div className="home-section-inner">
          <div className="home-visit-heading">
            <p className="eyebrow">YOU ARE WELCOME HERE</p>
            <h2>Come and Fellowship With Us</h2>

            <p>
              We would be delighted to hear from you. Reach out
              to our church team or come and visit us in Dubai.
            </p>
          </div>

          <div className="home-visit-details">
            <div className="home-visit-card">
              <span className="visit-card-label">FIND US</span>
              <h3>Our Location</h3>

              <p>KFC Hall, Al Rigga Road, Dubai, UAE</p>

              <a
                href="https://www.google.com/maps/search/?api=1&query=KFC+Hall+Al+Rigga+Road+Dubai+UAE"
                target="_blank"
                rel="noopener noreferrer"
              >
                Find Us on Google Maps <span>→</span>
              </a>
            </div>

            <div className="home-visit-card">
              <span className="visit-card-label">GET IN TOUCH</span>
              <h3>Contact Our Team</h3>

              <p>
                <a
                  href="https://wa.me/971522258530"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp: +971 52 225 8530
                </a>
              </p>

              <p>
                <a href="mailto:Nccuaedubai@gmail.com">
                  Nccuaedubai@gmail.com
                </a>
              </p>
            </div>
          </div>

          <Link className="button-primary" to="/contacts">
            Contact Us
          </Link>
        </div>
      </section>

    </main>
  );
}

export default Home;
