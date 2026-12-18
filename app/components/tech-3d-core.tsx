"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

interface Point3D {
  x: number;
  y: number;
  z: number;
}

export function Tech3DCore() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    const dpr = window.devicePixelRatio || 1;
    const size = 280;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    // Golden ratio icosahedron vertices + inner core nodes
    const t = (1 + Math.sqrt(5)) / 2;
    const rawVertices: Point3D[] = [
      [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
      [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
      [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
    ].map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return { x: x / len, y: y / len, z: z / len };
    });

    // Inner core octahedron
    const innerVertices: Point3D[] = [
      { x: 0.45, y: 0, z: 0 }, { x: -0.45, y: 0, z: 0 },
      { x: 0, y: 0.45, z: 0 }, { x: 0, y: -0.45, z: 0 },
      { x: 0, y: 0, z: 0.45 }, { x: 0, y: 0, z: -0.45 },
    ];

    const allPoints = [...rawVertices, ...innerVertices];

    let angleX = 0.4;
    let angleY = 0.6;
    let targetVelX = 0.004;
    let targetVelY = 0.007;
    let isDragging = false;
    let lastMouse = { x: 0, y: 0 };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastMouse = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastMouse.x;
      const dy = e.clientY - lastMouse.y;
      angleY += dx * 0.01;
      angleX += dy * 0.01;
      targetVelY = dx * 0.0015;
      targetVelX = dy * 0.0015;
      lastMouse = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const project = (p: Point3D) => {
      // Rotate Y
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.z * cosY + p.x * sinY;

      // Rotate X
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = z1 * cosX + p.y * sinX;

      const fov = 3.2;
      const scale = (fov / (fov + z2)) * 92;
      return {
        x: size / 2 + x1 * scale,
        y: size / 2 + y2 * scale,
        z: z2,
      };
    };

    const render = () => {
      ctx.clearRect(0, 0, size, size);

      if (!isDragging) {
        angleX += targetVelX;
        angleY += targetVelY;
        targetVelX += (0.0035 - targetVelX) * 0.03;
        targetVelY += (0.0065 - targetVelY) * 0.03;
      }

      const isDark = resolvedTheme === "dark";
      const projected = allPoints.map(project);

      // Draw edges between nearby vertices
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dist3D = Math.hypot(
            allPoints[i].x - allPoints[j].x,
            allPoints[i].y - allPoints[j].y,
            allPoints[i].z - allPoints[j].z
          );

          if (dist3D < 1.15) {
            const avgZ = (projected[i].z + projected[j].z) / 2;
            const alpha = Math.max(0.08, Math.min(0.45, (1.2 - avgZ) * 0.24));

            ctx.beginPath();
            ctx.moveTo(projected[i].x, projected[i].y);
            ctx.lineTo(projected[j].x, projected[j].y);
            ctx.strokeStyle = isDark
              ? `rgba(244, 244, 245, ${alpha})`
              : `rgba(24, 24, 27, ${alpha})`;
            ctx.lineWidth = dist3D < 0.7 ? 1.2 : 0.9;
            ctx.stroke();
          }
        }
      }

      // Draw vertex nodes
      projected.forEach((pt, idx) => {
        const isCore = idx >= rawVertices.length;
        const radius = isCore ? 2.8 : 2.2;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = isCore
          ? "#10b981" // subtle emerald AI core accent
          : isDark
          ? "#e4e4e7"
          : "#18181b";
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [resolvedTheme]);

  return (
    <div className="relative flex flex-col items-center justify-center select-none">
      <div className="relative rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white/60 dark:bg-zinc-900/40 backdrop-blur-xs p-2">
        <canvas
          ref={canvasRef}
          style={{ width: 280, height: 280 }}
          className="cursor-grab active:cursor-grabbing"
          title="Drag to rotate 3D core"
        />
        <div className="flex items-center justify-between px-2 pb-1 text-[10px] font-mono text-zinc-400 dark:text-zinc-500">
          <span>MESH // 18 NODES</span>
          <span>DRAG TO ROTATE</span>
        </div>
      </div>
    </div>
  );
}
