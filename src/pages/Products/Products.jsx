import "./Products.css";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import PageHeader from "../../components/PageHeader/PageHeader";
import ProductCard from "../../components/ProductCard/ProductCard";
import services from "../../data/products";

function Products() {
  const allServices = Object.values(services ?? {})
    .filter(Array.isArray)
    .flat();

  return (
    <>
      <Navbar />

      <PageHeader
        title="OUR SERVICES"
        subtitle="FROM DESIGN TO COMPLETION"
      />

      <section className="products-page">
        <div className="container">
          <div className="services-introduction">
            <p>
              Silver Ceiling Contracting provides integrated
              design, construction, finishing, renovation,
              landscaping, and outdoor project solutions across
              Saudi Arabia.
            </p>
          </div>

          <section className="product-category">
            <h2>Core Services</h2>

            <div className="products-grid">
              {allServices.map((item) => (
                <div
                  id={item.id}
                  key={item.id}
                >
                  <ProductCard
                    image={item.image}
                    gallery={item.gallery}
                    title={item.title}
                    description={item.description}
                    link="/contact"
                  />
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Products;