import "./ProjectCard.css";

import { useEffect, useState } from "react";

function ProjectCard({ project }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.body.classList.add(
      "project-image-modal-open"
    );

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.body.classList.remove(
        "project-image-modal-open"
      );

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [isOpen]);

  if (!project) {
    return null;
  }

  const openImage = () => {
    if (project.image) {
      setIsOpen(true);
    }
  };

  const closeImage = () => {
    setIsOpen(false);
  };

  return (
    <>
      <article
        className={`project-card ${
          project.image ? "clickable" : ""
        }`}
        onClick={openImage}
        onKeyDown={(event) => {
          if (
            project.image &&
            (event.key === "Enter" ||
              event.key === " ")
          ) {
            event.preventDefault();
            openImage();
          }
        }}
        role={project.image ? "button" : undefined}
        tabIndex={project.image ? 0 : undefined}
        aria-label={
          project.image
            ? `View full image for ${project.title}`
            : undefined
        }
      >
        {project.image && (
          <div className="project-card-image">
            <img
              src={project.image}
              alt={project.title ?? "Project"}
              loading="lazy"
            />
          </div>
        )}

        <div className="project-card-content">
          {project.category && (
            <span className="project-category">
              {project.category}
            </span>
          )}

          <h3>{project.title}</h3>

          {project.location && (
            <p className="project-location">
              {project.location}
            </p>
          )}

          {project.description && (
            <p className="project-description">
              {project.description}
            </p>
          )}

          {project.client && (
            <p className="project-client">
              <strong>Client:</strong>{" "}
              {project.client}
            </p>
          )}
        </div>
      </article>

      {isOpen && project.image && (
        <div
          className="project-image-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} full image`}
          onClick={closeImage}
        >
          <button
            type="button"
            className="project-image-modal-close"
            onClick={closeImage}
            aria-label="Close image"
          >
            ×
          </button>

          <div
            className="project-image-modal-content"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <img
              src={project.image}
              alt={project.title ?? "Project"}
            />

            <div className="project-image-modal-caption">
              {project.category && (
                <span>{project.category}</span>
              )}

              <h2>{project.title}</h2>

              {project.location && (
                <p>{project.location}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ProjectCard;