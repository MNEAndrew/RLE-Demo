export type Person = {
  id: string;
  fullName: string;
  title: string;
  photo: string;
  bio: string[];
};

export type StaffSection = {
  id: string;
  heading: string;
  people: Person[];
};

export const leadership: Person[] = [
  {
    id: "jay-benson",
    fullName: "Jay Benson",
    title: "President",
    photo: "/team/jay-benson.jpg",
    bio: [
      "Jay Benson has 25 years of experience in energy production, control, and management. His experience began while on active duty in the United States Navy where he was trained to operate a Nuclear Reactor on the USS Nimitz. After earning his bachelor’s degree in Nuclear Engineering technology, he then went on to collect professional experience working for large private and public lighting control and lighting manufacturers. Benson worked in Field Engineering, Project Management, System Design, Business Development, and Sales capacities to serve the needs of many Fortune 100 and 500 customers throughout the East Coast including many higher education customers.",
      "During his career, he made focusing on customer needs a priority making him the go to expert in the field. During the 2008 downturn Benson was able to assist many customers lower overhead through the deployment of energy efficient building solutions and prevent layoffs. With his vast building systems knowledge, he has been able to consistently design and implement solutions in some of the most challenging building types while daily operations are occurring. Benson has consistently helped customers achieve sustainability goals by enabling them to capture all available Utility Incentives, Manufacturer Rebates, maintenance savings, and tax benefits.",
      "As President of Resource Lighting & Energy, Benson oversees all elements of business development and execution to ensure end-user satisfaction.",
    ],
  },
  {
    id: "nicholas-procko",
    fullName: "Nicholas Procko",
    title: "CEO",
    photo: "/team/nick-procko.jpg",
    bio: [
      "Nicholas (Nick) Procko received his MBA and Masters of Science in Project Management from the University of Maryland and has an undergraduate degree from the University of Connecticut in Marketing.",
      "As CEO of Resource Lighting and Energy (RLE), an Energy Efficiency (EE) retrofit design company, Procko provides customers with energy saving projects including upgrades to LED Lighting and Controls, Building Management Systems (BMS) mechanical upgrades, and Electric Vehicle Charging Stations (EV).",
      "Procko began his career in EE at Lutron Electronics as a Senior Sales Representative, managing the New England market as the sole salesperson in the region as well as managing a Rep Agency of 65 employees. During his 3 years with Lutron, he received extensive knowledge in lighting control systems, developed relationships with electrical contractors and lighting distributors, and helped design lighting control systems at over 60 facilities.",
      "After his time at Lutron, Procko joined a large turnkey EE design company, headquartered in Hingham, MA. Starting as a Business Development Manager he was soon promoted to the Director of Business Development during his tenure. He designed, proposed and sold over 25 large-scale LED, lighting controls and mechanical EE projects during his 3 years at FES.",
      "A few of Procko’s key projects includes a large Boston hospital lighting and controls project, where Procko designed an LED and controls project for the campus in Boston, MA. This project valued over $800,000 and Procko secured the company a utility rebate of over $250,000. Another project includes a Rhode Island Catholic University in Providence, RI. This project was an investment of over $400,00 with an annual savings of over $200,000.",
    ],
  },
];

