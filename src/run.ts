import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

type Solver = (input: string) => number | string;

interface DayModule {
  part1?: Solver;
  part2?: Solver;
}

function parseDayArg(raw: string | undefined): {
  dayNum: number;
  dirName: string;
} {
  if (!raw) {
    console.error("Usage: npm start <day> [1|2]");
    console.error("Example: npm start 1       (runs both parts)");
    console.error("Example: npm start 1 2     (runs part 2 only)");
    process.exit(1);
  }
  const normalized = raw.replace(/^day/i, "");
  const dayNum = Number.parseInt(normalized, 10);
  if (!Number.isInteger(dayNum) || dayNum < 1 || dayNum > 25) {
    console.error(`Invalid day "${raw}". Expected a number between 1 and 25.`);
    process.exit(1);
  }
  return { dayNum, dirName: `day${String(dayNum).padStart(2, "0")}` };
}

function formatDuration(ms: number): string {
  if (ms < 1) return `${(ms * 1000).toFixed(0)} µs`;
  if (ms < 1000) return `${ms.toFixed(2)} ms`;
  return `${(ms / 1000).toFixed(2)} s`;
}

async function runPart(
  dayNum: number,
  partNum: 1 | 2,
  solver: Solver | undefined,
  input: string,
) {
  const label = `Day ${dayNum} · Part ${partNum}`;
  if (!solver) {
    console.log(`${label}: (not exported)`);
    return;
  }

  const start = performance.now();
  try {
    const result = solver(input);
    const elapsed = performance.now() - start;
    console.log(`${label}: ${result} (${formatDuration(elapsed)})`);
  } catch (err) {
    if (err instanceof Error && /not implemented/i.test(err.message)) {
      console.log(`${label}: (not implemented yet)`);
      return;
    }
    throw err;
  }
}

async function main() {
  const [rawDay, rawPart] = process.argv.slice(2);
  const { dayNum, dirName } = parseDayArg(rawDay);

  if (rawPart !== undefined && rawPart !== "1" && rawPart !== "2") {
    console.error(`Invalid part "${rawPart}". Expected 1 or 2.`);
    process.exit(1);
  }

  const dayDir = path.resolve(import.meta.dirname, dirName);
  const solutionPath = path.join(dayDir, "index.ts");
  const inputPath = path.join(dayDir, "input.txt");

  if (!existsSync(solutionPath)) {
    console.error(`No solution found at src/${dirName}/index.ts.`);
    console.error(`Run "npm run new ${dayNum}" to scaffold it.`);
    process.exit(1);
  }

  if (!existsSync(inputPath)) {
    console.error(`Missing puzzle input at src/${dirName}/input.txt.`);
    console.error("Paste your personal puzzle input there and re-run.");
    process.exit(1);
  }

  const input = readFileSync(inputPath, "utf-8")
    .replace(/\r\n/g, "\n")
    .trimEnd();
  if (input.length === 0) {
    console.error(
      `src/${dirName}/input.txt is empty. Paste your puzzle input there and re-run.`,
    );
    process.exit(1);
  }

  const mod = (await import(pathToFileURL(solutionPath).href)) as DayModule;

  if (!rawPart || rawPart === "1") {
    await runPart(dayNum, 1, mod.part1, input);
  }
  if (!rawPart || rawPart === "2") {
    await runPart(dayNum, 2, mod.part2, input);
  }
}

await main();
