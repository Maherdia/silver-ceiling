import "./Navbar.css";

import { Link, useLocation } from "react-router-dom";
import {
  FaSearch,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { useEffect, useState } from "react";

import useScroll from "../../hooks/useScroll";
import navigation from "../../data/navigation";
import siteConfig from "../../data/siteConfig";
import SearchModal from "../SearchModal/SearchModal";

function Navbar() {
  const scrolled = useScroll();
  const location = useLocation();

  const [mobileMenu, setMobileMenu] =
    useState(false);

  const [searchOpen, setSearchOpen] =
    useState(false);

  const activeIndex = navigation.findIndex(
    (item) => item.path === location.pathname
  );

  const handleLogoClick = () => {
    setMobileMenu(false);

    if (location.pathname === "/") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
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

    document.addEventListener(
      "keydown",
      handleShortcut
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleShortcut
      );
    };
  }, []);

  useEffect(() => {
    setMobileMenu(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenu) {
      document.body.style.overflow = "";
      return undefined;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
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
        <nav
          className="navbar"
          aria-label="Main navigation"
        >
          <Link
            to="/"
            className="logo"
            onClick={handleLogoClick}
            aria-label={`${siteConfig.company.name} homepage`}
          >
            <img
              src={siteConfig.company.logo}
              alt={`${siteConfig.company.name} logo`}
            />
          </Link>

          <ul
            className={
              mobileMenu
                ? "nav-links active"
                : "nav-links"
            }
            style={{
              "--active-index":
                activeIndex >= 0 ? activeIndex : 0,
              "--indicator-opacity":
                activeIndex >= 0 ? 1 : 0,
            }}
          >
            <span
              className="nav-active-indicator"
              aria-hidden="true"
            />

            {navigation.map((item) => {
              const isActive =
                location.pathname === item.path;

              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={
                      isActive ? "active" : ""
                    }
                    aria-current={
                      isActive ? "page" : undefined
                    }
                    onClick={() =>
                      setMobileMenu(false)
                    }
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
            >
              <FaSearch />

              <span>Search</span>
            </button>

            <button
              type="button"
              className="mobile-icon"
              onClick={() =>
                setMobileMenu(
                  (current) => !current
                )
              }
              aria-label={
                mobileMenu
                  ? "Close menu"
                  : "Open menu"
              }
              aria-expanded={mobileMenu}
            >
              {mobileMenu ? (
                <FaTimes />
              ) : (
                <FaBars />
              )}
            </button>
          </div>
        </nav>
      </header>

      {mobileMenu && (
        <button
          type="button"
          className="navbar-overlay"
          onClick={() => setMobileMenu(false)}
          aria-label="Close navigation menu"
        />
      )}

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </>
  );
}

export default Navbar;