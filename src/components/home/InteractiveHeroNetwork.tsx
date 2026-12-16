"use client";

import { useEffect, useId, useRef } from "react";

interface NetworkNode {
  id: string;
  label: string;
  x: number;
  y: number;
  r: number;
  accent?: boolean;
}

const NODES: readonly NetworkNode[] = [
  { id: "store", label: "YOUR STORE", x: 760, y: 245, r: 10, accent: true },
  { id: "suppliers", label: "SUPPLIERS", x: 470, y: 120, r: 6 },
  { id: "research", label: "SCREENING", x: 615, y: 95, r: 6 },
  { id: "inventory", label: "INVENTORY", x: 930, y: 115, r: 6 },
  { id: "orders", label: "ORDERS", x: 540, y: 375, r: 6 },
  { id: "fulfilment", label: "FULFILMENT", x: 960, y: 315, r: 6, accent: true },
  { id: "buyers", label: "BUYERS", x: 1110, y: 225, r: 6 },
  { id: "reporting", label: "REPORTING", x: 785, y: 415, r: 6 },
] as const;

const EDGES: readonly [number, number][] = [
  [1, 2],
  [2, 0],
  [0, 3],
  [1, 4],
  [4, 0],
  [0, 5],
  [5, 6],
  [3, 6],
  [0, 7],
  [4, 7],
  [5, 7],
];

