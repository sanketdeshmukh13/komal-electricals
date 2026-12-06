import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight, ChevronRight } from "lucide-react";

import "../styles/navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu whenever the route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Prevent background scrolling while mobile menu is open
  useEffect(() => {
    document.body.classList.toggle("nav-menu-open", menuOpen);

    return () => {
      document.body.classList.remove("nav-menu-open");
    };
  }, [menuOpen]);

  // Close menu using Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Products", path: "/products" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="site-header">
      <div className="navbar-container">
        {/* LOGO */}
        <Link
          to="/"
          className="brand-logo"
          onClick={closeMenu}
          aria-label="Komal Electricals Home"
        >
          <img
            src="/images/home-logo.PNG"
            alt="Komal Electricals"
            className="navbar-logo"
          />
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          className={`mobile-menu-btn ${menuOpen ? "menu-active" : ""}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          type="button"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        {/* NAVIGATION */}
        <nav
          id="main-navigation"
          className={`nav-links ${menuOpen ? "active" : ""}`}
          aria-label="Main navigation"
        >
          <div className="nav-menu-items">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `nav-item ${isActive ? "nav-item-active" : ""}`
                }
                onClick={closeMenu}
              >
                <span>{item.name}</span>
                <span className="nav-active-indicator" />
              </NavLink>
            ))}
          </div>

          {/* ENQUIRY BUTTON */}
          <Link
            to="/contact#contact-form"
            className="nav-quote-btn"
            onClick={closeMenu}
          >
            <span>Send Enquiry</span>
            <span className="nav-quote-icon">
              <ArrowUpRight size={17} />
            </span>
          </Link>

          {/* MOBILE BOTTOM TEXT */}
          <div className="mobile-nav-footer">
            <span>Powering Industries with Precision</span>
            <ChevronRight size={16} />
          </div>
        </nav>
      </div>

      {/* MOBILE BACKDROP */}
      <div
        className={`nav-backdrop ${menuOpen ? "backdrop-active" : ""}`}
        onClick={closeMenu}
        aria-hidden="true"
      />
    </header>
  );
}

export default Navbar;
