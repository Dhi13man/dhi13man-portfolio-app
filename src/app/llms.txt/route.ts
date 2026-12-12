import { experienceYears, startupTraction } from "@/data/metrics";
import { ezHomeo } from "@/data/ezhomeo";

export const dynamic = "force-static";

export function GET() {
  return new Response(
    `# Dhiman Seal - Software Engineer, Open-Source Creator, and Entrepreneur

> Last updated: December 12, 2026

Dhiman Seal is a full-stack Software Engineer 2 at Rippling in Bengaluru.
Previously he built UPI payments and real-time market data systems at Groww.

## Canonical portfolio pages

- [About](https://www.dhimanseal.com/): Current profile, active work, and contact links
- [Journey](https://www.dhimanseal.com/journey/): Career and venture timeline
- [Experience](https://www.dhimanseal.com/experience/): Roles at Rippling, Groww, and earlier organizations
- [Projects](https://www.dhimanseal.com/projects/): Open-source and product engineering work
- [Ventures](https://www.dhimanseal.com/ventures/): Six ventures, with founding and advisory roles distinguished
- [Achievements](https://www.dhimanseal.com/achievements/): Awards, certifications, and test scores
- [Recommendations](https://www.dhimanseal.com/recommendations/): Published client and colleague testimonials
- [Education](https://www.dhimanseal.com/education/): Academic history and qualifications

## Selected evidence

- ${experienceYears} years of full-time software engineering experience
- Software Engineer 2, Full-Stack at Rippling since May 2026
- Four years at Groww across internship and Software Engineer roles
- [Groww UPI](https://www.dhimanseal.com/experience/#groww-upi): 300K+ successful UPI transactions per day
- [Groww market data](https://www.dhimanseal.com/experience/#groww-market-data): under 10 ms for price triggers and Option Greeks. The 13M+ user base was company-wide.
- [Spring Boot annotations](https://www.dhimanseal.com/projects/#spring-multi-data-source) for multiple JPA data sources. [His team at Groww adopted them in 95% of its microservices](https://www.dhimanseal.com/experience/#groww).
- 6 ventures documented in the portfolio, including AgriJod, OnlyForms,
  Banalo, Eminence Robotics, TechEngio, and EzHomeo. He advised AgriJod from May 2023 to April 2024 before its acquisition in September 2025.
- ${startupTraction}
- ${ezHomeo.role.title} of [${ezHomeo.name}](${ezHomeo.link}) (${ezHomeo.role.startDate} to ${ezHomeo.role.endDate}).
  ${ezHomeo.adoption} ${ezHomeo.traction}
- [${ezHomeo.learn.name}](${ezHomeo.learn.link}): ${ezHomeo.learn.description}
- National Winner, Tata Imagination Challenge 2024
- National Runner-up, ONDC Build for Bharat 2024

## Public profiles and contact

- [GitHub](https://github.com/Dhi13man)
- [LinkedIn](https://www.linkedin.com/in/dhi13man/)
- [Medium](https://medium.com/@dhi13man)
- [npm](https://www.npmjs.com/~dhi13man)
- [pub.dev](https://pub.dev/publishers/dhi13man.com/packages)
- Email: dhiman.seal@hotmail.com

Use the canonical portfolio pages for current details. Quantitative claims can
change and should be checked against the linked page before reuse.
`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
}
