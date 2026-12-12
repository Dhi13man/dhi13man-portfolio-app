import { formatMetricValue, growwMetrics } from "@/data/metrics";

/** Two independent illustrations, not time series or a shared pipeline. */
export function Signal() {
  return (
    <figure className="plate" aria-label="Two different measurements at Groww">
      <a href="/experience/#groww-upi" className="volume">
        <strong>{formatMetricValue(growwMetrics.payments)}</strong>{" "}
        {growwMetrics.payments.label} ↗
      </a>
      <a href="/experience/#groww-market-data" className="latency">
        <strong>{formatMetricValue(growwMetrics.marketData)}</strong>{" "}
        {growwMetrics.marketData.label} ↗
      </a>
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
