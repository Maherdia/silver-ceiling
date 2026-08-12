import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import App from "./App.jsx";
import siteConfig from "./data/siteConfig";

const rootStyle = document.documentElement.style;

rootStyle.setProperty("--brand-primary", siteConfig.branding.primary);
rootStyle.setProperty("--brand-dark", siteConfig.branding.dark);
rootStyle.setProperty("--brand-light", siteConfig.branding.light);
rootStyle.setProperty("--brand-accent", siteConfig.branding.accent);
rootStyle.setProperty("--page-background", siteConfig.branding.background);
rootStyle.setProperty("--text-primary", siteConfig.branding.text);
rootStyle.setProperty("--text-muted", siteConfig.branding.muted);
rootStyle.setProperty("--border-color", siteConfig.branding.border);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
