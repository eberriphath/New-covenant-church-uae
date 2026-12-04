
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Ministries", to: "/ministries" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contacts" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="navbar-container">

        <Link to="/" className="church-brand" onClick={closeMenu}>
          <img
            className="church-logo"
            src="/images/logo.png"
            alt="New Covenant Church UAE logo"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />

          <div className="church-brand-text">
            <h1>NEW COVENANT CHURCH UAE</h1>
            <p>Making Disciples of All Nations</p>
          </div>
        </Link>

        <button
          className={`menu-toggle ${menuOpen ? "menu-active" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="main-navigation"
          className={`main-navigation ${menuOpen ? "menu-open" : ""}`}
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
              onClick={closeMenu}
            >
              {link.label}
            </NavLink>
          ))}

          <NavLink
            to="/become-a-member"
            className={({ isActive }) =>
              `membership-link ${isActive ? "active" : ""}`
            }
            onClick={closeMenu}
          >
            Become a Member
          </NavLink>
        </nav>

      </div>
    </header>
  );
}

export default Navbar;
