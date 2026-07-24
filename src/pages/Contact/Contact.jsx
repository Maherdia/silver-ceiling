import "./Contact.css";

import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
  FaClock,
  FaDirections,
} from "react-icons/fa";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import PageHeader from "../../components/PageHeader/PageHeader";
import siteConfig from "../../data/siteConfig";

function Contact() {
  const contact = siteConfig.contact ?? {};

  const whatsappMessage = encodeURIComponent(
    "Hello Silver Ceiling Contracting, I would like to discuss a project."
  );

  const whatsappUrl = contact.whatsappLink
    ? `https://wa.me/${contact.whatsappLink}?text=${whatsappMessage}`
    : "";

  return (
    <>
      <Navbar />

      <PageHeader
        title="CONTACT US"
        subtitle="LET'S DISCUSS YOUR PROJECT"
      />

      <main className="contact-page">
        <div className="container">
          <section className="contact-introduction">
            <span className="section-label">
              GET IN TOUCH
            </span>

            <h2>Start a Conversation With Our Team</h2>

            <p>
              Contact Silver Ceiling Contracting to discuss your
              construction, renovation, interior fit-out,
              landscaping, or outdoor project requirements.
            </p>
          </section>

          <section className="contact-cards">
            {contact.phoneDisplay && (
              <a
                href={`tel:${contact.phoneLink}`}
                className="contact-card"
              >
                <span className="contact-card-icon">
                  <FaPhoneAlt />
                </span>

                <div>
                  <span className="contact-card-label">
                    Phone
                  </span>

                  <h3>{contact.phoneDisplay}</h3>

                  <p>Call our team directly</p>
                </div>
              </a>
            )}

            {contact.email && (
              <a
                href={`mailto:${contact.email}`}
                className="contact-card"
              >
                <span className="contact-card-icon">
                  <FaEnvelope />
                </span>

                <div>
                  <span className="contact-card-label">
                    Email
                  </span>

                  <h3>{contact.email}</h3>

                  <p>Send us your project enquiry</p>
                </div>
              </a>
            )}

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card contact-card-whatsapp"
              >
                <span className="contact-card-icon">
                  <FaWhatsapp />
                </span>

                <div>
                  <span className="contact-card-label">
                    WhatsApp
                  </span>

                  <h3>
                    {contact.whatsappDisplay ??
                      contact.phoneDisplay}
                  </h3>

                  <p>Start a WhatsApp conversation</p>
                </div>
              </a>
            )}
          </section>

          <section className="contact-location">
            <div className="contact-location-details">
              <span className="section-label">
                OUR LOCATION
              </span>

              <h2>Visit Silver Ceiling Contracting</h2>

              {contact.address && (
                <div className="contact-detail-row">
                  <span className="contact-detail-icon">
                    <FaMapMarkerAlt />
                  </span>

                  <div>
                    <h3>Office Address</h3>
                    <p>{contact.address}</p>
                  </div>
                </div>
              )}

              {contact.workingHours && (
                <div className="contact-detail-row">
                  <span className="contact-detail-icon">
                    <FaClock />
                  </span>

                  <div>
                    <h3>Working Hours</h3>
                    <p>{contact.workingHours}</p>
                  </div>
                </div>
              )}

              {contact.mapDirectionsUrl && (
                <a
                  href={contact.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="directions-button"
                >
                  <FaDirections />

                  GET DIRECTIONS
                </a>
              )}
            </div>

            <div className="contact-map">
              {contact.mapEmbedUrl ? (
                <iframe
                  src={contact.mapEmbedUrl}
                  title={`${siteConfig.company.name} location`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              ) : (
                <div className="contact-map-placeholder">
                  <FaMapMarkerAlt />

                  <p>Map location will be added soon.</p>
                </div>
              )}
            </div>
          </section>

          <section className="contact-cta">
            <div>
              <span className="section-label">
                READY TO BEGIN?
              </span>

              <h2>Let’s Build Something Exceptional</h2>

              <p>
                Speak directly with our team about your
                upcoming project.
              </p>
            </div>

            <div className="contact-cta-actions">
              {contact.phoneLink && (
                <a
                  href={`tel:${contact.phoneLink}`}
                  className="primary-btn"
                >
                  <FaPhoneAlt />

                  CALL US
                </a>
              )}

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp-button"
                >
                  <FaWhatsapp />

                  WHATSAPP
                </a>
              )}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Contact;