"use client";

import { useEffect, useState } from "react";
import type { JourneyChapter } from "@/data/journey";

export function ChapterNav({ chapters }: { chapters: JourneyChapter[] }) {
  const [active, setActive] = useState("hero");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting)
            setActive(entry.target.id.slice("chapter-".length));
        }
      },
      { rootMargin: "-120px 0px -120px" },
    );
    document
      .querySelectorAll(".chapter")
      .forEach((node) => observer.observe(node));
    return () => observer.disconnect();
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
