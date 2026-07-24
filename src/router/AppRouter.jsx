import { Routes, Route, Navigate } from "react-router-dom";

import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import Products from "../pages/Products/Products";
import Projects from "../pages/Projects/Projects";
import Contact from "../pages/Contact/Contact";

import ScrollToHash from "../components/ScrollToHash/ScrollToHash";

function AppRouter() {
  return (
    <>
      <ScrollToHash />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        {/* The existing Products page now acts as the Services page. */}
        <Route path="/services" element={<Products />} />

        {/* Redirect old template links to the new Services route. */}
        <Route
          path="/products"
          element={<Navigate to="/services" replace />}
        />

        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />

        {/* Redirect unknown URLs back to the homepage. */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default AppRouter;