import "./SearchModal.css";

import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FaSearch, FaTimes } from "react-icons/fa";

import searchData from "../../data/searchData";

function SearchModal({ open, onClose }) {
    const [query, setQuery] = useState("");

    useEffect(() => {
        if (!open) {
            setQuery("");
            return undefined;
        }

        const closeOnEscape = (event) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        document.addEventListener("keydown", closeOnEscape);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", closeOnEscape);
            document.body.style.overflow = "";
        };
    }, [open, onClose]);

    const results = useMemo(() => {
        const normalizedQuery = query.trim().toLowerCase();

        if (!normalizedQuery) {
            return [];
        }

        return searchData.filter((item) => {
            const title = item.title?.toLowerCase() ?? "";
            const category = item.category?.toLowerCase() ?? "";
            const keywords = Array.isArray(item.keywords)
                ? item.keywords
                : [];

            return (
                title.includes(normalizedQuery) ||
                category.includes(normalizedQuery) ||
                keywords.some((keyword) =>
                    String(keyword)
                        .toLowerCase()
                        .includes(normalizedQuery)
                )
            );
        });
    }, [query]);

    if (!open) {
        return null;
    }

    return (
        <div
            className="search-overlay"
            onClick={onClose}
        >
            <div
                className="search-modal"
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    type="button"
                    className="search-close"
                    onClick={onClose}
                    aria-label="Close search"
                >
                    <FaTimes />
                </button>

                <div className="search-input-wrapper">
                    <FaSearch />

                    <input
                        autoFocus
                        type="search"
                        placeholder="Search services, projects, and pages..."
                        value={query}
                        onChange={(event) =>
                            setQuery(event.target.value)
                        }
                    />
                </div>

                {query.trim() && (
                    <div className="search-results">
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
                            <div className="no-results">
                                No results found.
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default SearchModal;