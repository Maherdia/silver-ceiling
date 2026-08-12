import "./Showcase.css";

import { useEffect, useState } from "react";
import {
    FaChevronLeft,
    FaChevronRight,
    FaTimes,
} from "react-icons/fa";

import imageLibrary from "../../data/imageLibrary";

const showcaseImages = [
    imageLibrary.generalContracting[1],
    imageLibrary.interiorFitOut[0],
    imageLibrary.interiorFitOut[5],
    imageLibrary.landscapingHardscape[0],
    imageLibrary.poolsOutdoor[0],
    imageLibrary.poolsOutdoor[4],
    imageLibrary.renovationRestoration[0],
    imageLibrary.customWoodwork[0],
].filter(Boolean);

function Showcase() {
    const [activeIndex, setActiveIndex] = useState(null);

    const isOpen = activeIndex !== null;

    const showPrevious = () => {
        setActiveIndex((current) =>
            current === 0
                ? showcaseImages.length - 1
                : current - 1
        );
    };

    const showNext = () => {
        setActiveIndex((current) =>
            current === showcaseImages.length - 1
                ? 0
                : current + 1
        );
    };

    useEffect(() => {
        if (!isOpen) {
            return undefined;
        }

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setActiveIndex(null);
            }

            if (event.key === "ArrowLeft") {
                showPrevious();
            }

            if (event.key === "ArrowRight") {
                showNext();
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener(
                "keydown",
                handleKeyDown
            );

            document.body.style.overflow = "";
        };
    }, [isOpen]);

    if (showcaseImages.length === 0) {
        return null;
    }

    return (
        <>
            <section className="showcase">
                <div className="container">
                    <div className="showcase-header">
                        <span className="section-label">
                            SELECTED SPACES
                        </span>

                        <h2>Crafted Environments</h2>

                        <p>
                            Explore selected examples of Silver Ceiling’s
                            interior, exterior, landscape, pool, and
                            architectural design capabilities.
                        </p>
                    </div>

                    <div className="showcase-grid">
                        {showcaseImages.map((image, index) => (
                            <button
                                type="button"
                                className={`showcase-item showcase-item-${index + 1
                                    }`}
                                key={`${image}-${index}`}
                                onClick={() => setActiveIndex(index)}
                                aria-label={`Open showcase image ${index + 1
                                    }`}
                            >
                                <img
                                    src={image}
                                    alt={`Silver Ceiling selected work ${index + 1
                                        }`}
                                    loading="lazy"
                                    decoding="async"
                                />

                                <span>View Image</span>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {isOpen && (
                <div
                    className="showcase-modal"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Selected project image viewer"
                    onClick={() => setActiveIndex(null)}
                >
                    <button
                        type="button"
                        className="showcase-close"
                        onClick={() => setActiveIndex(null)}
                        aria-label="Close image"
                    >
                        <FaTimes />
                    </button>

                    <button
                        type="button"
                        className="showcase-arrow showcase-arrow-left"
                        onClick={(event) => {
                            event.stopPropagation();
                            showPrevious();
                        }}
                        aria-label="Previous image"
                    >
                        <FaChevronLeft />
                    </button>

                    <div
                        className="showcase-modal-content"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <img
                            src={showcaseImages[activeIndex]}
                            alt={`Silver Ceiling selected work ${activeIndex + 1
                                }`}
                        />

                        <span>
                            {activeIndex + 1} / {showcaseImages.length}
                        </span>
                    </div>

                    <button
                        type="button"
                        className="showcase-arrow showcase-arrow-right"
                        onClick={(event) => {
                            event.stopPropagation();
                            showNext();
                        }}
                        aria-label="Next image"
                    >
                        <FaChevronRight />
                    </button>
                </div>
            )}
        </>
    );
}

export default Showcase;