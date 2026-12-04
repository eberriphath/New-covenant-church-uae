
import { Link } from "react-router-dom";
import "./About.css";

function About() {
  return (
    <main className="about-page">

      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-content">
          <p className="about-eyebrow">GET TO KNOW US</p>
          <h1>Our Story, Our Faith, Our Journey</h1>
          <p>Making Disciples of All Nations</p>
          <span className="about-hero-line"></span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="about-introduction">
        <div className="about-container">
          <p className="about-eyebrow">WHO WE ARE</p>
          <h2>A Community United in Faith</h2>
          <p>
            We are a church community committed to faith, fellowship,
            spiritual growth, and making disciples of all nations.
            We seek to create a welcoming environment where people
            can worship, learn, serve, and grow together.
          </p>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="about-story">
        <div className="about-container">

          <div className="about-story-heading">
            <p className="about-eyebrow">OUR JOURNEY</p>
            <h2>A Story of Vision, Faith and God's Guidance</h2>
            <p>
              Every journey has a beginning. Ours began with a vision
              and grew through faith, obedience and God's direction.
            </p>
          </div>

          <div className="about-story-content">

            <article className="about-story-item">
              <span className="about-story-year">THE VISION</span>
              <h3>A Vision That Became a Church</h3>

              <p>
                The story of New Covenant Church UAE began when its
                founder, Rev. Ezekiel Adebola Abioye, received a vision
                while at Nairobi International Airport awaiting a
                connecting flight.
              </p>

              <p>
                Some years later, Rev. Abioye shared this vision with
                his home church, New Covenant Church Ososame. The
                vision was subsequently presented to the Agodi
                Conference, from which the Ososame Centre originated.
              </p>

              <p>
                The Agodi Conference, under the leadership of the
                then Nigeria National Overseer, Rev. Olufami Oyelade,
                shared the vision with the General Overseer,
                Dr. Paul Jinadu. Following their deliberations,
                it was agreed that the time was right for the
                establishment of a church in the United Arab Emirates.
              </p>
            </article>

            <article className="about-story-item">
              <span className="about-story-year">2009 – 2010</span>
              <h3>The Beginning in Dubai</h3>

              <p>
                Rev. Abioye arrived in the UAE in 2009 and began
                preparations for the new church. On 1 January 2010,
                New Covenant Church UAE held its very first meeting
                under his stewardship.
              </p>

              <p>
                Around this same period, Pastor Aggrey Agila arrived
                in Dubai in August 2009. Although he initially secured
                employment, he had to leave the country temporarily
                to allow his employer to process his visa. He returned
                on 23 December 2009 to begin a new chapter of his life
                as a Dubai resident.
              </p>

              <p>
                Pastor Aggrey had made a covenant with God, asking Him
                to direct him to the right place of worship.
              </p>
            </article>

            <article className="about-story-item">
              <span className="about-story-year">APRIL 2010</span>
              <h3>A Divine Connection</h3>

              <p>
                At the time, restrictions by the Dubai government
                made playing Christian music and sharing Christian
                materials in public places difficult.
              </p>

              <p>
                In April 2010, while working in his back office,
                Pastor Aggrey heard Christmas music playing from
                someone's phone. Curious about its source, he stepped
                out to investigate and discovered that the music was
                coming from Mrs. Rev. Abioye's phone.
              </p>

              <p>
                This unexpected encounter marked the fulfilment of
                the covenant he had made with God and the beginning
                of his journey with New Covenant Church UAE. He joined
                the church, where he continues to serve.
              </p>
            </article>

            <article className="about-story-item">
              <span className="about-story-year">2013</span>
              <h3>A New Chapter of Leadership</h3>

              <p>
                In 2013, Rev. Abioye was recalled to continue his
                pastoral assignment at New Covenant Church Ososame.
                Following this transition, Pastor Aggrey Agila was
                appointed to pastor the Dubai church.
              </p>
            </article>

            <article className="about-story-item">
              <span className="about-story-year">TODAY</span>
              <h3>Growing by God's Grace</h3>

              <p>
                Today, by God's guidance and grace, New Covenant
                Church continues to grow, extending its ministry
                in Dubai and Kenya.
              </p>

              <p className="about-story-closing">
                To God be all the glory for how far He has brought
                us and for all that lies ahead.
              </p>
            </article>

          </div>
        </div>
      </section>

      {/* CHURCH LEADERSHIP */}
      <section className="about-leadership">
        <div className="about-container">

          <div className="about-leadership-heading">
            <p className="about-eyebrow">OUR LEADERSHIP</p>
            <h2>The People Behind Our Journey</h2>
            <p>
              We honour the leaders whose vision, faith and
              dedication have played an important role in the
              journey of New Covenant Church.
            </p>
          </div>

          <div className="about-leaders-grid">

            <article className="about-leader-card">
              <img
                src="/images/leaders/placeholder.svg"
                alt="Portrait placeholder for Rev. Ezekiel Adebola Abioye"
              />
              <div className="about-leader-details">
                <h3>Rev. Ezekiel Adebola Abioye</h3>
                <p>Founder, New Covenant Church UAE</p>
              </div>
            </article>

            <article className="about-leader-card">
              <img
                src="/images/leaders/placeholder.svg"
                alt="Portrait placeholder for Rev. Olufami Oyelade"
              />
              <div className="about-leader-details">
                <h3>Rev. Olufami Oyelade</h3>
                <p>Then Nigeria National Overseer</p>
              </div>
            </article>

            <article className="about-leader-card">
              <img
                src="/images/leaders/placeholder.svg"
                alt="Portrait placeholder for Dr. Paul Jinadu"
              />
              <div className="about-leader-details">
                <h3>Dr. Paul Jinadu</h3>
                <p>General Overseer</p>
              </div>
            </article>

            <article className="about-leader-card">
              <img
                src="/images/leaders/placeholder.svg"
                alt="Portrait placeholder for Pastor Aggrey Agila"
              />
              <div className="about-leader-details">
                <h3>Pastor Aggrey Agila</h3>
                <p>Pastor, Dubai Church</p>
              </div>
            </article>

          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="about-mission">
        <div className="about-container about-two-columns">

          <article className="about-info-card">
            <span className="about-card-number">01</span>
            <h2>Our Mission</h2>
            <p>
              Our official mission statement will be added here
              once confirmed by the church leadership.
            </p>
          </article>

          <article className="about-info-card">
            <span className="about-card-number">02</span>
            <h2>Our Vision</h2>
            <p>
              Our official vision statement will be added here
              once confirmed by the church leadership.
            </p>
          </article>

        </div>
      </section>

      {/* INVITATION */}
      <section className="about-invitation">
        <div className="about-container">
          <p className="about-eyebrow">YOU ARE WELCOME HERE</p>
          <h2>Be Part of Our Story</h2>

          <p>
            We invite you to learn more about our church, discover
            our ministries, and become part of our church family.
          </p>

          <div className="about-actions">
            <Link to="/ministries" className="about-button">
              Explore Our Ministries
            </Link>

            <Link to="/contacts" className="about-text-link">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}

export default About;
