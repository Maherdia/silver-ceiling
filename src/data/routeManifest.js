export const SITE_URL = "https://silverceiling.com.sa";
export const SOCIAL_IMAGE_PATH = "/og-cover.webp";

export const routeManifest = [
  {
    path: "/",
    title: "Silver Ceiling Contracting | Riyadh",
    description:
      "Silver Ceiling Contracting provides integrated contracting, interior fit-out, renovation, landscaping, outdoor development, and turnkey project solutions in Riyadh and across Saudi Arabia.",
  },
  {
    path: "/about",
    title: "About Silver Ceiling Contracting | Riyadh",
    description:
      "Learn about Silver Ceiling Contracting, our coordinated approach to construction, interior finishing, renovation, landscaping, specialist works, and project delivery in Saudi Arabia.",
  },
  {
    path: "/services",
    title: "Contracting & Interior Services | Silver Ceiling",
    description:
      "Explore Silver Ceiling Contracting services including general contracting, interior fit-out, renovation, landscaping, outdoor works, pools, joinery, and architectural finishing.",
  },
  {
    path: "/projects",
    title: "Projects | Silver Ceiling Contracting",
    description:
      "Explore selected Silver Ceiling Contracting experience across palaces, villas, offices, community facilities, renovation, interior finishing, landscaping, pools, and specialist architectural works.",
  },
  {
    path: "/contact",
    title: "Contact Silver Ceiling Contracting | Riyadh",
    description:
      "Contact Silver Ceiling Contracting in Al Olaya, Riyadh to discuss contracting, renovation, interior fit-out, landscaping, outdoor, and turnkey project requirements.",
  },
];

export const notFoundMeta = {
  path: "/404",
  title: "Page Not Found | Silver Ceiling Contracting",
  description:
    "The requested page could not be found. Return to Silver Ceiling Contracting to explore our services, projects, and contact information.",
};

export function normalizePathname(pathname = "/") {
  const withoutQueryOrHash = pathname.split(/[?#]/, 1)[0] || "/";

  if (withoutQueryOrHash === "/") {
    return "/";
  }

  return withoutQueryOrHash.replace(/\/+$/, "") || "/";
}

export function getRouteMeta(pathname) {
  const normalized = normalizePathname(pathname);

  return (
    routeManifest.find((route) => route.path === normalized) ??
    notFoundMeta
  );
}

export function absoluteUrl(pathname = "/") {
  const normalized = normalizePathname(pathname);
  return `${SITE_URL}${normalized === "/" ? "/" : normalized}`;
}

export function socialImageUrl() {
  return `${SITE_URL}${SOCIAL_IMAGE_PATH}`;
}
