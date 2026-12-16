"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

interface HeroPixelDissolveProps {
  src: string;
  alt: string;
  width: number;
  height: number;
}

interface PixelTile {
  hx: number;
  hy: number;
  cx: number;
  cy: number;
  vx: number;
  vy: number;
  color: string;
  active: boolean;
}

const TILE_SIZE = 11;
const INTERACT_RADIUS = 88;
const BG_FILL = "#FAF6EE";

export function HeroPixelDissolve({
  src,
  alt,
  width,
  height,
}: HeroPixelDissolveProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduced || coarse) return;

    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let tiles: PixelTile[] = [];
    let cols = 0;
    let rows = 0;
    let cssW = 0;
    let cssH = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let running = false;
    let disposed = false;
    let lastPx = 0;
    let lastPy = 0;
    let hasLastPointer = false;

    const offscreen = document.createElement("canvas");
    const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
    if (!offCtx) return;

    const sourceImg = new window.Image();
    let imgReady = false;

    const buildGrid = () => {
      if (!imgReady || disposed) return;
      const rect = host.getBoundingClientRect();
      cssW = Math.floor(rect.width);
      cssH = Math.floor(rect.height);
      if (cssW <= 0 || cssH <= 0) return;

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(cssW * dpr);
      canvas.height = Math.floor(cssH * dpr);
      canvas.style.width = `${cssW}px`;
      canvas.style.height = `${cssH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      offscreen.width = cssW;
      offscreen.height = cssH;
      offCtx.clearRect(0, 0, cssW, cssH);
      offCtx.drawImage(sourceImg, 0, 0, cssW, cssH);

      const imgData = offCtx.getImageData(0, 0, cssW, cssH).data;
      cols = Math.ceil(cssW / TILE_SIZE);
      rows = Math.ceil(cssH / TILE_SIZE);
      tiles = new Array<PixelTile>(cols * rows);

      for (let r = 0; r < rows; r += 1) {
        const hy = r * TILE_SIZE;
        const sy = Math.min(cssH - 1, hy + Math.floor(TILE_SIZE / 2));
        for (let c = 0; c < cols; c += 1) {
          const hx = c * TILE_SIZE;
          const sx = Math.min(cssW - 1, hx + Math.floor(TILE_SIZE / 2));
          const pIdx = (sy * cssW + sx) * 4;
          const red = imgData[pIdx];
          const green = imgData[pIdx + 1];
          const blue = imgData[pIdx + 2];
          tiles[r * cols + c] = {
            hx,
            hy,
            cx: hx,
            cy: hy,
            vx: 0,
            vy: 0,
            color: `rgb(${red}, ${green}, ${blue})`,
            active: false,
          };
        }
      }
    };

    sourceImg.onload = () => {
      imgReady = true;
      buildGrid();
    };
    sourceImg.src = src;

    const ro = new ResizeObserver(() => {
      buildGrid();
    });
    ro.observe(host);

    const tick = () => {
      if (disposed) return;
      ctx.clearRect(0, 0, cssW, cssH);

      let anyActive = false;

      // Pass 1: Clear original slots for active displaced tiles
      ctx.fillStyle = BG_FILL;
      for (let i = 0; i < tiles.length; i += 1) {
        const t = tiles[i];
        if (!t.active) continue;

        t.vx = (t.vx + (t.hx - t.cx) * 0.14) * 0.8;
        t.vy = (t.vy + (t.hy - t.cy) * 0.14) * 0.8;
        t.cx += t.vx;
        t.cy += t.vy;

        const distHome = Math.abs(t.cx - t.hx) + Math.abs(t.cy - t.hy);
        const speed = Math.abs(t.vx) + Math.abs(t.vy);
        if (distHome < 0.35 && speed < 0.15) {
          t.cx = t.hx;
          t.cy = t.hy;
          t.vx = 0;
          t.vy = 0;
          t.active = false;
          continue;
        }

        anyActive = true;
        ctx.fillRect(t.hx, t.hy, TILE_SIZE, TILE_SIZE);
      }

      // Pass 2: Draw displaced crisp square fragments
      for (let i = 0; i < tiles.length; i += 1) {
        const t = tiles[i];
        if (!t.active) continue;
        ctx.fillStyle = t.color;
        ctx.fillRect(
          Math.round(t.cx),
          Math.round(t.cy),
          TILE_SIZE - 1,
          TILE_SIZE - 1,
        );
      }

      if (anyActive) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, cssW, cssH);
        running = false;
      }
    };

    const scheduleTick = () => {
      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch" || !imgReady || tiles.length === 0) {
        return;
      }
      const rect = host.getBoundingClientRect();
      const px = event.clientX - rect.left;
      const py = event.clientY - rect.top;

      const moveDx = hasLastPointer ? Math.max(-16, Math.min(16, px - lastPx)) : 0;
      const moveDy = hasLastPointer ? Math.max(-16, Math.min(16, py - lastPy)) : 0;
      lastPx = px;
      lastPy = py;
      hasLastPointer = true;

      const minCol = Math.max(0, Math.floor((px - INTERACT_RADIUS) / TILE_SIZE));
      const maxCol = Math.min(cols - 1, Math.floor((px + INTERACT_RADIUS) / TILE_SIZE));
      const minRow = Math.max(0, Math.floor((py - INTERACT_RADIUS) / TILE_SIZE));
      const maxRow = Math.min(rows - 1, Math.floor((py + INTERACT_RADIUS) / TILE_SIZE));

      let touched = false;
      for (let r = minRow; r <= maxRow; r += 1) {
        for (let c = minCol; c <= maxCol; c += 1) {
          const t = tiles[r * cols + c];
          const dx = t.hx + TILE_SIZE * 0.5 - px;
          const dy = t.hy + TILE_SIZE * 0.5 - py;
          const dist = Math.hypot(dx, dy);
          if (dist > INTERACT_RADIUS || dist < 0.01) continue;

          const falloff = 1 - dist / INTERACT_RADIUS;
          const push = falloff * 5.2;
          t.vx += (dx / dist) * push + moveDx * 0.14 * falloff;
          t.vy += (dy / dist) * push + moveDy * 0.14 * falloff;
          t.active = true;
          touched = true;
        }
      }

      if (touched) {
        scheduleTick();
      }
    };

    const handlePointerLeave = () => {
      hasLastPointer = false;
    };

    host.addEventListener("pointermove", handlePointerMove, { passive: true });
    host.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    return () => {
      disposed = true;
      ro.disconnect();
      host.removeEventListener("pointermove", handlePointerMove);
      host.removeEventListener("pointerleave", handlePointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [src]);

  return (
    <div
      ref={hostRef}
      data-cursor-effect="off"
      className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[#FAF6EE]"
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="aspect-[4/3] w-full select-none object-cover"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
    </div>
  );
}
