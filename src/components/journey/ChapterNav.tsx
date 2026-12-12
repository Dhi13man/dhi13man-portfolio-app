"use client";

import { useEffect, useState } from "react";
import type { JourneyChapter } from "@/data/journey";

export function ChapterNav({ chapters }: { chapters: JourneyChapter[] }) {
  const [active, setActive] = useState<string>();
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll(".chapter"));
    let readingLine: number;
    const update = () => {
      const atEnd =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 1;
      const current = atEnd
        ? sections[sections.length - 1]
        : sections.find(
            (section) => section.getBoundingClientRect().bottom > readingLine,
          );
      if (current) setActive(current.id.slice("chapter-".length));
    };
    const measure = () => {
      const root = getComputedStyle(document.documentElement);
      const margin = getComputedStyle(sections[0]).scrollMarginTop;
      const anchorOffset =
        (parseFloat(root.scrollPaddingTop) || 0) + (parseFloat(margin) || 0);
      // Focusing a sticky link can shift the position saved for Back by a few pixels.
      const inset = Math.max(1, parseFloat(root.fontSize) || 0);
      readingLine = Math.max(window.innerHeight / 3, anchorOffset + inset);
      update();
    };
    measure();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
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
