import type { About } from "@/types/about";

export const aboutData: About = {
  tagline: "Software engineer, founder and open-source maintainer",

  headline: "What I keep coming back to",

  introduction:
    "I started out soldering circuits and teaching kids to build robots in Northeast India. I still like the moment when someone else can pick up a tool I built and use it without me.",

  // Highlights are computed at build time from GitHub API and initiative counts
  highlights: [],

  expertise: [
    {
      area: "Backend & Systems",
      skills: ["Java", "Go", "Python", "Node.js", "PostgreSQL", "Redis"],
    },
    {
      area: "Frontend & Mobile",
      skills: ["Flutter", "React", "Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      area: "Cloud & DevOps",
      skills: ["Kubernetes", "GCP", "AWS", "Docker", "CI/CD"],
    },
    {
      area: "Specializations",
      skills: [
        "System Design",
        "Open Source",
        "When should we stop?",
        "Microservices",
      ],
    },
  ],

  values: [
    {
      number: 1,
      title: "What does fast mean here?",
      description:
        "For market data at Groww, I cared about the delay before a price trigger. For UPI, I counted successful payments per day.",
      link: "/experience/#groww",
    },
    {
      number: 2,
      title: "Why configure it twice?",
      description:
        "I kept seeing the same Spring Boot setup for multiple databases. I turned it into annotations and published the library on Maven Central.",
      link: "/projects/#spring-multi-data-source",
    },
    {
      number: 3,
      title: "When should we stop?",
      description:
        "I drew up a meal kit service for Indian cities. The numbers ruled out daily delivery at our target price. I closed Banalo at the mockup stage.",
      link: "/ventures/#banalo",
    },
  ],
};
