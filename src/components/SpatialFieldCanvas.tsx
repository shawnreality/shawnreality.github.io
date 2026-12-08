import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { useTheme } from "./theme-provider";
import { useLanguage } from "./language-provider";
import { uiCopy } from "@/data/zh";
import {
  getCachedMorphClouds,
  loadRealMorphClouds,
  SCULPTURE_ORDER,
  type MorphSculptureId,
  type SculptureCloud,
} from "@/lib/computationalMorphs";

export type ComputationalRenderMode = "hybrid" | "ascii" | "dot";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface SpatialFieldCanvasProps {
  sculpture?: MorphSculptureId;
  isAutoSync?: boolean;
  onSelectSculpture?: (id: MorphSculptureId) => void;
  onResumeAutoSync?: () => void;
  mode?: ComputationalRenderMode;
  onModeChange?: (mode: ComputationalRenderMode) => void;
  pulseNonce?: number;
  className?: string;
}

const ASCII_SURFACE_RAMP = "·:;-=+*#%@";
const ASCII_ACCENT_RAMP = ":+*#%▓";

// Key light from upper-right-front (in Y-up 3D coordinates)
const LIGHT_DIR: Vec3 = (() => {
  const x = 0.44;
  const y = 0.58;
  const z = 0.86;
  const len = Math.hypot(x, y, z);
  return { x: x / len, y: y / len, z: z / len };
})();

function rotatePoint(p: Vec3, pitch: number, yaw: number, roll: number): Vec3 {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const x1 = p.x * cy + p.z * sy;
  const z1 = -p.x * sy + p.z * cy;
  const y1 = p.y;

  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  const y2 = y1 * cp - z1 * sp;
  const z2 = y1 * sp + z1 * cp;
  const x2 = x1;

  const cr = Math.cos(roll);
  const sr = Math.sin(roll);
  return {
    x: x2 * cr - y2 * sr,
    y: x2 * sr + y2 * cr,
    z: z2,
  };
}

