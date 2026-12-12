import { ezHomeo } from "./ezhomeo";

export interface JourneyChapter {
  id: string;
  label: string;
  title: string;
  navLabel: string;
}

export interface FoundationCard {
  title: string;
  date: string;
  description: string;
  details?: string[];
  image?: string;
  link?: string;
}

export interface GrowwRole {
  title: string;
  date: string;
  description: string;
  details: string[];
}

export interface VentureEntry {
  name: string;
  badge: string;
  badges?: string[];
  subtitle: string;
  description: string;
  details?: string[];
  image?: string;
  link?: string;
}

export interface OSSProject {
  name: string;
  description: string;
  metric?: string;
  link?: string;
}

// --- Chapters ---

export const chapters: JourneyChapter[] = [
  {
    id: "hero",
    label: "01 - THE NUMBERS",
    title: "Dhiman Seal",
    navLabel: "The Numbers",
  },
  {
    id: "foundation",
    label: "02 - THE FOUNDATION",
    title: "Before production code",
    navLabel: "Foundation",
  },
  {
    id: "groww",
    label: "03 - THE GROWW YEARS",
    title: "From payments to trading",
    navLabel: "Groww",
  },
  {
    id: "ventures",
    label: "04 - THE VENTURES",
    title: "The ideas I kept and the ones I closed",
    navLabel: "Ventures",
  },
  {
    id: "current",
    label: "05 - BUILDING EZHOMEO",
    title: "From idea to paying users",
    navLabel: "Recent",
  },
  {
    id: "rippling",
    label: "06 - THE NEXT CHAPTER",
    title: "Five days later",
    navLabel: "Rippling",
  },
  {
    id: "cta",
    label: "07 - WHAT'S NEXT",
    title: "Write to me",
    navLabel: "Next",
  },
];

// --- Hero ---

export const heroNarrative =
  "I started with robots in Assam. By 2022 I was working on payments in Bengaluru. Along the way I tried to turn a few of my own ideas into companies.";

// --- Foundation Chapter ---

export const foundationNarrative = {
  lead: "Before I wrote my first line of production code, I was soldering circuits, building robots, and teaching kids how to code in Northeast India. NIT Silchar gave me the theory, but I was already building.",
  quote:
    "I didn't study engineering to get a job. I studied it to build things.",
};

export const foundationCards: FoundationCard[] = [
  {
    title: "NIT Silchar",
    date: "2018 - 2022",
    description:
      "B.Tech in Electronics & Communication Engineering. CGPA 8.32/10.",
    details: [
      "Deep Learning Specialization (deeplearning.ai)",
      "GAN Specialization (deeplearning.ai)",
      "Machine Learning course at IIT Guwahati",
    ],
    link: "https://www.nits.ac.in/",
  },
  {
    title: "Co-founded TechEngio: Volunteering Tech Education",
    date: "2018 - 2020",
    description:
      "Volunteered to teach robotics and coding workshops across Northeast India. Reached students who had never seen a microcontroller before.",
    details: [
      "On-site workshops at local institutions",
      "Created educational content and demo projects",
    ],
    image: "/assets/ventures/techengio-workshop.jpeg",
    link: "https://facebook.com/TechEngio/",
  },
  {
    title: "Early Hackathon Wins",
    date: "2019 - 2021",
    description:
      "Here are six first prizes from hackathons and innovation challenges before graduation.",
    details: [
      "1st Prize, KIIT-Fest Innovation Challenge, KIIT University (Rs.1 Lakh)",
      "1st Prize, E-Hackathon by ASTEC & Startup Assam (Rs.25K)",
      "1st Prize, Robomania, NIT Silchar",
      "1st Prize, RTU TEQIP-III Poornima Hackathon",
      "1st Prize, Technex Projectomania",
      "1st Position, AgriHacks e-Ideathon, Jorhat Engineering College",
    ],
    image: "/assets/ventures/eminence_robotics-accolades.jpeg",
    link: "https://eminencerobotics.org",
  },
  {
    title: "Freelancing: Cashtic",
    date: "May - Nov 2021",
    description:
      "Freelanced for a Hungarian fintech startup building a peer-to-peer ATM cash network. Built core systems from scratch remotely from college.",
    details: [
      "Dynamic-link referral system and dual-sided user rating system",
      "CRON-scheduled data processing pipeline handling 300,000+ daily records",
      "Encapsulated Openrouteservice and Nordigen (EU PSD2) APIs with typed models and unit tests",
    ],
    image: "/assets/work_experiences/cashtic.webp",
    link: "https://cashtic.com",
  },
];

