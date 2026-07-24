import archedLivingRoom from
  "../assets/images/arched-living-room-interior.png";

import architecturalFinishing from
  "../assets/images/architectural-finishing-details.png";

import bathroomInterior from
  "../assets/images/bathroom-interior-design-details.png";

import bedroomRestroomDesign from
  "../assets/images/bedroom-and-restroom-design.png";

import classicVillaFacade from
  "../assets/images/classic-villa-facade-and-landscape.png";

import colorfulFamilyLounge from
  "../assets/images/colorful-family-lounge-interior.png";

import contemporaryLivingDining from
  "../assets/images/contemporary-living-and-dining-collage.png";

import courtyardPergola from
  "../assets/images/courtyard-and-pergola-design.png";

import courtyardEntranceSkylight from
  "../assets/images/courtyard-entrance-and-skylight-design.png";

import decorativeCeilingCorridor from
  "../assets/images/decorative-ceiling-and-corridor.png";

import fireplaceFeatureWall from
  "../assets/images/fireplace-and-feature-wall-design.png";

import formalSittingArea from
  "../assets/images/formal-sitting-area-design.png";

import gardenWaterFeature from
  "../assets/images/garden-water-feature-and-pergola.png";

import gazeboLandscapeDetails from
  "../assets/images/gazebo-and-landscape-design-details.png";

import gazeboSitePlan from
  "../assets/images/gazebo-design-and-site-plan.png";

import grandEntranceHall from
  "../assets/images/grand-entrance-hall-design.png";

import guestRoomFloorPlan from
  "../assets/images/guest-room-design-and-floor-plan.png";

import guestSuiteFloorPlan from
  "../assets/images/guest-suite-interior-and-floor-plan.png";

import indoorPoolArea from
  "../assets/images/indoor-pool-area-design.png";

import indoorPoolDetails from
  "../assets/images/indoor-swimming-pool-design-details.png";

import indoorPoolInterior from
  "../assets/images/indoor-swimming-pool-interior.png";

import interiorDoors from
  "../assets/images/interior-doors-and-room-details.png";

import interiorRoomCollection from
  "../assets/images/interior-room-design-collection.png";

import landscapePavilionPool from
  "../assets/images/landscape-pavilion-and-pool-design.png";

import livingRoomFloorPlan from
  "../assets/images/living-room-design-and-floor-plan.png";

import luxuryBedroomBathroom from
  "../assets/images/luxury-bedroom-and-bathroom-details.png";

import luxuryDiningFormal from
  "../assets/images/luxury-dining-room-and-formal-interior.png";

import luxuryLivingStaircase from
  "../assets/images/luxury-living-room-and-staircase.png";

import luxuryLivingRoom from
  "../assets/images/luxury-living-room-design.png";

import luxuryOutdoorMajlis from
  "../assets/images/luxury-outdoor-majlis-and-terrace.png";

import luxuryReceptionHall from
  "../assets/images/luxury-reception-hall-and-chandelier.png";

import luxuryUpholsteredBedroom from
  "../assets/images/luxury-upholstered-bedroom.png";

import luxuryVillaEntrance from
  "../assets/images/luxury-villa-entrance-and-grand-lobby.png";

import mainEntranceDoor from
  "../assets/images/main-entrance-door-design.png";

import modernLivingDining from
  "../assets/images/modern-living-room-and-dining-area.png";

import modernLivingCollage from
  "../assets/images/modern-living-room-interior-collage.png";

import neutralBedroomTvWall from
  "../assets/images/neutral-bedroom-and-tv-wall.png";

import resortPoolLandscape from
  "../assets/images/resort-pool-and-landscape-collage.png";

import spaWellness from
  "../assets/images/spa-and-wellness-area-design.png";

import staircaseDetails from
  "../assets/images/staircase-design-details.png";

import traditionalFamilyLounge from
  "../assets/images/traditional-family-lounge.png";

import traditionalMajlis from
  "../assets/images/traditional-majlis-interior.png";

import villaExteriorLandscape from
  "../assets/images/villa-exterior-and-landscape.png";

import villaExteriorPool from
  "../assets/images/villa-exterior-and-swimming-pool.png";

import villaArchitectureCollage from
  "../assets/images/villa-exterior-architecture-collage.png";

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