/**
 * Shared geometry for the hero's neural-network backdrop.
 *
 * The same layout feeds both renderers:
 *  - the WebGL scene (`components/three/HeroScene.tsx`), which draws it as lit 3D nodes, and
 *  - the static SVG fallback (`components/sections/Hero.tsx`), which projects it to 2D
 * so the fallback is the same composition, not a different design.
 *
 * Deterministic (seeded) so every visit, screenshot and test sees the same network.
 */

export const LAYER_SIZES = [4, 6, 8, 8, 6, 4] as const;

/** Camera constants shared by the scene and the 2D projection. */
export const CAMERA = { fov: 30, z: 10, pivotZ: -2.5 } as const;

export interface NetNode {
  x: number;
  y: number;
  z: number;
  layer: number;
  r: number;
}

export interface NetEdge {
  a: number;
  b: number;
  /** Connection "weight" in [0.15, 1] — drives line opacity and how strongly the signal shows. */
  w: number;
}

export interface Network {
  nodes: NetNode[];
  edges: NetEdge[];
}

/**
 * @param halfWidth horizontal half-extent of the network (world units)
 * @param centerY   vertical centre (world units)
 */
export function buildNetwork(halfWidth = 6.2, centerY = 1.1): Network {
  let seed = 11;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const L = LAYER_SIZES.length;
  const nodes: NetNode[] = [];
  const layerStart: number[] = [];

  LAYER_SIZES.forEach((n, i) => {
    layerStart.push(nodes.length);
    const t = i / (L - 1);
    const x = -halfWidth + t * halfWidth * 2;
    // Curved "stage": outer layers come forward, middle layers sit deepest.
    const z = -3.6 - Math.sin(Math.PI * t) * 3.4;
    const spacing = 0.78;
    for (let k = 0; k < n; k++) {
      const y = centerY + (k - (n - 1) / 2) * spacing + (rand() - 0.5) * 0.18;
      nodes.push({ x: x + (rand() - 0.5) * 0.25, y, z: z + (rand() - 0.5) * 0.5, layer: i, r: 0.075 + rand() * 0.035 });
    }
  });

  const edges: NetEdge[] = [];
  for (let i = 0; i < L - 1; i++) {
    for (let a = 0; a < LAYER_SIZES[i]; a++) {
      for (let b = 0; b < LAYER_SIZES[i + 1]; b++) {
        const w = 0.15 + rand() * 0.85;
        // Keep the graph readable: drop the weakest ~35% of connections.
        if (w < 0.42) continue;
        edges.push({ a: layerStart[i] + a, b: layerStart[i + 1] + b, w });
      }
    }
  }
  return { nodes, edges };
}

/** Perspective projection to a 2D plane, matching the scene's base camera. */
export function project(x: number, y: number, z: number, viewH: number) {
  const tan = Math.tan(((CAMERA.fov / 2) * Math.PI) / 180);
  const d = CAMERA.z - z;
  const s = viewH / (2 * d * tan);
  return { x: x * s, y: -y * s, scale: s };
}
