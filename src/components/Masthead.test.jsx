import { act, render, screen } from "@testing-library/react";
import Masthead, { getEdition } from "./Masthead";

test("edition advances at midnight in India across year and leap-day boundaries", () => {
  expect(getEdition(new Date("2026-12-10T18:29:59Z")).number).toBe(1);
  expect(getEdition(new Date("2026-12-10T18:30:00Z"))).toMatchObject({ number: 2, iso: "2026-12-11" });
  expect(getEdition(new Date("2026-12-31T18:30:00Z"))).toMatchObject({ number: 23, iso: "2027-01-01" });
  const before = getEdition(new Date("2028-02-28T18:29:59Z"));
  const after = getEdition(new Date("2028-02-29T18:30:00Z"));
  expect(after.number - before.number).toBe(2);
});

test("an open masthead updates without a reload at India midnight", () => {
  jest.useFakeTimers();
  jest.setSystemTime(new Date("2026-12-10T18:29:59Z"));
  const { unmount } = render(<Masthead />);
  expect(screen.getByText("Edition No. 001")).toBeInTheDocument();
  act(() => jest.advanceTimersByTime(1100));
  expect(screen.getByText("Edition No. 002")).toBeInTheDocument();
  unmount();
  jest.useRealTimers();
});
