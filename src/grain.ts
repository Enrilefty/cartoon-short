/** Faint paper: fibres and speckle, laid over the finished picture so art, effects and words share one surface. */
import { rand } from "./noise.ts";
const WIDTH = 1080, HEIGHT = 1920;
type Ctx = CanvasRenderingContext2D;

const SIZE = 512;
let tile: OffscreenCanvas | null = null;

const makeTile = () => {
  // Coarse mottling, tiled without a seam, plus fine speckle.
  const cells = 128;
  const soft = (x: number, y: number) => {
    const [i, j] = [Math.floor(x), Math.floor(y)];
    const [u, v] = [x - i, y - j];
    const g = (a: number, b: number) =>
      rand(77 + (((a % cells) + cells) % cells), ((b % cells) + cells) % cells);
    const [s, t] = [u * u * (3 - 2 * u), v * v * (3 - 2 * v)];
    return (
      (g(i, j) * (1 - s) + g(i + 1, j) * s) * (1 - t) +
      (g(i, j + 1) * (1 - s) + g(i + 1, j + 1) * s) * t
    );
  };
  const sheet = new OffscreenCanvas(SIZE, SIZE);
  const ctx = sheet.getContext("2d")!;
  const data = ctx.createImageData(SIZE, SIZE);
  for (let y = 0; y < SIZE; y++)
    for (let x = 0; x < SIZE; x++) {
      const k = (y * SIZE + x) * 4;
      const fine = rand(y + 9, x) - 0.5;
      const mottle = soft((x / SIZE) * cells, (y / SIZE) * cells) - 0.5;
      const fibre = soft((x / SIZE) * cells, ((y / SIZE) * cells * 3) % cells) - 0.5;
      const v = fine * 0.7 + mottle * 0.5 + fibre * 0.25;
      const light = v > 0 ? 255 : 18;
      data.data[k] = light;
      data.data[k + 1] = v > 0 ? 246 : 20;
      data.data[k + 2] = v > 0 ? 226 : 40;
      data.data[k + 3] = Math.min(255, Math.abs(v) * 30);
    }
  ctx.putImageData(data, 0, 0);
  return sheet;
};

export const paintGrain = (ctx: Ctx, frame: number) => {
  tile ??= makeTile();
  const beat = Math.floor(frame / 6);
  const [dx, dy] = [Math.floor(rand(5, beat) * SIZE), Math.floor(rand(6, beat) * SIZE)];
  // Full size: speckle for speckle. Smaller drafts average it, or they would look far grainier than the real thing.
  ctx.imageSmoothingEnabled = ctx.getTransform().a < 0.99;
  ctx.imageSmoothingQuality = "medium";
  for (let y = -dy; y < HEIGHT; y += SIZE)
    for (let x = -dx; x < WIDTH; x += SIZE) ctx.drawImage(tile, x, y);
  ctx.imageSmoothingEnabled = true;
};