// --- Groww Chapter ---

export const growwNarrative = {
  lead: "I joined Groww as an intern in January 2022. Within six months I had a pre-placement offer. Within eighteen months I was building UPI payments. Groww had 13M+ users across the company. My last day was 20 May 2026.",
  logo: "/assets/work_experiences/growwin-logo.png",
  link: "https://groww.in",
};

export const growwRoles: GrowwRole[] = [
  {
    title: "Software Engineer Intern",
    date: "Jan 2022 - Jun 2022",
    description:
      "Optimized high-performance backend systems for the Payments team. Performance led to a pre-placement offer.",
    details: [
      "Worked across the full payment service lifecycle",
      "Started the team's documentation practice",
    ],
  },
  {
    title: "Software Engineer 1",
    date: "Jul 2022 - Jun 2023",
    description:
      "I kept seeing the same database configuration in our payment services. I wanted to make the repeated parts disappear.",
    details: [
      "Spotted repeated boilerplate across services managing 2+ datasources, proposed custom Spring Boot annotations to eliminate it",
      "My team adopted the annotations in 95% of its microservices, enabling patterns such as CQRS",
      "Published spring-multi-data-source on Maven Central, turning internal tooling into open-source used by external teams",
      "Owned internal SDKs and payment service modules for consumer-facing features on the Payments team",
    ],
  },
  {
    title: "Software Engineer 2",
    date: "Jul 2023 - May 2026",
    description:
      "I moved from shared payments tooling to building UPI and market data systems, then worked on three new trading products.",
    details: [
      "UPI payment system from scratch: 300K+ successful UPI transactions per day",
      "Real-time market data with Kafka Streams and Redis at under 10 ms for price triggers and Option Greeks",
      "Stabilized credit collections end-to-end, reduced ticket TAT by ~90%, wrote 48-page KB",
      "3 greenfield trading projects: Strategy Marketplace, ~500GB Historical Data, Smart Orders GTT/OCO",
      "20K+ response code mappings, custom gRPC wrapper, backend-driven home page for millions",
    ],
  },
];

// --- Ventures Chapter ---

export const venturesNarrative = {
  lead: "I worked on these ideas at night. Banalo never got past mockups. OnlyForms ran long enough to tell me how quickly students could collect responses.",
};

export const ventures: VentureEntry[] = [
  {
    name: "AgriJod",
    badge: "ACQUIRED",
    subtitle: "Acquired by another Assam-based agritech, Sep 2025",
    description:
      "I was Technical Advisor and Chief Architect from May 2023 to April 2024. I designed the infrastructure for AgriJod’s work in Northeast India.",
    details: [
      "Built the full tech stack across all product lines",
      "Scalable AWS infrastructure with multi-profile CI/CD pipelines",
      "Strategic partnerships: Startup India, IIT Guwahati Innovation Hub, NEEDP",
      "Ran the tech transfer to the acquirer",
    ],
    image: "/assets/work_experiences/agrijod-cover.webp",
    link: "https://agrijod.in",
  },
  {
    name: "Banalo",
    badge: "Closed",
    subtitle: "Aug 2022 - Mar 2023",
    description:
      "I tried to build Blue Apron for India. Got VC mentorship, pitched in competitions, built the mockups. Then I did the math: unit economics didn't work for daily fresh ingredient delivery in Indian metros at our target price point. I closed it. That decision taught me more about business viability than any success.",
    image: "/assets/ventures/banalo-value_proposition.webp",
    link: "https://www.eminencerobotics.org/banalo",
  },
  {
    name: "OnlyForms",
    badge: "Closed",
    subtitle: "Dec 2023 - Aug 2025",
    description:
      "MBA survey platform with instant rewards. Surveyed 121 MBA students with 8-minute average response time per 50 responses. Ran as a passive income experiment before winding down.",
    image: "/assets/ventures/onlyforms-delight.webp",
  },
  {
    name: "Dostana.AI",
    badge: "National Runner-up",
    badges: [
      "National Runner-up, Build for Bharat (ONDC)",
      "National Winner, Tata Imagination Challenge",
    ],
    subtitle: "May 2024",
    description:
      "AI-powered kirana store management system. Top 2 finalists in the Next-gen Ventures category at ONDC Build for Bharat, presented to Google, Antler, and ONDC leadership. Also won the Tata Imagination Challenge 2024 nationally.",
  },
];

