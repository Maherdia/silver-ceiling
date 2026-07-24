import "./ProductCard.css";

import {
  useEffect,
  useMemo,
  useState,
} from "react";
import { Link } from "react-router-dom";
import {
  FaChevronLeft,
  FaChevronRight,
  FaTimes,
} from "react-icons/fa";

function ProductCard({
  image,
  gallery = [],
  title,
  description,
  link,
}) {
  const [galleryOpen, setGalleryOpen] =
    useState(false);

  const [activeIndex, setActiveIndex] =
    useState(0);

  const images = useMemo(() => {
    const source = Array.isArray(gallery)
      ? gallery.filter(Boolean)
      : [];

    if (image && !source.includes(image)) {
      return [image, ...source];
    }

    return source.length > 0
      ? source
      : image
        ? [image]
        : [];
  }, [gallery, image]);

  useEffect(() => {
    if (!galleryOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setGalleryOpen(false);
      }

      if (
        event.key === "ArrowLeft" &&
        images.length > 1
      ) {
        setActiveIndex((current) =>
          current === 0
            ? images.length - 1
            : current - 1
        );
      }

      if (
        event.key === "ArrowRight" &&
        images.length > 1
      ) {
        setActiveIndex((current) =>
          current === images.length - 1
            ? 0
            : current + 1
        );
      }
    };

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );

      document.body.style.overflow = "";
    };
  }, [galleryOpen, images.length]);

  const openGallery = (index = 0) => {
    setActiveIndex(index);
    setGalleryOpen(true);
  };

  const closeGallery = () => {
    setGalleryOpen(false);
  };

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === 0
        ? images.length - 1
        : current - 1
    );
  };

  const showNext = () => {
    setActiveIndex((current) =>
      current === images.length - 1
        ? 0
        : current + 1
    );
  };

  return (
    <>
      <article className="product-card">
        {images.length > 0 && (
          <button
            type="button"
            className="product-image"
            onClick={() => openGallery(0)}
            aria-label={`Open ${title} gallery`}
          >
            <img
              src={images[0]}
              alt={title}
              loading="lazy"
            />
          </button>
        )}

        <div className="product-content">
          <h3>{title}</h3>

          <p>{description}</p>

          <div className="product-actions">
            {images.length > 1 && (
              <button
                type="button"
                className="product-gallery-button"
                onClick={() => openGallery(0)}
              >
                VIEW GALLERY
              </button>
            )}

            {link && (
              <Link
                to={link}
                className="product-link"
              >
                REQUEST THIS SERVICE
              </Link>
            )}
          </div>
        </div>
      </article>

      {galleryOpen && images.length > 0 && (
        <div
          className="image-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} gallery`}
          onClick={closeGallery}
        >
          <button
            type="button"
            className="image-close"
            onClick={closeGallery}
            aria-label="Close gallery"
          >
            <FaTimes />
          </button>

          {images.length > 1 && (
            <button
              type="button"
              className="image-navigation image-navigation-left"
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              aria-label="Previous image"
            >
              <FaChevronLeft />
            </button>
          )}

          <div
            className="image-modal-inner"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <img
              src={images[activeIndex]}
              alt={title}
              className="image-modal-content"
            />

            <div className="image-modal-caption">
              <strong>{title}</strong>
            </div>
          </div>

          {images.length > 1 && (
            <button
              type="button"
              className="image-navigation image-navigation-right"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
            >
              <FaChevronRight />
            </button>
          )}
        </div>
      )}
    </>
  );
}

export default ProductCard;