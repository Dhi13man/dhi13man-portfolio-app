import type { Venture } from "@/types";
import { ezHomeo } from "./ezhomeo";

export const ventures: Venture[] = [
  {
    about: `${ezHomeo.doctorMetric} and ${ezHomeo.consultationMetric}.`,
    name: ezHomeo.name,
    links: {
      primary: ezHomeo.link,
    },
    roles: [
      {
        ...ezHomeo.role,
        description: ezHomeo.description,
        details: [
          `${ezHomeo.patientMetric} recorded. ${ezHomeo.payingUsersMetric} from top-tier homeopathic institutions.`,
          "EzHomeo Learn offers a searchable materia medica library.",
          "EzHomeo is developing its own repertory model to match symptoms to repertory entries.",
          `${ezHomeo.testsMetric} across the backend and frontend. Production runs on Google Compute Engine, managed with Pulumi.`,
        ],
        location: "India",
      },
    ],
  },
  {
    about:
      "AgriJod worked with farmers in Northeast India. Another Assam-based agritech company acquired it in September 2025. I handled the technology transfer.",
    images: {
      others: [],
      primary: "/assets/work_experiences/agrijod-cover.webp",
    },
    links: {
      primary: "https://agrijod.in",
    },
    name: "AgriJod",
    roles: [
      {
        description:
          "As technical advisor, I designed and built the infrastructure across AgriJod’s product lines.",
        details: [
          "Built comprehensive technical architecture and deep business logic across multiple product verticals",
          "Established scalable AWS infrastructure with multi-profile CI/CD pipelines",
          "Integrated critical third-party services including payment gateways and observability systems",
          "Enabled strategic partnerships with Startup India, IIT Guwahati Technology Innovation Hub, Indigram Labs, NEEDP",
        ],
        endDate: "Apr 2024",
        location: "Guwahati, Assam, India | Remote",
        startDate: "May 2023",
        title: "Technical Advisor | Chief Architect",
      },
    ],
  },
  {
    about:
      "MBA students earned instant rewards for participating in their peers’ research surveys.",
    images: {
      others: ["/assets/ventures/onlyforms-value_proposition.webp"],
      primary: "/assets/ventures/onlyforms-delight.webp",
    },
    name: "OnlyForms",
    roles: [
      {
        description:
          "Founded and developed a platform connecting MBA students with research opportunities.",
        details: [
          "MBA Students surveyed via OnlyForms: 121",
          "Collecting 50 responses took 8 minutes on average",
          "End-to-end survey management system built on an in-house server",
          "Ran as a low-effort passive income experiment before winding down",
        ],
        endDate: "Aug 2025",
        location: "India",
        startDate: "Dec 2023",
        title: "Tech Lead | Co-Founder",
      },
    ],
  },
  {
    about:
      "A proposed subscription for chef-designed recipes and daily deliveries of pre-portioned fresh ingredients.",
    images: {
      others: ["/assets/ventures/banalo-ui_mockup.webp"],
      primary: "/assets/ventures/banalo-value_proposition.webp",
    },
    links: {
      primary: "https://www.eminencerobotics.org/banalo",
    },
    name: "Banalo",
    roles: [
      {
        description:
          "Brainstormed a food subscription service inspired by Blue Apron, for India.",
        details: [
          "Developed business plan and design mockups",
          "Pitched in multiple startup competitions",
          "Gained interest and regular mentorship from a Venture Capitalist",
          "I stopped at mockups because daily delivery in Indian metros cost too much at our target price",
        ],
        endDate: "Mar 2023",
        location: "India",
        startDate: "Aug 2022",
        title: "Founder",
      },
    ],
  },
  {
    about:
      "Student-led organization developing innovative robotics/IoT solutions, participating in national competitions and automation projects.",
    images: {
      others: ["/assets/ventures/eminence_robotics-products.jpeg"],
      primary: "/assets/ventures/eminence_robotics-accolades.jpeg",
    },
    links: {
      primary: "https://eminencerobotics.org",
    },
    name: "Eminence Robotics",
    roles: [
      {
        description:
          "Co-founded organization and led IoT/robotics innovation initiatives.",
        details: [
          "Developed terrain vehicles, combat robots, and autonomous smart systems",
          "Competed in national tech festivals focusing on product prototyping",
          "Led technical event organization and management",
          "Coordinated industrial training and internship programs",
        ],
        endDate: "Sep 2021",
        location: "India",
        startDate: "Oct 2018",
        title: "IoT and Application Developer | Co-Founder",
      },
    ],
  },
  {
    about:
      "Edtech initiative providing hands-on technical education in robotics, electronics, and software development for Northeast Indian students.",
    images: {
      others: ["/assets/ventures/techengio-demo.jpeg"],
      primary: "/assets/ventures/techengio-workshop.jpeg",
    },
    links: {
      primary: "https://facebook.com/TechEngio/",
    },
    name: "TechEngio",
    roles: [
      {
        description: "Co-founded and led technical education programs.",
        details: [
          "Conducted on-site workshops at local institutions",
          "Created and managed educational content and videos",
          "Developed electronics-based demonstration projects",
          "Set-up affiliate marketing revenue streams",
        ],
        endDate: "Mar 2020",
        location: "Assam",
        startDate: "Nov 2018",
        title: "Instructor | Co-Founder",
      },
    ],
  },
];
