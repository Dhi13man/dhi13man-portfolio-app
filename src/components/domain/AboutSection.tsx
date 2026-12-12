import type { About } from "@/types/about";

export function AboutSection({ data }: { data: About }) {
  return (
    <section className="measure about" aria-label="About">
      <ul className="ledger">
        {data.highlights.map(({ label, value, link }) => (
          <li key={label}>
            <a href={link}>
              <strong>{value}</strong> {label}
            </a>
          </li>
        ))}
      </ul>
      <div className="spread">
        <div>
          <h2 id="principles-heading">{data.headline}</h2>
          <p>{data.introduction}</p>
          <a
            className="ink-link"
            href="/journey/"
            aria-label="Read the full career story"
          >
            Read the full story →
          </a>
        </div>
        <ol className="decisions">
          {data.values.map(({ number, title, description, link }) => (
            <li key={number}>
              <h3>
                <a href={link}>{title} ↗</a>
              </h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="spread">
        <h2 id="expertise-heading">Expertise</h2>
        <dl>
          {data.expertise.map(({ area, skills }) => (
            <div key={area}>
              <dt>{area}</dt>
              <dd>{skills.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
