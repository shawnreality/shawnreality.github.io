export type MorphSculptureId = "hand" | "xr" | "optimus";

export interface SculptureCloud {
  id: MorphSculptureId;
  index: string;
  defaultPitch: number;
  defaultYaw: number;
  count: number;
  /** Interleaved [x, y, z, ...] length = count * 3 */
  pos: Float32Array;
  /** Interleaved [nx, ny, nz, ...] length = count * 3 */
  norm: Float32Array;
  /** 1 = primary surface, 2 = signal vermilion accent, 3 = structural */
  kind: Uint8Array;
  /** Semantic part ID: 1..5 = hand fingers, 7 = humanoid head (gaze tracked) */
  part: Uint8Array;
}

export const SCULPTURE_ORDER: readonly MorphSculptureId[] = ["hand", "xr", "optimus"];

const SCULPTURE_DEFAULTS: Record<
  MorphSculptureId,
  { index: string; defaultPitch: number; defaultYaw: number }
> = {
  hand: { index: "01", defaultPitch: 0.12, defaultYaw: -0.34 },
  xr: { index: "02", defaultPitch: 0.16, defaultYaw: -0.44 },
  optimus: { index: "03", defaultPitch: 0.08, defaultYaw: -0.26 },
};

let cachedPromise: Promise<Record<MorphSculptureId, SculptureCloud>> | null = null;
let cachedClouds: Record<MorphSculptureId, SculptureCloud> | null = null;

export function getCachedMorphClouds(): Record<MorphSculptureId, SculptureCloud> | null {
  return cachedClouds;
}

/**
 * Loads pre-sampled real 3D CAD surface clouds (Sharpa Wave 22-DOF Dexterous Hand,
 * Apple Vision Pro GLB, and Apptronik Apollo Humanoid CAD) from /models/morph-clouds.bin.
 */
export function loadRealMorphClouds(): Promise<Record<MorphSculptureId, SculptureCloud>> {
  if (cachedClouds) {
    return Promise.resolve(cachedClouds);
  }
  if (cachedPromise) {
    return cachedPromise;
  }

  const baseUrl = import.meta.env.BASE_URL || "/";
  const url = `${baseUrl.replace(/\/$/, "")}/models/morph-clouds.bin`;

  cachedPromise = fetch(url)
    .then((res) => {
      if (!res.ok) {
        throw new Error(`Failed to fetch morph clouds (${res.status})`);
      }
      return res.arrayBuffer();
    })
    .then((buffer) => {
      const view = new DataView(buffer);
      // Header: "MRPH" (4B) + version (u16) + modelCount (u16) + pointCount (u16) + reserved (u16)
      const magic =
        String.fromCharCode(view.getUint8(0)) +
        String.fromCharCode(view.getUint8(1)) +
        String.fromCharCode(view.getUint8(2)) +
        String.fromCharCode(view.getUint8(3));

      if (magic !== "MRPH") {
        throw new Error(`Invalid morph binary magic: ${magic}`);
      }

      const modelCount = view.getUint16(6, true);
      const pointCount = view.getUint16(8, true);
      let byteOffset = 12;

      const result = {} as Record<MorphSculptureId, SculptureCloud>;

      for (let m = 0; m < Math.min(modelCount, SCULPTURE_ORDER.length); m++) {
        const id = SCULPTURE_ORDER[m];
        const meta = SCULPTURE_DEFAULTS[id];
        const pos = new Float32Array(pointCount * 3);
        const norm = new Float32Array(pointCount * 3);
        const kind = new Uint8Array(pointCount);
        const part = new Uint8Array(pointCount);

        for (let i = 0; i < pointCount; i++) {
          const o = i * 3;
          pos[o] = view.getInt16(byteOffset, true) / 10000;
          pos[o + 1] = view.getInt16(byteOffset + 2, true) / 10000;
          pos[o + 2] = view.getInt16(byteOffset + 4, true) / 10000;

          norm[o] = view.getInt8(byteOffset + 6) / 127;
          norm[o + 1] = view.getInt8(byteOffset + 7) / 127;
          norm[o + 2] = view.getInt8(byteOffset + 8) / 127;

          kind[i] = view.getUint8(byteOffset + 9);
          part[i] = view.getUint8(byteOffset + 10);
          byteOffset += 11;
        }

        result[id] = {
          id,
          index: meta.index,
          defaultPitch: meta.defaultPitch,
          defaultYaw: meta.defaultYaw,
          count: pointCount,
          pos,
          norm,
          kind,
          part,
        };
      }

      cachedClouds = result;
      return result;
    });

  return cachedPromise;
}
