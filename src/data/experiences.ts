import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    about:
      "Rippling brings payroll, benefits, device management and app provisioning into one platform for HR, IT and finance.",
    links: {
      others: ["https://linkedin.com/company/rippling"],
      primary: "https://www.rippling.com",
    },
    name: "Rippling",
    roles: [
      {
        description:
          "I joined Rippling’s PEO (Professional Employer Organization) team on 25 May 2026.",
        details: [
          "Building full-stack features for the PEO product under B2B HR Services",
          "Improving Underwriting and Workers' Compensation flows end-to-end",
        ],
        endDate: "Present",
        fullTime: true,
        location: "Bengaluru, Karnataka, India",
        startDate: "May 2026",
        title: "Software Engineer 2 - Full-Stack",
      },
    ],
  },
  {
    about:
      "Groww is an Indian investment platform for stocks, mutual funds and other financial products. Its user base was 13M+ across the company.",
    images: {
      others: ["/assets/work_experiences/growwin-cert.jpg"],
      primary: "/assets/work_experiences/growwin-logo.png",
    },
    links: {
      others: ["https://linkedin.com/company/groww"],
      primary: "https://groww.in",
    },
    name: "Groww, India",
    roles: [
      {
        description:
          "Two systems, two different measures of performance. For payments I tracked volume. For market data I tracked latency.",
        details: [
          {
            id: "groww-upi",
            text: "I designed the UPI payment system from scratch. It processed 300,000+ successful UPI transactions per day.",
          },
          {
            id: "groww-market-data",
            text: "I used Kafka Streams and Redis to stream market data with under 10 ms of latency for price triggers and Option Greeks.",
          },
          "Shipped 3 greenfield API Trading projects: Strategy Marketplace (Python + Java + Kafka), Historical Data Ingestion (~500GB), Smart Orders GTT/OCO unifying 4 downstream APIs",
          "I stabilized Credit Collections, built Superset dashboards and wrote a 48-page engineering guide with operating procedures. Ticket resolution time fell by ~90%.",
          "Created centralized response code management system handling 20,000+ error mappings across the org",
          "Owned observability across multiple pods: PromQL, Grafana, Superset dashboards and alerts",
          "Single-handedly built backend-driven home page serving personalized content to millions of users, enabling 3 product teams to run experiments",
        ],
        endDate: "May 2026",
        fullTime: true,
        location: "Bengaluru, Karnataka, India",
        startDate: "Jul 2023",
        title: "Software Engineer 2 - Backend",
      },
      {
        description:
          "Built payment backend infrastructure with Java Spring Boot, Apache Kafka, and Redis. Created custom annotations adopted across 95% of team's microservices.",
        details: [
          "Delivered payment processing solutions using Java Spring Boot, Apache Kafka, and Redis for consumer-facing features",
          "Pitched and built custom Spring Boot annotations for multi-datasource management - now used across 95% of team's microservices, implementing patterns like CQRS",
          "Owned development of internal SDKs and services, implementing scalable design patterns for distributed systems",
        ],
        endDate: "Jun 2023",
        fullTime: true,
        location: "Bengaluru, Karnataka, India",
        startDate: "Jul 2022",
        title: "Software Engineer - Backend",
      },
      {
        description:
          "Optimized high-performance backend systems for Payments team, focusing on merchant/consumer services.",
        details: [
          "Earned a pre-placement offer for my work on payments microservices",
          "Worked on payment services from development to deployment",
          "Started the team’s documentation practice",
        ],
        endDate: "Jun 2022",
        location: "Bengaluru, Karnataka, India | Remote",
        startDate: "Jan 2022",
        title: "Software Engineer Intern - Backend",
      },
    ],
  },
  {
    about:
      "Global freelance services marketplace connecting businesses with skilled professionals across industries.",
    images: {
      others: [],
      primary: "/assets/work_experiences/fiverr-profile.webp",
    },
    links: {
      primary: "https://fiverr.com/dhiman13",
    },
    name: "Fiverr",
    roles: [
      {
        description: "I developed software for international clients.",
        details: [
          "Maintained perfect 5-star rating across all client engagements",
          "Developed custom solutions spanning multiple industries",
        ],
        endDate: "Dec 2021",
        location: "Remote",
        startDate: "Jan 2021",
        title: "Software Development Freelancer",
      },
    ],
  },
  {
    about:
      "A Hungarian fintech startup working on a peer-to-peer alternative to ATMs.",
    images: {
      others: [],
      primary: "/assets/work_experiences/cashtic.webp",
    },
    links: {
      primary: "https://cashtic.com",
    },
    name: "Cashtic",
    roles: [
      {
        description:
          "Built peer-to-peer ATM cash network connecting cash seekers with providers through mobile app. Firebase backend with Flutter frontend.",
        details: [
          "Designed and built complete systems from scratch: Dynamic-linking-based user referral system, dual-sided rating system, CRON-scheduled data processing pipeline handling 300,000+ daily records",
          "Encapsulated Openrouteservice and Nordigen APIs with data models and unit tests, adding location-based cash matching and EU banking connectivity",
          "Built serverless cloud function models for trigger-based database operations with authentication",
        ],
        endDate: "Nov 2021",
        location: "Budapest, Hungary | Remote",
        startDate: "May 2021",
        title: "Cloud Engineer and Application Developer",
      },
    ],
  },
  {
    about:
      "Sustainable technology company developing IoT-integrated systems for environmental monitoring and smart agriculture.",
    name: "GreenLine World",
    roles: [
      {
        description:
          "Led IoT-integrated cross-platform application development.",
        details: [
          "Designed system architecture and microcontroller units",
          "Developed backend and cross-platform interface for custom IoT devices",
        ],
        endDate: "Jul 2021",
        location: "Remote",
        startDate: "Apr 2021",
        title: "System Design and Cross-Platform Application Development",
      },
    ],
  },
];
