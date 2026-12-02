import { experienceYears, startupTraction } from "@/data/metrics";
import { ezHomeo } from "@/data/ezhomeo";

export const dynamic = "force-static";

export function GET() {
  return new Response(
    `# Dhiman Seal - Software Engineer, Open-Source Creator, and Entrepreneur

> Last updated: December 2, 2026

Dhiman Seal is a Software Engineer 2 at Rippling. He previously worked at
Groww, where his portfolio documents payment infrastructure handling 300K+
daily transactions and real-time data systems serving 13M+ users.

## Canonical portfolio pages

- [About](https://www.dhimanseal.com/): Current profile, active work, and contact links
- [Journey](https://www.dhimanseal.com/journey/): Career and venture timeline
- [Experience](https://www.dhimanseal.com/experience/): Roles at Rippling, Groww, and earlier organizations
- [Projects](https://www.dhimanseal.com/projects/): Open-source and product engineering work
- [Ventures](https://www.dhimanseal.com/ventures/): 6 founded or co-founded ventures
- [Achievements](https://www.dhimanseal.com/achievements/): Awards, certifications, and test scores
- [Recommendations](https://www.dhimanseal.com/recommendations/): Published client and colleague testimonials
- [Education](https://www.dhimanseal.com/education/): Academic history and qualifications

## Selected evidence

- ${experienceYears} years of full-time software engineering experience
- Software Engineer 2, Full-Stack at Rippling since May 2026
- Four years at Groww across internship and Software Engineer roles
- Payment systems handling 300K+ daily transactions
- Real-time data infrastructure serving 13M+ users
- Open-source packages used by 1.5K+ development teams
- 6 ventures documented in the portfolio, including AgriJod, OnlyForms,
  Banalo, Eminence Robotics, TechEngio, and EzHomeo
- ${startupTraction}
- Co-founded EzHomeo (${ezHomeo.role.startDate} to ${ezHomeo.role.endDate}).
  The platform has ${ezHomeo.patientMetric} recorded.
- National Winner, Tata Imagination Challenge 2024
- National Runner-up, ONDC Build for Bharat 2024

## Public profiles and contact

- [GitHub](https://github.com/Dhi13man)
- [LinkedIn](https://linkedin.com/in/dhi13man)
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
