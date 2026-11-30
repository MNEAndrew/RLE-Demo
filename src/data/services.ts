export type ServiceIcon =
  | "lightbulb"
  | "thermometer"
  | "building-2"
  | "layers"
  | "cpu"
  | "zap"
  | "badge-dollar-sign";

export type ServiceBodyBlock =
  | string
  | {
      heading: string;
      paragraphs: string[];
    };

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  href: string;
  /** Homepage / accordion teaser */
  shortDescription: string;
  /** Alias used by some home components */
  summary: string;
  description: string;
  /** Plain long-form for simple detail layouts */
  longDescription: string;
  /** Structured body blocks for richer detail pages */
  body: ServiceBodyBlock[];
  icon: ServiceIcon;
  iconSvg: string;
  image: string;
  imageAlt: string;
};

function flattenBody(body: ServiceBodyBlock[]): string {
  return body
    .map((block) =>
      typeof block === "string"
        ? block
        : [block.heading, ...block.paragraphs].join(" "),
    )
    .join(" ");
}

export const services: Service[] = [
  {
    slug: "lighting-controls",
    title: "Lighting & Controls",
    shortTitle: "Lighting & Controls",
    href: "/services/lighting-controls",
    shortDescription:
      "Save money by switching to Light Emitting Diode (LED) and other energy-saving light fixtures, and installing smart controls.",
    summary:
      "Save money by switching to Light Emitting Diode (LED) and other energy-saving light fixtures, and installing smart controls.",
    description:
      "Switch to LED fixtures and smart controls to reduce energy and maintenance costs while supporting safer, more productive environments.",
    body: [
      "The main benefits of a lighting retrofit is to reduce energy, maintenance and costs, but did you know you might improve your employee’s safety, performance and productivity as well?",
      "With Light Emitting Diode (LED) light fixtures and controls you are setting your company up for success with the most recent technology and energy efficiency lighting on the market. Allow for the most appropriate lighting at all times of the day and achieve more savings than ever before with automated settings.",
    ],
    longDescription: "",
    icon: "lightbulb",
    iconSvg: "/icons/light.svg",
    image: "/services/lighting-controls.jpg",
    imageAlt: "Modern commercial interior with architectural LED lighting",
  },
  {
    slug: "hvac-mechanical-system-retrofit",
    title: "HVAC & Mechanical System Retrofit",
    shortTitle: "HVAC & Mechanical",
    href: "/services/hvac-mechanical-system-retrofit",
    shortDescription:
      "Lower your energy costs with essential HVAC maintenance and replacement of outdated or inefficient systems to maximize energy savings.",
    summary:
      "Lower your energy costs with essential HVAC maintenance and replacement of outdated or inefficient systems to maximize energy savings.",
    description:
      "Lower energy costs with essential HVAC maintenance—such as duct sealing—and replacement of outdated or inefficient heating and cooling systems.",
    body: [
      "Lower your energy costs with essential HVAC maintenance like duct sealing and replacement of outdated or inefficient heating and cooling system to maximize energy savings.",
      "Your business’s heating, cooling and ventilating system is one of the largest energy costs. The good news is that many of these costs can be cut out, or substantially reduced with proper maintenance and by correctly sizing your equipment for the areas in which you wish to treat. Combine updating your business with a more robust system control and you will efficiently improve costs overall.",
    ],
    longDescription: "",
    icon: "thermometer",
    iconSvg: "/icons/hvac.svg",
    image: "/services/hvac.jpg",
    imageAlt: "Commercial rooftop HVAC equipment and mechanical systems",
  },
  {
    slug: "building-management-systems",
    title: "Building Management Systems",
    shortTitle: "Building Management",
    href: "/services/building-management-systems",
    shortDescription:
      "Add significant operating costs savings by properly running a Building Management Systems (BMS). Use software to ensure comfort and safety by monitoring conditions.",
    summary:
      "Add significant operating costs savings by properly running a Building Management Systems (BMS). Use software to ensure comfort and safety by monitoring conditions.",
    description:
      "A Building Management System (BMS) monitors conditions such as air quality and typically spans HVAC, mechanical security, and lighting.",
    body: [
      "A Building Management Systems (BMS) is essential for overall energy efficiency. Using software to access data, a BMS will also ensure comfort and safety by monitoring conditions such as the building’s air quality. A BMS typically includes HVAC, mechanical security, and lighting. A proper evaluation will be performed to see if maintenance or a complete replacement is needed.",
    ],
    longDescription: "",
    icon: "building-2",
    iconSvg: "/icons/bldg-mgmt.svg",
    image: "/services/bms.jpg",
    imageAlt: "Commercial facility systems and infrastructure",
  },
  {
    slug: "comprehensive-energy-projects",
    title: "Comprehensive Energy Projects",
    shortTitle: "Energy Projects",
    href: "/services/comprehensive-energy-projects",
    shortDescription:
      "Once RLE establishes a plan, based on our no-cost building energy audit, we will begin comprehensive energy upgrade projects to fit your needs using the latest technologies.",
    summary:
      "Once RLE establishes a plan, based on our no-cost building energy audit, we will begin comprehensive energy upgrade projects to fit your needs using the latest technologies.",
    description:
      "RLE combines upgrades and measures to pursue the highest incentives and rebates while working with utility companies.",
    body: [
      "What makes RLE so effective is our ability to combine upgrades and measures to ensure you will receive the highest incentives and rebates while working with utility companies. Once RLE establishes a plan, based on our no-cost building energy audit, we will begin comprehensive energy upgrade projects to fit your needs.",
    ],
    longDescription: "",
    icon: "layers",
    iconSvg: "/icons/smart-energy.svg",
    image: "/services/energy-projects.jpg",
    imageAlt: "Industrial facility prepared for comprehensive energy upgrades",
  },
  {
    slug: "smart-buildings",
    title: "Smart Buildings",
    shortTitle: "Smart Buildings",
    href: "/services/smart-buildings",
    shortDescription:
      "Control your building and energy consumption with automated processes and equipment to ensure you are cutting out unnecessary energy usage and costs.",
    summary:
      "Control your building and energy consumption with automated processes and equipment to ensure you are cutting out unnecessary energy usage and costs.",
    description:
      "Smart buildings use automated processes to control operations including heating, ventilation, air conditioning, lighting, security, and other systems.",
    body: [
      "Faster, smarter, and more customizable, control your energy consumption with automated equipment to ensure you are cutting out unnecessary energy usage and costs.",
      {
        heading: "What is a smart building?",
        paragraphs: [
          "A smart building is any structure that uses automated processes to automatically control the building’s operations including heating, ventilation, air conditioning, lighting, security and other systems. A smart building uses sensors, actuators and microchips, in order to collect data and manage it according to a business’ functions and services. This infrastructure helps owners, operators and facility managers improve asset reliability and performance, which reduces energy use, optimizes how space is used and minimizes the environmental impact of buildings.",
        ],
      },
    ],
    longDescription: "",
    icon: "cpu",
    iconSvg: "/icons/smart-bldg.svg",
    image: "/services/smart-buildings.jpg",
    imageAlt: "Connected building systems and automated facility controls",
  },
  {
    slug: "ev-charging-station-opportunities",
    title: "EV Charging Station Opportunities",
    shortTitle: "EV Charging",
    href: "/services/ev-charging-station-opportunities",
    shortDescription:
      "We offer Electric Vehicle (EV) charging stations, so your business can meet your employees' and clients' needs.",
    summary:
      "We offer Electric Vehicle (EV) charging stations, so your business can meet your employees' and clients' needs.",
    description:
      "RLE offers EV charging stations so businesses can meet employee and client needs. Installations may qualify for federal tax credits as a percentage of installation cost.",
    body: [
      "We offer Electric Vehicle (EV) charging stations to attract the best employees and clients to your business. You may even choose to set up a paid EV charging station model for added revenue. Another added benefit is that EV charging stations may qualify your business for federal tax credits at a percentage of the EV charging station installation.",
    ],
    longDescription: "",
    icon: "zap",
    iconSvg: "/icons/ev-charging.svg",
    image: "/services/ev-charging.jpg",
    imageAlt: "Electric vehicle charging connector at a commercial site",
  },
  {
    slug: "cash-positive-financing",
    title: "Cash Positive Financing",
    shortTitle: "Financing",
    href: "/services/cash-positive-financing",
    shortDescription:
      "Investing in energy efficiency is a win-win. Our knowledge in local utility programs will ensure you will qualify to receive the highest rebates and other incentives for your energy efficient upgrades.",
    summary:
      "Investing in energy efficiency is a win-win. Our knowledge in local utility programs will ensure you will qualify to receive the highest rebates and other incentives for your energy efficient upgrades.",
    description:
      "Knowledge of local utility programs helps qualify projects for the highest available rebates and other incentives for energy-efficient upgrades.",
    body: [
      "Investing in energy efficiency is a win-win. Our knowledge in local utility programs will ensure you will qualify to receive the highest rebates and other incentives for your energy efficient upgrades.",
    ],
    longDescription: "",
    icon: "badge-dollar-sign",
    iconSvg: "/icons/financing.svg",
    image: "/services/financing.jpg",
    imageAlt: "Facility systems supported by incentive-driven energy upgrades",
  },
].map((service) => ({
  ...service,
  longDescription: service.longDescription || flattenBody(service.body),
})) as Service[];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function getServiceSlugs() {
  return services.map((service) => service.slug);
}

export function getRelatedServices(slug: string, limit = 3) {
  return services.filter((service) => service.slug !== slug).slice(0, limit);
}
