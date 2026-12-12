import { act, render, screen, within } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  chapters,
  foundationCards,
  growwRoles,
  ventures,
  currentNarrative,
  ossHighlights,
  ctaLinks,
} from "@/data/journey";
import { heroMetrics, formatMetricValue } from "@/data/metrics";
import { JourneyShell } from "../JourneyShell";

const shell = <JourneyShell heroMetrics={heroMetrics} />;

it("renders six final numbers and no assumed chapter before hydration", () => {
  const document = new DOMParser().parseFromString(
    renderToStaticMarkup(shell),
    "text/html",
  );
  expect(document.querySelector("nav [aria-current]")).toBeNull();
  const rows = Array.from(document.querySelectorAll("#chapter-hero li"));
  expect(rows.map((row) => row.querySelector("strong")?.textContent)).toEqual(
    heroMetrics.map(formatMetricValue),
  );
  expect(rows[0].textContent).toContain("successful UPI transactions per day");
  expect(rows[1].textContent).toContain("company-wide");
  expect(rows[3].textContent).toContain("advisory");
  expect(rows[4].textContent).toContain("selected");
});

it("keeps every chapter, proof and contact in a single copy with native fragment links", () => {
  const { container } = render(shell);
  const nav = screen.getByRole("navigation", { name: "Chapter navigation" });
  for (const chapter of chapters) {
    const id = "chapter-" + chapter.id;
    expect(
      within(nav).getByRole("link", { name: chapter.navLabel }),
    ).toHaveAttribute("href", "#" + id);
    expect(container.querySelectorAll("#" + id)).toHaveLength(1);
    expect(
      container.querySelector("#" + chapter.id + "-heading"),
    ).toHaveTextContent(chapter.title);
  }
  const groww = container.querySelector("#chapter-groww")!;
  vi.spyOn(groww, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 160, 900, 800),
  );
  act(() => {
    window.dispatchEvent(new Event("scroll"));
  });
  expect(within(nav).getByText("Groww")).toHaveAttribute(
    "aria-current",
    "step",
  );
  for (const card of [...foundationCards, ...growwRoles, ...ventures]) {
    expect(container).toHaveTextContent(card.description);
    for (const detail of card.details ?? [])
      expect(container).toHaveTextContent(detail);
  }
  for (const metric of currentNarrative.ezhomeo.metrics)
    expect(container).toHaveTextContent(metric);
  for (const project of ossHighlights)
    expect(
      container.querySelector(`a[href="${project.link}"]`),
    ).toBeInTheDocument();
  for (const url of Object.values(ctaLinks))
    expect(container.querySelector(`a[href="${url}"]`)).toBeInTheDocument();
  expect(
    container.querySelector(
      '#chapter-cta a[href="mailto:dhiman.seal@hotmail.com"]',
    ),
  ).toBeInTheDocument();
  expect(container.querySelector("a button,button a")).toBeNull();
});

it("marks the final chapter when it cannot reach the reading line", () => {
  render(shell);
  const nav = screen.getByRole("navigation", { name: "Chapter navigation" });
  try {
    vi.stubGlobal("scrollY", 400);
    act(() => {
      window.dispatchEvent(new Event("resize"));
    });
    expect(within(nav).getByText("Next")).toHaveAttribute(
      "aria-current",
      "step",
    );
  } finally {
    vi.unstubAllGlobals();
  }
});
