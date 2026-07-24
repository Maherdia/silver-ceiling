import "./About.css";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import PageHeader from "../../components/PageHeader/PageHeader";
import siteConfig from "../../data/siteConfig";

function About() {
  const about = siteConfig.aboutPage ?? {};

  const paragraphs = Array.isArray(about.paragraphs)
    ? about.paragraphs
    : [];

  const values = Array.isArray(about.values)
    ? about.values
    : [];

  return (
    <>
      <Navbar />

      <PageHeader
        title={about.title ?? "ABOUT US"}
        subtitle={
          about.subtitle ?? "SILVER CEILING CONTRACTING"
        }
      />

      <section className="about-page">
        <div className="container">
          <div className="about-page-content">
            <span className="section-label">
              {siteConfig.company?.tagline ??
                "From Design to Completion"}
            </span>

            <h2>
              {siteConfig.company?.name ??
                "Silver Ceiling Contracting"}
            </h2>

            {paragraphs.map((paragraph, index) => (
              <p key={`${index}-${paragraph}`}>
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mission-vision">
            <article className="mission-vision-card">
              <h3>Our Mission</h3>

              <p>
                {about.mission ??
                  "To deliver integrated contracting solutions with quality, reliability, and attention to detail."}
              </p>
            </article>

            <article className="mission-vision-card">
              <h3>Our Vision</h3>

              <p>
                {about.vision ??
                  "To become a trusted contracting partner for distinctive projects across Saudi Arabia."}
              </p>
            </article>
          </div>

          {values.length > 0 && (
            <div className="values-section">
              <span className="section-label">
                What Guides Us
              </span>

              <h2>Our Values</h2>

              <div className="values-grid">
                {values.map((value) => (
                  <article
                    className="value-card"
                    key={value}
                  >
                    <h3>{value}</h3>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default About;