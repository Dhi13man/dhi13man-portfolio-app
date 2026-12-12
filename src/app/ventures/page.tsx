import {
  Section,
  SectionHeader,
  SectionTitle,
  SectionDescription,
} from "@/components/ui/section";
import { Records } from "@/components/domain/Records";
import { ventures } from "@/data/ventures";
import { PAGE_SEO } from "@/lib/seo";

export const metadata = PAGE_SEO.ventures.metadata;

export default function VenturesPage() {
  return (
    <Section noDivider>
      <SectionHeader>
        <SectionTitle as="h1">Ventures</SectionTitle>
        <SectionDescription>
          I co-founded <a href="#ezhomeo">EzHomeo</a> for practitioners keeping
          case notes. I closed <a href="#banalo">Banalo</a> when I couldn’t make
          daily delivery affordable. These are the decisions behind six
          ventures.
        </SectionDescription>
      </SectionHeader>
      <Records items={ventures} />
    </Section>
  );
}
