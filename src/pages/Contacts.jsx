
function Contacts() {
  return (
    <main className="page contacts-page">
      <section className="page-heading">
        <p className="eyebrow">WE WOULD LOVE TO HEAR FROM YOU</p>
        <h1>Let's Connect</h1>
        <p>
          Whether you have a question, need prayer, or would like to
          fellowship with us, we would be delighted to hear from you.
          You are always welcome at New Covenant Church.
        </p>
      </section>

      <section className="content-section contacts-section">
        <div className="contacts-container">

          <article className="contact-card location-card">
            <div className="contact-card-top">
              <span className="contact-card-label">COME VISIT US</span>
            </div>

            <h2>Visit Our Church</h2>

            <p className="contact-card-description">
              There is a place for you in our church family.
              Join us for worship, prayer and fellowship.
            </p>

            <div className="contact-detail">
              <span className="detail-label">OUR LOCATION</span>
              <h3>KFC Hall</h3>
              <p>Al Rigga Road, Dubai, United Arab Emirates</p>
            </div>

            <a
              className="contact-action"
              href="https://www.google.com/maps/search/?api=1&query=KFC+Hall+Al+Rigga+Road+Dubai"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Directions <span aria-hidden="true">↗</span>
            </a>
          </article>

          <article className="contact-card connect-card">
            <div className="contact-card-top">
              <span className="contact-card-label">GET IN TOUCH</span>
            </div>

            <h2>We'd Love to Hear From You</h2>

            <p className="contact-card-description">
              Have a question, prayer request or simply want to
              connect? Reach out to us through either of these channels.
            </p>

            <div className="contact-detail">
              <span className="detail-label">WHATSAPP</span>
              <h3>Let's Chat</h3>
              <a href="https://wa.me/971522258530">
                +971 52 225 8530
              </a>
            </div>

            <div className="contact-detail">
              <span className="detail-label">EMAIL</span>
              <h3>Send Us an Email</h3>
              <a href="mailto:Nccuaedubai@gmail.com">
                Nccuaedubai@gmail.com
              </a>
            </div>

            <a
              className="contact-action"
              href="https://wa.me/971522258530"
              target="_blank"
              rel="noopener noreferrer"
            >
              Message Us on WhatsApp <span aria-hidden="true">↗</span>
            </a>
          </article>

        </div>
      </section>

      <section className="contacts-welcome">
        <p className="eyebrow">NEW COVENANT CHURCH UAE</p>
        <h2>There's a Place for You Here.</h2>
        <p>
          We look forward to welcoming you into our church family.
        </p>
      </section>
    </main>
  );
}

export default Contacts;