export default function SpatialFieldCanvas({
  sculpture = "hand",
  isAutoSync = true,
  onSelectSculpture,
  onResumeAutoSync,
  mode: controlledMode,
  onModeChange,
  pulseNonce = 0,
  className = "",
}: SpatialFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { theme } = useTheme();
  const { lang } = useLanguage();
  const labels = uiCopy[lang].canvas;

  const [internalMode, setInternalMode] = useState<ComputationalRenderMode>("hybrid");
  const activeMode = controlledMode ?? internalMode;

  const [telemetry, setTelemetry] = useState({
    pitch: 5,
    yaw: -13,
    dragging: false,
  });

  // Real CAD point clouds loaded asynchronously from /models/morph-clouds.bin
  const cloudsRef = useRef<Record<MorphSculptureId, SculptureCloud> | null>(
    getCachedMorphClouds()
  );

  // Live morph interpolation typed arrays (zero per-frame allocations)
  const morphBufRef = useRef<{
    count: number;
    startPos: Float32Array;
    startNorm: Float32Array;
    currPos: Float32Array;
    currNorm: Float32Array;
    initialized: boolean;
  }>({
    count: 0,
    startPos: new Float32Array(0),
    startNorm: new Float32Array(0),
    currPos: new Float32Array(0),
    currNorm: new Float32Array(0),
    initialized: false,
  });

  // Physics & animation state stored in ref for 60fps zero-re-render loop
  const stateRef = useRef({
    pitch: 0.08,
    yaw: -0.22,
    basePitch: 0.08,
    baseYaw: -0.22,
    userDragYawOffset: 0,
    userDragPitchOffset: 0,
    hasUserDragged: false,
    velPitch: 0,
    velYaw: 0,
    pointerX: 0,
    pointerY: 0,
    pointerPxX: -999,
    pointerPxY: -999,
    globalPointerX: -0.25,
    globalPointerY: 0,
    isHovering: false,
    isDragging: false,
    isPressing: false,
    pinchAmount: 0,
    lastX: 0,
    lastY: 0,
    time: 0,
    pulseProgress: 1.5,
    inView: true,
    frameCount: 0,
    mode: activeMode as ComputationalRenderMode,
    targetId: sculpture as MorphSculptureId,
    morphProgress: 1,
  });

  // Fetch pre-sampled real 3D CAD meshes once on mount
  useEffect(() => {
    let cancelled = false;
    loadRealMorphClouds()
      .then((clouds) => {
        if (cancelled) return;
        cloudsRef.current = clouds;
        const s = stateRef.current;
        const mb = morphBufRef.current;
        const initial = clouds[s.targetId];
        if (!mb.initialized && initial) {
          mb.count = initial.count;
          mb.startPos = new Float32Array(initial.pos);
          mb.startNorm = new Float32Array(initial.norm);
          mb.currPos = new Float32Array(initial.pos);
          mb.currNorm = new Float32Array(initial.norm);
          mb.initialized = true;
          s.basePitch = initial.defaultPitch;
          s.baseYaw = initial.defaultYaw;
          s.pitch = initial.defaultPitch;
          s.yaw = initial.defaultYaw;
          s.pulseProgress = 0;
        }
      })
      .catch(() => {
        // Silent resilience if asset fetch aborted during unmount
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Trigger smooth liquid morph whenever `sculpture` changes
  useEffect(() => {
    const s = stateRef.current;
    const mb = morphBufRef.current;
    const clouds = cloudsRef.current;

    if (s.targetId === sculpture) return;
    s.targetId = sculpture;

    if (clouds && mb.initialized) {
      mb.startPos.set(mb.currPos);
      mb.startNorm.set(mb.currNorm);
      s.morphProgress = 0;
      s.pulseProgress = 0;
      const next = clouds[sculpture];
      s.basePitch = next.defaultPitch;
      s.baseYaw = next.defaultYaw;
    }
  }, [sculpture]);

  useEffect(() => {
    stateRef.current.mode = activeMode;
    stateRef.current.pulseProgress = 0;
  }, [activeMode]);

  useEffect(() => {
    if (pulseNonce > 0) {
      stateRef.current.pulseProgress = 0;
    }
  }, [pulseNonce]);

  // Global gentle pointer listener for HRI gaze tracking (Humanoid watches the CLI!)
  useEffect(() => {
    const onWindowPointerMove = (e: PointerEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      stateRef.current.globalPointerX = (e.clientX / w - 0.5) * 2;
      stateRef.current.globalPointerY = (e.clientY / h - 0.5) * 2;
    };
    window.addEventListener("pointermove", onWindowPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onWindowPointerMove);
  }, []);

  const setMode = (next: ComputationalRenderMode) => {
    if (onModeChange) {
      onModeChange(next);
    } else {
      setInternalMode(next);
    }
  };

  const handleReset = () => {
    const s = stateRef.current;
    const preset = cloudsRef.current?.[s.targetId];
    if (preset) {
      s.basePitch = preset.defaultPitch;
      s.baseYaw = preset.defaultYaw;
    }
    s.userDragYawOffset = 0;
    s.userDragPitchOffset = 0;
    s.hasUserDragged = false;
    s.velPitch = 0;
    s.velYaw = 0;
    s.pulseProgress = 0;
    onResumeAutoSync?.();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let cellSize = 9.2;
    let cols = 54;
    let rows = 66;

    let zBuf = new Float32Array(1);
    let lumBuf = new Float32Array(1);
    let kindBuf = new Uint8Array(1);

    let lastW = 0;
    let lastH = 0;
    let resizeRaf = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const nextW = Math.round(rect.width);
      const nextH = Math.round(rect.height);
      if (nextW === 0 || nextH === 0) return;
      if (nextW === lastW && nextH === lastH) return;

      lastW = nextW;
      lastH = nextH;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = nextW;
      height = nextH;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Fine computational grid so real CAD geometry reads with museum clarity
      cellSize = width < 380 ? 8 : width > 560 ? 9.5 : 8.8;
      cols = Math.max(26, Math.floor(width / cellSize));
      rows = Math.max(26, Math.floor(height / cellSize));
      const total = cols * rows;
      zBuf = new Float32Array(total);
      lumBuf = new Float32Array(total);
      kindBuf = new Uint8Array(total);
    };

    resize();
    const ro = new ResizeObserver(() => {
      window.cancelAnimationFrame(resizeRaf);
      resizeRaf = window.requestAnimationFrame(resize);
    });
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        stateRef.current.inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.04 }
    );
    io.observe(container);

    const isDark = theme === "dark";
    const inkRgb = isDark ? "242, 239, 233" : "18, 18, 17";
    const mutedRgb = isDark ? "135, 131, 122" : "114, 111, 103";
    const signalRgb = isDark ? "234, 92, 54" : "217, 70, 31";
    const signalHex = isDark ? "#EA5C36" : "#D9461F";

    const project = (p: Vec3, scale: number, cx: number, cy: number) => {
      const fov = 4.2;
      const depth = fov / (fov - p.z * 0.65);
      return {
        x: cx + p.x * scale * depth,
        y: cy - p.y * scale * depth,
        depth,
        z: p.z,
      };
    };

    const render = () => {
      const s = stateRef.current;
      const mb = morphBufRef.current;
      const clouds = cloudsRef.current;

      if (s.inView || s.frameCount === 0) {
        if (!reducedMotion) {
          s.time += 0.012;
          if (s.pulseProgress < 1.5) {
            s.pulseProgress += 0.028;
          }
          if (s.morphProgress < 1) {
            s.morphProgress = Math.min(1, s.morphProgress + 0.022);
          }

          const targetPinch = s.isPressing && s.targetId === "hand" ? 1 : 0;
          s.pinchAmount += (targetPinch - s.pinchAmount) * 0.14;

          if (!s.isDragging) {
            s.userDragYawOffset += s.velYaw;
            s.userDragPitchOffset += s.velPitch;
            s.velYaw *= 0.92;
            s.velPitch *= 0.92;

            const idleSwayYaw = s.hasUserDragged ? 0 : Math.sin(s.time * 0.52) * 0.36;
            const idleSwayPitch = s.hasUserDragged ? 0 : Math.cos(s.time * 0.4) * 0.05;
            const hoverYawOffset = s.isHovering ? s.pointerX * 0.34 : 0;
            const hoverPitchOffset = s.isHovering ? -s.pointerY * 0.24 : 0;

            const desiredYaw =
              s.baseYaw + s.userDragYawOffset + idleSwayYaw + hoverYawOffset;
            const desiredPitch = Math.max(
              -1.15,
              Math.min(
                1.15,
                s.basePitch + s.userDragPitchOffset + idleSwayPitch + hoverPitchOffset
              )
            );

            s.yaw += (desiredYaw - s.yaw) * 0.075;
            s.pitch += (desiredPitch - s.pitch) * 0.075;
          } else {
            const desiredYaw = s.baseYaw + s.userDragYawOffset;
            const desiredPitch = Math.max(
              -1.15,
              Math.min(1.15, s.basePitch + s.userDragPitchOffset)
            );
            s.pitch += (desiredPitch - s.pitch) * 0.28;
            s.yaw += (desiredYaw - s.yaw) * 0.28;
          }
        } else {
          s.morphProgress = 1;
        }

        ctx.clearRect(0, 0, width, height);

        const offsetX = (width - cols * cellSize) * 0.5;
        const offsetY = (height - rows * cellSize) * 0.5;
        const cx = width * 0.5;
        const cy = height * 0.51;
        const scale = Math.min(width, height) * 0.43;
        const maxRadius = Math.hypot(width * 0.5, height * 0.5);

        zBuf.fill(-999);
        lumBuf.fill(0);
        kindBuf.fill(0);

        // Subtle HRI Gaze Tracking angles for Humanoid head (part === 7)
        const gazeYaw =
          s.targetId === "optimus"
            ? Math.max(-0.34, Math.min(0.34, s.globalPointerX * 0.28))
            : 0;
        const gazePitch =
          s.targetId === "optimus"
            ? Math.max(-0.2, Math.min(0.2, s.globalPointerY * 0.16))
            : 0;

        // 1. Rasterize Real CAD Point Cloud into Computational Cell Z-Buffer
        const targetCloud = clouds?.[s.targetId];
        if (targetCloud && mb.initialized) {
          const N = targetCloud.count;
          const tPos = targetCloud.pos;
          const tNorm = targetCloud.norm;
          const tKind = targetCloud.kind;
          const tPart = targetCloud.part;
          const mp = s.morphProgress;

          for (let i = 0; i < N; i++) {
            const o = i * 3;
            let lx: number;
            let ly: number;
            let lz: number;
            let lnx: number;
            let lny: number;
            let lnz: number;

            if (mp < 0.999) {
              const phase = (i / N) * 0.28;
              const rawT = Math.max(0, Math.min(1, mp * 1.28 - phase));
              const e =
                rawT < 0.5
                  ? 4 * rawT * rawT * rawT
                  : 1 - Math.pow(-2 * rawT + 2, 3) / 2;

              const bx = mb.startPos[o] + (tPos[o] - mb.startPos[o]) * e;
              const by = mb.startPos[o + 1] + (tPos[o + 1] - mb.startPos[o + 1]) * e;
              const bz = mb.startPos[o + 2] + (tPos[o + 2] - mb.startPos[o + 2]) * e;

              // Graceful mid-flight radial aperture swirl
              const arc = Math.sin(e * Math.PI);
              const swirlAng = arc * 0.42;
              const cs = Math.cos(swirlAng);
              const sn = Math.sin(swirlAng);
              const bloom = 1 + arc * 0.15;
              lx = (bx * cs + bz * sn) * bloom;
              ly = by * (1 + arc * 0.05);
              lz = (-bx * sn + bz * cs) * bloom;

              lnx = mb.startNorm[o] + (tNorm[o] - mb.startNorm[o]) * e;
              lny = mb.startNorm[o + 1] + (tNorm[o + 1] - mb.startNorm[o + 1]) * e;
              lnz = mb.startNorm[o + 2] + (tNorm[o + 2] - mb.startNorm[o + 2]) * e;
              const nLen = Math.hypot(lnx, lny, lnz) || 1;
              lnx /= nLen;
              lny /= nLen;
              lnz /= nLen;

              mb.currPos[o] = lx;
              mb.currPos[o + 1] = ly;
              mb.currPos[o + 2] = lz;
              mb.currNorm[o] = lnx;
              mb.currNorm[o + 1] = lny;
              mb.currNorm[o + 2] = lnz;
            } else {
              lx = tPos[o];
              ly = tPos[o + 1];
              lz = tPos[o + 2];
              lnx = tNorm[o];
              lny = tNorm[o + 1];
              lnz = tNorm[o + 2];

              mb.currPos[o] = lx;
              mb.currPos[o + 1] = ly;
              mb.currPos[o + 2] = lz;
              mb.currNorm[o] = lnx;
              mb.currNorm[o + 1] = lny;
              mb.currNorm[o + 2] = lnz;
            }

            // Sculpture-specific alive micro-kinematics
            const partId = tPart[i];
            if (!reducedMotion && mp > 0.65) {
              const settle = (mp - 0.65) / 0.35;

              if (s.targetId === "hand" && partId >= 1 && partId <= 5) {
                const fingerWave = Math.sin(s.time * 1.45 + partId * 0.62) * 0.035;
                const pinchCurl =
                  partId === 1 || partId === 2 ? s.pinchAmount * 0.14 : s.pinchAmount * 0.03;
                const bend = (fingerWave + pinchCurl) * settle;
                const hAbove = Math.max(0, ly + (partId === 1 ? 0.3 : -0.05));
                lz += hAbove * bend * 1.45;
              } else if (s.targetId === "optimus" && partId === 7) {
                // Humanoid head subtly turns toward cursor around upper-body neck pivot (y = 0.24)
                const rel: Vec3 = { x: lx, y: ly - 0.24, z: lz };
                const gRot = rotatePoint(rel, gazePitch * settle, gazeYaw * settle, 0);
                lx = gRot.x;
                ly = gRot.y + 0.24;
                lz = gRot.z;
                const gn = rotatePoint(
                  { x: lnx, y: lny, z: lnz },
                  gazePitch * settle,
                  gazeYaw * settle,
                  0
                );
                lnx = gn.x;
                lny = gn.y;
                lnz = gn.z;
              }
            }

            const rot = rotatePoint({ x: lx, y: ly, z: lz }, s.pitch, s.yaw, 0);
            const pt = project(rot, scale, cx, cy);

            const col = Math.floor((pt.x - offsetX) / cellSize);
            const row = Math.floor((pt.y - offsetY) / cellSize);

            if (col >= 0 && col < cols && row >= 0 && row < rows) {
              const idx = row * cols + col;
              if (rot.z > zBuf[idx]) {
                const rotN = rotatePoint({ x: lnx, y: lny, z: lnz }, s.pitch, s.yaw, 0);
                const diffuse = Math.max(
                  0,
                  rotN.x * LIGHT_DIR.x + rotN.y * LIGHT_DIR.y + rotN.z * LIGHT_DIR.z
                );
                const rim = Math.pow(1 - Math.abs(rotN.z), 2) * 0.42;
                const depthWeight = Math.max(0.38, Math.min(1, (rot.z + 1.15) / 1.9));
                const lum = Math.min(1, (0.3 + diffuse * 0.78 + rim) * depthWeight);

                zBuf[idx] = rot.z;
                lumBuf[idx] = lum;
                kindBuf[idx] = tKind[i];
              }
            }
          }
        }

        // 2. Subtle Architectural Reticle Circle & Cardinal Calibration Ticks
        ctx.save();
        const reticleR = scale * 1.15;
        ctx.strokeStyle = `rgba(${mutedRgb}, 0.12)`;
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 6]);
        ctx.beginPath();
        ctx.arc(cx, cy, reticleR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        for (let i = 0; i < 24; i++) {
          const ang = (i / 24) * Math.PI * 2;
          const isMajor = i % 6 === 0;
          const rIn = reticleR - (isMajor ? 7 : 3);
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
          ctx.lineTo(cx + Math.cos(ang) * reticleR, cy + Math.sin(ang) * reticleR);
          ctx.strokeStyle = isMajor
            ? `rgba(${inkRgb}, 0.25)`
            : `rgba(${mutedRgb}, 0.12)`;
          ctx.stroke();
        }
        ctx.restore();

        // 3. Computational Cell Rendering Pass (HYBRID / ASCII / DOT)
        const mode = s.mode;
        const pulseRadius = s.pulseProgress * maxRadius * 1.15;
        const pulseBand = cellSize * 4.2;
        const isPulsing = s.pulseProgress < 1.35;

        const fontPx = Math.max(8, Math.round(cellSize * 0.94));
        ctx.font = `400 ${fontPx}px "Departure Mono", monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        for (let r = 0; r < rows; r++) {
          const py = offsetY + (r + 0.5) * cellSize;
          for (let c = 0; c < cols; c++) {
            const px = offsetX + (c + 0.5) * cellSize;
            const idx = r * cols + c;
            const kind = kindBuf[idx];

            let pulseBoost = 0;
            if (isPulsing) {
              const distFromCenter = Math.hypot(px - cx, py - cy);
              const delta = Math.abs(distFromCenter - pulseRadius);
              if (delta < pulseBand) {
                pulseBoost = (1 - delta / pulseBand) * (1 - s.pulseProgress / 1.35);
              }
            }

            let pointerBoost = 0;
            if (s.isHovering) {
              const distPtr = Math.hypot(px - s.pointerPxX, py - s.pointerPxY);
              if (distPtr < 84) {
                pointerBoost = (1 - distPtr / 84) * 0.72;
              }
            }

            if (kind === 0) {
              if (mode === "ascii") {
                const isMajorGrid = c % 6 === 0 && r % 6 === 0;
                const isSubGrid = c % 2 === 0 && r % 2 === 0;
                if (pulseBoost > 0.28) {
                  ctx.fillStyle = `rgba(${signalRgb}, ${(pulseBoost * 0.5).toFixed(3)})`;
                  ctx.fillText("░", px, py);
                } else if (isMajorGrid) {
                  ctx.fillStyle = `rgba(${mutedRgb}, ${(0.24 + pointerBoost * 0.36).toFixed(3)})`;
                  ctx.fillText("+", px, py);
                } else if (isSubGrid) {
                  ctx.fillStyle = `rgba(${mutedRgb}, ${(0.07 + pointerBoost * 0.24).toFixed(3)})`;
                  ctx.fillText("·", px, py);
                }
              } else {
                const baseAlpha = mode === "dot" ? 0.12 : 0.095;
                const energy = Math.min(1, pointerBoost + pulseBoost * 1.1);
                const dotRadius =
                  (mode === "dot" ? 0.85 : 0.7) + energy * (mode === "dot" ? 1.45 : 1.0);
                if (pulseBoost > 0.34) {
                  ctx.fillStyle = `rgba(${signalRgb}, ${(0.2 + pulseBoost * 0.55).toFixed(3)})`;
                } else {
                  ctx.fillStyle = `rgba(${mutedRgb}, ${(baseAlpha + energy * 0.34).toFixed(3)})`;
                }
                ctx.beginPath();
                ctx.arc(px, py, dotRadius, 0, Math.PI * 2);
                ctx.fill();
              }
              continue;
            }

            const lum = Math.min(1, lumBuf[idx] + pulseBoost * 0.32 + pointerBoost * 0.16);

            if (mode === "dot") {
              const qLevels = 6;
              const qLum = Math.max(1, Math.round(lum * qLevels)) / qLevels;
              const maxDotR = cellSize * 0.44;
              const dotR = 1.15 + qLum * (maxDotR - 1.15);
              ctx.fillStyle =
                kind === 2
                  ? `rgba(${signalRgb}, ${(0.58 + qLum * 0.42).toFixed(3)})`
                  : `rgba(${inkRgb}, ${(0.28 + qLum * 0.72).toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(px, py, dotR, 0, Math.PI * 2);
              ctx.fill();
            } else if (mode === "ascii") {
              if (kind === 2) {
                const ci = Math.min(
                  ASCII_ACCENT_RAMP.length - 1,
                  Math.max(0, Math.floor(lum * ASCII_ACCENT_RAMP.length))
                );
                ctx.fillStyle = `rgba(${signalRgb}, ${(0.62 + lum * 0.38).toFixed(3)})`;
                ctx.fillText(ASCII_ACCENT_RAMP[ci], px, py);
              } else {
                const ci = Math.min(
                  ASCII_SURFACE_RAMP.length - 1,
                  Math.max(0, Math.floor(lum * ASCII_SURFACE_RAMP.length))
                );
                ctx.fillStyle = `rgba(${inkRgb}, ${(0.44 + lum * 0.56).toFixed(3)})`;
                ctx.fillText(ASCII_SURFACE_RAMP[ci], px, py);
              }
            } else {
              // HYBRID (Signature Default): Bright ASCII Luminance Surface × Crisp Vermilion Dot Sensors
              if (kind === 2) {
                const dotR = 1.55 + lum * (cellSize * 0.27);
                ctx.fillStyle = `rgba(${signalRgb}, ${(0.7 + lum * 0.3).toFixed(3)})`;
                ctx.beginPath();
                ctx.arc(px, py, dotR, 0, Math.PI * 2);
                ctx.fill();
              } else {
                const ci = Math.min(
                  ASCII_SURFACE_RAMP.length - 1,
                  Math.max(0, Math.floor(lum * ASCII_SURFACE_RAMP.length))
                );
                ctx.fillStyle = `rgba(${inkRgb}, ${(0.44 + lum * 0.56).toFixed(3)})`;
                ctx.fillText(ASCII_SURFACE_RAMP[ci], px, py);
              }
            }
          }
        }

        // 4. Minimal Calibrated 3D Origin Datum Gizmo (bottom-left)
        const gizmoX = 32;
        const gizmoY = height - 30;
        const gizmoR = 15;
        const gizmoAxes: { v: Vec3; label: string; accent?: boolean }[] = [
          { v: { x: 1, y: 0, z: 0 }, label: "X" },
          { v: { x: 0, y: 1, z: 0 }, label: "Y" },
          { v: { x: 0, y: 0, z: 1 }, label: "Z", accent: true },
        ];
        ctx.save();
        ctx.font = '400 8.5px "Departure Mono", monospace';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        gizmoAxes.forEach(({ v, label, accent }) => {
          const r = rotatePoint(v, s.pitch, s.yaw, 0);
          const gx = gizmoX + r.x * gizmoR;
          const gy = gizmoY - r.y * gizmoR;
          ctx.strokeStyle = accent ? signalHex : `rgba(${mutedRgb}, 0.48)`;
          ctx.lineWidth = accent ? 1.15 : 0.85;
          ctx.beginPath();
          ctx.moveTo(gizmoX, gizmoY);
          ctx.lineTo(gx, gy);
          ctx.stroke();

          ctx.fillStyle = accent ? signalHex : `rgba(${mutedRgb}, 0.7)`;
          ctx.fillText(
            label,
            gizmoX + r.x * (gizmoR + 7),
            gizmoY - r.y * (gizmoR + 7)
          );
        });
        ctx.restore();

        s.frameCount++;
        if (s.frameCount % 12 === 0 || s.frameCount === 1) {
          const pitchDeg = Math.round(((s.pitch * 180) / Math.PI) % 360);
          const yawDeg = Math.round(((s.yaw * 180) / Math.PI) % 360);
          setTelemetry((prev) =>
            prev.pitch === pitchDeg &&
            prev.yaw === yawDeg &&
            prev.dragging === s.isDragging
              ? prev
              : { pitch: pitchDeg, yaw: yawDeg, dragging: s.isDragging }
          );
        }
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.cancelAnimationFrame(resizeRaf);
      ro.disconnect();
      io.disconnect();
    };
  }, [theme]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const s = stateRef.current;

    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    s.pointerPxX = px;
    s.pointerPxY = py;
    s.pointerX = (px / rect.width - 0.5) * 2;
    s.pointerY = (py / rect.height - 0.5) * 2;

    if (s.isDragging) {
      const dx = e.clientX - s.lastX;
      const dy = e.clientY - s.lastY;
      s.userDragYawOffset += dx * 0.0095;
      s.userDragPitchOffset = Math.max(
        -1.15,
        Math.min(1.15, s.userDragPitchOffset + dy * 0.0095)
      );
      s.velYaw = dx * 0.0022;
      s.velPitch = dy * 0.0022;
      s.lastX = e.clientX;
      s.lastY = e.clientY;
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    s.isDragging = true;
    s.isPressing = true;
    s.hasUserDragged = true;
    s.lastX = e.clientX;
    s.lastY = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
    setTelemetry((prev) => ({ ...prev, dragging: true }));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    s.isDragging = false;
    s.isPressing = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setTelemetry((prev) => ({ ...prev, dragging: false }));
  };

  const modeOptions: { id: ComputationalRenderMode; label: string }[] = [
    { id: "hybrid", label: labels.modeHybrid },
    { id: "ascii", label: labels.modeAscii },
    { id: "dot", label: labels.modeDot },
  ];

  const sculptureMeta: Record<
    MorphSculptureId,
    { index: string; figTitle: string; shortLabel: string }
  > =
    lang === "zh"
      ? {
          hand: { index: "01", figTitle: "FIG. 01 // 灵巧机械手", shortLabel: "灵巧手" },
          xr: { index: "02", figTitle: "FIG. 02 // APPLE VISION PRO", shortLabel: "VISION PRO" },
          optimus: { index: "03", figTitle: "FIG. 03 // 人形机器人", shortLabel: "机器人" },
        }
      : {
          hand: { index: "01", figTitle: "FIG. 01 // DEXTEROUS HAND", shortLabel: "HAND" },
          xr: { index: "02", figTitle: "FIG. 02 // APPLE VISION PRO", shortLabel: "VISION PRO" },
          optimus: { index: "03", figTitle: "FIG. 03 // HUMANOID ROBOT", shortLabel: "HUMANOID" },
        };

  const currentMeta = sculptureMeta[sculpture];

  return (
    <div
      className={`flex flex-col h-full bg-surface-1/40 border border-rule ${className}`}
    >
      {/* Top Engineering Header + Computational Mode Switcher */}
      <div className="px-3.5 py-2 border-b border-rule bg-surface-1/80 flex items-center justify-between gap-2 text-[10px] font-mono-spec">
        <div className="flex items-center gap-2 text-ink-2 min-w-0">
          <span className="h-1.5 w-1.5 bg-signal shrink-0" aria-hidden="true" />
          <span className="truncate uppercase tracking-[0.08em] text-ink-1">
            {currentMeta.figTitle}
          </span>
        </div>

        <div
          className="flex items-center border border-rule bg-surface-0 shrink-0"
          role="tablist"
          aria-label="Computational graphics render mode"
        >
          {modeOptions.map((opt) => {
            const active = activeMode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(opt.id)}
                className={`px-2 py-0.5 text-[9.5px] font-mono-spec uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                  active
                    ? "bg-ink-0 text-surface-0"
                    : "text-ink-2 hover:text-ink-0"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive 60fps Morphing ASCII × Dot Matrix Canvas Stage */}
      <div
        ref={containerRef}
        onPointerEnter={() => {
          stateRef.current.isHovering = true;
        }}
        onPointerLeave={() => {
          stateRef.current.isHovering = false;
          stateRef.current.isDragging = false;
          stateRef.current.isPressing = false;
          stateRef.current.pointerPxX = -999;
          stateRef.current.pointerPxY = -999;
        }}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onDoubleClick={handleReset}
        role="img"
        aria-label={`Interactive 3D morphing computational CAD model currently showing ${currentMeta.figTitle}. Drag to orbit 360 degrees.`}
        className="relative flex-1 min-w-0 min-h-[300px] sm:min-h-[360px] lg:min-h-[430px] w-full select-none touch-none overflow-hidden cursor-grab active:cursor-grabbing"
      >
        <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full" />

        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 left-2.5 text-[10px] font-mono-spec text-ink-3"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 right-2.5 text-[10px] font-mono-spec text-ink-3"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 right-2.5 text-[10px] font-mono-spec text-ink-3"
        >
          +
        </span>
      </div>

      {/* Bottom Morph Form Selector & Calibrated Telemetry Rail */}
      <div className="px-3.5 py-2 border-t border-rule bg-surface-1/80 flex items-center justify-between gap-2 text-[10px] font-mono-spec text-ink-2">
        <div
          className="flex items-center gap-2.5 sm:gap-3 min-w-0"
          role="tablist"
          aria-label="Morph 3D CAD model selection"
        >
          {SCULPTURE_ORDER.map((id) => {
            const meta = sculptureMeta[id];
            const active = sculpture === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectSculpture?.(id)}
                className={`inline-flex items-center gap-1 uppercase tracking-[0.05em] transition-colors cursor-pointer shrink-0 ${
                  active ? "text-ink-0" : "text-ink-3 hover:text-ink-1"
                }`}
              >
                <span className={active ? "text-signal" : "text-ink-3"}>
                  {meta.index}
                </span>
                <span>{meta.shortLabel}</span>
              </button>
            );
          })}

          {!isAutoSync && onResumeAutoSync && (
            <button
              type="button"
              onClick={onResumeAutoSync}
              className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[9px] uppercase tracking-[0.08em] border border-rule text-ink-3 hover:border-signal hover:text-signal transition-colors cursor-pointer shrink-0"
              title="Resume role-synchronized auto morphing"
            >
              SYNC
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <span className="hidden xl:inline tabular-nums text-ink-3">
            θ <span className="text-ink-1">{telemetry.pitch >= 0 ? `+${telemetry.pitch}` : telemetry.pitch}°</span>{" "}
            φ <span className="text-ink-1">{telemetry.yaw >= 0 ? `+${telemetry.yaw}` : telemetry.yaw}°</span>
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleReset();
            }}
            aria-label="Reset orientation and resume auto morph"
            title={labels.reset}
            className="inline-flex h-5 w-5 items-center justify-center text-ink-2 hover:text-signal border border-rule hover:border-signal transition-colors cursor-pointer"
          >
            <RotateCcw className="h-2.5 w-2.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
