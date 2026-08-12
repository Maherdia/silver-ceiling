import "./NotFound.css";

import { Link } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

function NotFound() {
  return (
    <>
      <Navbar />

      <main className="not-found-page">
        <div className="not-found-content">
          <span className="section-label">404 · PAGE NOT FOUND</span>

          <h1>The page you’re looking for isn’t here.</h1>

          <p>
            The address may have changed, or the page may no longer exist.
            Continue to the Silver Ceiling homepage or explore our services.
          </p>

          <div className="not-found-actions">
            <Link to="/" className="primary-btn">
              RETURN HOME
            </Link>

            <Link to="/services" className="not-found-secondary">
              EXPLORE SERVICES
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default NotFound;
