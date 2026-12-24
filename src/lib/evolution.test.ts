import { describe, expect, it } from "vitest";
import { CHAPTERS, THREADS, threadStarts } from "./evolution";

describe("evolution data", () => {
  it("keeps stops in date order inside each chapter", () => {
    for (const c of CHAPTERS) {
      const dates = c.stops.map((s) => s.date);
      expect(dates).toEqual([...dates].sort());
    }
  });

  it("starts every line at its first stop", () => {
    const starts = threadStarts(CHAPTERS);
    expect(Object.keys(starts).sort()).toEqual(THREADS.map((t) => t.id).sort());
    // Row 0 is the first chapter header, so the first stop is row 1.
    expect(starts[CHAPTERS[0].stops[0].thread]).toBe(1);
  });
});
