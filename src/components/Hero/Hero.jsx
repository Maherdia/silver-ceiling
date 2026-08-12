import "./Hero.css";

import { Link } from "react-router-dom";
import siteConfig from "../../data/siteConfig";

function Hero() {
  const hero = siteConfig.hero ?? {};
  const heroImage = siteConfig.images?.heroDesktop;
  const primaryButton = hero.primaryButton ?? {
    label: "Explore Our Services",
    href: "/services",
  };

  return (
    <section className="hero">
      {heroImage && (
        <img
          className="hero-background"
          src={heroImage}
          alt=""
          fetchPriority="high"
          decoding="async"
        />
      )}

      <div className="hero-overlay" />

      <div className="hero-content">
        {hero.eyebrow && <span className="hero-subtitle">{hero.eyebrow}</span>}

        <h1>
          <span>From Vision</span>
          <span>to Completion.</span>
        </h1>

        <p>{hero.description}</p>

        <div className="hero-actions">
          <Link to={primaryButton.href} className="primary-btn">
            {primaryButton.label}
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
