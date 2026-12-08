import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  ArrowUp,
  ChevronRight,
} from "lucide-react";

import "../styles/footer.css";

function Footer() {
  useEffect(() => {
    const elements = document.querySelectorAll(".footer-reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("footer-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("footer-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
      },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Our Products", path: "/products" },
    { name: "Contact Us", path: "/contact" },
  ];

  const productLinks = [
    { name: "Tape Wound", path: "/products/tape-wound" },
    { name: "Resin Cast Round", path: "/products/resin-cast-round" },
    { name: "Resin Cast Rectangle", path: "/products/resin-cast-rectangle" },
    { name: "Nylon", path: "/products/nylon" },
  ];

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">
      {/* DECORATIVE BACKGROUND */}
      <div className="footer-decoration" aria-hidden="true">
        <span className="footer-glow footer-glow-one" />
        <span className="footer-glow footer-glow-two" />
        <div className="footer-grid-pattern" />
      </div>

      <div className="footer-container">
        {/* TOP CTA */}
        <div className="footer-cta footer-reveal">
          <div className="footer-cta-content">
            <span className="footer-eyebrow">LET'S WORK TOGETHER</span>

            <h2>
              Looking for reliable
              <span> electrical solutions?</span>
            </h2>

            <p>
              Let's discuss your industrial and electrical panel requirements.
              Our team is ready to help you find the right solution.
            </p>
          </div>

          <Link to="/contact#contact-form" className="footer-cta-button">
            Send an Enquiry
            <ArrowUpRight size={19} />
          </Link>
        </div>

        {/* FOOTER MAIN */}
        <div className="footer-main">
          {/* COMPANY INFO */}
          <div className="footer-about footer-reveal">
            <Link to="/" className="footer-logo">
              <img src="/images/home-logo.PNG" alt="Komal Electricals" />
            </Link>

            <p className="footer-about-description">
              Komal Electricals delivers electrical panel manufacturing
              solutions focused on quality, reliability and customer
              requirements. We are committed to supporting industrial and
              commercial electrical needs.
            </p>

            <div className="footer-location">
              <span className="footer-contact-icon">
                <MapPin size={18} />
              </span>

              <div>
                <strong>Our Location</strong>
                <span>Chh. Sambhajinagar, Maharashtra, India</span>
              </div>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="footer-column footer-reveal">
            <h3>Quick Links</h3>

            <span className="footer-heading-line" />

            <div className="footer-link-list">
              {quickLinks.map((link) => (
                <Link key={link.path} to={link.path}>
                  <ChevronRight size={15} />
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* PRODUCTS */}
          <div className="footer-column footer-reveal">
            <h3>Our Products</h3>

            <span className="footer-heading-line" />

            <div className="footer-link-list">
              {productLinks.map((link) => (
                <Link key={link.path} to={link.path}>
                  <ChevronRight size={15} />
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* CONTACT */}
          <div className="footer-column footer-contact footer-reveal">
            <h3>Get In Touch</h3>

            <span className="footer-heading-line" />

            <div className="footer-contact-list">
              <a href="tel:+919890948497" className="footer-contact-item">
                <span className="footer-contact-icon">
                  <Phone size={17} />
                </span>

                <span>
                  <small>Call Us</small>
                  <strong>9890948497</strong>
                </span>
              </a>

              <a href="tel:+919822440757" className="footer-contact-item">
                <span className="footer-contact-icon">
                  <Phone size={17} />
                </span>

                <span>
                  <small>Call Us</small>
                  <strong>9822440757</strong>
                </span>
              </a>

              <a
                href="mailto:komalelectricals914@gmail.com"
                className="footer-contact-item"
              >
                <span className="footer-contact-icon">
                  <Mail size={17} />
                </span>

                <span>
                  <small>Email Us</small>
                  <strong>komalelectricals914@gmail.com</strong>
                </span>
              </a>
            </div>

            <Link to="/contact#contact-form" className="footer-contact-button">
              Contact Our Team
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} <strong>Komal Electricals.</strong> All
            Rights Reserved.
          </p>

          <p className="footer-bottom-tagline">
            Designed for Industrial Excellence.
          </p>

          <button
            type="button"
            className="footer-back-top"
            onClick={handleBackToTop}
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp size={19} />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
