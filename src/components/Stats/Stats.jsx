import "./Stats.css";

import {
  FaProjectDiagram,
  FaDraftingCompass,
  FaHardHat,
  FaHandshake,
} from "react-icons/fa";

const items = [
  {
    title: "Integrated Delivery",
    text:
      "Design, construction, finishing, landscaping, and outdoor works coordinated through one team.",
    icon: FaProjectDiagram,
  },
  {
    title: "Design Expertise",
    text:
      "Architectural planning and tailored design solutions developed around each project.",
    icon: FaDraftingCompass,
  },
  {
    title: "Quality Execution",
    text:
      "Focused attention to workmanship, materials, architectural details, and project completion.",
    icon: FaHardHat,
  },
  {
    title: "Client Commitment",
    text:
      "A project approach centered on communication, reliability, quality, schedule, and budget.",
    icon: FaHandshake,
  },
];

function Stats() {
  return (
    <section className="stats">
      <div className="stats-header">
        <span>WHY CHOOSE US</span>

        <h2>Built Around Your Project</h2>

        <p>
          Silver Ceiling combines design, construction, finishing, and
          specialized project capabilities to deliver coordinated solutions
          from concept to completion.
        </p>
      </div>

      <div className="stats-grid">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <article className="stat-card" key={item.title}>
              <Icon className="stat-icon" />

              <h3>{item.title}</h3>

              <p>{item.text}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Stats;