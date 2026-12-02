import { describe, expect, it } from "vitest";
import { formatIsraelTime } from "@/lib/israel-time";

describe("formatIsraelTime", () => {
  it("shows winter time as UTC+2", () => {
    expect(formatIsraelTime(new Date("2026-12-02T14:19:05Z"))).toEqual({
      date: "02.12.2026",
      time: "16:19:05",
    });
  });

  it("shows summer time as UTC+3 and rolls the date over", () => {
    expect(formatIsraelTime(new Date("2026-07-15T22:30:00Z"))).toEqual({
      date: "16.07.2026",
      time: "01:30:00",
    });
  });
});
