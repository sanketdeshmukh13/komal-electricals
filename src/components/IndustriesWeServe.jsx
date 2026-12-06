import { useEffect } from "react";
import "../styles/industries.css";

const industryData = [
  {
    id: "automotive",
    number: "01",
    icon: "🚗",
    title: "Automotive",
    description:
      "Automotive manufacturers and engineering companies across Maharashtra and beyond.",
    companies: [
      {
        name: "Rucha Engineers Pvt. Ltd.",
        location: "Chhatrapati Sambhajinagar",
      },
      {
        name: "Varroc Engineering Limited",
        location: "Chhatrapati Sambhajinagar",
      },
      {
        name: "Belrise Industries Limited",
        location: "Chhatrapati Sambhajinagar",
      },
      { name: "Endurance Technologies Limited", location: "Pune" },
      { name: "Mahindra & Mahindra Limited", location: "Pune" },
      { name: "Mungi Engineers Pvt. Ltd.", location: "Pune" },
      {
        name: "Endurance Technologies Limited",
        location: "Chhatrapati Sambhajinagar",
      },
      {
        name: "Marathwada Autocomp Pvt. Ltd.",
        location: "Chhatrapati Sambhajinagar",
      },
    ],
  },
  {
    id: "pharmaceuticals",
    number: "02",
    icon: "💊",
    title: "Pharmaceuticals",
    description:
      "Organizations in the pharmaceutical and healthcare manufacturing sector.",
    companies: [
      { name: "Johnson & Johnson", location: "Chhatrapati Sambhajinagar" },
      {
        name: "Aristo Pharmaceuticals Private Limited",
        location: "Chhatrapati Sambhajinagar",
      },
      { name: "Harman", location: "Chhatrapati Sambhajinagar", verify: true },
    ],
  },
  {
    id: "industrial",
    number: "03",
    icon: "🏭",
    title: "Industrial & Manufacturing",
    description:
      "Industrial manufacturing, agro-processing, sugar, engineering and aluminium industries.",
    companies: [
      {
        name: "Baramati Agro Ltd.",
        location: "Kannad, Chhatrapati Sambhajinagar",
      },
      {
        name: "Hot Hot Plastic Engineering Pvt. Ltd.",
        location: "Chhatrapati Sambhajinagar",
        verify: true,
      },
      {
        name: "Parag Sahakari Karkhana",
        location: "Shani Shingnapur, Pune (as written)",
      },
      { name: "Kamaldevji Sahakari Sakhar Karkhana", location: "Latur" },
      {
        name: "Aisneer Engineers Pvt. Ltd.",
        location: "Chhatrapati Sambhajinagar",
        verify: true,
      },
      {
        name: "Radico NV Distilleries Maharashtra Ltd.",
        location: "Shendra, Chhatrapati Sambhajinagar",
      },
      {
        name: "BG Fastening & Engineering Industries Pvt. Ltd.",
        location: "Bidkin, Chhatrapati Sambhajinagar",
      },
      {
        name: "CIE Aluminium Casting India Limited",
        location: "Chitegaon, Chhatrapati Sambhajinagar",
      },
    ],
  },
  {
    id: "commercial",
    number: "04",
    icon: "🏬",
    title: "Malls & Commercial Properties",
    description:
      "Commercial spaces and shopping destinations requiring dependable electrical solutions.",
    companies: [
      { name: "Prozone Mall", location: "Chhatrapati Sambhajinagar" },
      { name: "The Capital Mall", location: "Mumbai" },
    ],
  },
  {
    id: "hospitality",
    number: "05",
    icon: "🏨",
    title: "Hotels & Hospitality",
    description: "Hotels, restaurants and hospitality establishments.",
    companies: [
      {
        name: "Indians Red Velvet Veg Restaurant",
        location: "Chhatrapati Sambhajinagar",
      },
      {
        name: "VJ's Hotel",
        location: "Chhatrapati Sambhajinagar",
        verify: true,
      },
      { name: "Rama International", location: "Chhatrapati Sambhajinagar" },
      { name: "Ambassador Ajanta", location: "Chhatrapati Sambhajinagar" },
    ],
  },
  {
    id: "steel",
    number: "06",
    icon: "🔩",
    title: "Steel Industry",
    description: "Steel manufacturers and major industrial steel operations.",
    companies: [
      { name: "SRJ Steels", location: "Jalna" },
      { name: "Icon Steel", location: "Jalna" },
      { name: "JSW", location: "Ballari, Karnataka" },
    ],
  },
];

