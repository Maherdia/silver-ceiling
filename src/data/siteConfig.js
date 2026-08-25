import logo from "../assets/logos/silver-ceiling-logo-gold.webp";

import heroDesktop from "../assets/hero/hero-image-home.webp";
import pageHeader from "../assets/hero/hero-images.webp";

const siteConfig = {
  company: {
    name: "Silver Ceiling Contracting",
    shortName: "Silver Ceiling",
    abbreviation: "SCC",
    arabicName: "السقف الفضي للمقاولات",
    tagline: "From Design to Completion",
    logo,
  },

  seo: {
    siteUrl: "https://silverceiling.com.sa",
    title: "Silver Ceiling Contracting | Riyadh",
    description:
      "Silver Ceiling Contracting provides integrated contracting, interior fit-out, renovation, landscaping, outdoor development, and turnkey project solutions in Saudi Arabia.",
  },

  images: {
    heroDesktop,
    pageHeader,
  },

  branding: {
    primary: "#6F7478",
    dark: "#3E4347",
    light: "#B8BDC1",
    accent: "#7C684E",
    background: "#F4F4F1",
    text: "#242729",
    muted: "#686D70",
    border: "#D7D9D8",
  },

  hero: {
    eyebrow:
      "Contracting · Interiors · Landscape · Riyadh",

    title: "From Vision to Completion.",

    description:
      "Silver Ceiling Contracting delivers integrated construction, interior finishing, renovation, landscaping, and turnkey project solutions tailored to the requirements of each client. From early planning and coordination through site execution, detailed finishing, and final handover, every stage is managed with careful attention to functionality, workmanship, and architectural detail.",

    primaryButton: {
      label: "Explore Our Services",
      href: "/services",
    },
  },

  contact: {
    phoneDisplay: "+966 50 057 2080",
    phoneLink: "+966500572080",

    whatsappDisplay: "+966 50 057 2080",
    whatsappLink: "+966500572080",

    email: "info@silverceiling.com.sa",

    address: "Al Olaya, Riyadh, Saudi Arabia",

    workingHours:
      "Sunday to Thursday, 8:00 AM to 5:00 PM",

    mapEmbedUrl:
      "https://www.google.com/maps?q=24.6803184,46.6944426&z=17&output=embed",

    mapDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=24.6803184,46.6944426",
  },

  aboutPreview: {
    tag: "About Silver Ceiling",
    title: "Integrated Contracting Solutions",

    lead:
      "Silver Ceiling Contracting provides coordinated design, construction, interior finishing, renovation, landscaping, and outdoor development services for residential, commercial, institutional, and private projects. Our team supports each project from concept development and technical coordination through construction, specialist works, detailed finishing, and final completion, giving clients a clear and organized delivery process under one coordinated team.",

    features: [
      "Design, construction, and finishing managed through one coordinated team",
      "Integrated capabilities across interior, exterior, and outdoor works",
      "Tailored project solutions developed around each client's requirements",
      "Careful coordination of quality, schedule, budget, and final delivery",
    ],

    cards: [
      {
        title: "Integrated Delivery",
        text:
          "We coordinate planning, construction, interior finishing, landscaping, specialist trades, and final handover to provide clients with a more organized and efficient project experience.",
      },
      {
        title: "Quality Execution",
        text:
          "Our approach emphasizes suitable materials, careful workmanship, accurate architectural detailing, and consistent execution throughout every stage of the completed environment.",
      },
      {
        title: "Tailored Solutions",
        text:
          "Every project is developed around the client's property, practical requirements, expectations, preferred style, and long-term vision for the finished space.",
      },
    ],
  },

  solutionsIntro: {
    tag: "What We Do",
    title: "Our Core Services",
    description:
      "From complete construction and interior execution to renovation, landscaping, and outdoor development, Silver Ceiling provides coordinated project solutions from initial planning through completion and handover.",
  },

  aboutPage: {
    title: "ABOUT US",
    subtitle: "SILVER CEILING CONTRACTING",

    paragraphs: [
      "Silver Ceiling Contracting is a Saudi contracting company providing integrated design coordination, construction, interior finishing, renovation, landscaping, and outdoor project solutions for residential, commercial, institutional, and private clients.",
      "Through coordinated teams and specialist trades, we support projects from the initial concept and planning stages through technical coordination, site execution, detailed finishing, completion, and final handover.",
      "Our documented experience includes private palaces, villas, guest residences, commercial buildings, offices, community facilities, farmhouses, swimming-pool environments, landscape developments, extensions, custom woodwork, and specialist architectural finishes.",
    ],

    mission:
      "To deliver dependable contracting and construction services through organized project coordination, careful execution, quality workmanship, and a clear commitment to each client's requirements, schedule, and budget.",

    vision:
      "To build a strong reputation for reliable project delivery, coordinated contracting services, quality workmanship, and carefully completed residential, commercial, and private environments.",

    values: [
      "Quality",
      "Reliability",
      "Integrity",
      "Attention to Detail",
      "Client Commitment",
      "Teamwork",
    ],
  },
};

export default siteConfig;