import archedLivingRoom from
  "../assets/images/arched-living-room-interior.webp";

import architecturalFinishing from
  "../assets/images/architectural-finishing-details.webp";

import bathroomInterior from
  "../assets/images/bathroom-interior-design-details.webp";

import bedroomRestroomDesign from
  "../assets/images/bedroom-and-restroom-design.webp";

import classicVillaFacade from
  "../assets/images/classic-villa-facade-and-landscape.webp";

import colorfulFamilyLounge from
  "../assets/images/colorful-family-lounge-interior.webp";

import contemporaryLivingDining from
  "../assets/images/contemporary-living-and-dining-collage.webp";

import courtyardPergola from
  "../assets/images/courtyard-and-pergola-design.webp";

import courtyardEntranceSkylight from
  "../assets/images/courtyard-entrance-and-skylight-design.webp";

import decorativeCeilingCorridor from
  "../assets/images/decorative-ceiling-and-corridor.webp";

import fireplaceFeatureWall from
  "../assets/images/fireplace-and-feature-wall-design.webp";

import formalSittingArea from
  "../assets/images/formal-sitting-area-design.webp";

import gardenWaterFeature from
  "../assets/images/garden-water-feature-and-pergola.webp";

import gazeboLandscapeDetails from
  "../assets/images/gazebo-and-landscape-design-details.webp";

import gazeboSitePlan from
  "../assets/images/gazebo-design-and-site-plan.webp";

import grandEntranceHall from
  "../assets/images/grand-entrance-hall-design.webp";

import guestRoomFloorPlan from
  "../assets/images/guest-room-design-and-floor-plan.webp";

import guestSuiteFloorPlan from
  "../assets/images/guest-suite-interior-and-floor-plan.webp";

import indoorPoolArea from
  "../assets/images/indoor-pool-area-design.webp";

import indoorPoolDetails from
  "../assets/images/indoor-swimming-pool-design-details.webp";

import indoorPoolInterior from
  "../assets/images/indoor-swimming-pool-interior.webp";

import interiorDoors from
  "../assets/images/interior-doors-and-room-details.webp";

import interiorRoomCollection from
  "../assets/images/interior-room-design-collection.webp";

import landscapePavilionPool from
  "../assets/images/landscape-pavilion-and-pool-design.webp";

import livingRoomFloorPlan from
  "../assets/images/living-room-design-and-floor-plan.webp";

import luxuryBedroomBathroom from
  "../assets/images/luxury-bedroom-and-bathroom-details.webp";

import luxuryDiningFormal from
  "../assets/images/luxury-dining-room-and-formal-interior.webp";

import luxuryLivingStaircase from
  "../assets/images/luxury-living-room-and-staircase.webp";

import luxuryLivingRoom from
  "../assets/images/luxury-living-room-design.webp";

import luxuryOutdoorMajlis from
  "../assets/images/luxury-outdoor-majlis-and-terrace.webp";

import luxuryReceptionHall from
  "../assets/images/luxury-reception-hall-and-chandelier.webp";

import luxuryUpholsteredBedroom from
  "../assets/images/luxury-upholstered-bedroom.webp";

import luxuryVillaEntrance from
  "../assets/images/luxury-villa-entrance-and-grand-lobby.webp";

import mainEntranceDoor from
  "../assets/images/main-entrance-door-design.webp";

import modernLivingDining from
  "../assets/images/modern-living-room-and-dining-area.webp";

import modernLivingCollage from
  "../assets/images/modern-living-room-interior-collage.webp";

import neutralBedroomTvWall from
  "../assets/images/neutral-bedroom-and-tv-wall.webp";

import resortPoolLandscape from
  "../assets/images/resort-pool-and-landscape-collage.webp";

import spaWellness from
  "../assets/images/spa-and-wellness-area-design.webp";

import staircaseDetails from
  "../assets/images/staircase-design-details.webp";

import traditionalFamilyLounge from
  "../assets/images/traditional-family-lounge.webp";

import traditionalMajlis from
  "../assets/images/traditional-majlis-interior.webp";

import villaExteriorLandscape from
  "../assets/images/villa-exterior-and-landscape.webp";

import villaExteriorPool from
  "../assets/images/villa-exterior-and-swimming-pool.webp";

import villaArchitectureCollage from
  "../assets/images/villa-exterior-architecture-collage.webp";

/*
 * All 45 images are assigned exactly once.
 * No image is repeated between service galleries.
 */

const imageLibrary = {
  designPlanning: [
    bathroomInterior,
    bedroomRestroomDesign,
    guestRoomFloorPlan,
    guestSuiteFloorPlan,
    livingRoomFloorPlan,
  ],

  generalContracting: [
    classicVillaFacade,
    luxuryVillaEntrance,
    grandEntranceHall,
    villaExteriorLandscape,
    villaArchitectureCollage,
  ],

  interiorFitOut: [
    archedLivingRoom,
    colorfulFamilyLounge,
    contemporaryLivingDining,
    interiorRoomCollection,
    modernLivingDining,
    modernLivingCollage,
  ],

  renovationRestoration: [
    neutralBedroomTvWall,
    traditionalFamilyLounge,
    luxuryBedroomBathroom,
    luxuryUpholsteredBedroom,
  ],

  landscapingHardscape: [
    gardenWaterFeature,
    gazeboLandscapeDetails,
    landscapePavilionPool,
    resortPoolLandscape,
    courtyardPergola,
  ],

  poolsOutdoor: [
    villaExteriorPool,
    indoorPoolArea,
    indoorPoolDetails,
    indoorPoolInterior,
    spaWellness,
  ],

  pergolasOutdoorMajlis: [
    gazeboSitePlan,
    luxuryOutdoorMajlis,
    formalSittingArea,
    traditionalMajlis,
  ],

  customWoodwork: [
    interiorDoors,
    mainEntranceDoor,
    staircaseDetails,
    fireplaceFeatureWall,
  ],

  luxuryResidentialInteriors: [
    luxuryDiningFormal,
    luxuryLivingStaircase,
    luxuryLivingRoom,
    luxuryReceptionHall,
  ],

  entrancesArchitecturalDetails: [
    architecturalFinishing,
    courtyardEntranceSkylight,
    decorativeCeilingCorridor,
  ],
};

export const allProfileImages = [
  ...Object.values(imageLibrary).flat(),
];

export default imageLibrary;