import type { Venture } from "@/types/venture";
import { recordId } from "@/lib/routes";
import { Sources } from "./Records";

export function VentureCard({ venture }: { venture: Venture }) {
  return (
    <article className="record" id={recordId(venture.name)}>
      <header>
        <h4>{venture.name}</h4>
        <Sources item={venture} />
      </header>
      <p>{venture.about}</p>
    </article>
  );
}
