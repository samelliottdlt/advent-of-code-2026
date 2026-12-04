import { describe, expect, it } from "vitest";
import { part1, part1Sqrt, part2 } from "./index.ts";

const examples: [string, number][] = [
  [
    `#...#
.....
.....
.....
#...#`,
    1,
  ],
  [
    `.#..#
.....
.....
.#..#
.....`,
    1,
  ],
  [
    `.....
.....
.##..
.##..
.....`,
    1,
  ],
  [
    `#.###
.##.#
##.##
.#.#.
.##.#`,
    1,
  ],
  [
    `#..#
.##.
.##.
#..#`,
    2,
  ],
  [
    `#...#
.....
..#.#
.....
#.#.#`,
    2,
  ],
  [
    `#...#..
.......
..#...#
.......
#...#..
.......
..#...#`,
    2,
  ],
  [
    `.##..
.##.#
.....
#.##.
..##.`,
    2,
  ],
  [
    `#.#.#
.....
#.#.#
.....
#.#.#`,
    5,
  ],
  [
    `#####
#####
#####
#####
#####`,
    30,
  ],
];

const rotatedExamples: [string, number][] = [
  [
    `#...#
.....
.....
.....
#...#`,
    1,
  ],
  [
    `.#...
....#
.....
#....
...#.`,
    1,
  ],
  [
    `..#..
.....
#...#
.....
..#..`,
    1,
  ],
  [
    `....#..
.......
#......
.......
......#
.......
..#....`,
    1,
  ],
  [
    `#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`,
    6,
  ],
  [
    `..#....
....#..
.#....#
...#...
#....#.
..#....
....#..`,
    6,
  ],
  [
    `#.###
.##.#
##.##
.#.#.
.##.#`,
    5,
  ],
  [
    `#######
#######
#######
#######
#######
#######
#######`,
    196,
  ],
];

describe("Day 3: Foggy Forest", () => {
  it.each(examples)("part 1 example %#", (map, expected) => {
    expect(part1(map)).toBe(expected);
  });

  it.each(examples)("part 1 √n example %#", (map, expected) => {
    expect(part1Sqrt(map)).toBe(expected);
  });

  it("part 1 √n matches brute force on random maps with dense rows", () => {
    for (let seed = 0; seed < 200; seed++) {
      const size = 2 + (seed % 15);
      const rows = Array.from({ length: size }, (_, r) => {
        // Mix sparse rows with fully dense ones so both branches get exercised.
        const density = r % 4 === 0 ? 1 : Math.random() * 0.5;
        return Array.from({ length: size }, () =>
          Math.random() < density ? "#" : ".",
        ).join("");
      });
      const map = rows.join("\n");
      expect(part1Sqrt(map)).toBe(part1(map));
    }
  });

  it.each(rotatedExamples)("part 2 example %#", (map, expected) => {
    expect(part2(map)).toBe(expected);
  });

  it("part 2 agrees with the bounding-box formula on full grids", () => {
    // An N×N full grid has Σ s·(N−s)² squares: each s×s box holds s of them.
    for (let size = 1; size <= 9; size++) {
      const map = Array(size).fill("#".repeat(size)).join("\n");
      let expected = 0;
      for (let s = 1; s < size; s++) expected += s * (size - s) ** 2;
      expect(part2(map)).toBe(expected);
    }
  });
});
