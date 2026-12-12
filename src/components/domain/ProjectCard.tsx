import { formatDateRange } from "@/lib/date";
import type { Project } from "@/types/project";
import { recordId } from "@/lib/routes";
import { Sources } from "./Records";

export interface ProjectCardProps {
  project: Project;
  headingLevel?: 2 | 3 | 4;
  compact?: boolean;
}

export function ProjectCard({
  project,
  headingLevel = 3,
  compact = false,
}: ProjectCardProps) {
  const Heading = `h${headingLevel}` as const;
  const id = recordId(project.name);
  return (
    <article className="record project" id={id}>
      <header>
        <p className="caption">
          {formatDateRange(project.startDate, project.endDate)}
        </p>
        <Heading>
          <a href={`/projects/#${id}`}>{project.name}</a>
        </Heading>
        <Sources item={project} />
      </header>
      <div className="entry">
        <p>{project.description}</p>
        {!compact && !!project.details?.length && (
          <ul>
            {project.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        )}
        {!!project.skills?.length && (
          <p className="caption">{project.skills.join(" · ")}</p>
        )}
      </div>
    </article>
  );
}
