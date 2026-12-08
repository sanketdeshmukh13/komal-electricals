import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { industries } from "../data/industriesData";
import "../styles/IndustriesSlider.css";

export default function IndustriesSlider() {
  const sliderRef = useRef(null);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const intervalId = setInterval(() => {
      const firstCard = slider.querySelector(".industry-slide-card");
      if (!firstCard) return;

      const styles = window.getComputedStyle(slider);
      const gap = parseFloat(styles.columnGap || styles.gap) || 0;
      const distance = firstCard.getBoundingClientRect().width + gap;

      const isAtEnd =
        slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 5;

      if (isAtEnd) {
        slider.scrollTo({
          left: 0,
          behavior: "smooth",
        });
      } else {
        slider.scrollBy({
          left: distance,
          behavior: "smooth",
        });
      }
    }, 3000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <section className="industries-section" id="industries">
      <div className="industries-container">
        <div className="industries-intro">
          <span className="industries-eyebrow">OUR INDUSTRY PRESENCE</span>

          <h2>
            Industries <span>We Serve</span>
          </h2>

          <p>
            Explore the industries and organizations connected with Komal
            Electricals and discover our electrical product range.
          </p>
        </div>

        <div className="industries-slider-wrapper">
          <div className="industries-slider" ref={sliderRef}>
            {industries.map((industry) => (
              <Link
                to={`/industries/${industry.id}`}
                className="industry-slide-link"
                key={industry.id}
                aria-label={`Explore ${industry.title} industry`}
              >
                <article className="industry-slide-card">
                  <div className="industry-image">
                    <img
                      src={industry.image}
                      alt={industry.alt}
                      loading="lazy"
                    />

                    <div className="industry-image-overlay" />

                    <span className="industry-slide-number">
                      {industry.number}
                    </span>

                    <span className="industry-slide-arrow">
                      <ArrowRight size={20} />
                    </span>
                  </div>

                  <div className="industry-card-content">
                    <h3>{industry.title}</h3>
                    <p>{industry.description}</p>

                    <span className="industry-explore">
                      Explore industry <ArrowRight size={15} />
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
