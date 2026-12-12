import type { Recommendation } from "@/types/recommendation";
import { recordId } from "@/lib/routes";

export function RecommendationCard({
  recommendation,
}: {
  recommendation: Recommendation;
}) {
  const url = recommendation.links?.primary;
  const hostname = url && new URL(url).hostname;
  return (
    <figure id={recordId(recommendation.from)}>
      <blockquote cite={url}>{recommendation.text}</blockquote>
      <figcaption>
        <strong>{recommendation.from}</strong>
        {url && (
          <>
            {" "}
            ·{" "}
            <a href={url} target="_blank" rel="noopener noreferrer">
              {hostname === "fiverr.com" || hostname === "www.fiverr.com"
                ? "My Fiverr reviews"
                : "My LinkedIn profile"}{" "}
              ↗
            </a>
          </>
        )}
      </figcaption>
    </figure>
  );
}
