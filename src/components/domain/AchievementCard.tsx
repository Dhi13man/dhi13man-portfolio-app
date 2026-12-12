import type { Award, Certification, TestScore } from "@/types";
import { formatDateRange } from "@/lib/date";
import { recordId } from "@/lib/routes";

export function AchievementCard({
  item,
}: {
  item: Award | Certification | TestScore;
}) {
  const title = "title" in item ? item.title : item.name;
  return (
    <article id={recordId(title)} className="record">
      <header>
        <p className="caption">
          {formatDateRange(item.startDate, item.endDate)}
        </p>
        <h3>{title}</h3>
        {"issuer" in item && <p>{item.issuer}</p>}
        {"score" in item && <strong>{item.score}</strong>}
      </header>
      <div className="entry">
        <p>{item.description}</p>
        {!!item.details?.length && (
          <ul>
            {item.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        )}
        {"credentialId" in item && item.credentialId && (
          <p className="caption">Credential ID: {item.credentialId}</p>
        )}
        {item.links?.primary && (
          <a
            className="ink-link"
            href={item.links.primary}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${title}`}
          >
            View source ↗
          </a>
        )}
      </div>
    </article>
  );
}
