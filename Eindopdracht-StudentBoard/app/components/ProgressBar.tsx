import './ProgressBar.css'

type ProgressBarProps = {
  value: number
  max: number
}

/**
 * Visuele balk. De waarde staat altijd ook als tekst ernaast of erboven,
 * dus de balk zelf is aria-hidden (geen dubbele info voor een screen reader).
 * De breedte is een scale (transform): die animeert vlot, width niet.
 */
export function ProgressBar({ value, max }: ProgressBarProps) {
  const ratio = max > 0 ? Math.min(value / max, 1) : 0
  return (
    <span className="c-progress" aria-hidden="true">
      <span
        className="c-progress__value"
        style={{ '--c-progress-ratio': ratio } as React.CSSProperties}
      />
    </span>
  )
}
