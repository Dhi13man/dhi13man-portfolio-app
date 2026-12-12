import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Header } from "../Header";

afterEach(() => {
  vi.unstubAllGlobals();
  document.documentElement.style.colorScheme = "";
});

it("shows the pre-paint theme and clears the override for Auto", async () => {
  const user = userEvent.setup();
  vi.stubGlobal("localStorage", { setItem: vi.fn(), removeItem: vi.fn() });
  const root = document.documentElement;
  root.style.colorScheme = "dark";
  render(<Header />);
  const theme = screen.getByRole("combobox", { name: "Theme" });
  expect(theme).toHaveValue("dark");
  await user.selectOptions(theme, "light");
  expect(root.style.colorScheme).toBe("light");
  expect(localStorage.setItem).toHaveBeenCalledWith("theme", "light");
  await user.selectOptions(theme, "");
  expect(root.style.colorScheme).toBe("");
  expect(localStorage.removeItem).toHaveBeenCalledWith("theme");
});

it("applies a choice even when storage is unavailable", async () => {
  const user = userEvent.setup();
  vi.stubGlobal("localStorage", {
    setItem() {
      throw new DOMException("Storage disabled", "SecurityError");
    },
  });
  render(<Header />);
  await user.selectOptions(
    screen.getByRole("combobox", { name: "Theme" }),
    "dark",
  );
  expect(document.documentElement.style.colorScheme).toBe("dark");
});
