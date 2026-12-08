import { useEffect, useState } from "react";
import "../styles/contact.css";

const CONTACT_EMAIL = "komalelectricals914@gmail.com";

const initialFormData = {
  name: "",
  email: "",
  phone: "",
  company: "",
  product: "",
  quantity: "",
  preferredContact: "Email",
  subject: "",
  message: "",
};

const contactDetails = [
  {
    icon: "☎",
    label: "Call us",
    value: "9890948497",
    href: "tel:+919890948497",
  },
  {
    icon: "☎",
    label: "Call us",
    value: "9822440757",
    href: "tel:+919822440757",
  },
  {
    icon: "✉",
    label: "Email us",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
  {
    icon: "⌖",
    label: "Visit us",
    value: "Gut No 10/2, Wadgaon (Ko), Waluj MIDC, Chh. Sambhajinagar - 431136",
    href: null,
  },
];

export default function Contact() {
  const [formData, setFormData] = useState(initialFormData);

  // Contact page scroll animations
  useEffect(() => {
    const elements = document.querySelectorAll(".contact-reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px",
      },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  return (
    <main className="contact-page">
      {/* HERO SECTION */}
      <section className="contact-hero">
        <div className="contact-hero-grid" aria-hidden="true" />
        <div className="contact-hero-glow" aria-hidden="true" />

        <div className="contact-container contact-hero-layout">
          <div className="contact-hero-copy">
            <span className="contact-eyebrow">CONTACT KOMAL ELECTRICALS</span>

            <h1>
              Let’s talk about
              <span> your requirements.</span>
            </h1>

            <p>
              Have a product enquiry, project requirement, or need more
              information? Send us a message and our team will get back to you.
            </p>

            <a className="contact-hero-link" href="#contact-form">
              Send an enquiry <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div
            className="contact-signal-visual"
            aria-label="Contact signal animation"
          >
            <div className="contact-signal-ring ring-one" />
            <div className="contact-signal-ring ring-two" />
            <div className="contact-signal-ring ring-three" />

            <div className="contact-signal-center">
              <span aria-hidden="true">⚡</span>
            </div>

            <div className="contact-signal-point point-one" />
            <div className="contact-signal-point point-two" />
            <div className="contact-signal-point point-three" />

            <div className="contact-signal-label signal-label-one">
              <span className="signal-status-dot" />
              Enquiries
            </div>

            <div className="contact-signal-label signal-label-two">
              Response
              <strong>Let’s connect</strong>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT DETAILS */}
      <section className="contact-details-section">
        <div className="contact-container">
          <div className="contact-section-heading contact-reveal">
            <span className="contact-eyebrow">GET IN TOUCH</span>

            <h2>We’re here to help.</h2>

            <p>
              Reach out through the contact details below, or use the enquiry
              form and tell us what you need.
            </p>
          </div>

          <div className="contact-details-grid">
            {contactDetails.map((detail, index) => (
              <article
                className="contact-detail-card contact-reveal"
                key={`${detail.label}-${index}`}
                style={{
                  "--contact-delay": `${index * 120}ms`,
                }}
              >
                <div className="contact-detail-icon" aria-hidden="true">
                  {detail.icon}
                </div>

                <span className="contact-detail-label">{detail.label}</span>

                {detail.href ? (
                  <a href={detail.href}>{detail.value}</a>
                ) : (
                  <p>{detail.value}</p>
                )}

                <span className="contact-detail-decoration" aria-hidden="true">
                  ↗
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ENQUIRY FORM + INFORMATION */}
      <section className="contact-main-section" id="contact-form">
        <div className="contact-container contact-main-grid">
          {/* LEFT SIDE - ENQUIRY FORM */}
          <div className="contact-form-side contact-reveal">
            <span className="contact-eyebrow">SEND US A MESSAGE</span>

            <h2>Tell us what you’re looking for.</h2>

            <p>
              Share your contact details and product requirements. Our team will
              get in touch with you.
            </p>

            {/* FORM SUBMISSION - FORMSUBMIT */}
            <form
              className="contact-form"
              action={`https://formsubmit.co/${CONTACT_EMAIL}`}
              method="POST"
            >
              {/* FORMSUBMIT SETTINGS */}
              <input
                type="hidden"
                name="_subject"
                value="New Website Enquiry - Komal Electricals"
              />

              <input type="hidden" name="_template" value="table" />

              <input type="hidden" name="_replyto" value={formData.email} />

              {/* CUSTOMER NAME AND EMAIL */}
              <div className="contact-form-row">
                <label>
                  Full name <span>*</span>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    maxLength={100}
                    required
                  />
                </label>

                <label>
                  Email address <span>*</span>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    maxLength={150}
                    required
                  />
                </label>
              </div>

              {/* PHONE AND COMPANY */}
              <div className="contact-form-row">
                <label>
                  Phone number <span>*</span>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    autoComplete="tel"
                    maxLength={20}
                    pattern="[0-9+\-\s()]{7,20}"
                    title="Please enter a valid phone number"
                    required
                  />
                </label>

                <label>
                  Company / Organization
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Enter company name"
                    autoComplete="organization"
                    maxLength={150}
                  />
                </label>
              </div>

              {/* PRODUCT AND QUANTITY */}
              <div className="contact-form-row">
                <label>
                  Product interested in <span>*</span>
                  <select
                    name="product"
                    value={formData.product}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a product</option>

                    <option value="Tape Wound">Tape Wound</option>

                    <option value="Resin Cast Round">Resin Cast Round</option>

                    <option value="Resin Cast Rectangle">
                      Resin Cast Rectangle
                    </option>

                    <option value="Nylon">Nylon</option>

                    <option value="Other / Custom Requirement">
                      Other / Custom Requirement
                    </option>
                  </select>
                </label>

                <label>
                  Required quantity
                  <input
                    type="text"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="Example: 100 pieces"
                    maxLength={80}
                  />
                </label>
              </div>

              {/* PREFERRED CONTACT AND SUBJECT */}
              <div className="contact-form-row">
                <label>
                  Preferred contact method
                  <select
                    name="preferredContact"
                    value={formData.preferredContact}
                    onChange={handleChange}
                  >
                    <option value="Email">Email</option>

                    <option value="Phone Call">Phone Call</option>

                    <option value="WhatsApp">WhatsApp</option>
                  </select>
                </label>

                <label>
                  Enquiry subject
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Enter enquiry subject"
                    maxLength={150}
                  />
                </label>
              </div>

              {/* MESSAGE */}
              <label>
                Your message <span>*</span>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your product specifications, application, dimensions or project requirements..."
                  rows="5"
                  maxLength={3000}
                  required
                />
              </label>

              {/* HONEYPOT SPAM PROTECTION */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: "-9999px",
                  width: "1px",
                  height: "1px",
                  overflow: "hidden",
                }}
              >
                <input
                  type="text"
                  name="_honey"
                  tabIndex="-1"
                  autoComplete="off"
                />
              </div>

              {/* SUBMIT BUTTON */}
              <button className="contact-submit-btn" type="submit">
                Submit enquiry
                <span aria-hidden="true"> →</span>
              </button>

              <p className="contact-form-note">
                Your information will only be used to respond to your enquiry.
              </p>
            </form>
          </div>

          {/* RIGHT SIDE - CONTACT INFORMATION */}
          <aside className="contact-info-side contact-reveal">
            <div className="contact-info-panel">
              <div className="contact-info-top">
                <span className="contact-eyebrow">KOMAL ELECTRICALS</span>

                <h3>Let’s find the right solution together.</h3>

                <p>
                  Share your requirements with us. We’ll help you take the next
                  step.
                </p>
              </div>

              <div className="contact-info-divider" />

              <div className="contact-info-item">
                <span className="contact-info-item-icon">◷</span>

                <div>
                  <strong>Business hours</strong>
                  <p>Add your working days and hours</p>
                </div>
              </div>

              <div className="contact-info-item">
                <span className="contact-info-item-icon">⌖</span>

                <div>
                  <strong>Our location</strong>

                  <p>Waluj MIDC, Chh. Sambhajinagar - 431136</p>
                </div>
              </div>

              <div className="contact-info-decoration" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="contact-bottom-section">
        <div className="contact-container">
          <div className="contact-bottom-card contact-reveal">
            <div>
              <span className="contact-eyebrow">NEED HELP CHOOSING?</span>

              <h2>Not sure what you need?</h2>

              <p>
                Tell us about your application and our team can help you
                identify the next steps.
              </p>
            </div>

            <a href="#contact-form" className="contact-bottom-btn">
              Start an enquiry
              <span aria-hidden="true"> →</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
