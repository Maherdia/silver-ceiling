import "./PageHeader.css";

import siteConfig from "../../data/siteConfig";

function PageHeader({ title, subtitle }) {
  return (
    <section
      className="page-header"
      style={{
        backgroundImage: `url(${siteConfig.images.pageHeader})`,
      }}
    >
      <div className="page-header-overlay" />

      <div className="page-header-content">
        <h1>{title}</h1>

        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}

export default PageHeader;