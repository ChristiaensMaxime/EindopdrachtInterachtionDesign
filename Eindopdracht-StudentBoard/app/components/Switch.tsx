import { useId } from 'react'
import './Switch.css'

type SwitchProps = {
  label: string
  description?: string
  name: string
  checked: boolean
  onChange: (checked: boolean) => void
}

/**
 * Switch = instant effect, binair aan/uit (les Focus on Forms).
 * Native checkbox + role="switch": Space werkt vanzelf, een screen reader
 * zegt "schakelaar, aan". De uitleg hangt eraan via aria-describedby.
 */
export function Switch({ label, description, name, checked, onChange }: SwitchProps) {
  const id = useId()

  return (
    <div className="c-switch">
      <div className="c-switch__text">
        <label htmlFor={id} className="text-label-md-strong">
          {label}
        </label>
        {description && (
          <p id={`${id}-description`} className="text-body-sm text-subtle">
            {description}
          </p>
        )}
      </div>
      <span className="c-switch__toggle">
        <input
          id={id}
          name={name}
          type="checkbox"
          role="switch"
          className="c-switch__control"
          checked={checked}
          onChange={event => onChange(event.target.checked)}
          aria-describedby={description ? `${id}-description` : undefined}
        />
        <span className="c-switch__thumb" aria-hidden="true" />
      </span>
    </div>
  )
}
