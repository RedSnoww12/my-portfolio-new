import { bridges, woods } from "@/data/paris";
import { standOn, type Frame, type Painter, type Solid, type Standing } from "@/lib/drive/painter";
import type { Palette } from "@/lib/drive/palette";
import type { Ring } from "@/lib/drive/ring";

const BLOCK = 38;

/** Always the same number between 0 and 1 for a given seed, so that the city never changes. */
function chance(seed: number) {
  const value = Math.sin(seed * 127.1) * 43758.5453;
  return value - Math.floor(value);
}

const walls = (length: number, depth: number, top: number): Solid => ({
  rear: -length / 2,
  front: length / 2,
  halfWidth: depth / 2,
  bottom: 0,
  top,
});

interface Building {
  frame: Frame;
  solids: Solid[];
  tone: number;
}

/**
 * Paris is inside the ring, on the right: even heights and sloping roofs. Outside, towers of all sizes
 * and two woods. `rise` makes it all grow out of the ground while the camera comes down.
 */
export function createCity(painter: Painter, ring: Ring, length: number) {
  const buildings: Building[] = [];
  const trees: { x: number; z: number; size: number }[] = [];
  const near = (places: number[], at: number) => places.some((place) => Math.abs(place * length - at) < 45);

  for (let at = 0, seed = 1; at < length - BLOCK; at += BLOCK, seed++) {
    if (near(bridges, at)) continue;
    const [width, height, gap] = [chance(seed), chance(seed + 0.31), chance(seed + 0.67)];
    const share = at / length;

    if (gap > 0.2) {
      const block = walls(22 + width * 10, 13, 10 + height * 5);
      const slope: Solid = { ...block, bottom: block.top, top: block.top + 3.6, inset: [2.6, 2.6, 2.6] };
      buildings.push({
        frame: standOn(ring.at(at, 32 + gap * 14)),
        solids: [block, slope],
        tone: seed % 3,
      });
    }

    if (woods.some(({ from, to }) => share > from && share < to)) {
      for (let tree = 0; tree < 5; tree++) {
        const [along, aside] = [chance(seed + tree * 1.7), chance(seed + tree * 2.3)];
        trees.push({
          ...ring.at(at + along * BLOCK, -(16 + aside * 34)),
          size: 0.8 + chance(seed + tree * 3.1) * 0.6,
        });
      }
    } else if (gap < 0.72) {
      buildings.push({
        frame: standOn(ring.at(at + 14, -(30 + width * 26))),
        solids: [walls(14 + width * 18, 14, 8 + height ** 2 * 44)],
        tone: (seed + 1) % 3,
      });
    }
  }

  return {
    standing(palette: Palette, rise: number): Standing[] {
      return [
        ...buildings.map(({ frame, solids, tone }) => ({
          x: frame.origin[0],
          z: frame.origin[2],
          paint: () => {
            for (const solid of solids) {
              painter.solid(
                frame,
                { ...solid, bottom: solid.bottom * rise, top: solid.top * rise },
                palette.buildings[tone],
              );
            }
          },
        })),
        ...trees.map(({ x, z, size }) => ({
          x,
          z,
          paint: () =>
            painter.outline(x, z, (context) => {
              context.scale(size * rise, size * rise);
              context.fillStyle = palette.trunk;
              context.fillRect(-0.35, -5, 0.7, 5);
              context.fillStyle = palette.tree;
              context.beginPath();
              context.arc(0, -8, 4.4, 0, Math.PI * 2);
              context.fill();
            }),
        })),
      ];
    },
  };
}
