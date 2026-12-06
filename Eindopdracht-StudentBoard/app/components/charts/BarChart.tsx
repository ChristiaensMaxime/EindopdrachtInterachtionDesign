import { useId, useState, type KeyboardEvent } from 'react'
import { decimal } from '~/lib/dates'
import type { ChartPoint } from '~/types'
import './BarChart.css'

type BarChartProps = {
  title: string
  description: string
  data: ChartPoint[]
  /** Stap tussen de gridlines, bv. 2 (week) of 10 (semester) */
  step: number
  /** Index van de bar in de accentkleur (vandaag / deze week) */
  accentIndex: number
}

// Rekenen in een vaste viewBox (les SVG). Links ruimte voor de y-labels,
// onderaan voor de x-labels.
const VIEW_W = 312
const VIEW_H = 160
const PLOT_LEFT = 28
const PLOT_TOP = 16
const PLOT_BOTTOM = 136
const PLOT_H = PLOT_BOTTOM - PLOT_TOP // 120
const PLOT_W = VIEW_W - PLOT_LEFT // 284

/**
 * Bar chart in inline SVG. Losse perioden (uren per dag/week) = bar.
 * Y-as begint bij 0. Grijs = context, één accentkleur = de boodschap.
 */
export function BarChart({ title, description, data, step, accentIndex }: BarChartProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const titleId = useId()
  const descId = useId()

  // Maximum afronden naar de volgende gridline, zodat de hoogste bar past.
  const highest = Math.max(...data.map(point => point.hours))
  const max = Math.max(step, Math.ceil(highest / step) * step)
  const ticks = Array.from({ length: max / step + 1 }, (_, i) => i * step)

  // Elk item krijgt een vak; de bar is 60% van dat vak, gecentreerd.
  const slot = PLOT_W / data.length
  const barWidth = slot * 0.6

  /** De y-as loopt naar beneden: y = onderkant − hoogte. */
  function yFor(value: number) {
    return PLOT_BOTTOM - (value / max) * PLOT_H
  }

  function xFor(index: number) {
    return PLOT_LEFT + index * slot + (slot - barWidth) / 2
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'Escape') setActiveIndex(null)
  }

  const active = activeIndex === null ? null : data[activeIndex]

  return (
    <div className="c-bar-chart">
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        className="c-bar-chart__svg"
        role="group"
        aria-labelledby={titleId}
        aria-describedby={descId}
      >
        <title id={titleId}>{title}</title>
        <desc id={descId}>{description}</desc>

        {/* Wat eerst staat ligt onder: eerst gridlines en labels. */}
        <g aria-hidden="true">
          {ticks.map(tick => (
            <g key={tick}>
              <line
                className="c-bar-chart__grid"
                x1={PLOT_LEFT}
                x2={VIEW_W}
                y1={yFor(tick)}
                y2={yFor(tick)}
              />
              <text className="c-bar-chart__y-label" x={0} y={yFor(tick)}>
                {tick === max ? `${tick} u` : tick}
              </text>
            </g>
          ))}
          {data.map((point, index) => (
            <text
              key={point.id}
              className="c-bar-chart__x-label"
              data-accent={index === accentIndex}
              x={xFor(index) + barWidth / 2}
              y={VIEW_H - 4}
            >
              {point.label}
            </text>
          ))}
        </g>

        {data.map((point, index) => {
          const y = yFor(point.hours)
          return (
            <rect
              key={point.id}
              className="c-bar-chart__bar"
              data-accent={index === accentIndex}
              x={xFor(index)}
              y={y}
              width={barWidth}
              height={PLOT_BOTTOM - y}
              rx={2}
              style={{ '--i': index } as React.CSSProperties}
              tabIndex={0}
              role="img"
              aria-label={`${point.long}: ${decimal(point.hours)} uur`}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
              onFocus={() => setActiveIndex(index)}
              onBlur={() => setActiveIndex(null)}
              onClick={() => setActiveIndex(index)}
              onKeyDown={handleKeyDown}
            />
          )
        })}
      </svg>

      {/* Tooltip in HTML (scherpe tekst), gepositioneerd in % van de viewBox. */}
      {active && activeIndex !== null && (
        <div
          className="c-bar-chart__tooltip"
          aria-hidden="true"
          style={
            {
              '--x': `${((xFor(activeIndex) + barWidth / 2) / VIEW_W) * 100}%`,
              '--y': `${(yFor(active.hours) / VIEW_H) * 100}%`,
            } as React.CSSProperties
          }
        >
          <span className="text-label-sm-strong">{active.long}</span>
          <span className="text-body-sm">{decimal(active.hours)} uur gestudeerd</span>
        </div>
      )}
    </div>
  )
}
