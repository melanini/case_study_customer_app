"use client";

import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export type ChartSegment = {
  value: number;
  /** CSS color, e.g. `var(--chart-1)` */
  color: string;
  label: string;
};

/** Donut from stacked circles with dash lengths — reliable across browsers. */
export function DonutChart({
  segments,
  size = 112,
  stroke = 12,
  className,
  center,
}: {
  segments: ChartSegment[];
  size?: number;
  stroke?: number;
  className?: string;
  center?: ReactNode;
}) {
  const usable = segments.filter((s) => s.value > 0);
  const total = usable.reduce((acc, s) => acc + s.value, 0) || 1;
  const r = (size - stroke) / 2;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * r;

  return (
    <div className={cn("relative inline-flex shrink-0", className)}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="block" aria-hidden>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--border)" strokeWidth={stroke} opacity={0.45} />
        {usable.length === 0 ? (
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--muted-foreground)" strokeWidth={stroke} opacity={0.25} />
        ) : null}
        {usable.map((seg, i) => {
          const priorDeg =
            -90 + usable.slice(0, i).reduce((acc, s) => acc + (s.value / total) * 360, 0);
          const arcLength = (seg.value / total) * circumference;
          const gap = Math.max(0, circumference - arcLength);
          const transform = `rotate(${priorDeg} ${cx} ${cy})`;
          return (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke={seg.color}
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={`${arcLength} ${gap}`}
              transform={transform}
            />
          );
        })}
      </svg>
      {center ? (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center text-[0.65rem] leading-tight font-medium text-muted-foreground">
          {center}
        </div>
      ) : null}
    </div>
  );
}

export function DonutLegend({ segments, className }: { segments: ChartSegment[]; className?: string }) {
  return (
    <ul className={cn("flex flex-col gap-1.5 text-xs", className)}>
      {segments.map((s) => (
        <li key={s.label} className="flex items-center gap-2">
          <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: s.color }} />
          <span className="min-w-0 flex-1 truncate text-muted-foreground">{s.label}</span>
          <span className="tabular-nums text-foreground">{s.value}</span>
        </li>
      ))}
    </ul>
  );
}

export function Sparkline({
  values,
  width = 120,
  height = 40,
  className,
  stroke = "var(--chart-1)",
}: {
  values: number[];
  width?: number;
  height?: number;
  className?: string;
  stroke?: string;
}) {
  if (values.length === 0) return null;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pad = 2;
  const step = values.length > 1 ? (width - pad * 2) / (values.length - 1) : 0;
  const pts = values.map((v, i) => {
    const x = pad + i * step;
    const y = pad + (1 - (v - min) / span) * (height - pad * 2);
    return `${x},${y}`;
  });
  const d = `M ${pts.join(" L ")}`;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={cn("overflow-visible", className)}
      aria-hidden
    >
      <path d={d} fill="none" stroke={stroke} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MiniBars({
  items,
  barMaxPx = 56,
  chartAreaHeightPx = 72,
  className,
}: {
  items: { label: string; value: number; color?: string }[];
  /** Pixel height of the tallest bar */
  barMaxPx?: number;
  /** Vertical space reserved for bars (labels sit below). */
  chartAreaHeightPx?: number;
  className?: string;
}) {
  const max = Math.max(...items.map((i) => i.value), 1);
  const n = Math.max(1, items.length);

  return (
    <div
      className={cn("grid min-w-0 gap-x-2", className)}
      style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
    >
      {items.map((item) => {
        const h = Math.max(8, Math.round((item.value / max) * barMaxPx));
        return (
          <div key={item.label} className="flex min-h-0 min-w-0 flex-col items-center gap-2">
            <div
              className="flex w-full items-end justify-center"
              style={{ height: chartAreaHeightPx }}
            >
              <div
                className="w-10 max-w-[85%] rounded-md transition-all"
                style={{
                  height: h,
                  backgroundColor: item.color ?? "var(--chart-1)",
                }}
              />
            </div>
            <p className="w-full text-center text-[0.65rem] leading-tight text-balance text-muted-foreground break-words">
              {item.label}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export function ProgressRing({
  value,
  size = 52,
  stroke = 4,
  className,
}: {
  /** 0–1 */
  value: number;
  size?: number;
  stroke?: number;
  className?: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const clamped = Math.min(1, Math.max(0, value));
  const dash = clamped * c;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className={cn("shrink-0 -rotate-90", className)} aria-hidden>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--border)" strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="var(--chart-1)"
        strokeWidth={stroke}
        strokeDasharray={`${dash} ${c - dash}`}
        strokeLinecap="round"
      />
    </svg>
  );
}
