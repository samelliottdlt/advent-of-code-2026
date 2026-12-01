# Advent of Code 2026

TypeScript harness for hand-writing [Advent of Code 2026](https://adventofcode.com/2026) solutions with fast watch-mode testing and zero build step.

## Quick start

```bash
npm install
```

### 1. Test against the example (watch mode)

```bash
npm test -- day01
```

Edit `src/day01/index.ts` and Vitest will re-run on every save.

### 2. Run on your puzzle input

Paste your personal input into `src/day01/input.txt` (gitignored), then run:

```bash
npm start 1       # run both parts with timing
npm start 1 1     # run part 1 only
npm start 1 2     # run part 2 only
```

### 3. Scaffold a new day

```bash
npm run new 2
```

Creates `src/day02/index.ts`, `src/day02/index.test.ts`, and an empty `src/day02/input.txt`.

## Scripts

| Command | Description |
| --- | --- |
| `npm test` | Run Vitest in watch mode |
| `npm run test:run` | Run all tests once |
| `npm start <day> [part]` | Run a day's solution(s) against `input.txt` with timing |
| `npm run new <day>` | Scaffold files for a new day |
| `npm run typecheck` | Type-check with `tsc --noEmit` |
| `npm run lint` | Lint & format check with Biome |
| `npm run format` | Auto-format with Biome |
