import {
  Section,
  SectionHeader,
  SectionTitle,
  SectionDescription,
} from "@/components/ui/section";
import { AchievementCard } from "@/components/domain/AchievementCard";
import { achievements } from "@/data/achievements";
import { PAGE_SEO } from "@/lib/seo";

export const metadata = PAGE_SEO.achievements.metadata;

export default function AchievementsPage() {
  return (
    <Section noDivider>
      <SectionHeader>
        <SectionTitle as="h1">Achievements</SectionTitle>
        <SectionDescription>
          I took <a href="/projects/#dostana-ai">Dostana.AI</a> to two national
          competitions in 2024. We came second in ONDC’s Next-gen Ventures
          category and won the Tata Imagination Challenge.
        </SectionDescription>
      </SectionHeader>
      <nav className="sources" aria-label="Achievements">
        <a href="#awards">Honors &amp; Awards</a>
        <a href="#certifications">Licenses &amp; Certifications</a>
        <a href="#scores">Test Scores</a>
      </nav>
      {(
        [
          ["awards", "Honors & Awards", achievements.honorsAndAwards],
          [
            "certifications",
            "Licenses & Certifications",
            achievements.licensesAndCertifications,
          ],
          ["scores", "Test Scores", achievements.testScores],
        ] as const
      ).map(([id, title, items]) => (
        <section key={id} id={id} className="register">
          <h2>{title}</h2>
          {items.map((item) => (
            <AchievementCard
              key={"title" in item ? item.title : item.name}
              item={item}
            />
          ))}
        </section>
      ))}
    </Section>
  );
}
