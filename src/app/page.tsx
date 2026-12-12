import { EmailLink } from "@/components/layout/EmailLink";
import { Section, SectionHeader, SectionTitle } from "@/components/ui/section";
import { ProjectCard } from "@/components/domain/ProjectCard";
import { VentureCard } from "@/components/domain/VentureCard";
import { AboutSection } from "@/components/domain/AboutSection";
import ExportedImage from "next-image-export-optimizer";
import { Signal } from "@/components/domain/Signal";
import { aboutData } from "@/data/about";
import {
  experienceYears,
  formatMetricValue,
  portfolioMetrics,
} from "@/data/metrics";
import { ezHomeo } from "@/data/ezhomeo";
import { projects } from "@/data/projects";
import { ventures } from "@/data/ventures";
import { isDatePresent, parseStartDate } from "@/lib/date";
import {
  fetchPortfolioGitHubStats,
  formatStarCount,
  formatRepoCount,
} from "@/lib/github";
import { PAGE_SEO, SITE_URL } from "@/lib/seo";
import type { AboutHighlight } from "@/types/about";

// Maximum number of initiatives to display per category
const MAX_INITIATIVES_PER_CATEGORY = 4;

export const metadata = PAGE_SEO.home.metadata;

const profiles = {
  GitHub: "https://github.com/Dhi13man",
  LinkedIn: "https://www.linkedin.com/in/dhi13man/",
  Medium: "https://medium.com/@dhi13man",
};

const profilePageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      mainEntity: { "@id": `${SITE_URL}/#person` },
      url: `${SITE_URL}/`,
      name: PAGE_SEO.home.metadata.title,
      description: PAGE_SEO.home.metadata.description,
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Dhiman Seal",
      alternateName: "Dhi13man",
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/assets/me.webp`,
      jobTitle: "Software Engineer 2",
      worksFor: [
        { "@type": "Organization", name: "Rippling" },
        {
          "@type": "Organization",
          "@id": ezHomeo.link,
          name: ezHomeo.name,
          url: ezHomeo.link,
          description: `${ezHomeo.description} ${ezHomeo.adoption}`,
          image: `${SITE_URL}${ezHomeo.images.primary}`,
        },
      ],
      homeLocation: { "@type": "City", name: "Bengaluru" },
      email: "dhiman.seal@hotmail.com",
      sameAs: [
        ...Object.values(profiles),
        "https://twitter.com/Dhi13man",
        "https://www.npmjs.com/~dhi13man",
        "https://pub.dev/publishers/dhi13man.com/packages",
      ],
    },
    {
      "@type": "WebSite",
      name: ezHomeo.learn.name,
      url: ezHomeo.learn.link,
      description: ezHomeo.learn.description,
      publisher: { "@id": ezHomeo.link },
    },
    {
      "@type": "WebSite",
      url: `${SITE_URL}/`,
      name: "Dhiman Seal",
      author: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en-US",
    },
  ],
};

export default async function Home() {
  // Get current initiatives (ongoing projects and ventures)
  // Filter for active, sort by descending start date, limit to max 4
  const currentProjects = projects
    .filter((p) => isDatePresent(p.endDate))
    .sort(
      (a, b) =>
        parseStartDate(b.startDate).getTime() -
        parseStartDate(a.startDate).getTime(),
    )
    .slice(0, MAX_INITIATIVES_PER_CATEGORY);

  const currentVentures = ventures
    .filter(
      (v) =>
        Array.isArray(v.roles) &&
        v.roles.some((r) => isDatePresent(r?.endDate)),
    )
    .sort((a, b) => {
      // Get the start date of the most recent active role for sorting
      const getActiveRoleStartDate = (venture: typeof a) => {
        const activeRole = venture.roles.find((r) => isDatePresent(r?.endDate));
        return activeRole ? parseStartDate(activeRole.startDate) : new Date(0);
      };
      return (
        getActiveRoleStartDate(b).getTime() -
        getActiveRoleStartDate(a).getTime()
      );
    })
    .slice(0, MAX_INITIATIVES_PER_CATEGORY);

  // Fetch GitHub stats at build time
  const githubStats = await fetchPortfolioGitHubStats();

  // Log error if GitHub fetch failed (visible in build logs)
  if (githubStats.isError && process.env.NODE_ENV === "development") {
    console.warn(
      `GitHub stats fetch failed: ${githubStats.errorMessage}. Using fallback display.`,
    );
  }

  const activeInitiatives = currentProjects.length + currentVentures.length;

  const highlights: AboutHighlight[] = [
    {
      value: experienceYears,
      label: portfolioMetrics.experience.label,
      link: "/experience/",
    },
    {
      value: formatRepoCount(githubStats.publicRepos),
      label: "Public repositories",
      link: "/projects/",
    },
    {
      value: formatStarCount(githubStats.totalStars),
      label: "GitHub stars",
      link: "https://github.com/Dhi13man",
    },
    {
      value: `${activeInitiatives}`,
      label: "Featured initiatives",
      link: "#current-initiatives",
    },
    {
      value: formatMetricValue(portfolioMetrics.startupUsers),
      label: portfolioMetrics.startupUsers.label,
      link: "/ventures/",
    },
    {
      value: formatMetricValue(portfolioMetrics.payingUsers),
      label: portfolioMetrics.payingUsers.label,
      link: "/ventures/",
    },
  ];

  // Merge computed highlights with static about data
  const aboutDataWithHighlights = {
    ...aboutData,
    highlights,
  };

  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify(profilePageSchema)}
      </script>
      <div className="measure hero">
        <div>
          <div className="byline">
            <ExportedImage
              src="/assets/me.webp"
              alt="Dhiman Seal"
              width={64}
              height={64}
              priority
            />
            <p>
              Bengaluru, India <br />
              {aboutData.tagline}
            </p>
          </div>
          <h1>
            Dhiman <em>Seal</em>
          </h1>
          <p className="intro">
            I’m a full-stack Software Engineer 2 at{" "}
            <a href="/experience/#rippling">Rippling</a>. I work on underwriting
            and workers’ compensation. At <a href="/experience/#groww">Groww</a>
            , I built UPI payments and real-time market data systems.
          </p>
          <div className="actions">
            <EmailLink variant="action" />
            {Object.entries(profiles).map(([name, href]) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name + " Profile"}
              >
                {name} ↗
              </a>
            ))}
          </div>
        </div>
        <Signal />
      </div>
      <AboutSection data={aboutDataWithHighlights} />
      {(currentProjects.length > 0 || currentVentures.length > 0) && (
        <Section id="current-initiatives">
          <SectionHeader>
            <SectionTitle>Current initiatives</SectionTitle>
            <a href="/projects/" className="ink-link">
              All projects →
            </a>
          </SectionHeader>

          {currentProjects.length > 0 && (
            <div className="mb-8">
              <h3 className="caption mb-4">Active Projects</h3>
              {currentProjects.map((project) => (
                <ProjectCard
                  key={project.name}
                  project={project}
                  headingLevel={4}
                  compact
                />
              ))}
            </div>
          )}

          {currentVentures.length > 0 && (
            <>
              <h3 className="caption mb-4">Active Ventures</h3>
              {currentVentures.map((venture) => (
                <VentureCard key={venture.name} venture={venture} />
              ))}
            </>
          )}
        </Section>
      )}
    </>
  );
}
