import React from "react";
import { render, screen } from "@testing-library/react";
import { fetchPortfolioGitHubStats, formatStarCount } from "@/lib/github";
import JourneyPage, { generateMetadata } from "../page";

vi.mock("@/lib/github", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/github")>()),
  fetchPortfolioGitHubStats: vi.fn(),
}));

// Test the route separately from its chapter content.
vi.mock("@/components/journey/JourneyShell", () => ({
  JourneyShell: () => <div data-testid="journey-shell">Journey Shell</div>,
}));

describe("JourneyPage", () => {
  describe("JourneyPage_whenRendered_thenRendersShell", () => {
    it("should render the JourneyShell component", () => {
      render(<JourneyPage />);
      expect(screen.getByTestId("journey-shell")).toBeInTheDocument();
    });
  });

  it("uses the shared GitHub stat formatting in the journey description", async () => {
    const totalStars = 181;
    vi.mocked(fetchPortfolioGitHubStats).mockResolvedValue({
      totalStars,
      publicRepos: 52,
      isError: false,
    });

    const { description } = await generateMetadata();

    expect(description).toContain("paying users across his startups");
    expect(description).toContain(
      `Open-source creator (${formatStarCount(totalStars)} GitHub stars)`,
    );
  });

  it("omits the star count when GitHub stats are unavailable", async () => {
    vi.mocked(fetchPortfolioGitHubStats).mockResolvedValue({
      totalStars: null,
      publicRepos: null,
      isError: true,
    });

    const { description } = await generateMetadata();

    expect(description).toContain("Open-source creator.");
    expect(description).not.toContain("GitHub stars");
  });
});
