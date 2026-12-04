
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">

        {/* Church identity */}
        <div className="footer-brand">
          <h2>New Covenant Church UAE</h2>

          <p className="footer-tagline">
            Making Disciples of All Nations
          </p>

          <p className="footer-description">
            A place to grow in faith, build meaningful relationships,
            and serve God together.
          </p>
        </div>

        {/* Quick links */}
        <div className="footer-navigation">
          <h3>Quick Links</h3>

          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/ministries">Our Ministries</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/contacts">Contact Us</Link></li>
            <li><Link to="/become-a-member">Become a Member</Link></li>
          </ul>
        </div>

        {/* Contact details */}
        <div className="footer-contact">
          <h3>Get in Touch</h3>

          <div className="footer-contact-item">
            <h4>Visit Us</h4>
            <p>KFC Hall, Al Rigga Road, Dubai, UAE</p>
          </div>

          <div className="footer-contact-item">
            <h4>WhatsApp</h4>
            <a
              href="https://wa.me/971522258530"
              target="_blank"
              rel="noopener noreferrer"
            >
              +971 52 225 8530
            </a>
          </div>

          <div className="footer-contact-item">
            <h4>Email</h4>
            <a href="mailto:Nccuaedubai@gmail.com">
              Nccuaedubai@gmail.com
            </a>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} New Covenant Church UAE.
          All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
