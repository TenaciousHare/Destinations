import { describe, it, expect, vi } from "vitest";
import { toDestinations } from "./destinations";

const waw = {
  abbreviation: "WAW",
  expansion: "Warszawa",
  country: "Polska",
  zone: "Schengen",
  airport: "KTW",
};
const dok = (id: string, dane: unknown) => ({ id, data: () => dane });

describe("toDestinations", () => {
  it("przepuszcza poprawny dokument i dokleja id", () => {
    expect(toDestinations([dok("a1", waw)])).toEqual([{ id: "a1", ...waw }]);
  });

  it("pomija dokument bez strefy", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const bezStrefy = { ...waw, zone: undefined };
    expect(toDestinations([dok("a1", waw), dok("a2", bezStrefy)])).toEqual([
      { id: "a1", ...waw },
    ]);
    expect(warn).toHaveBeenCalledOnce();
    warn.mockRestore();
  });

  it("pomija dokument z lotniskiem spoza listy", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(toDestinations([dok("a1", { ...waw, airport: "WRO" })])).toEqual([]);
    warn.mockRestore();
  });
});
