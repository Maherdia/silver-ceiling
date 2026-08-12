import "./PdfModal.css";

import { useEffect, useMemo, useRef, useState } from "react";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "iframe",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

function PdfModal({ isOpen, onClose, title, pdf, pdfs = [] }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);

  const availablePdfs = useMemo(() => {
    if (pdfs.length > 0) {
      return pdfs;
    }

    return pdf ? [{ title, file: pdf }] : [];
  }, [pdf, pdfs, title]);

  const safeIndex = Math.min(selectedIndex, Math.max(availablePdfs.length - 1, 0));
  const selectedPdf = availablePdfs[safeIndex] ?? null;

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const previousActiveElement = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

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
      );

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
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="pdf-overlay" onMouseDown={onClose}>
      <div
        ref={modalRef}
        className="pdf-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pdf-modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="pdf-header">
          <h2 id="pdf-modal-title">{title}</h2>

          <button
            ref={closeButtonRef}
            type="button"
            className="pdf-close"
            onClick={onClose}
            aria-label="Close PDF viewer"
          >
            ✕
          </button>
        </div>

        {availablePdfs.length > 1 && (
          <div className="pdf-list" aria-label="Available documents">
            {availablePdfs.map((item, index) => (
              <button
                type="button"
                key={item.file ?? `${item.title}-${index}`}
                className={`pdf-item ${safeIndex === index ? "active" : ""}`}
                onClick={() => setSelectedIndex(index)}
                aria-pressed={safeIndex === index}
              >
                📄 {item.title}
              </button>
            ))}
          </div>
        )}

        <div className="pdf-body">
          {selectedPdf ? (
            <iframe src={selectedPdf.file} title={selectedPdf.title ?? title} />
          ) : (
            <p className="pdf-empty">No document is available.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default PdfModal;
