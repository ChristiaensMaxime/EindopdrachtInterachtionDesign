import { StatusBadge } from '~/components/StatusBadge'
import type { DeadlineStatus } from '~/types'
import './StatusBar.css'

type StatusBarProps = {
  counts: Record<DeadlineStatus, number>
  layout?: 'list' | 'inline'
}

const ORDER: DeadlineStatus[] = ['te-laat', 'te-doen', 'ingediend']
const LABEL = { 'te-laat': 'Te laat', 'te-doen': 'Te doen', ingediend: 'Ingediend' }

/**
 * Stacked bar = deel van een geheel (les Data visualisatie).
 * De bar is decoratief; de aantallen staan ernaast als tekst met icoon,
 * dus niets hangt enkel van kleur af.
 */
export function StatusBar({ counts, layout = 'list' }: StatusBarProps) {
  return (
    <figure className="c-status-bar">
      <div className="c-status-bar__track" aria-hidden="true">
        {ORDER.map(status => (
          <span
            key={status}
            className="c-status-bar__segment"
            data-status={status}
            style={{ flexGrow: counts[status] }}
          />
        ))}
      </div>
      <figcaption>
        <ul className={`c-status-bar__legend c-status-bar__legend--${layout}`}>
          {ORDER.map(status => (
            <li key={status}>
              <StatusBadge status={status} />
              <span className="visually-hidden">: </span>
              <strong className="text-label-md-strong">{counts[status]}</strong>
              <span className="visually-hidden">
                {' '}
                {counts[status] === 1 ? 'opdracht' : 'opdrachten'} {LABEL[status].toLowerCase()}
              </span>
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  )
}
