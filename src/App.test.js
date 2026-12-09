import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the hero headline", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
});

// wa.me silently fails on numbers with "+", spaces or dashes, which is how the
// original link broke. Guard every WhatsApp link against that.
test("every WhatsApp link uses the digits-only wa.me format", () => {
  render(<App />);
  const links = screen
    .getAllByRole("link")
    .map((a) => a.getAttribute("href"))
    .filter((href) => href.includes("wa.me"));

  expect(links.length).toBeGreaterThan(0);
  for (const href of links) {
    expect(href).toMatch(/^https:\/\/wa\.me\/\d+\?text=/);
  }
});
