import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Building2,
  Package,
  CheckCircle2,
} from "lucide-react";

import { industries } from "../data/industriesData";
import "../styles/IndustriesSlider.css";

export default function IndustryDetails() {
  const { industryId } = useParams();

  const industry = industries.find((item) => item.id === industryId);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [industryId]);

  if (!industry) {
    return (
      <section className="industry-not-found">
        <h2>Industry Not Found</h2>
        <p>The industry you are looking for does not exist.</p>
        <Link to="/industries">Back to Industries</Link>
      </section>
    );
  }

  return (
    <main className="industry-details-page">
      {/* Hero */}
      <section className="industry-details-hero">
        <img
          src={industry.image}
          alt={industry.alt}
          className="industry-details-hero-image"
        />

        <div className="industry-details-hero-overlay" />

        <div className="industry-details-hero-content">
          <Link to="/#industries" className="industry-back-link">
            <ArrowLeft size={17} />
            Back to Industries
          </Link>

          <span className="industry-details-eyebrow">
            KOMAL ELECTRICALS / INDUSTRIES
          </span>

          <span className="industry-details-number">{industry.number}</span>

          <h1>{industry.title}</h1>

          <p>{industry.description}</p>
        </div>
      </section>

      <div className="industry-details-container">
        {/* Introduction and statistics */}
        <section className="industry-details-intro">
          <div>
            <span className="industry-section-label">INDUSTRY OVERVIEW</span>

            <h2>
              Electrical solutions for
              <span> {industry.title}</span>
            </h2>

            <p>
              Komal Electricals offers electrical insulation and engineering
              components designed around industrial requirements. Our product
              range includes solutions that can be customized according to
              application needs and customer specifications.
            </p>
          </div>

          <div className="industry-details-stat">
            <Building2 size={28} />
            <strong>
              {String(industry.companies.length).padStart(2, "0")}
            </strong>
            <span>Organizations listed</span>
          </div>
        </section>

        {/* Companies */}
        <section className="industry-organizations">
          <div className="industry-details-heading">
            <div>
              <span className="industry-section-label">OUR ORGANIZATIONS</span>
              <h2>Companies & Locations</h2>
              <p>Organizations listed under the {industry.title} sector.</p>
            </div>
          </div>

          <div className="industry-organizations-grid">
            {industry.companies.map((company, index) => (
              <article
                className="industry-organization-card"
                key={`${company.name}-${index}`}
              >
                <div className="organization-card-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="organization-card-icon">
                  <Building2 size={21} />
                </div>

                <div className="organization-card-info">
                  <h3>{company.name}</h3>

                  <p>
                    <MapPin size={15} />
                    {company.location}
                  </p>

                  {company.verify && (
                    <small className="industry-verify-note">
                      Please verify company spelling
                    </small>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Products */}
        <section className="industry-products">
          <div className="industry-details-heading">
            <div>
              <span className="industry-section-label">OUR PRODUCT RANGE</span>
              <h2>Products & Solutions</h2>
              <p>
                Product categories relevant to this industry's electrical and
                engineering requirements.
              </p>
            </div>
          </div>

          <div className="industry-products-grid">
            {industry.products.map((product, index) => (
              <div className="industry-product-card" key={product}>
                <div className="industry-product-icon">
                  <Package size={22} />
                </div>

                <div>
                  <span>PRODUCT {String(index + 1).padStart(2, "0")}</span>
                  <h3>{product}</h3>
                </div>

                <CheckCircle2 className="industry-product-check" size={19} />
              </div>
            ))}
          </div>

          <Link to="/products" className="industry-products-link">
            View all products <ArrowRight size={17} />
          </Link>
        </section>

        {/* CTA */}
        <section className="industry-details-cta">
          <div>
            <span>LET'S WORK TOGETHER</span>
            <h2>Looking for electrical solutions for your industry?</h2>
            <p>
              Contact Komal Electricals to discuss your product requirements and
              customized solutions.
            </p>
          </div>

          <Link to="/contact#contact-form">
            Send an Enquiry <ArrowRight size={18} />
          </Link>
        </section>

        {/* Other industries */}
        <section className="other-industries">
          <span className="industry-section-label">EXPLORE MORE</span>
          <h2>Other Industries We Serve</h2>

          <div className="other-industries-list">
            {industries
              .filter((item) => item.id !== industry.id)
              .map((item) => (
                <Link
                  to={`/industries/${item.id}`}
                  key={item.id}
                  className="other-industry-link"
                >
                  {item.title}
                  <ArrowRight size={16} />
                </Link>
              ))}
          </div>
        </section>
      </div>
    </main>
  );
}
