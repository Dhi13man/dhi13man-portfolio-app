import {
  formatMetricValue,
  payingUsersText,
  portfolioMetrics,
} from "@/data/metrics";

export function Signal({ totalStars }: { totalStars: number | null }) {
  return (
    <figure className="plate" aria-label="My startups and open-source work">
      <a href="/ventures/" className="startups">
        <strong>{formatMetricValue(portfolioMetrics.startupUsers)}</strong>{" "}
        {portfolioMetrics.startupUsers.label}, including {payingUsersText} ↗
      </a>
      {totalStars === null ? (
        <a href="/projects/#spring-multi-data-source" className="open-source">
          <strong>Spring Boot</strong> library on Maven Central ↗
        </a>
      ) : (
        <a
          href="https://github.com/Dhi13man?tab=repositories&sort=stargazers"
          className="open-source"
        >
          <strong>{totalStars.toLocaleString("en-IN")}</strong> GitHub stars on
          my <br />
          open-source projects ↗
        </a>
      )}
      <svg viewBox="0 0 540 400" aria-hidden="true" fill="none">
        <defs>
          <pattern
            id="dots"
            width="18"
            height="18"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="9" cy="9" r=".9" fill="var(--color-border)" />
          </pattern>
        </defs>
        <rect width="540" height="400" fill="url(#dots)" />
        <path
          stroke="#7b8796"
          d="M0 9h18m-9-9v18M522 9h18m-9-9v18M0 391h18m-9-9v18M522 391h18m-9-9v18"
        />
        <g stroke="currentColor" strokeWidth="1.25">
          {Array.from({ length: 31 }, (_, i) => (
            <path
              key={i}
              pathLength="1"
              d={`M10 ${202 + 3 * i} C180 ${42 + 5 * i} 223 ${447 - 7 * i} 338 ${135 + 2 * i} C398 ${-46 + i * 6} 462 ${91 + i * 6} 530 ${125 + i * 3}`}
            />
          ))}
        </g>
        <g stroke="var(--color-signal)" strokeWidth="1.15">
          {Array.from({ length: 13 }, (_, i) => (
            <path
              key={i}
              pathLength="1"
              d={`M10 ${322 + i * 3} C180 ${380 - 6 * i} 185 ${50 + i * 8} 319 ${207 - i * 3} S450 ${185 - i * 5} 530 ${265 - i * 3}`}
            />
          ))}
        </g>
        <path stroke="currentColor" d="M192 79h62l84 56" />
        <path stroke="var(--color-signal)" d="M367 301h-78l30-94" />
        <g stroke="var(--color-background)" strokeWidth="3">
          <circle
            className="blue-point"
            cx="338"
            cy="135"
            r="7"
            fill="currentColor"
          />
          <circle
            className="red-point"
            cx="319"
            cy="207"
            r="7"
            fill="var(--color-signal)"
          />
        </g>
      </svg>
    </figure>
  );
}
