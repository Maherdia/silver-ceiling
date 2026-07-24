import "./Solutions.css";

import { Link } from "react-router-dom";

import SectionTitle from "../SectionTitle/SectionTitle";
import ProductCard from "../ProductCard/ProductCard";
import services from "../../data/products";
import siteConfig from "../../data/siteConfig";

function Solutions() {
  const intro = siteConfig.solutionsIntro ?? {};

  const allServices = Object.values(services ?? {})
    .filter(Array.isArray)
    .flat();

  const featuredServiceIds = [
    "general-contracting",
    "interior-fit-out",
    "landscaping-hardscape",
  ];

  const featuredServices = featuredServiceIds
    .map((id) =>
      allServices.find((service) => service.id === id)
    )
    .filter(Boolean);

  return (
    <section className="solutions">
      <div className="container">
        <SectionTitle
          tag={intro.tag ?? "WHAT WE DO"}
          title={intro.title ?? "Our Services"}
          description={
            intro.description ??
            "Integrated contracting and project delivery services."
          }
        />

        {featuredServices.length > 0 && (
          <div className="solutions-grid">
            {featuredServices.map((service) => (
              <ProductCard
                key={service.id}
                image={service.image}
                gallery={service.gallery}
                title={service.title}
                description={service.description}
                link={`/services#${service.id}`}
              />
            ))}
          </div>
        )}

        <div className="solutions-btn">
          <Link to="/services" className="primary-btn">
            VIEW ALL SERVICES
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Solutions;