export const coreTechStack = {
  primary: [
    "Java",
    "Spring Boot",
    "Apache Kafka",
    "Redis",
    "PostgreSQL",
    "gRPC",
  ],
  secondary: [
    "Python",
    "Go",
    "TypeScript",
    "Node.js",
    "Kubernetes",
    "Docker",
    "GCP",
    "AWS",
    "Prometheus",
    "Grafana",
  ],
};

// --- Current Chapter ---

export const currentNarrative = {
  lead: "I co-founded EzHomeo to give homeopathic practitioners one place to document and review their cases.",
  ezhomeo: {
    ...ezHomeo,
    metrics: [
      ezHomeo.doctorMetric,
      ezHomeo.consultationMetric,
      ezHomeo.patientMetric,
      ezHomeo.payingUsersMetric,
      ezHomeo.testsMetric,
    ],
  },
};

export const ossHighlights: OSSProject[] = [
  {
    name: "spring-multi-data-source",
    description:
      "Simplifies managing 2+ JPA datasources via custom annotations. Published on Maven Central.",
    metric: "Adopted across 95% of my team’s microservices",
    link: "https://github.com/Dhi13man/spring-multi-data-source",
  },
  {
    name: "open_route_service",
    description:
      "Dart/Flutter client for openrouteservice API. Flutter Gem commendation.",
    metric:
      "November 2025 notes: 85+ likes, 160/160 points. On 12 Dec 2026: 90 likes, 150/160 points.",
    link: "https://pub.dev/packages/open_route_service",
  },
  {
    name: "oorep-mcp",
    description:
      "AI-powered homeopathic knowledge integration via Model Context Protocol.",
    link: "https://github.com/Dhi13man/oorep-mcp",
  },
];

export const ossSummary = {
  projects: "45+",
  stars: "150+",
};

// --- Rippling Chapter ---

export const ripplingNarrative = {
  lead: "After four years at Groww, I moved from backend engineering to full-stack work. I joined Rippling as a Software Engineer 2 on 25 May 2026, five days after leaving Groww.",
  company: {
    name: "Rippling",
    about:
      "Rippling combines payroll, benefits, device management and app provisioning for HR, IT and finance.",
    link: "https://www.rippling.com",
    role: "Software Engineer 2 - Full-Stack",
    date: "May 2026 - Present",
  },
  details: [
    "Full-stack engineer on the PEO (Professional Employer Organization) team within B2B HR Services",
    "Improving Underwriting and Workers' Compensation flows end-to-end",
  ],
};

// --- CTA Chapter ---

export const ctaNarrative =
  "If you’ve used one of my libraries, I’d like to know where the documentation made you stop and read twice.";

export const ctaLinks = {
  email: "mailto:dhiman.seal@hotmail.com",
  github: "https://github.com/Dhi13man",
  linkedin: "https://www.linkedin.com/in/dhi13man/",
  medium: "https://medium.com/@dhi13man",
  twitter: "https://twitter.com/Dhi13man",
};
