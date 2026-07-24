import "./Hero.css";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import siteConfig from "../../data/siteConfig";

function Hero() {
  const [isMobile, setIsMobile] = useState(() =>
    window.matchMedia("(max-width: 1000px)").matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(max-width: 1000px)"
    );

    const handleChange = (event) => {
      setIsMobile(event.matches);
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleChange
      );
    };
  }, []);

  const hero = siteConfig.hero ?? {};
  const images = siteConfig.images ?? {};

  const heroImage = isMobile
    ? images.heroMobile ?? images.heroDesktop
    : images.heroDesktop ?? images.heroMobile;

  const primaryButton = hero.primaryButton ?? {
    label: "Explore Our Services",
    href: "/services",
  };

  return (
    <section
      className="hero"
      style={
        heroImage
          ? {
            backgroundImage: `url(${heroImage})`,
          }
          : undefined
      }
    >
      <div className="overlay" />

      <div className="hero-content">
        {hero.eyebrow && (
          <span className="hero-subtitle">
            {hero.eyebrow}
          </span>
        )}

        <h1>
          {hero.title ?? "Building Exceptional Spaces"}
        </h1>

        <p>
          {hero.description ??
            "Silver Ceiling Contracting provides integrated contracting, interior finishing, renovation, landscaping, and turnkey project solutions tailored to the specific requirements of each client. From initial planning and coordination through site execution, detailed finishing, and final handover, every stage is managed with careful attention to quality, functionality, and architectural detail."}
        </p>

        <div className="hero-actions">
          <Link
            to={primaryButton.href}
            className="primary-btn"
          >
            {primaryButton.label}
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;