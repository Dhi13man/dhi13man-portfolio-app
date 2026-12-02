import { JourneyShell } from "@/components/journey/JourneyShell";
import { heroMetrics } from "@/data/metrics";
import { fetchPortfolioGitHubStats, formatStarCount } from "@/lib/github";
import { PAGE_SEO } from "@/lib/seo";

export async function generateMetadata() {
  const { totalStars } = await fetchPortfolioGitHubStats();
  const metadata = PAGE_SEO.journey.metadata;
  const stars =
    totalStars === null ? "" : ` (${formatStarCount(totalStars)} GitHub stars)`;

  return {
    ...metadata,
    description: `${metadata.description} Open-source creator${stars}.`,
  };
}

export default function JourneyPage() {
  return <JourneyShell heroMetrics={heroMetrics} />;
}
