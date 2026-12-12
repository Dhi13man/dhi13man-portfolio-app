import type { Metadata } from "next";
import {
  experienceYears,
  payingUsersText,
  startupTraction,
} from "@/data/metrics";
import { SITE_ROUTES, type CanonicalPath, type PageKey } from "@/lib/routes";

export const SITE_URL = "https://www.dhimanseal.com";
export const SITE_IMAGE = `${SITE_URL}/assets/me.webp`;

interface PageMetadataOptions {
  readonly title: string;
  readonly description: string;
  readonly path: CanonicalPath;
  readonly socialDescription?: string;
}

interface PageSeo {
  readonly path: CanonicalPath;
  readonly metadata: Metadata;
}

function definePageSeo({
  title,
  description,
  path,
  socialDescription = description,
}: PageMetadataOptions): PageSeo {
  const metadata = {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: path,
      title,
      description: socialDescription,
      siteName: "Dhiman Seal Portfolio",
      images: [
        {
          url: SITE_IMAGE,
          width: 768,
          height: 768,
          alt: "Dhiman Seal - Software Engineer & Entrepreneur",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: socialDescription,
      creator: "@Dhi13man",
      images: [SITE_IMAGE],
    },
    robots: {
      index: true,
      follow: true,
    },
  } satisfies Metadata;

  return { path, metadata };
}

export const PAGE_SEO = {
  home: definePageSeo({
    title: "Dhiman Seal - Software Engineer & Entrepreneur",
    description: `Dhiman Seal is a full-stack Software Engineer 2 at Rippling in Bengaluru. His ${experienceYears} years in software include building UPI payments and market data systems at Groww.`,
    path: SITE_ROUTES.home.path,
  }),
  journey: definePageSeo({
    title: "The Journey - Dhiman Seal",
    description: `Dhiman Seal on teaching robotics, building UPI at Groww and reaching ${payingUsersText} across his startups.`,
    path: SITE_ROUTES.journey.path,
  }),
  experience: definePageSeo({
    title: "Experience - Dhiman Seal",
    description:
      "Dhiman Seal’s work at Rippling and Groww, including a UPI system processing 300K+ successful transactions per day and Kafka Streams for market data.",
    path: SITE_ROUTES.experience.path,
  }),
  projects: definePageSeo({
    title: "Projects - Dhiman Seal",
    description:
      "Dhiman Seal’s open-source projects: Spring Boot annotations for multiple JPA data sources, a Dart routing client and the Bombardment API migration benchmark.",
    path: SITE_ROUTES.projects.path,
  }),
  ventures: definePageSeo({
    title: "Ventures - Dhiman Seal",
    description: `Dhiman Seal reached ${startupTraction}. He co-founded EzHomeo and advised AgriJod before its 2025 acquisition.`,
    path: SITE_ROUTES.ventures.path,
  }),
  achievements: definePageSeo({
    title: "Achievements - Dhiman Seal",
    description:
      "Dhiman Seal’s work on Dostana.AI won the Tata Imagination Challenge in 2024 and placed second in ONDC’s Next-gen Ventures category.",
    path: SITE_ROUTES.achievements.path,
  }),
  recommendations: definePageSeo({
    title: "Recommendations - Dhiman Seal",
    description:
      "Read György Chityil’s recommendation of Dhiman Seal at Cashtic and feedback from Fiverr clients Rajkram and stuffynose.",
    path: SITE_ROUTES.recommendations.path,
  }),
  education: definePageSeo({
    title: "Education - Dhiman Seal",
    description:
      "Dhiman Seal studied electronics and communications at NIT Silchar from 2018 to 2022, graduating with a CGPA of 8.32/10.",
    path: SITE_ROUTES.education.path,
  }),
} satisfies Readonly<Record<PageKey, PageSeo>>;
