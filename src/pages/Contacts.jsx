
function Contacts() {
  return (
    <main className="page contacts-page">
      <section className="page-heading">
        <p className="eyebrow">WE WOULD LOVE TO HEAR FROM YOU</p>
        <h1>Contact Us</h1>
        <p>
          Whether you have a question, need prayer, or would like to
          fellowship with us, we would be happy to hear from you.
        </p>
      </section>

      <section className="content-section">
        <div className="contacts-container">
          <div className="contact-card">
            <h2>Visit Our Church</h2>
            <p>
              We welcome you to join us for worship and fellowship.
              Find us at:
            </p>

            <div className="contact-item">
              <h3>Church Location</h3>
              <p>KFC Hall, Al Rigga Road, Dubai, UAE</p>
            </div>
          </div>

          <div className="contact-card">
            <h2>Get in Touch</h2>
            <p>
              Reach out to us through WhatsApp or email. We would
              love to hear from you.
            </p>

            <div className="contact-item">
              <h3>WhatsApp</h3>
              <a
                href="https://wa.me/971522258530"
                target="_blank"
                rel="noopener noreferrer"
              >
                +971 52 225 8530
              </a>
            </div>

            <div className="contact-item">
              <h3>Email</h3>
              <a href="mailto:Nccuaedubai@gmail.com">
                Nccuaedubai@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contacts;
