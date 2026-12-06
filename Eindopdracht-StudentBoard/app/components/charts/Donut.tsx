import type { ReactNode } from 'react'
import './Donut.css'

type DonutProps = {
  value: number
  max: number
  /** Tekst in het midden (HTML, schaalt niet mee met de SVG) */
  children: ReactNode
  size?: 'md' | 'lg'
}

/**
 * Donut voor één waarde tegenover een totaal (les Data visualisatie).
 * r = 15.9155 → omtrek = 2π·r = 100, dus stroke-dasharray "43 57" = 43%.
 * De SVG is decoratief: de waarde staat als tekst in het midden en in de
 * omringende <figure> (zie StudyPointsCard).
 */
export function Donut({ value, max, children, size = 'md' }: DonutProps) {
  const percent = max > 0 ? (value / max) * 100 : 0

  return (
    <div className={`c-donut c-donut--${size}`}>
      <svg viewBox="0 0 42 42" aria-hidden="true">
        {/* Wat eerst staat ligt onder: eerst de track, dan de waarde. */}
        <circle className="c-donut__track" cx="21" cy="21" r="15.9155" />
        <circle
          className="c-donut__value"
          cx="21"
          cy="21"
          r="15.9155"
          strokeDasharray={`${percent} ${100 - percent}`}
          transform="rotate(-90 21 21)"
        />
      </svg>
      <div className="c-donut__label">{children}</div>
    </div>
  )
}