function NetworkGeometry({ highlighted }: { highlighted: boolean }) {
  const lineColor = highlighted ? "#6496AA" : "#1C4834";
  const nodeColor = highlighted ? "#1C4834" : "#5D6C75";
  const accentColor = "#E98238";

  return (
    <g>
      {/* Subtle architectural coordinate grid */}
      {[120, 240, 360, 480, 600, 720, 840, 960, 1080].map((x) => (
        <line
          key={`vx-${x}`}
          x1={x}
          y1={0}
          x2={x}
          y2={520}
          stroke={highlighted ? "#6496AA" : "#1C4834"}
          strokeOpacity={highlighted ? 0.16 : 0.06}
          strokeWidth={1}
        />
      ))}
      {[80, 160, 240, 320, 400].map((y) => (
        <line
          key={`hy-${y}`}
          x1={0}
          y1={y}
          x2={1200}
          y2={y}
          stroke={highlighted ? "#6496AA" : "#1C4834"}
          strokeOpacity={highlighted ? 0.16 : 0.06}
          strokeWidth={1}
        />
      ))}

      {/* Connecting edges */}
      {EDGES.map(([fromIdx, toIdx]) => {
        const a = NODES[fromIdx];
        const b = NODES[toIdx];
        const isAccentEdge = a.accent || b.accent;
        return (
          <line
            key={`${a.id}-${b.id}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke={highlighted && isAccentEdge ? accentColor : lineColor}
            strokeOpacity={highlighted ? 0.85 : 0.2}
            strokeWidth={highlighted && isAccentEdge ? 1.6 : 1.1}
            strokeDasharray={highlighted ? undefined : "4 4"}
          />
        );
      })}

      {/* Outer geometric ring around central store node */}
      <circle
        cx={NODES[0].x}
        cy={NODES[0].y}
        r={34}
        stroke={highlighted ? accentColor : "#1C4834"}
        strokeOpacity={highlighted ? 0.55 : 0.14}
        strokeWidth={1}
        strokeDasharray="3 4"
      />

      {/* Nodes and labels */}
      {NODES.map((node) => (
        <g key={node.id}>
          <circle
            cx={node.x}
            cy={node.y}
            r={node.r + 6}
            fill={highlighted ? "#FAF6EE" : "transparent"}
            stroke={highlighted && node.accent ? accentColor : nodeColor}
            strokeOpacity={highlighted ? 0.45 : 0.16}
            strokeWidth={1}
          />
          <circle
            cx={node.x}
            cy={node.y}
            r={node.r}
            fill={highlighted && node.accent ? accentColor : nodeColor}
            fillOpacity={highlighted ? 1 : 0.3}
          />
          {highlighted ? (
            <text
              x={node.x + 14}
              y={node.y + 4}
              fill="#1C4834"
              fontSize="10"
              fontFamily="var(--font-mono), monospace"
              letterSpacing="0.08em"
            >
              {node.label}
            </text>
          ) : null}
        </g>
      ))}
    </g>
  );
}

interface InteractiveHeroNetworkProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

export function InteractiveHeroNetwork({
  containerRef,
}: InteractiveHeroNetworkProps) {
  const clipId = useId();
  const svgRef = useRef<SVGSVGElement>(null);
  const clipCircleRef = useRef<SVGCircleElement>(null);
  const ringCircleRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduced || coarse) return;

    const host = containerRef.current;
    const svg = svgRef.current;
    const clipCircle = clipCircleRef.current;
    const ringCircle = ringCircleRef.current;
    if (!host || !svg || !clipCircle || !ringCircle) return;

    let targetX = 760;
    let targetY = 245;
    let targetR = 0;
    let currentX = 760;
    let currentY = 245;
    let currentR = 0;
    let rafId = 0;
    let running = false;

    const tick = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      currentR += (targetR - currentR) * 0.16;

      clipCircle.setAttribute("cx", currentX.toFixed(1));
      clipCircle.setAttribute("cy", currentY.toFixed(1));
      clipCircle.setAttribute("r", Math.max(0, currentR).toFixed(1));

      ringCircle.setAttribute("cx", currentX.toFixed(1));
      ringCircle.setAttribute("cy", currentY.toFixed(1));
      ringCircle.setAttribute("r", Math.max(0, currentR).toFixed(1));
      ringCircle.setAttribute(
        "stroke-opacity",
        currentR > 6 ? "0.48" : "0",
      );

      const settled =
        Math.abs(targetX - currentX) < 0.3 &&
        Math.abs(targetY - currentY) < 0.3 &&
        Math.abs(targetR - currentR) < 0.3;

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const scheduleTick = () => {
      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const updateTargetFromEvent = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = svg.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetX = ((event.clientX - rect.left) / rect.width) * 1200;
      targetY = ((event.clientY - rect.top) / rect.height) * 520;
      targetR = 175;
      scheduleTick();
    };

    const handleLeave = () => {
      targetR = 0;
      scheduleTick();
    };

    host.addEventListener("pointerenter", updateTargetFromEvent);
    host.addEventListener("pointermove", updateTargetFromEvent);
    host.addEventListener("pointerleave", handleLeave);

    return () => {
      host.removeEventListener("pointerenter", updateTargetFromEvent);
      host.removeEventListener("pointermove", updateTargetFromEvent);
      host.removeEventListener("pointerleave", handleLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [containerRef]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <svg
        ref={svgRef}
        viewBox="0 0 1200 520"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="h-full w-full"
      >
        <defs>
          <clipPath id={clipId}>
            <circle ref={clipCircleRef} cx="760" cy="245" r="0" />
          </clipPath>
        </defs>

        {/* Refined static composition for touch and reduced-motion */}
        <g className="hero-static-fallback" opacity={0.34}>
          <NetworkGeometry highlighted />
        </g>

        {/* Pointer-revealed interactive composition */}
        <g className="hero-interactive-network">
          <NetworkGeometry highlighted={false} />
          <g clipPath={`url(#${clipId})`}>
            <rect width="1200" height="520" fill="#FAF6EE" fillOpacity="0.82" />
            <NetworkGeometry highlighted />
          </g>
          <circle
            ref={ringCircleRef}
            cx="760"
            cy="245"
            r="0"
            stroke="#E98238"
            strokeWidth="1.25"
            strokeOpacity="0"
          />
        </g>
      </svg>
    </div>
  );
}
