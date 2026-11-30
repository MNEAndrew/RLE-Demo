export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
};

export const primaryNav: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Lighting & Controls",
        href: "/services/lighting-controls",
        description: "LED upgrades and intelligent lighting controls.",
      },
      {
        label: "HVAC & Mechanical Retrofits",
        href: "/services/hvac-mechanical-system-retrofit",
        description: "High-efficiency mechanical system modernization.",
      },
      {
        label: "Building Management Systems",
        href: "/services/building-management-systems",
        description: "Centralized control for facility performance.",
      },
      {
        label: "Comprehensive Energy Projects",
        href: "/services/comprehensive-energy-projects",
        description: "Whole-facility upgrades engineered for ROI.",
      },
      {
        label: "Smart Buildings",
        href: "/services/smart-buildings",
        description: "Automated systems that cut wasteful consumption.",
      },
      {
        label: "EV Charging Stations",
        href: "/services/ev-charging-station-opportunities",
        description: "Charging infrastructure opportunities for sites.",
      },
      {
        label: "Cash Positive Financing",
        href: "/services/cash-positive-financing",
        description: "Utility rebates and incentive-driven funding.",
      },
    ],
  },
  { label: "Process", href: "/process" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Company", href: "/about" },
      { label: "Leadership", href: "/about/leadership" },
      { label: "Team", href: "/about/team" },
    ],
  },
  { label: "Showcase", href: "/showcase" },
  { label: "Contact", href: "/contact" },
];

export const companyContact = {
  phoneDisplay: "(844) 571-2667",
  phoneHref: "tel:8445712667",
  email: "info@resourcele.com",
  linkedIn:
    "https://www.linkedin.com/company/resource-lighting-energy-inc/",
  name: "Resource Lighting & Energy",
  shortName: "RLE",
  tagline: "Upgrade your energy usage with RLE",
  addresses: [
    {
      label: "Fall River, MA",
      lines: ["291 McGowan St", "Fall River, MA 02723"],
    },
    {
      label: "New London, CT",
      lines: ["5 Shaws Cove", "New London, CT 06320"],
    },
  ],
};

export const footerCompanyLinks = [
  { label: "About RLE", href: "/about" },
  { label: "Leadership", href: "/about/leadership" },
  { label: "Team", href: "/about/team" },
  { label: "Our Process", href: "/process" },
  { label: "Showcase", href: "/showcase" },
  { label: "Contact", href: "/contact" },
];

export const footerLegalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
];
