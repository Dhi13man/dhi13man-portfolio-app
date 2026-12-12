import { render, screen, within } from "@testing-library/react";
import { aboutData } from "@/data/about";
import { AboutSection } from "../AboutSection";

it("links the three decisions and keeps each skill under its original area", () => {
  const { container } = render(<AboutSection data={aboutData} />);
  const section = screen.getByRole("region", { name: "About" });
  expect(section).toHaveTextContent(aboutData.introduction);
  expect(container.querySelector("#principles-heading")).toHaveTextContent(
    aboutData.headline,
  );
  expect(container.querySelector("#expertise-heading")).toHaveTextContent(
    "Expertise",
  );
  for (const value of aboutData.values) {
    expect(
      within(section).getByRole("link", {
        name: new RegExp(value.title.slice(0, 10)),
      }),
    ).toHaveAttribute("href", value.link);
    expect(section).toHaveTextContent(value.description);
  }
  for (const area of aboutData.expertise) {
    const group = screen.getByText(area.area).nextElementSibling;
    for (const skill of area.skills) expect(group).toHaveTextContent(skill);
  }
  expect(
    screen.getByRole("link", { name: "Read the full career story" }),
  ).toHaveAttribute("href", "/journey/");
});
