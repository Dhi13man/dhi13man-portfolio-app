"use client";

import { useEffect, useState } from "react";
import type { JourneyChapter } from "@/data/journey";

export function ChapterNav({ chapters }: { chapters: JourneyChapter[] }) {
  const [active, setActive] = useState<string>();
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll(".chapter"));
    const update = () => {
      const atEnd =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 1;
      const current = atEnd
        ? sections[sections.length - 1]
        : sections.find(
            (section) =>
              section.getBoundingClientRect().bottom > window.innerHeight / 3,
          );
      if (current) setActive(current.id.slice("chapter-".length));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <nav className="journey-index" aria-label="Chapter navigation">
      {chapters.map(({ id, navLabel }) => (
        <a
          key={id}
          href={`#chapter-${id}`}
          aria-current={id === active ? "step" : undefined}
        >
          {navLabel}
        </a>
      ))}
    </nav>
  );
}
