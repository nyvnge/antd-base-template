import { useId } from "react";

interface SparklineProps {
  readonly data: readonly number[];
  readonly color?: string;
  readonly accent?: string;
  readonly width?: number;
  readonly height?: number;
}

const PAD = 4;

export function Sparkline({
  data,
  color = "var(--ant-color-text-tertiary)",
  accent = color,
  width = 88,
  height = 32,
}: SparklineProps) {
  const gradientId = useId();

  if (data.length < 2) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data.map((value, index) => ({
    x: PAD + (index / (data.length - 1)) * (width - PAD * 2),
    y: PAD + (1 - (value - min) / range) * (height - PAD * 2),
  }));

  const line = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
    .join(" ");

  const first = points[0];
  const last = points[points.length - 1];
  const area = `${line} L${last.x.toFixed(2)} ${height} L${first.x.toFixed(2)} ${height} Z`;

  return (
    <svg
      className="sparkline"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.22} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>

      <path d={area} fill={`url(#${gradientId})`} />
      <path
        d={line}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx={last.x}
        cy={last.y}
        r={3}
        fill={accent}
        stroke="var(--ant-color-bg-container)"
        strokeWidth={1.5}
      />
    </svg>
  );
}
