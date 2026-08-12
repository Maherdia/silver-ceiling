import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import ScrollToHash from "../components/ScrollToHash/ScrollToHash";
import Seo from "../components/Seo/Seo";

const Home = lazy(() => import("../pages/Home/Home"));
const About = lazy(() => import("../pages/About/About"));
const Products = lazy(() => import("../pages/Products/Products"));
const Projects = lazy(() => import("../pages/Projects/Projects"));
const Contact = lazy(() => import("../pages/Contact/Contact"));
const NotFound = lazy(() => import("../pages/NotFound/NotFound"));

function RouteFallback() {
  return (
    <div className="route-loading" role="status" aria-live="polite">
      Loading…
    </div>
  );
}

function AppRouter() {
  return (
    <>
      <Seo />
      <ScrollToHash />

      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Products />} />
          <Route path="/products" element={<Navigate to="/services" replace />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default AppRouter;
