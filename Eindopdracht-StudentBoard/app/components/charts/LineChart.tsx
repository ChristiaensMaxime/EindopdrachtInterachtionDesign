import { useId } from 'react'
import { decimal } from '~/lib/dates'
import './LineChart.css'

type LinePoint = { id: string; label: string; score: number }

type LineChartProps = {
  title: string
  description: string
  data: LinePoint[]
  min: number
  max: number
  ticks: number[]
}

const VIEW_W = 312
const VIEW_H = 130
const PLOT_LEFT = 40
const PLOT_RIGHT = 296
const PLOT_TOP = 24
const PLOT_BOTTOM = 104

/**
 * Lijn = trend van een doorlopende waarde. Labels direct bij de punten,
 * geen legende. De laatste waarde krijgt de accentkleur (de boodschap).
 */
export function LineChart({ title, description, data, min, max, ticks }: LineChartProps) {
  const titleId = useId()
  const descId = useId()

  const xFor = (index: number) =>
    PLOT_LEFT + (index / (data.length - 1)) * (PLOT_RIGHT - PLOT_LEFT)
  const yFor = (value: number) =>
    PLOT_BOTTOM - ((value - min) / (max - min)) * (PLOT_BOTTOM - PLOT_TOP)

  const points = data.map((point, index) => `${xFor(index)},${yFor(point.score)}`).join(' ')
  const lastIndex = data.length - 1

  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      className="c-line-chart"
      role="img"
      aria-labelledby={`${titleId} ${descId}`}
    >
      <title id={titleId}>{title}</title>
      <desc id={descId}>{description}</desc>

      {ticks.map(tick => (
        <g key={tick}>
          <line className="c-line-chart__grid" x1={PLOT_LEFT} x2={VIEW_W} y1={yFor(tick)} y2={yFor(tick)} />
          <text className="c-line-chart__axis c-line-chart__axis--y" x={0} y={yFor(tick)}>
            {tick}
          </text>
        </g>
      ))}

      {/* pathLength="1": de lijn tekent zich eenmalig van 1 naar 0. */}
      <polyline className="c-line-chart__line" points={points} pathLength={1} />

      {data.map((point, index) => (
        <g key={point.id} data-accent={index === lastIndex}>
          <circle
            className="c-line-chart__point"
            cx={xFor(index)}
            cy={yFor(point.score)}
            r={index === lastIndex ? 4 : 3.5}
          />
          <text className="c-line-chart__value" x={xFor(index)} y={yFor(point.score) - 10}>
            {decimal(point.score)}
          </text>
          <text className="c-line-chart__axis c-line-chart__axis--x" x={xFor(index)} y={VIEW_H - 4}>
            {point.label}
          </text>
        </g>
      ))}
    </svg>
  )
}
