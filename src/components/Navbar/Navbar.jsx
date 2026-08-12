import "./Navbar.css";

import { useCallback, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaSearch, FaTimes } from "react-icons/fa";

import useScroll from "../../hooks/useScroll";
import navigation from "../../data/navigation";
import siteConfig from "../../data/siteConfig";
import SearchModal from "../SearchModal/SearchModal";

function Navbar() {
  const scrolled = useScroll();
  const location = useLocation();

  const [mobileMenuState, setMobileMenuState] = useState({
    open: false,
    pathname: location.pathname,
  });
  const [searchOpen, setSearchOpen] = useState(false);

  const mobileMenu =
    mobileMenuState.open && mobileMenuState.pathname === location.pathname;

  const activeIndex = navigation.findIndex(
    (item) => item.path === location.pathname
  );

  const closeMobileMenu = useCallback(() => {
    setMobileMenuState({
      open: false,
      pathname: location.pathname,
    });
  }, [location.pathname]);

  const closeSearch = useCallback(() => {
    setSearchOpen(false);
  }, []);

  const handleLogoClick = () => {
    closeMobileMenu();

    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handleShortcut = (event) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        setSearchOpen(true);
      }
    };

    document.addEventListener("keydown", handleShortcut);
    return () => document.removeEventListener("keydown", handleShortcut);
  }, []);

  useEffect(() => {
    if (!mobileMenu) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenu]);

  return (
    <>
      <header
        className={[
          "navbar-wrapper",
          scrolled ? "scrolled" : "",
          mobileMenu ? "menu-open" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <nav className="navbar" aria-label="Main navigation">
          <Link
            to="/"
            className="logo"
            onClick={handleLogoClick}
            aria-label={`${siteConfig.company.name} homepage`}
          >
            <img
              src={siteConfig.company.logo}
              alt={`${siteConfig.company.name} logo`}
              width="72"
              height="72"
              decoding="async"
            />
          </Link>

          <ul
            id="primary-navigation"
            className={mobileMenu ? "nav-links active" : "nav-links"}
            style={{
              "--active-index": activeIndex >= 0 ? activeIndex : 0,
              "--indicator-opacity": activeIndex >= 0 ? 1 : 0,
            }}
          >
            {navigation.map((item) => {
              const isActive = location.pathname === item.path;

              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={isActive ? "active" : ""}
                    aria-current={isActive ? "page" : undefined}
                    onClick={closeMobileMenu}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="navbar-actions">
            <button
              type="button"
              className="search-button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open search"
              aria-haspopup="dialog"
            >
              <FaSearch aria-hidden="true" />
              <span>Search</span>
            </button>

            <button
              type="button"
              className="mobile-icon"
              onClick={() =>
                setMobileMenuState({
                  open: !mobileMenu,
                  pathname: location.pathname,
                })
              }
              aria-label={mobileMenu ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenu}
              aria-controls="primary-navigation"
            >
              {mobileMenu ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </nav>
      </header>

      {mobileMenu && (
        <button
          type="button"
          className="navbar-overlay"
          onClick={closeMobileMenu}
          aria-label="Close navigation menu"
        />
      )}

      {searchOpen && <SearchModal onClose={closeSearch} />}
    </>
  );
}

export default Navbar;
