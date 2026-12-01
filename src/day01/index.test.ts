import { describe, expect, it } from "vitest";
import { part1, part2 } from "./index.ts";

const example = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

describe("Day 1: Dusty Shed", () => {
  it("part 1 example", () => {
    expect(part1(example)).toBe(186276);
  });

  it.skip("part 2 example", () => {
    expect(part2(example)).toBe(0);
  });
});
