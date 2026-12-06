import { CircleCheck, Clock, TriangleAlert } from 'lucide-react'
import type { DeadlineStatus } from '~/types'
import './StatusBadge.css'

const STATUS = {
  'te-doen': { label: 'Te doen', Icon: Clock },
  'te-laat': { label: 'Te laat', Icon: TriangleAlert },
  ingediend: { label: 'Ingediend', Icon: CircleCheck },
}

/**
 * Status van een deadline = icoon + tekst + kleur (nooit enkel kleur).
 * Kleur is een system color (rood/groen), nooit de hoofdkleur.
 */
export function StatusBadge({ status }: { status: DeadlineStatus }) {
  const { label, Icon } = STATUS[status]
  return (
    <span className="c-status-badge" data-status={status}>
      <Icon aria-hidden="true" />
      {label}
    </span>
  )
}

export function statusLabel(status: DeadlineStatus) {
  return STATUS[status].label
}
