/**
 * Facility photography showcases — no invented client names, savings figures,
 * or case-study claims. Captions describe environments and capabilities only.
 */
export type ProjectShowcase = {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  facilityType: string;
  layout: "wide" | "split-left" | "split-right";
};

export const projectShowcases: ProjectShowcase[] = [
  {
    id: "warehouse-lighting",
    title: "Warehouse & distribution environments",
    facilityType: "Industrial",
    description:
      "High-bay industrial interiors where lighting performance, visibility, and operating cost intersect. RLE designs LED and controls upgrades tailored to existing conditions.",
    image: "/images/hero-warehouse.jpg",
    imageAlt:
      "Large industrial warehouse interior with structural steel and overhead lighting",
    layout: "wide",
  },
  {
    id: "manufacturing",
    title: "Manufacturing & production floors",
    facilityType: "Industrial",
    description:
      "Active industrial facilities that demand reliable illumination and efficient mechanical systems without disrupting daily operations.",
    image: "/images/project-manufacturing.jpg",
    imageAlt:
      "Modern manufacturing production line with industrial lighting and equipment",
    layout: "split-left",
  },
  {
    id: "rooftop-systems",
    title: "Rooftop mechanical systems",
    facilityType: "Commercial",
    description:
      "Commercial HVAC and ventilation infrastructure where maintenance, right-sizing, and controls upgrades can meaningfully reduce energy load.",
    image: "/images/project-rooftop.jpg",
    imageAlt: "Overhead view of commercial rooftop HVAC units and ductwork",
    layout: "split-right",
  },
  {
    id: "facility-systems",
    title: "Multi-system commercial facilities",
    facilityType: "Commercial",
    description:
      "Sites where lighting, mechanical, and building management upgrades are coordinated into a single comprehensive energy project.",
    image: "/images/project-facility.jpg",
    imageAlt: "Commercial facility exterior and systems context",
    layout: "split-left",
  },
  {
    id: "lobby-environments",
    title: "Lobby & occupied interiors",
    facilityType: "Commercial",
    description:
      "Occupied commercial spaces where comfort, appearance, and efficiency must advance together through thoughtful lighting and controls.",
    image: "/media/facility-lobby.jpg",
    imageAlt: "Commercial facility lobby interior",
    layout: "split-right",
  },
  {
    id: "process-spaces",
    title: "Process & operations spaces",
    facilityType: "Industrial",
    description:
      "Operational environments suited to smart building strategies—sensors, automation, and coordinated HVAC and lighting control.",
    image: "/media/process.jpg",
    imageAlt: "Facility process and operations environment",
    layout: "wide",
  },
];
