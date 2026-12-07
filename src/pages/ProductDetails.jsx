import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Factory,
  ShieldCheck,
  Settings,
  ClipboardCheck,
  Ruler,
  Wrench,
  Zap,
} from "lucide-react";

import { products } from "../data/products";
import "../styles/productDetails.css";

export default function ProductDetails() {
  const { productId } = useParams();

  const product = products.find((item) => item.id === productId);

  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const images = product?.images?.length
    ? product.images
    : product?.image
      ? [product.image]
      : [];

  const activeImage = images[activeImageIndex];

  useEffect(() => {
    setActiveImageIndex(0);
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [productId]);

  if (!product) {
    return (
      <main className="ke-product-not-found">
        <h1>Product Not Found</h1>
        <p>The product you are looking for does not exist.</p>
        <Link to="/products">Back to Products</Link>
      </main>
    );
  }

  const otherProducts = products.filter((item) => item.id !== product.id);

  const informationSections = [
    {
      title: "Key Features",
      subtitle: "PRODUCT ADVANTAGES",
      description:
        "Explore the important product characteristics and manufacturing features.",
      icon: Zap,
      items: product.features,
    },
    {
      title: "Applications",
      subtitle: "WHERE IT IS USED",
      description:
        "Designed to support different electrical, industrial and engineering requirements.",
      icon: Factory,
      items: product.applications,
    },
    {
      title: "Quality Testing",
      subtitle: "QUALITY ASSURANCE",
      description:
        "Quality inspection points considered during product manufacturing and evaluation.",
      icon: ClipboardCheck,
      items: product.qualityTesting,
    },
    {
      title: "Customized Solutions",
      subtitle: "BUILT AROUND YOUR NEEDS",
      description:
        "We work around customer drawings, product dimensions and application requirements.",
      icon: Wrench,
      items: product.customizedSolutions,
    },
  ];

  return (
    <main className="ke-product-details-page">
      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="ke-product-details-hero">
        <div className="ke-product-details-hero-bg" />

        <div className="ke-product-details-hero-container">
          <div className="ke-product-details-breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <Link to="/products">Products</Link>
            <ChevronRight size={14} />
            <span>{product.name}</span>
          </div>

          <div className="ke-product-details-hero-grid">
            {/* PRODUCT INFORMATION */}

            <div className="ke-product-details-hero-content">
              <div className="ke-product-details-eyebrow">
                <span />
                {product.category}
              </div>

              <h1>
                {product.name}
                <span> Solutions</span>
              </h1>

              <p>{product.description}</p>

              <div className="ke-product-details-hero-actions">
                <a
                  href="#product-information"
                  className="ke-product-details-primary"
                >
                  Explore Product
                  <ArrowRight size={18} />
                </a>

                <Link to="/contact" className="ke-product-details-secondary">
                  Request a Quote
                  <ArrowUpRight size={18} />
                </Link>
              </div>

              <div className="ke-product-details-trust">
                <ShieldCheck size={18} />
                <span>Quality-focused manufacturing</span>
              </div>
            </div>

            {/* PRODUCT IMAGE */}

            <div className="ke-product-details-hero-image">
              <div className="ke-product-details-image-frame">
                {activeImage ? (
                  <img key={activeImage} src={activeImage} alt={product.name} />
                ) : (
                  <div className="ke-product-details-image-placeholder">
                    Product image coming soon
                  </div>
                )}

                <div className="ke-product-details-image-label">
                  <span>PRODUCT</span>
                  <strong>{product.number}</strong>
                </div>
              </div>

              <div className="ke-product-details-image-orbit" />

              {images.length > 1 && (
                <div className="ke-product-details-thumbnails">
                  {images.map((image, index) => (
                    <button
                      type="button"
                      key={image}
                      className={index === activeImageIndex ? "active" : ""}
                      onClick={() => setActiveImageIndex(index)}
                      aria-label={`Show product image ${index + 1}`}
                      aria-pressed={index === activeImageIndex}
                    >
                      <img src={image} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          PRODUCT INTRODUCTION
      ===================================== */}

      <section
        className="ke-product-details-information"
        id="product-information"
      >
        <div className="ke-product-details-section-container">
          <div className="ke-product-details-section-heading">
            <div className="ke-product-details-eyebrow dark">
              <span />
              PRODUCT OVERVIEW
            </div>

            <h2>
              Designed around
              <span> your requirements.</span>
            </h2>

            <p>{product.description}</p>
          </div>

          {/* KEY FEATURES */}

          <div className="ke-product-details-feature-list">
            <div className="ke-product-details-spec-heading">
              <Zap size={23} />
              <h3>Key Features</h3>
            </div>

            <div className="ke-product-details-feature-grid">
              {product.features.map((feature, index) => (
                <div className="ke-product-details-feature" key={feature}>
                  <span className="ke-product-details-feature-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <CheckCircle2 size={19} />

                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* PRODUCT SPECIFICATIONS */}

          <div className="ke-product-details-specifications">
            <div className="ke-product-details-spec-heading">
              <Ruler size={23} />
              <h3>Product Specifications</h3>
            </div>

            <div className="ke-product-details-spec-list">
              {product.specifications.map((spec) => (
                <div className="ke-product-details-spec-row" key={spec.label}>
                  <span>{spec.label}</span>
                  <strong>{spec.value}</strong>
                </div>
              ))}
            </div>

            <p className="ke-product-details-spec-note">
              Final product specifications and customization options can be
              confirmed based on your application and requirements.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================
          APPLICATIONS
      ===================================== */}

      <section className="ke-product-details-applications">
        <div className="ke-product-details-section-container">
          <div className="ke-product-details-applications-heading">
            <div>
              <div className="ke-product-details-eyebrow dark">
                <span />
                APPLICATIONS
              </div>

              <h2>
                Where our products
                <span> make a difference.</span>
              </h2>
            </div>

            <Factory size={45} strokeWidth={1.3} />
          </div>

          <div className="ke-product-details-applications-grid">
            {product.applications.map((application, index) => (
              <div
                className="ke-product-details-application-card"
                key={application}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>

                <h3>{application}</h3>

                <ArrowUpRight size={20} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================
          QUALITY TESTING
      ===================================== */}

      <section className="ke-product-details-quality">
        <div className="ke-product-details-section-container">
          <div className="ke-product-details-quality-heading">
            <div className="ke-product-details-eyebrow dark">
              <span />
              OUR QUALITY APPROACH
            </div>

            <h2>
              Quality at every
              <span> manufacturing stage.</span>
            </h2>

            <p>
              We emphasize quality checks and product inspection according to
              the applicable product requirements.
            </p>
          </div>

          <div className="ke-product-details-quality-grid">
            {product.qualityTesting.map((test, index) => (
              <div className="ke-product-details-quality-card" key={test}>
                <div className="ke-product-details-quality-icon">
                  <ShieldCheck size={25} />
                </div>

                <span>QUALITY CHECK {String(index + 1).padStart(2, "0")}</span>

                <h3>{test}</h3>

                <CheckCircle2 size={18} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================
          CUSTOMIZED SOLUTIONS
      ===================================== */}

      <section className="ke-product-details-custom">
        <div className="ke-product-details-section-container">
          <div className="ke-product-details-custom-grid">
            <div className="ke-product-details-custom-content">
              <div className="ke-product-details-eyebrow">
                <span />
                CUSTOMIZATION
              </div>

              <h2>
                Your requirements.
                <span> Our solutions.</span>
              </h2>

              <p>
                Every application can have different requirements. Komal
                Electricals works with customers to understand product
                dimensions, materials, drawings and intended applications.
              </p>

              <Link to="/contact" className="ke-product-details-custom-button">
                Discuss Your Requirements
                <ArrowUpRight size={19} />
              </Link>
            </div>

            <div className="ke-product-details-custom-list">
              {product.customizedSolutions.map((solution, index) => (
                <div className="ke-product-details-custom-item" key={solution}>
                  <span>{String(index + 1).padStart(2, "0")}</span>

                  <p>{solution}</p>

                  <CheckCircle2 size={19} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          QUOTE CTA
      ===================================== */}

      <section className="ke-product-details-cta">
        <div className="ke-product-details-cta-container">
          <div>
            <span>LET'S DISCUSS YOUR REQUIREMENTS</span>

            <h2>
              Looking for {product.name}?
              <br />
              <strong>Let's talk.</strong>
            </h2>

            <p>
              Contact Komal Electricals to discuss your product requirements and
              get more information.
            </p>
          </div>

          <Link to="/contact" className="ke-product-details-cta-button">
            Request a Quote
            <ArrowUpRight size={20} />
          </Link>
        </div>
      </section>

      {/* =====================================
          OTHER PRODUCTS
      ===================================== */}

      <section className="ke-product-details-related">
        <div className="ke-product-details-section-container">
          <div className="ke-product-details-related-heading">
            <div>
              <span>EXPLORE MORE</span>
              <h2>Other Products</h2>
            </div>

            <Link to="/products">
              View All Products
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="ke-product-details-related-grid">
            {otherProducts.map((item) => (
              <Link
                to={`/products/${item.id}`}
                className="ke-product-details-related-card"
                key={item.id}
              >
                <img src={item.image} alt={item.name} loading="lazy" />

                <div>
                  <span>{item.category}</span>
                  <h3>{item.name}</h3>
                </div>

                <ArrowUpRight size={20} />
              </Link>
            ))}
          </div>

          <Link to="/products" className="ke-product-details-back">
            <ArrowLeft size={17} />
            Back to All Products
          </Link>
        </div>
      </section>
    </main>
  );
}
