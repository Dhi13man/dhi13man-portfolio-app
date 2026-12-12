import {
  Section,
  SectionHeader,
  SectionTitle,
  SectionDescription,
} from "@/components/ui/section";
import { Records } from "@/components/domain/Records";
import { education } from "@/data/education";
import { PAGE_SEO } from "@/lib/seo";

export const metadata = PAGE_SEO.education.metadata;

export default function EducationPage() {
  return (
    <Section noDivider>
      <SectionHeader>
        <SectionTitle as="h1">Education</SectionTitle>
        <SectionDescription>
          I studied electronics at NIT Silchar. Outside class, I taught robotics
          and built devices with{" "}
          <a href="/ventures/#eminence-robotics">Eminence Robotics</a>.
        </SectionDescription>
      </SectionHeader>
      <Records items={education} />
    </Section>
  );
}
