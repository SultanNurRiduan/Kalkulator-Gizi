'use client'

import React from 'react'

const BAND_KEYS = [
  { key: 'sd3neg', label: '-3 SD', color: '#ef4444' },
  { key: 'sd2neg', label: '-2 SD', color: '#f97316' },
  { key: 'sd1neg', label: '-1 SD', color: '#facc15' },
  { key: 'median', label: 'Median', color: '#16a34a' },
  { key: 'sd1', label: '+1 SD', color: '#facc15' },
  { key: 'sd2', label: '+2 SD', color: '#f97316' },
  { key: 'sd3', label: '+3 SD', color: '#ef4444' },
]

function buildBands(curve) {
  return BAND_KEYS.map(({ key, color, label }) => ({
    key,
    color,
    label,
    values: curve.map((p) => ({ x: p.x, y: p[key] })),
  }))
}

function makeScales(xDomain, yDomain, width, height, pad) {
  const xScale = (x) =>
    pad.left + ((x - xDomain[0]) / (xDomain[1] - xDomain[0])) * (width - pad.left - pad.right)
  const yScale = (y) =>
    height - pad.bottom - ((y - yDomain[0]) / (yDomain[1] - yDomain[0])) * (height - pad.top - pad.bottom)
  return { xScale, yScale }
}

function pathFromPoints(points, xScale, yScale) {
  return points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${xScale(p.x).toFixed(1)} ${yScale(p.y).toFixed(1)}`)
    .join(' ')
}

function clamp(value, [min, max]) {
  return Math.min(Math.max(value, min), max)
}

export default function GrowthChart({
  chartId,
  title,
  xLabel,
  yLabel,
  curve,
  xDomain,
  yDomain,
  childPoint,
}) {
  const width = 640
  const height = 320
  const pad = { top: 16, right: 16, bottom: 34, left: 44 }

  if (!curve || curve.length === 0) {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-white p-4">
        <p className="mb-2 text-sm font-semibold text-foreground">{title}</p>
        <p className="text-sm text-[var(--muted)]">Data referensi belum tersedia.</p>
      </div>
    )
  }

  const { xScale, yScale } = makeScales(xDomain, yDomain, width, height, pad)
  const bands = buildBands(curve)

  const step = Math.max(1, Math.ceil(curve.length / 8))
  const xTicks = curve.filter((_, i) => i % step === 0).map((p) => p.x)
  const yTicks = Array.from({ length: 6 }, (_, i) => yDomain[0] + (i * (yDomain[1] - yDomain[0])) / 5)

  const safeChildPoint =
    childPoint && Number.isFinite(childPoint.x) && Number.isFinite(childPoint.y)
      ? { x: clamp(childPoint.x, xDomain), y: clamp(childPoint.y, yDomain) }
      : null

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-white p-4 shadow-sm">
      <p className="mb-2 text-sm font-semibold text-foreground">{title}</p>
      <svg id={chartId} viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width={width} height={height} fill="#ffffff" />
        {yTicks.map((t) => (
          <line
            key={`gy-${t}`}
            x1={pad.left}
            x2={width - pad.right}
            y1={yScale(t)}
            y2={yScale(t)}
            stroke="#e5e7eb"
            strokeWidth="1"
          />
        ))}

        {bands.map((b) => (
          <path
            key={b.key}
            d={pathFromPoints(b.values, xScale, yScale)}
            fill="none"
            stroke={b.color}
            strokeWidth={b.key === 'median' ? 2 : 1.25}
            strokeDasharray={b.key === 'median' ? '4 3' : undefined}
            opacity={b.key === 'median' ? 1 : 0.85}
          />
        ))}

        <line
          x1={pad.left}
          x2={width - pad.right}
          y1={height - pad.bottom}
          y2={height - pad.bottom}
          stroke="#9ca3af"
        />
        <line x1={pad.left} x2={pad.left} y1={pad.top} y2={height - pad.bottom} stroke="#9ca3af" />

        {xTicks.map((t) => (
          <text
            key={`xt-${t}`}
            x={xScale(t)}
            y={height - pad.bottom + 14}
            fontSize="9"
            textAnchor="middle"
            fill="#6b7280"
          >
            {t}
          </text>
        ))}
        {yTicks.map((t) => (
          <text
            key={`yt-${t}`}
            x={pad.left - 6}
            y={yScale(t) + 3}
            fontSize="9"
            textAnchor="end"
            fill="#6b7280"
          >
            {Math.round(t)}
          </text>
        ))}

        <text x={width / 2} y={height - 4} fontSize="10" textAnchor="middle" fill="#374151">
          {xLabel}
        </text>
        <text x={12} y={pad.top - 4} fontSize="10" fill="#374151">
          {yLabel}
        </text>

        {safeChildPoint && (
          <>
            <circle
              cx={xScale(safeChildPoint.x)}
              cy={yScale(safeChildPoint.y)}
              r="7"
              fill="#111827"
              stroke="#ffffff"
              strokeWidth="2"
            />
            <circle
              cx={xScale(safeChildPoint.x)}
              cy={yScale(safeChildPoint.y)}
              r="11"
              fill="none"
              stroke="#111827"
              strokeOpacity="0.25"
              strokeWidth="1"
            />
          </>
        )}
      </svg>

      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-[var(--muted)]">
        <span className="inline-flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-black" /> Anak Anda
        </span>
        {BAND_KEYS.map((b) => (
          <span key={b.label} className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: b.color }} />
            {b.label}
          </span>
        ))}
      </div>
    </div>
  )
}
