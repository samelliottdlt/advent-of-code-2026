// https://adventofcode.com/2026/day/3

const TREE = "#";

export function part1(input: string): number {
  const grid = input.trim().split("\n");
  let count = 0;

  grid.forEach((row, r) => {
    for (let c1 = 0; c1 < row.length; c1++) {
      if (row[c1] !== TREE) continue;
      for (let c2 = c1 + 1; c2 < row.length; c2++) {
        if (row[c2] !== TREE) continue;
        const below = grid[r + (c2 - c1)];
        if (below?.[c1] === TREE && below[c2] === TREE) count++;
      }
    }
  });

  return count;
}

/**
 * Same answer as part1, but O(n√n) in the number of trees n, using a
 * heavy/light split on rows. Every square is counted from its top side.
 *
 * - Light rows (≤ √n trees): pair trees within the row, exactly like part1.
 *   Each tree has ≤ √n partners, so all light rows cost ≤ n√n.
 * - Heavy rows (> √n trees): pairing could cost up to k² per row, so instead
 *   walk every tree below the row and treat it as the square's bottom-left
 *   corner. Its row distance fixes the side length, leaving 3 cells to check.
 *   There are < √n heavy rows, each costing ≤ n, so ≤ n√n total.
 */
export function part1Sqrt(input: string): number {
  const grid = input.trim().split("\n");
  const isTree = (r: number, c: number) => grid[r]?.[c] === TREE;

  const treeCols = grid.map((row) =>
    [...row].flatMap((cell, c) => (cell === TREE ? [c] : [])),
  );
  const n = treeCols.reduce((sum, cols) => sum + cols.length, 0);
  const threshold = Math.sqrt(n);

  let count = 0;

  treeCols.forEach((cols, top) => {
    if (cols.length <= threshold) {
      // Light: every pair (c1, c2) is a candidate top side of length d.
      cols.forEach((c1, i) => {
        for (const c2 of cols.slice(i + 1)) {
          const d = c2 - c1;
          if (isTree(top + d, c1) && isTree(top + d, c2)) count++;
        }
      });
      return;
    }

    // Heavy: each tree (bottom, c) below is a candidate bottom-left corner.
    treeCols.slice(top + 1).forEach((bottomCols, offset) => {
      const d = offset + 1;
      const bottom = top + d;
      for (const c of bottomCols) {
        if (isTree(top, c) && isTree(top, c + d) && isTree(bottom, c + d)) {
          count++;
        }
      }
    });
  });

  return count;
}

/**
 * Counts squares at any rotation. A square is fixed by one side p→q plus a
 * turn direction: with v = q − p = (dr, dc), the other corners are p + R(v)
 * and q + R(v), where R(dr, dc) = (dc, −dr) turns a rightward edge downward
 * (so part1 is the special case v = (0, d)).
 *
 * Walking a square so each edge is R of the previous one gives edges
 * v, R(v), R²(v), R³(v). Exactly one of those has dc > 0 and dr ≥ 0, so only
 * accepting that "canonical" edge counts every square exactly once.
 */
export function part2(input: string): number {
  const grid = input.trim().split("\n");
  const isTree = (r: number, c: number) => grid[r]?.[c] === TREE;

  const trees = grid.flatMap((row, r) =>
    [...row].flatMap((cell, c) => (cell === TREE ? [[r, c] as const] : [])),
  );

  let count = 0;

  for (const [pr, pc] of trees) {
    for (const [qr, qc] of trees) {
      const dr = qr - pr;
      const dc = qc - pc;
      if (dc <= 0 || dr < 0) continue;
      if (isTree(pr + dc, pc - dr) && isTree(qr + dc, qc - dr)) count++;
    }
  }

  return count;
}
