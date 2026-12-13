import { describe, expect, it } from "vitest";
import { withMilestonesUnchecked } from "./toolingMilestones";

describe("withMilestonesUnchecked", () => {
  it("drops the engine's milestones-checked mark and keeps the rest of the save", () => {
    const text = JSON.stringify({ star: 5, milestones: ["star-4"], milestonesChecked: true });
    expect(JSON.parse(withMilestonesUnchecked(text))).toEqual({ star: 5, milestones: ["star-4"] });
  });

  it("hands a save without the mark back as it came", () => {
    const text = JSON.stringify({ star: 2 });
    expect(withMilestonesUnchecked(text)).toBe(text);
  });
});
