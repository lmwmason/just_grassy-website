import sample from "@/data/ges-terrain.json";

/** Public GES terrain generator, seed 1. These are terrain heights, not flight results. */
export { sample };
export const WIDTH = 14;
export const DEPTH = 3.5;
export const HEIGHT_SCALE = (WIDTH / 24) * 10;
export function terrainHeight(x: number, y = 0) {
  const col = Math.max(
    0,
    Math.min(sample.cols - 1, ((x - 8) / 24) * (sample.cols - 1)),
  );
  const row = Math.max(
    0,
    Math.min(sample.rows - 1, ((y + 3) / 6) * (sample.rows - 1)),
  );
  const c = Math.floor(col),
    r = Math.floor(row);
  const nextC = Math.min(c + 1, sample.cols - 1),
    nextR = Math.min(r + 1, sample.rows - 1);
  const a =
    sample.heights[r * sample.cols + c] * (1 - (col - c)) +
    sample.heights[r * sample.cols + nextC] * (col - c);
  const b =
    sample.heights[nextR * sample.cols + c] * (1 - (col - c)) +
    sample.heights[nextR * sample.cols + nextC] * (col - c);
  return a * (1 - (row - r)) + b * (row - r);
}
