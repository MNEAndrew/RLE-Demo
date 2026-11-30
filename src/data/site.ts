export const site = {
  legalName: "Resource Lighting and Energy, Inc.",
  shortName: "RLE",
  displayName: "Resource Lighting & Energy",
  blurb:
    "Resource Lighting and Energy, Inc. is an energy efficiency solutions company that comprehensively treats a facility by combining energy upgrades—instead of focusing on one upgrade at a time—tailoring projects for your business to provide deep energy savings and maximize return on investment.",
  about:
    "Resource Lighting and Energy, Inc. (RLE) is a design/build, full-service energy conservation company dedicated to providing turnkey, cost-effective energy saving solutions. Deep knowledge of federal, state, and local incentive programs, relationships with local utility partners, and a comprehensive approach maximize savings while minimizing client capital expenditure.",
  experience:
    "The RLE team has over one-hundred years of collective experience in the energy conservation industry. Our team of engineers customize and design projects for each location based on existing conditions. The recommended comprehensive energy savings projects align comfort, aesthetics, and budgetary needs of all stakeholders.",
  experienceShort:
    "RLE has over twenty-five years of experience in the energy conservation industry. Engineers customize projects for each location based on existing conditions, aligning comfort, aesthetics, and budgetary needs.",
  locations: [
    {
      label: "Fall River, MA",
      address: "291 McGowan St",
      cityStateZip: "Fall River, MA 02723",
    },
    {
      label: "New London, CT",
      address: "5 Shaws Cove",
      cityStateZip: "New London, CT 06320",
    },
  ],
  homepageStats: [
    { value: "25+", label: "Years experience" },
    { value: "7", label: "Core services" },
    { value: "No-cost", label: "Facility audits" },
    { value: "ROI", label: "Deep focus" },
  ],
  principles: [
    {
      title: "Precise",
      description:
        "Engineered scopes grounded in facility diagnostics, not generic packages.",
    },
    {
      title: "Measurable",
      description:
        "Projects structured around incentives, clear ROI, and operational savings.",
    },
    {
      title: "Sustainable",
      description:
        "Efficiency upgrades that reduce load while improving operational resilience.",
    },
    {
      title: "Reliable",
      description:
        "Design/build delivery with experienced engineers and project managers on every site.",
    },
  ],
  processSteps: [
    {
      step: "Identify Energy Conservation Opportunities (ECOs)",
      items: [
        "Interview and initial walk through of facility — free of charge",
        "Initial calculations estimating ECOs installed cost and savings",
        "Analysis of initial cost and savings",
      ],
    },
    {
      step: "Perform Energy Efficiency Analysis",
      items: [
        "In-depth analysis of facility energy usage, stakeholder requirements, and saving opportunities",
        "Identification of actual installation costs, annual savings, and utility incentives",
        "Recommendations of customized project(s) to realize ECOs",
      ],
    },
    {
      step: "Project Installation",
      items: [
        "Installation of selected ECOs as design/build turnkey projects",
        "Incentives used as partial payment, reducing capital expense",
      ],
    },
  ],
  expertise: [
    "Navigating Incentive Programs & Tax Rebates",
    "Electric Transformer Retrofit and Installation",
    "Electric Vehicle Charging Station Installation",
    "HVAC Systems Retrofit and Installation",
    "Lighting & Lighting Controls Installation",
  ],
} as const;

/** @deprecated Prefer importing from `@/data/site` — kept for transitional imports */
export const company = {
  legalName: site.legalName,
  shortName: site.shortName,
  displayName: site.displayName,
  summary: site.blurb,
  about: site.about,
  experienceYears: "25+",
  collectiveExperience: "100+",
  processNote: "No-cost facility walkthrough and energy audit",
  locations: site.locations,
  heroMetrics: [
    { value: "25+", label: "Years in energy conservation" },
    { value: "100+", label: "Years collective team experience" },
    { value: "No-cost", label: "Facility energy audits" },
  ],
  values: [
    {
      title: "Precise",
      description:
        "Engineered scopes grounded in facility diagnostics, not generic packages.",
      icon: "ruler" as const,
    },
    {
      title: "Measurable",
      description:
        "Projects structured around incentives, clear ROI, and operational savings.",
      icon: "gauge" as const,
    },
    {
      title: "Sustainable",
      description:
        "Efficiency upgrades that reduce load while improving operational resilience.",
      icon: "leaf" as const,
    },
    {
      title: "Reliable",
      description:
        "Design/build delivery with experienced engineers and project managers on every site.",
      icon: "shield" as const,
    },
  ],
};
