import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import {
  absoluteUrl,
  getRouteMeta,
  socialImageUrl,
} from "../../data/routeManifest";

function ensureMeta(selector, attributes) {
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement("meta");
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(([name, value]) => {
    element.setAttribute(name, value);
  });

  return element;
}

function ensureLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);

  if (!element) {
    element = document.createElement("link");
    element.rel = rel;
    document.head.appendChild(element);
  }

  element.href = href;
}

function Seo() {
  const location = useLocation();

  useEffect(() => {
    const meta = getRouteMeta(location.pathname);
    const url = absoluteUrl(meta.path === "/404" ? location.pathname : meta.path);
    const image = socialImageUrl();

    document.title = meta.title;

    ensureMeta('meta[name="description"]', {
      name: "description",
      content: meta.description,
    });

    ensureMeta('meta[name="robots"]', {
      name: "robots",
      content: meta.path === "/404" ? "noindex,follow" : "index,follow",
    });

    ensureMeta('meta[property="og:title"]', {
      property: "og:title",
      content: meta.title,
    });
    ensureMeta('meta[property="og:description"]', {
      property: "og:description",
      content: meta.description,
    });
    ensureMeta('meta[property="og:type"]', {
      property: "og:type",
      content: "website",
    });
    ensureMeta('meta[property="og:url"]', {
      property: "og:url",
      content: url,
    });
    ensureMeta('meta[property="og:image"]', {
      property: "og:image",
      content: image,
    });

    ensureMeta('meta[name="twitter:card"]', {
      name: "twitter:card",
      content: "summary_large_image",
    });
    ensureMeta('meta[name="twitter:title"]', {
      name: "twitter:title",
      content: meta.title,
    });
    ensureMeta('meta[name="twitter:description"]', {
      name: "twitter:description",
      content: meta.description,
    });
    ensureMeta('meta[name="twitter:image"]', {
      name: "twitter:image",
      content: image,
    });

    ensureLink("canonical", url);
  }, [location.pathname]);

  return null;
}

export default Seo;
