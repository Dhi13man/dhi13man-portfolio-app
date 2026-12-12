import {
  Section,
  SectionHeader,
  SectionTitle,
  SectionDescription,
} from "@/components/ui/section";
import { ProjectCard } from "@/components/domain/ProjectCard";
import { projects } from "@/data/projects";
import { PAGE_SEO } from "@/lib/seo";

export const metadata = PAGE_SEO.projects.metadata;

export default function ProjectsPage() {
  return (
    <Section noDivider>
      <SectionHeader>
        <SectionTitle as="h1">Projects</SectionTitle>
        <SectionDescription>
          I’m Dhiman Seal. I wrote{" "}
          <a href="#spring-multi-data-source">two Spring annotations</a> to stop
          repeating database setup. I built{" "}
          <a href="#bombardment">Bombardment</a> to move millions of rows
          through APIs. Here’s the code, the benchmarks and the earlier
          experiments.
        </SectionDescription>
      </SectionHeader>

      <div className="projects">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} headingLevel={2} />
        ))}
      </div>
    </Section>
  );
}
