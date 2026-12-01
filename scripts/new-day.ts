import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const rawDay = process.argv[2];
if (!rawDay) {
  console.error("Usage: npm run new <day>");
  console.error("Example: npm run new 2");
  process.exit(1);
}

const dayNum = Number.parseInt(rawDay.replace(/^day/i, ""), 10);
if (!Number.isInteger(dayNum) || dayNum < 1 || dayNum > 25) {
  console.error(`Invalid day "${rawDay}". Expected a number between 1 and 25.`);
  process.exit(1);
}

const dirName = `day${String(dayNum).padStart(2, "0")}`;
const dayDir = path.resolve(import.meta.dirname, "..", "src", dirName);

mkdirSync(dayDir, { recursive: true });

const solutionTemplate = `// https://adventofcode.com/2026/day/${dayNum}

export function part1(input: string): number {
  throw new Error("Not implemented");
}

export function part2(input: string): number {
  throw new Error("Not implemented");
}
`;

const testTemplate = `import { describe, expect, it } from "vitest";
import { part1, part2 } from "./index.ts";

const example = \`\`;

describe("Day ${dayNum}", () => {
  it("part 1 example", () => {
    expect(part1(example)).toBe(0);
  });

  it.skip("part 2 example", () => {
    expect(part2(example)).toBe(0);
  });
});
`;

const files: Array<{ name: string; content: string }> = [
  { name: "index.ts", content: solutionTemplate },
  { name: "index.test.ts", content: testTemplate },
  { name: "input.txt", content: "" },
];

for (const file of files) {
  const fullPath = path.join(dayDir, file.name);
  if (existsSync(fullPath)) {
    console.log(`Skipped existing src/${dirName}/${file.name}`);
  } else {
    writeFileSync(fullPath, file.content, "utf-8");
    console.log(`Created src/${dirName}/${file.name}`);
  }
}

console.log(`\nReady! Run tests in watch mode with:\n  npm test -- ${dirName}`);
