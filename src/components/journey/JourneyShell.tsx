import Link from "next/link";
import { EmailLink } from "@/components/layout/EmailLink";
import type { ReactNode } from "react";
import {
  chapters,
  heroNarrative,
  foundationCards,
  foundationNarrative,
  growwNarrative,
  growwRoles,
  venturesNarrative,
  ventures,
  currentNarrative,
  coreTechStack,
  ossSummary,
  ossHighlights,
  ripplingNarrative,
  ctaNarrative,
  ctaLinks,
} from "@/data/journey";
import { formatMetricValue, type JourneyMetric } from "@/data/metrics";
import { ImageGallery } from "@/components/ui/image-gallery";
import { ChapterNav } from "./ChapterNav";

function Chapter({
  index,
  lead,
  children,
}: {
  index: number;
  lead: string;
  children: ReactNode;
}) {
  const { id, label, title } = chapters[index];
  const Heading = index === 0 ? "h1" : "h2";
  return (
    <section
      className="chapter"
      id={`chapter-${id}`}
      aria-labelledby={`${id}-heading`}
    >
      <header>
        <span className="caption">{label}</span>
        <Heading id={`${id}-heading`}>{title}</Heading>
        <p>{lead}</p>
      </header>
      <div>{children}</div>
    </section>
  );
}

function Entry({
  title,
  subtitle,
  description,
  details,
  image,
  link,
}: {
  title: string;
  subtitle: string;
  description: string;
  details?: string[];
  image?: string;
  link?: string;
}) {
  return (
    <article className="entry">
      <h3>
        {link ? (
          <a href={link} target="_blank" rel="noopener noreferrer">
            {title} ↗
          </a>
        ) : (
          title
        )}
      </h3>
      <p className="caption">{subtitle}</p>
      <p>{description}</p>
      {details && (
        <ul>
          {details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      )}
      {image && (
        <ImageGallery images={[image]} alt={title} thumbnailSize="lg" />
      )}
    </article>
  );
}

export function JourneyShell({
  heroMetrics,
}: {
  heroMetrics: JourneyMetric[];
}) {
  const { ezhomeo } = currentNarrative;
  const { company } = ripplingNarrative;
  return (
    <div className="measure">
      <a className="skip" href="#chapter-hero">
        Skip to content
      </a>
      <ChapterNav chapters={chapters} />
      <Chapter index={0} lead={heroNarrative}>
        <ul className="ledger">
          {heroMetrics.map((metric) => (
            <li key={metric.label}>
              <strong>{formatMetricValue(metric)}</strong> {metric.label}
            </li>
          ))}
        </ul>
      </Chapter>
      <Chapter index={1} lead={foundationNarrative.lead}>
        <blockquote>“{foundationNarrative.quote}”</blockquote>
        {foundationCards.map((card) => (
          <Entry key={card.title} {...card} subtitle={card.date} />
        ))}
        <a className="ink-link" href="/achievements/#awards">
          All awards →
        </a>
      </Chapter>
      <Chapter index={2} lead={growwNarrative.lead}>
        <div className="entry">
          <a href={growwNarrative.link}>Groww ↗</a>
          <ImageGallery images={[growwNarrative.logo]} alt="Groww" />
        </div>
        {growwRoles.map((role) => (
          <Entry key={role.title} {...role} subtitle={role.date} />
        ))}
        <a className="ink-link" href="/experience/#groww">
          My work at Groww →
        </a>
      </Chapter>
      <Chapter index={3} lead={venturesNarrative.lead}>
        {ventures.map((venture) => (
          <Entry
            key={venture.name}
            {...venture}
            title={venture.name}
            subtitle={[
              venture.subtitle,
              ...(venture.badges ?? [venture.badge]),
            ].join(" · ")}
          />
        ))}
        <a className="ink-link" href="/ventures/">
          All six ventures →
        </a>
      </Chapter>
      <Chapter index={4} lead={currentNarrative.lead}>
        <Entry
          title={ezhomeo.name}
          link={ezhomeo.link}
          subtitle={`${ezhomeo.role.title} · ${ezhomeo.role.startDate} - ${ezhomeo.role.endDate}`}
          description={ezhomeo.description}
          details={ezhomeo.metrics}
        />
        <div className="entry">
          <h3>Tools I use</h3>
          <p>
            {[...coreTechStack.primary, ...coreTechStack.secondary].join(", ")}
          </p>
          <p>EzHomeo stack: {ezhomeo.techStack.join(", ")}</p>
        </div>
        <div className="entry">
          <h3>Open source</h3>
          <p>
            My earlier count was {ossSummary.projects} open-source projects with{" "}
            {ossSummary.stars} combined GitHub stars. See{" "}
            <Link prefetch={false} href="/">
              the latest repository count
            </Link>
            .
          </p>
          {ossHighlights.map((project) => (
            <div className="mt-6" key={project.name}>
              <h4>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.name} ↗
                </a>
              </h4>
              <p>
                {project.description} {project.metric}
              </p>
            </div>
          ))}
        </div>
      </Chapter>
      <Chapter index={5} lead={ripplingNarrative.lead}>
        <Entry
          title={company.name}
          subtitle={`${company.role} · ${company.date}`}
          link={company.link}
          description={company.about}
          details={ripplingNarrative.details}
        />
      </Chapter>
      <Chapter index={6} lead={ctaNarrative}>
        <div className="actions">
          <EmailLink variant="action" />
          <a href="/experience/">Experience →</a>
          <Link prefetch={false} href="/">
            Back to portfolio home →
          </Link>
        </div>
        <div className="sources">
          <a href={ctaLinks.github}>GitHub ↗</a>
          <a href={ctaLinks.linkedin}>LinkedIn ↗</a>
          <a href={ctaLinks.medium}>Medium ↗</a>
          <a href={ctaLinks.twitter}>Twitter ↗</a>
        </div>
      </Chapter>
    </div>
  );
}
