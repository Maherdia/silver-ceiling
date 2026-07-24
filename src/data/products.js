import imageLibrary from "./imageLibrary";

const services = {
  coreServices: [
    {
      id: "design-planning",
      title: "Design & Planning",
      image: imageLibrary.designPlanning[0],
      gallery: imageLibrary.designPlanning,
      description:
        "Architectural concepts, space planning, interior layouts, design development, and coordinated project documentation tailored to each client.",
    },

    {
      id: "general-contracting",
      title: "General Contracting",
      image: imageLibrary.generalContracting[0],
      gallery: imageLibrary.generalContracting,
      description:
        "Complete construction management, site execution, supervision, coordination, and turnkey delivery from initial works through final handover.",
    },

    {
      id: "interior-fit-out",
      title: "Interior Fit-Out & Finishing",
      image: imageLibrary.interiorFitOut[0],
      gallery: imageLibrary.interiorFitOut,
      description:
        "Ceilings, flooring, wall finishes, lighting integration, decorative features, partitions, architectural details, and complete interior execution.",
    },

    {
      id: "renovation-restoration",
      title: "Renovation & Restoration",
      image: imageLibrary.renovationRestoration[0],
      gallery: imageLibrary.renovationRestoration,
      description:
        "Renovation, modernization, refurbishment, and improvement of villas, palaces, commercial spaces, farmhouses, and private facilities.",
    },

    {
      id: "landscaping-hardscape",
      title: "Landscaping & Hardscape",
      image: imageLibrary.landscapingHardscape[0],
      gallery: imageLibrary.landscapingHardscape,
      description:
        "Garden development, planting, paving, outdoor seating, water features, pathways, lighting, pergolas, and integrated hardscape works.",
    },
  ],

  specialistServices: [
    {
      id: "pools-spa-wellness",
      title: "Swimming Pools, Spa & Wellness",
      image: imageLibrary.poolsOutdoor[0],
      gallery: imageLibrary.poolsOutdoor,
      description:
        "Indoor and outdoor swimming pools, spa environments, wellness areas, water features, pool surroundings, and supporting landscape works.",
    },

    {
      id: "pergolas-gazebos-outdoor-majlis",
      title: "Pergolas, Gazebos & Outdoor Majlis",
      image: imageLibrary.pergolasOutdoorMajlis[0],
      gallery: imageLibrary.pergolasOutdoorMajlis,
      description:
        "Custom pergolas, gazebos, shaded seating areas, outdoor majlis spaces, terraces, pavilions, and comfortable exterior gathering environments.",
    },

    {
      id: "custom-woodwork-joinery",
      title: "Custom Woodwork, Doors & Joinery",
      image: imageLibrary.customWoodwork[0],
      gallery: imageLibrary.customWoodwork,
      description:
        "Bespoke doors, cabinetry, wall cladding, decorative ceilings, feature walls, stair details, and custom architectural joinery.",
    },

    {
      id: "luxury-residential-interiors",
      title: "Luxury Residential Interiors",
      image:
        imageLibrary.luxuryResidentialInteriors[0],
      gallery:
        imageLibrary.luxuryResidentialInteriors,
      description:
        "Complete interior solutions for villas, palaces, bedrooms, dining rooms, lounges, majlis spaces, reception halls, and private residences.",
    },

    {
      id: "entrances-staircases-details",
      title:
        "Entrances, Staircases & Architectural Details",
      image:
        imageLibrary.entrancesArchitecturalDetails[0],
      gallery:
        imageLibrary.entrancesArchitecturalDetails,
      description:
        "Statement entrances, staircases, decorative ceilings, feature walls, doors, corridors, and carefully executed architectural details.",
    },
  ],
};

export default services;