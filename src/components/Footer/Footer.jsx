import "./Footer.css";

import { Link } from "react-router-dom";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

import navigation from "../../data/navigation";
import siteConfig from "../../data/siteConfig";

function Footer() {
  const { company, contact = {} } = siteConfig;

  const phoneDisplay =
    contact.phoneDisplay ?? contact.phone ?? "";

  const phoneLink =
    contact.phoneLink ?? contact.phone ?? "";

  const hasPhone = Boolean(
    phoneDisplay && phoneLink
  );

  const hasEmail = Boolean(contact.email);
  const hasAddress = Boolean(contact.address);

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-column">
          <h2 className="footer-logo">
            {company.name}
          </h2>

          <p>
            Silver Ceiling Contracting provides integrated construction, interior fit-out, renovation, landscaping, and turnkey project solutions. We coordinate planning, execution, specialist trades, architectural details, and final finishing to deliver functional, refined, and carefully completed environments.
          </p>

          <p>Proudly operating as part of the Saudi Etqaan Group, supporting clients with coordinated contracting and specialist project solutions.</p>
        </div>

        <div className="footer-column">
          <h3>Quick Links</h3>

          {navigation.map((item) => (
            <Link
              key={item.path}
              to={item.path}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="footer-column">
          <h3>Services</h3>

          <Link to="/services#general-contracting">
            General Contracting
          </Link>

          <Link to="/services#interior-fit-out">
            Interior Fit-Out
          </Link>

          <Link to="/services#renovation-restoration">
            Renovation
          </Link>

          <Link to="/services#landscaping-hardscape">
            Landscaping
          </Link>
        </div>

        <div className="footer-column">
          <h3>Contact</h3>

          {hasAddress && (
            <div className="footer-link">
              <FaMapMarkerAlt />

              <span>{contact.address}</span>
            </div>
          )}

          {hasPhone && (
            <a href={`tel:${phoneLink}`}>
              <FaPhoneAlt />

              <span>{phoneDisplay}</span>
            </a>
          )}

          {hasEmail && (
            <a href={`mailto:${contact.email}`}>
              <FaEnvelope />

              <span>{contact.email}</span>
            </a>
          )}

          {!hasPhone &&
            !hasEmail &&
            !hasAddress && (
              <p>
                Contact information will be added soon.
              </p>
            )}
        </div>
      </div>

      <div className="footer-bottom">
        <span className="footer-copyright">
          © {new Date().getFullYear()}{" "}
          {company.name}. All Rights Reserved.
        </span>

        <a
          className="footer-credit"
          href="https://www.linkedin.com/in/maher-dia"
          target="_blank"
          rel="noopener noreferrer"
        >
          Website by Eng. Maher Dia
        </a>
      </div>
    </footer>
  );
}

export default Footer;