export const staffSections: StaffSection[] = [
  {
    id: "director",
    heading: "Director",
    people: [
      {
        id: "joe-dalessandro",
        fullName: "Joe D'Alessandro, LC, CLCP",
        title: "Director of Operations",
        photo: "/team/joe-dalessandro.jpg",
        bio: [
          "Joe brings thirty-four years of electrical experience to RLE. Specializing in lighting, Joe is Lighting Certified (LC) by NCQLP and Lighting Controls Certified (CLCP) by NALMCO. Joe began his career as a manufacturer’s representative for seventeen years serving many roles from project management, sales, operations, and eventually earned an ownership role in the company. Expanding his diversity in the industry, Joe moved into electrical distribution in 2008 and for the next fifteen years served in management roles along the way. In his spare time, Joe enjoys spending time with family, cooking, golf, and Boston sports teams.",
        ],
      },
    ],
  },
  {
    id: "project-management",
    heading: "Project Management & Engineering",
    people: [
      {
        id: "alex-zapris",
        fullName: "Alex Zapris",
        title: "Senior Construction Manager",
        photo: "/team/alex-zapris.jpg",
        bio: [
          "Alex has a strong engineering background with valuable experience in the lighting controls market as well as various industrial production lines. He brings three years of project management experience for Lutron lighting controls system to RLE. His projects include some notable clients: MIT in Cambridge, MA and Hudson Yards in New York, NY. He holds a Bachelor of Science in Industrial Engineering from Democritus University of Thrace in Greece and a Master of Science in Offshore Engineering from Newcastle University in the United Kingdom. In his spare time, Alex plays basketball, chess, rows whenever possible, and enjoys traveling around the world.",
        ],
      },
      {
        id: "carlin-power",
        fullName: "Carlin A. Power",
        title: "Senior Project Manager",
        photo: "/team/carlin-power.jpg",
        bio: [
          "Carlin brings over thirteen years of experience in the Commercial Energy Efficiency Sector. He graduated from the University of North Carolina at Chapel Hill with an English Degree and worked on building sites in Europe and Australia before beginning his career as a lighting auditor for ConEdison’s SBDI program in NYC. Since 2008 he has sold, managed, and implemented energy efficiency projects in everything from a corner bodega in Harlem to the Beverly Hills Bloomingdale’s. He is an avid theater buff and dual citizen of Ireland & USA. When not spending time with family, he enjoys spear fishing, reading, writing, soccer, hot yoga, Brazilian Ju Jitsu, and, of course, traveling the world.",
        ],
      },
      {
        id: "jason-lucca",
        fullName: "Jason Lucca",
        title: "Senior Project Manager",
        photo: "/team/jason-lucca.jpg",
        bio: [
          "Jason has over ten years of experience identifying, designing, and managing comprehensive HVAC and lighting energy efficiency projects. His work history spans across the country and has focused on schools, municipal buildings, commercial buildings, data centers, and supermarkets. These projects include transformer upgrades, variable speed drive integration, HVAC system retrofits, building automation system upgrades, data center airflow management, electronically commutated motor applications, LEDs, and advanced wireless controls. He holds a Bachelor of Science in Mechanical Engineering Technology from Northeastern University. In his free time, Jason enjoys golfing, volunteering at PGA tournaments as a Hole Marshall, attending Northeastern Hockey games, and traveling around the world.",
        ],
      },
      {
        id: "derek-gookin",
        fullName: "Derek Gookin",
        title: "Senior Project Manager",
        photo: "/team/derek-gookin.jpg",
        bio: [
          "Derek began his career in the lighting industry over three years ago working with investment-grade lighting audits, and swiftly grew into his current role as a Project Manager. He graduated from Plymouth State University with a business degree in marketing and an option in integrated communications. He has an extensive background in sales and customer service. Aside from the passion for his work, he also enjoys skiing, golfing, playing guitar and watching sports.",
        ],
      },
      {
        id: "ryan-swabby",
        fullName: "Ryan Swabby",
        title: "Project Manager",
        photo: "/team/ryan-swabby.jpg",
        bio: [
          "Ryan Swabby was born and raised in New London County. After graduating Eastern Connecticut State University with a degree in Business Economics, he worked for 10 years in sales and customer service. In recent years he has worked in project management in the Government sector on projects such as the USS Hartford (SSN-768) with Electric Boat, and the South Naugatuck to Devon CT Rebuild of transmission lines with Eversource. In his free time he enjoys cooking, sports, and traveling with his wife and daughter.",
        ],
      },
    ],
  },
  {
    id: "sales",
    heading: "Sales & Business Development",
    people: [
      {
        id: "vince-costanzo",
        fullName: "Vince Costanzo",
        title: "Business Development Manager",
        photo: "/team/vince-costanzo.jpg",
        bio: [
          "With over 25 years of experience in Business-to-Business sales, Vince has a wealth of experience in mid-market sales. He was even a recipient of the Sales Excellence award, a prestigious award that is given to top performers in the Contract & Commercial division of Staples. As a Business Development Manager for RLE, Vince focuses on the New England area to assist municipalities and businesses on current and upcoming initiatives for electric vehicle charging stations as well as utility incentives. Vince prides himself on being a knowledgeable and creative consultant for RLE’s clients and providing a comprehensive approach to everything he does. In his free time, Vince enjoys playing drums, skiing, mountain biking, cooking, and traveling New England with his family.",
        ],
      },
      {
        id: "garrett-cudgma",
        fullName: "Garrett Cudgma",
        title: "Business Development Manager",
        photo: "/team/garrett-cudgma.jpg",
        bio: [
          "Garrett graduated from Nichols College in 2020 with a Bachelors of Science in Business Administration and a concentration in Finance. He has spent four years with Firestone as a general service technician and sales associate, his first year out of college as a life and health insurance specialist and most recently as a sales representative for Eversource Natural Gas. In his free time he enjoys golf, skiing, automotive tinkering and spending time with his girlfriend.",
        ],
      },
    ],
  },
  {
    id: "engineering",
    heading: "Engineering",
    people: [
      {
        id: "sheldon-scott",
        fullName: "Sheldon Scott, PE, CEM",
        title: "Senior Energy Engineer",
        photo: "/team/sheldon-scott.jpg",
        bio: [
          "Sheldon brings over a decade of experience to the RLE team. He worked in several project management and engineering roles serving government, state, local town, schools, hospitality, commercial buildings, and utility programs. Most of his career has involved managing and evaluating the cost benefits related to upgrading the facility HVAC, lighting, and controls system. He is a licensed professional engineer for the state of Connecticut and a Certified Energy Manager. He received his Mechanical Engineering Degree from the City University of New York (C.U.N.Y.).",
          "In his spare time, Sheldon gets the crowd going while DJing weddings on the weekends. He also enjoys spending time playing basketball, soccer, and being with his family.",
        ],
      },
      {
        id: "john-sigona",
        fullName: "John Sigona",
        title: "Energy Engineer",
        photo: "/team/john-sigona.jpg",
        bio: [
          "John Sigona was born and raised and has lived all his life in the Greater Bridgeport Connecticut area. John earned his Bachelor of Science degree in Electrical Engineering (BSEE) from Fairfield University. He is an Electrical Engineer involved in Electric Vehicle Charging, infrastructure upgrades, and energy conservation efforts.",
          "John has come from a long career at an electric utility and has been in the conservation industry for over 20 years. In his tenure, he has worked with such clients as Yale, GE, Aquarion, Pitney Bowes and Medtronics to name just a few. He has also worked in the manufacturing industry doing product performance, life and reliability testing.",
          "When not at work he enjoys fishing, woodworking, golf and playing cribbage.",
        ],
      },
    ],
  },
];

export const joinOurTeam = {
  title: "Join Our Team!",
  body: "We’re always on the lookout for great talent to add to our team!",
  ctaLabel: "Contact us today for available career opportunities",
  ctaHref: "/contact",
  photo: "/team/join-silhouette.png",
};

export const coopSpotlight = {
  heading: "RLE CO-OP Spotlight",
  videos: [
    {
      title: "Meet a recent CO-OP participant",
      poster: "/coop/jake-intro.png",
    },
    {
      title: "Day-in-the-life engineering experience",
      poster: "/images/about-portrait.jpg",
    },
  ],
  ctaLabel: "Apply for an Internship or CO-OP",
  ctaHref:
    "mailto:info@resourcele.com?subject=RLE%20CO-OP%20Opportunity%20Inquiry",
};
