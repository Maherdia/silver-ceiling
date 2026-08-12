import "./SearchModal.css";

import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaSearch, FaTimes } from "react-icons/fa";

import searchData from "../../data/searchData";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

function SearchModal({ onClose }) {
  const [query, setQuery] = useState("");
  const modalRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const previousActiveElement = document.activeElement;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    inputRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !modalRef.current) {
        return;
      }

      const focusable = Array.from(
        modalRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
      ).filter((element) => !element.hasAttribute("disabled"));

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;

      if (previousActiveElement instanceof HTMLElement) {
        previousActiveElement.focus();
      }
    };
  }, [onClose]);

  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return [];
    }

    return searchData.filter((item) => {
      const title = item.title?.toLowerCase() ?? "";
      const category = item.category?.toLowerCase() ?? "";
      const keywords = Array.isArray(item.keywords) ? item.keywords : [];

      return (
        title.includes(normalizedQuery) ||
        category.includes(normalizedQuery) ||
        keywords.some((keyword) =>
          String(keyword).toLowerCase().includes(normalizedQuery)
        )
      );
    });
  }, [query]);

  return (
    <div className="search-overlay" onMouseDown={onClose}>
      <div
        ref={modalRef}
        className="search-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="search-dialog-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <h2 id="search-dialog-title" className="sr-only">
          Search Silver Ceiling
        </h2>

        <button
          type="button"
          className="search-close"
          onClick={onClose}
          aria-label="Close search"
        >
          <FaTimes aria-hidden="true" />
        </button>

        <div className="search-input-wrapper">
          <FaSearch aria-hidden="true" />

          <input
            ref={inputRef}
            type="search"
            aria-label="Search Silver Ceiling"
            placeholder="Search services, projects, and pages..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        {query.trim() && (
          <div className="search-results" aria-live="polite">
            {results.length > 0 ? (
              results.map((item) => (
                <Link
                  key={`${item.category}-${item.link}-${item.title}`}
                  to={item.link}
                  className="search-result"
                  onClick={onClose}
                >
                  <span>{item.category}</span>
                  <h4>{item.title}</h4>
                </Link>
              ))
            ) : (
              <div className="no-results">No results found.</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchModal;