export default function IndustriesWeServe() {
  useEffect(() => {
    const elements = document.querySelectorAll(".industry-reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("industry-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("industry-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const totalCompanies = industryData.reduce(
    (total, industry) => total + industry.companies.length,
    0,
  );

  return (
    <section className="industries-section" id="industries">
      <div className="industries-bg-decoration" aria-hidden="true">
        <span className="industries-glow industries-glow-one" />
        <span className="industries-glow industries-glow-two" />
        <div className="industries-grid-pattern" />
      </div>

      <div className="industries-container">
        {/* Heading */}
        <div className="industries-heading industry-reveal">
          <span className="industries-eyebrow">
            <span />
            OUR INDUSTRY PRESENCE
          </span>

          <h2>
            Industries & Organizations
            <br />
            <span>We Serve</span>
          </h2>

          <p>
            Komal Electricals caters to diverse industrial and commercial
            sectors. Explore the organizations and industries represented in our
            service network.
          </p>
        </div>

        {/* Statistics */}
        <div className="industries-stats industry-reveal">
          <div className="industry-stat">
            <strong>{industryData.length.toString().padStart(2, "0")}</strong>
            <span>Industry sectors</span>
          </div>

          <div className="industry-stat-divider" />

          <div className="industry-stat">
            <strong>{totalCompanies.toString().padStart(2, "0")}</strong>
            <span>Organizations listed</span>
          </div>

          <div className="industry-stat-divider" />

          <div className="industry-stat">
            <strong>01</strong>
            <span>Electrical solutions partner</span>
          </div>
        </div>

        {/* Industry Cards */}
        <div className="industries-grid">
          {industryData.map((industry, index) => (
            <article
              className="industry-card industry-reveal"
              key={industry.id}
              style={{ "--industry-delay": `${index * 100}ms` }}
            >
              <div className="industry-card-top">
                <div className="industry-icon">
                  <span>{industry.icon}</span>
                </div>

                <span className="industry-number">{industry.number}</span>
              </div>

              <h3>{industry.title}</h3>

              <p className="industry-description">{industry.description}</p>

              <div className="industry-company-heading">
                <span>ORGANIZATIONS</span>
                <span className="industry-company-count">
                  {String(industry.companies.length).padStart(2, "0")}
                </span>
              </div>

              <div className="industry-company-list">
                {industry.companies.map((company, companyIndex) => (
                  <div
                    className="industry-company"
                    key={`${company.name}-${companyIndex}`}
                  >
                    <span className="industry-company-dot" />

                    <div className="industry-company-info">
                      <strong>{company.name}</strong>
                      <span>
                        <span aria-hidden="true">⌖ </span>
                        {company.location}
                      </span>
                      {company.verify && (
                        <small className="industry-verify-note">
                          Please verify spelling
                        </small>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="industry-card-bottom">
                <span>Komal Electricals</span>
                <span className="industry-card-arrow">↗</span>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="industries-cta industry-reveal">
          <div className="industries-cta-content">
            <span className="industries-cta-label">
              HAVE AN INDUSTRIAL REQUIREMENT?
            </span>

            <h3>
              Let's power your next
              <span> project.</span>
            </h3>

            <p>
              Tell us about your industry and electrical product requirements.
              Our team is ready to assist.
            </p>
          </div>

          <a href="/contact#contact-form" className="industries-cta-button">
            Send an enquiry <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
