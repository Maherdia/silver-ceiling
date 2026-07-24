import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import App from "./App.jsx";
import siteConfig from "./data/siteConfig";

document.title = siteConfig.seo.title;

let descriptionMeta = document.querySelector(
    'meta[name="description"]'
);

if (!descriptionMeta) {
    descriptionMeta = document.createElement("meta");
    descriptionMeta.name = "description";
    document.head.appendChild(descriptionMeta);
}

descriptionMeta.content = siteConfig.seo.description;

document.documentElement.style.setProperty(
    "--brand-primary",
    siteConfig.branding.primary
);

document.documentElement.style.setProperty(
    "--brand-dark",
    siteConfig.branding.dark
);

document.documentElement.style.setProperty(
    "--brand-light",
    siteConfig.branding.light
);

document.documentElement.style.setProperty(
    "--brand-accent",
    siteConfig.branding.accent
);

document.documentElement.style.setProperty(
    "--page-background",
    siteConfig.branding.background
);

document.documentElement.style.setProperty(
    "--text-primary",
    siteConfig.branding.text
);

document.documentElement.style.setProperty(
    "--text-muted",
    siteConfig.branding.muted
);

document.documentElement.style.setProperty(
    "--border-color",
    siteConfig.branding.border
);

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <App />
    </StrictMode>
);