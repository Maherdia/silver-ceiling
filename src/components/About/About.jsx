import "./About.css";

import { Link } from "react-router-dom";
import siteConfig from "../../data/siteConfig";

function About() {
  const content = siteConfig.aboutPreview ?? {};

  const features = Array.isArray(content.features)
    ? content.features
    : [];

  const cards = Array.isArray(content.cards)
    ? content.cards
    : [];

  return (
    <section className="about">
      <div className="container">
        {content.tag && (
          <span className="section-label">
            {content.tag}
          </span>
        )}

        {content.title && (
          <h2 className="about-title">
            {content.title}
          </h2>
        )}

        {content.lead && (
          <div className="about-intro">
            <p className="lead">
              {content.lead}
            </p>
          </div>
        )}

        {features.length > 0 && (
          <div className="about-features">
            {features.map((feature) => (
              <div className="feature" key={feature}>
                <span className="feature-check">✓</span>

                <span>{feature}</span>
              </div>
            ))}
          </div>
        )}

        {cards.length > 0 && (
          <div className="about-cards">
            {cards.map((card, index) => (
              <article
                className="about-card"
                key={card.title ?? index}
              >
                <h3>
                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {card.title}
                </h3>

                {card.text && <p>{card.text}</p>}
              </article>
            ))}
          </div>
        )}

        <div className="about-btn-wrapper">
          <Link to="/about" className="about-btn">
            DISCOVER SILVER CEILING
          </Link>
        </div>
      </div>
    </section>
  );
}

export default About;