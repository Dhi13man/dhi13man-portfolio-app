import type { Education } from "@/types";

export const education: Education[] = [
  {
    about:
      "Founded in 1967 as a Regional Engineering College, the institute became an NIT in 2002.",
    courses: [
      {
        degree: "Bachelor of Technology - BTech",
        description:
          "My coursework was in electronics. I spent much of my time outside class on robotics and teaching.",
        details: [
          "Specialized in Electronics and Communications Engineering",
          "Won national-level accolades in Robotics, IoT, and business plan competitions",
          "Won first place with Eminence Robotics at NIT Patna’s Techno Cultural Fest",
          "Co-founded and led Eminence Robotics and TechEngio",
        ],
        endDate: "2022",
        field: "Electrical, Electronics and Communications Engineering",
        gpa: "8.32",
        startDate: "2018",
      },
    ],
    images: {
      others: ["/assets/education/nits-achievements.webp"],
      primary: "/assets/education/nits-banner.jpeg",
    },
    links: {
      others: [
        "https://linkedin.com/school/national-institute-of-technology-silchar/",
      ],
      primary:
        "https://web.archive.org/web/20241102171507/http://www.nits.ac.in/achievements/cultural.php",
    },
    name: "National Institute of Technology (NIT), Silchar",
  },
  {
    about: "I studied here through my CBSE board exams.",
    courses: [
      {
        degree: "High School",
        description:
          "Completed Higher Secondary education with distinction in Science (Physics, Chemistry, Mathematics). Ranked among institution's top performers consistently.",
        endDate: "2018",
        field: "Science",
        percentage: "95",
        startDate: "2016",
      },
      {
        degree: "Early-Middle School",
        description:
          "Maintained perfect 10.0 GPA throughout middle school, demonstrating academic excellence across all subjects.",
        endDate: "2016",
        field: "General Studies",
        gpa: "10.0",
        startDate: "2006",
      },
    ],
    links: {
      primary: "https://gurukulgrammarschool.in/",
    },
    name: "Gurukul Grammar Senior Secondary School",
  },
];
