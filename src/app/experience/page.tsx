import {
  Section,
  SectionHeader,
  SectionTitle,
  SectionDescription,
} from "@/components/ui/section";
import { Records } from "@/components/domain/Records";
import { experiences } from "@/data/experiences";
import { PAGE_SEO } from "@/lib/seo";

export const metadata = PAGE_SEO.experience.metadata;

export default function ExperiencePage() {
  return (
    <Section noDivider>
      <SectionHeader>
        <SectionTitle as="h1">Experience</SectionTitle>
        <SectionDescription>
          I work on underwriting and workers’ compensation at Rippling. My last
          job at <a href="#groww">Groww</a> started with a payments internship
          and ended with three new trading projects. I also published the{" "}
          <a href="/projects/#spring-multi-data-source">Spring Boot library</a>{" "}
          that grew out of my payments work.
        </SectionDescription>
      </SectionHeader>
      <Records items={experiences} />
    </Section>
  );
}
