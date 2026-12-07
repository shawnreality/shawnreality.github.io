import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { useTheme } from "./theme-provider";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

function rotatePoint(p: Vec3, pitch: number, yaw: number, roll: number): Vec3 {
  // Yaw around Y
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const x1 = p.x * cy + p.z * sy;
  const z1 = -p.x * sy + p.z * cy;
  const y1 = p.y;

  // Pitch around X
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  const y2 = y1 * cp - z1 * sp;
  const z2 = y1 * sp + z1 * cp;
  const x2 = x1;

  // Roll around Z
  const cr = Math.cos(roll);
  const sr = Math.sin(roll);
  return {
    x: x2 * cr - y2 * sr,
    y: x2 * sr + y2 * cr,
    z: z2,
  };
}

export default function SpatialFieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { theme } = useTheme();

  const [telemetry, setTelemetry] = useState({ pitch: 18, yaw: -24, dragging: false });

  // Physics state kept in ref for 60fps zero-re-render animation loop
  const stateRef = useRef({
    pitch: 0.32,
    yaw: -0.42,
    targetPitch: 0.32,
    targetYaw: -0.42,
    velPitch: 0,
    velYaw: 0,
    pointerX: 0,
    pointerY: 0,
    isHovering: false,
    isDragging: false,
    lastX: 0,
    lastY: 0,
    time: 0,
    inView: true,
    frameCount: 0,
  });

  const handleReset = () => {
    const s = stateRef.current;
    s.targetPitch = 0.32;
    s.targetYaw = -0.42;
    s.velPitch = 0;
    s.velYaw = 0;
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

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        stateRef.current.inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const isDark = theme === "dark";
    const inkRgb = isDark ? "242, 239, 233" : "20, 20, 19";
    const mutedRgb = isDark ? "155, 151, 142" : "92, 88, 80";
    const signalHex = isDark ? "#EA5C36" : "#D9461F";

    const project = (p: Vec3, scale: number, cx: number, cy: number) => {
      const fov = 4.2;
      const depth = fov / (fov - p.z * 0.65);
      return {
        x: cx + p.x * scale * depth,
        y: cy + p.y * scale * depth,
        depth,
        z: p.z,
      };
    };

    const drawRing = (
      radius: number,
      segments: number,
      ringPitch: number,
      ringYaw: number,
      ringRoll: number,
      globalPitch: number,
      globalYaw: number,
      scale: number,
      cx: number,
      cy: number,
      baseAlpha: number,
      dashed = false,
      lineWidth = 1
    ) => {
      ctx.save();
      if (dashed) ctx.setLineDash([3, 5]);
      ctx.lineWidth = lineWidth;

      let prev: ReturnType<typeof project> | null = null;
      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        const local: Vec3 = {
          x: Math.cos(theta) * radius,
          y: Math.sin(theta) * radius,
          z: 0,
        };
        const r1 = rotatePoint(local, ringPitch, ringYaw, ringRoll);
        const r2 = rotatePoint(r1, globalPitch, globalYaw, 0);
        const pt = project(r2, scale, cx, cy);

        if (prev) {
          const depthAlpha = Math.max(0.12, Math.min(1, (pt.z + 1.35) / 2.2));
          ctx.strokeStyle = `rgba(${inkRgb}, ${(baseAlpha * depthAlpha).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(pt.x, pt.y);
          ctx.stroke();
        }
        prev = pt;
      }
      ctx.restore();
    };

    const render = () => {
      const s = stateRef.current;

      if (s.inView || s.frameCount === 0) {
        if (!reducedMotion) {
          s.time += 0.0085;
          if (!s.isDragging) {
            // Subtle autonomous spatial drift + cursor intent attraction
            const hoverYawOffset = s.isHovering ? s.pointerX * 0.42 : 0;
            const hoverPitchOffset = s.isHovering ? -s.pointerY * 0.34 : 0;

            s.targetYaw += s.velYaw;
            s.targetPitch += s.velPitch;
            s.velYaw *= 0.94;
            s.velPitch *= 0.94;

            // Gentle idle breathing orbit when not hovered
            if (!s.isHovering) {
              s.targetYaw += 0.0022;
            }

            // Clamp pitch gracefully
            s.targetPitch = Math.max(-1.15, Math.min(1.15, s.targetPitch));

            const desiredYaw = s.targetYaw + hoverYawOffset;
            const desiredPitch = s.targetPitch + hoverPitchOffset;

            s.yaw += (desiredYaw - s.yaw) * 0.075;
            s.pitch += (desiredPitch - s.pitch) * 0.075;
          } else {
            s.pitch += (s.targetPitch - s.pitch) * 0.25;
            s.yaw += (s.targetYaw - s.yaw) * 0.25;
          }
        }

        ctx.clearRect(0, 0, width, height);

        const cx = width * 0.5;
        const cy = height * 0.5;
        const scale = Math.min(width, height) * 0.34;

        // 1. Subtle architectural reference reticle (2D instrument plane)
        ctx.save();
        ctx.strokeStyle = `rgba(${mutedRgb}, 0.14)`;
        ctx.lineWidth = 1;
        const outerR = scale * 1.18;
        ctx.beginPath();
        ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
        ctx.stroke();

        // Cardinal calibration ticks around outer reticle
        for (let i = 0; i < 36; i++) {
          const angle = (i / 36) * Math.PI * 2;
          const isMajor = i % 9 === 0;
          const rIn = outerR - (isMajor ? 9 : 4);
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(angle) * rIn, cy + Math.sin(angle) * rIn);
          ctx.lineTo(cx + Math.cos(angle) * outerR, cy + Math.sin(angle) * outerR);
          ctx.strokeStyle = isMajor
            ? `rgba(${inkRgb}, 0.28)`
            : `rgba(${mutedRgb}, 0.15)`;
          ctx.stroke();
        }
        ctx.restore();

        // 2. Parametric Harmonic Toroidal Manifold (18 sculptural longitude ribbons)
        const R = 0.64;
        const r = 0.24;
        const ribbons = 20;
        const steps = 40;

        for (let i = 0; i < ribbons; i++) {
          const u = (i / ribbons) * Math.PI * 2 + s.time * 0.35;
          let prev: ReturnType<typeof project> | null = null;

          for (let j = 0; j <= steps; j++) {
            const v = (j / steps) * Math.PI * 2;
            // Subtle breathing harmonic modulation representing physical/spatial intent
            const wave = Math.sin(v * 2 + s.time * 1.4 + u) * 0.032;
            const rr = r + wave;
            const local: Vec3 = {
              x: (R + rr * Math.cos(v)) * Math.cos(u),
              y: rr * Math.sin(v),
              z: (R + rr * Math.cos(v)) * Math.sin(u),
            };
            const rot = rotatePoint(local, s.pitch, s.yaw, 0.18);
            const pt = project(rot, scale, cx, cy);

            if (prev) {
              const depthFactor = Math.max(0.06, Math.min(1, (pt.z + 1.1) / 2.1));
              const isAccentRibbon = i === 0 || i === 10;
              ctx.strokeStyle = isAccentRibbon
                ? isDark
                  ? `rgba(234, 92, 54, ${(0.55 * depthFactor).toFixed(3)})`
                  : `rgba(217, 70, 31, ${(0.55 * depthFactor).toFixed(3)})`
                : `rgba(${inkRgb}, ${(0.22 * depthFactor).toFixed(3)})`;
              ctx.lineWidth = isAccentRibbon ? 1.35 : 0.85;
              ctx.beginPath();
              ctx.moveTo(prev.x, prev.y);
              ctx.lineTo(pt.x, pt.y);
              ctx.stroke();
            }
            prev = pt;
          }
        }

        // 3. Three Articulated 3-DOF Kinematic Gimbal Rings
        drawRing(
          1.02,
          72,
          Math.PI * 0.5,
          0,
          0,
          s.pitch,
          s.yaw,
          scale,
          cx,
          cy,
          0.38,
          false,
          1.1
        );
        drawRing(
          0.92,
          72,
          Math.PI * 0.15 + Math.sin(s.time * 0.6) * 0.12,
          s.time * 0.25,
          0,
          s.pitch,
          s.yaw,
          scale,
          cx,
          cy,
          0.26,
          true,
          1
        );
        drawRing(
          0.42,
          48,
          -Math.PI * 0.35,
          -s.time * 0.4,
          0,
          s.pitch,
          s.yaw,
          scale,
          cx,
          cy,
          0.34,
          false,
          1
        );

        // 4. Calibrated 3D Coordinate Axis Vector + End-Effector Nodes
        const axes: { v: Vec3; label: string; accent?: boolean }[] = [
          { v: { x: 1.06, y: 0, z: 0 }, label: "X" },
          { v: { x: 0, y: -1.06, z: 0 }, label: "Y" },
          { v: { x: 0, y: 0, z: 1.06 }, label: "Z", accent: true },
        ];

        const origin = project(rotatePoint({ x: 0, y: 0, z: 0 }, s.pitch, s.yaw, 0), scale, cx, cy);

        axes.forEach(({ v, label, accent }) => {
          const rot = rotatePoint(v, s.pitch, s.yaw, 0);
          const pt = project(rot, scale, cx, cy);
          const alpha = Math.max(0.25, Math.min(0.85, (pt.z + 1.2) / 2.2));

          ctx.save();
          ctx.strokeStyle = accent
            ? isDark
              ? `rgba(234, 92, 54, ${(alpha * 0.7).toFixed(3)})`
              : `rgba(217, 70, 31, ${(alpha * 0.7).toFixed(3)})`
            : `rgba(${inkRgb}, ${(alpha * 0.28).toFixed(3)})`;
          ctx.lineWidth = accent ? 1.2 : 0.9;
          ctx.beginPath();
          ctx.moveTo(origin.x, origin.y);
          ctx.lineTo(pt.x, pt.y);
          ctx.stroke();

          // End-effector node
          ctx.fillStyle = accent ? signalHex : `rgba(${inkRgb}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, accent ? 3.5 : 2.3, 0, Math.PI * 2);
          ctx.fill();

          // Subtle axis label
          ctx.font = '500 10px "JetBrains Mono", monospace';
          ctx.fillStyle = accent
            ? signalHex
            : `rgba(${mutedRgb}, ${Math.max(0.45, alpha).toFixed(3)})`;
          ctx.fillText(label, pt.x + 7, pt.y + 3);
          ctx.restore();
        });

        // 5. Focal Origin Calibration Core
        ctx.save();
        ctx.fillStyle = signalHex;
        ctx.beginPath();
        ctx.arc(origin.x, origin.y, 4.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = signalHex;
        ctx.globalAlpha = 0.35;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(origin.x, origin.y, 11 + Math.sin(s.time * 2.2) * 1.6, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Update telemetry label smoothly every ~10 frames
        s.frameCount++;
        if (s.frameCount % 10 === 0) {
          const pitchDeg = Math.round(((s.pitch * 180) / Math.PI) % 360);
          const yawDeg = Math.round(((s.yaw * 180) / Math.PI) % 360);
          setTelemetry((prev) =>
            prev.pitch === pitchDeg && prev.yaw === yawDeg && prev.dragging === s.isDragging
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
      ro.disconnect();
      io.disconnect();
    };
  }, [theme]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const s = stateRef.current;

    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    s.pointerX = nx;
    s.pointerY = ny;

    if (s.isDragging) {
      const dx = e.clientX - s.lastX;
      const dy = e.clientY - s.lastY;
      s.targetYaw += dx * 0.0095;
      s.targetPitch = Math.max(-1.2, Math.min(1.2, s.targetPitch + dy * 0.0095));
      s.velYaw = dx * 0.0022;
      s.velPitch = dy * 0.0022;
      s.lastX = e.clientX;
      s.lastY = e.clientY;
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    s.isDragging = true;
    s.lastX = e.clientX;
    s.lastY = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
    setTelemetry((prev) => ({ ...prev, dragging: true }));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    s.isDragging = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setTelemetry((prev) => ({ ...prev, dragging: false }));
  };

  return (
    <div
      ref={containerRef}
      onPointerEnter={() => {
        stateRef.current.isHovering = true;
      }}
      onPointerLeave={() => {
        stateRef.current.isHovering = false;
        stateRef.current.isDragging = false;
      }}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onDoubleClick={handleReset}
      role="img"
      aria-label="Interactive 3D kinematic spatial instrument. Move pointer or drag to manipulate orientation."
      className="instrument-frame relative w-full aspect-[4/3] sm:aspect-[16/11] lg:aspect-[5/4] select-none touch-none overflow-hidden cursor-grab active:cursor-grabbing"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />

      {/* Top Instrument Specification Strip */}
      <div className="pointer-events-none absolute top-3.5 left-4 right-4 flex items-center justify-between text-[10px] font-mono-spec uppercase tracking-[0.14em] text-ink-2">
        <span>FIG. 00 — SPATIAL INTENT FIELD</span>
        <span className="hidden sm:inline">3-DOF KINEMATIC MODEL</span>
      </div>

      {/* Bottom Calibrated Telemetry & Reset */}
      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] font-mono-spec uppercase tracking-[0.12em] text-ink-2">
        <div className="pointer-events-none flex items-center gap-3.5">
          <span>
            θ <strong className="text-ink-0 font-medium">{telemetry.pitch}°</strong>
          </span>
          <span>
            φ <strong className="text-ink-0 font-medium">{telemetry.yaw}°</strong>
          </span>
          <span className="hidden sm:inline text-ink-3">
            {telemetry.dragging ? "ORBITING" : "DRAG TO MANIPULATE"}
          </span>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleReset();
          }}
          aria-label="Reset spatial field orientation"
          className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono-spec uppercase tracking-[0.12em] text-ink-2 hover:text-signal border border-rule hover:border-rule-strong bg-surface-0/80 transition-colors cursor-pointer"
        >
          <RotateCcw className="h-2.5 w-2.5" />
          Reset
        </button>
      </div>
    </div>
  );
}
