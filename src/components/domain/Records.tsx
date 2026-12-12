import { ImageGallery } from "@/components/ui/image-gallery";
import { formatDateRange } from "@/lib/date";
import { getLinkType, getLinkLabel } from "@/lib/link-utils";
import type { Experience, Education, Images, Links, Venture } from "@/types";

export function recordId(name: string) {
  return name
    .split(":")[0]
    .toLowerCase()
    .replace(/[^a-z0-9_]+/g, "-")
    .replace(/-$/, "");
}

export function Sources({
  item,
}: {
  item: { name: string; images?: Images; links?: Links };
}) {
  const images = [item.images?.primary, ...(item.images?.others ?? [])].filter(
    (src): src is string => !!src,
  );
  const links = [item.links?.primary, ...(item.links?.others ?? [])];
  return (
    <>
      <div className="sources">
        {links.map((url) => {
          if (!url) return null;
          const type = getLinkType(url);
          const label = url.endsWith("bench#readme")
            ? "Benchmark"
            : type === "generic"
              ? new URL(url).hostname.replace(/^www\./, "")
              : getLinkLabel(type);
          return (
            <a
              href={url}
              key={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} for ${item.name}`}
            >
              {label} ↗
            </a>
          );
        })}
      </div>
      {images.length > 0 && (
        <ImageGallery images={images} alt={item.name} thumbnailSize="lg" />
      )}
    </>
  );
}

export function Records({
  items,
}: {
  items: (Experience | Venture | Education)[];
}) {
  return items.map((item) => {
    const entries = "roles" in item ? item.roles : item.courses;
    return (
      <article
        className="record"
        key={item.name}
        id={recordId(item.name.split(",")[0])}
      >
        <header>
          <p className="caption">
            {formatDateRange(
              entries[entries.length - 1].startDate,
              entries[0].endDate,
            )}
          </p>
          <h2>{item.name}</h2>
          <p>{item.about}</p>
          <Sources item={item} />
        </header>
        <div>
          {entries.map((entry) => (
            <section className="entry" key={entry.startDate}>
              <h3>
                {"title" in entry
                  ? entry.title
                  : [entry.degree, entry.field].filter(Boolean).join(" in ")}
              </h3>
              <p className="caption">
                {formatDateRange(entry.startDate, entry.endDate)}
                {"location" in entry && entry.location && (
                  <>
                    {" "}
                    · <span>{entry.location}</span>
                  </>
                )}
                {"gpa" in entry && entry.gpa && (
                  <>
                    {" "}
                    · <span>GPA: {entry.gpa}</span>
                  </>
                )}
                {"percentage" in entry && entry.percentage && (
                  <>
                    {" "}
                    · <span>{entry.percentage}%</span>
                  </>
                )}
              </p>
              <p>{entry.description}</p>
              {entry.details && (
                <ul>
                  {entry.details.map((detail) =>
                    typeof detail === "string" ? (
                      <li key={detail}>{detail}</li>
                    ) : (
                      <li key={detail.id} id={detail.id}>
                        {detail.text}
                      </li>
                    ),
                  )}
                </ul>
              )}
            </section>
          ))}
        </div>
      </article>
    );
  });
}
