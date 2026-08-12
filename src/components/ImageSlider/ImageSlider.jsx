import "./ImageSlider.css";

import { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

function ImageSlider({ images = [] }) {
  const [current, setCurrent] = useState(0);
  const imageCount = images.length;
  const safeCurrent = imageCount > 0 ? current % imageCount : 0;

  const next = () => {
    if (imageCount === 0) return;
    setCurrent((previous) => (previous + 1) % imageCount);
  };

  const prev = () => {
    if (imageCount === 0) return;
    setCurrent((previous) => (previous - 1 + imageCount) % imageCount);
  };

  useEffect(() => {
    if (imageCount <= 1) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      setCurrent((previous) => (previous + 1) % imageCount);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [imageCount]);

  if (imageCount === 0) {
    return null;
  }

  return (
    <div className="image-slider" aria-roledescription="carousel">
      <img
        src={images[safeCurrent]}
        alt={`Slide ${safeCurrent + 1} of ${imageCount}`}
        loading="lazy"
        decoding="async"
      />

      {imageCount > 1 && (
        <>
          <button
            type="button"
            className="slider-arrow left"
            onClick={prev}
            aria-label="Previous image"
          >
            <FaChevronLeft aria-hidden="true" />
          </button>

          <button
            type="button"
            className="slider-arrow right"
            onClick={next}
            aria-label="Next image"
          >
            <FaChevronRight aria-hidden="true" />
          </button>

          <div className="slider-dots" aria-label="Choose slide">
            {images.map((image, index) => (
              <button
                type="button"
                key={`${image}-${index}`}
                className={safeCurrent === index ? "dot active" : "dot"}
                onClick={() => setCurrent(index)}
                aria-label={`Show slide ${index + 1}`}
                aria-current={safeCurrent === index ? "true" : undefined}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default ImageSlider;
