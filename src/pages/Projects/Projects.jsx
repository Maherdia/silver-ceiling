import "./Projects.css";

import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import PageHeader from "../../components/PageHeader/PageHeader";

import projects from "../../data/projects";

function Projects() {
  const [activeCategory, setActiveCategory] =
    useState("All");

  const projectItems = Array.isArray(projects)
    ? projects
    : [];

  const categories = useMemo(
    () => [
      "All",
      ...new Set(
        projectItems
          .map((project) => project.category)
          .filter(Boolean)
      ),
    ],
    [projectItems]
  );

  const filteredProjects =
    activeCategory === "All"
      ? projectItems
      : projectItems.filter(
        (project) =>
          project.category === activeCategory
      );

  return (
    <>
      <Navbar />

      <PageHeader
        title="OUR PROJECTS"
        subtitle="SELECTED EXPERIENCE"
      />

      <main className="projects-page">
        <div className="container">
          <div className="projects-introduction">
            <span>Our Portfolio</span>

            <h2>
              Experience across distinguished projects
            </h2>

            <p>
              Explore Silver Ceiling projects across
              contracting, renovation, interior finishing,
              landscaping, architectural works, and turnkey
              delivery.
            </p>
          </div>

          <div
            className="project-filters"
            aria-label="Project categories"
          >
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={
                  activeCategory === category
                    ? "active"
                    : ""
                }
                onClick={() =>
                  setActiveCategory(category)
                }
              >
                {category}
              </button>
            ))}
          </div>

          {filteredProjects.length > 0 ? (
            <div className="projects-grid">
              {filteredProjects.map(
                (project, index) => (
                  <article
                    className="project-card"
                    id={project.id}
                    key={project.id ?? index}
                  >
                    <div className="project-card-top">
                      <span className="project-category">
                        {project.category}
                      </span>

                      <span className="project-number">
                        {String(index + 1).padStart(
                          2,
                          "0"
                        )}
                      </span>
                    </div>

                    <h3>{project.title}</h3>

                    {project.location && (
                      <p className="project-location">
                        {project.location}
                      </p>
                    )}

                    <p className="project-description">
                      {project.description}
                    </p>

                    {project.client && (
                      <div className="project-client">
                        <span>Client</span>
                        <strong>{project.client}</strong>
                      </div>
                    )}
                  </article>
                )
              )}
            </div>
          ) : (
            <div className="projects-empty">
              <h2>No projects found</h2>
              <p>
                There are currently no projects in this
                category.
              </p>
            </div>
          )}

          <section className="projects-cta">
            <div>
              <span>Start a Project</span>

              <h2>
                Planning your next exceptional space?
              </h2>

              <p>
                Speak with Silver Ceiling about your
                construction, renovation, interior, or
                landscape requirements.
              </p>
            </div>

            <Link
              to="/contact"
              className="primary-btn"
            >
              CONTACT US
            </Link>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Projects;