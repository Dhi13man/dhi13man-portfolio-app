import {
  Section,
  SectionHeader,
  SectionTitle,
  SectionDescription,
} from "@/components/ui/section";
import { RecommendationCard } from "@/components/domain/RecommendationCard";
import { recommendations } from "@/data/recommendations";
import { PAGE_SEO } from "@/lib/seo";

export const metadata = PAGE_SEO.recommendations.metadata;

export default function RecommendationsPage() {
  return (
    <Section noDivider>
      <SectionHeader>
        <SectionTitle as="h1">Recommendations</SectionTitle>
        <SectionDescription>
          György worked with me at <a href="/experience/#cashtic">Cashtic</a>.
          Rajkram and stuffynose hired me through Fiverr. These are their words.
        </SectionDescription>
      </SectionHeader>

      <div className="quotes">
        {recommendations.map((recommendation) => (
          <RecommendationCard
            key={recommendation.from}
            recommendation={recommendation}
          />
        ))}
      </div>
    </Section>
  );
}
