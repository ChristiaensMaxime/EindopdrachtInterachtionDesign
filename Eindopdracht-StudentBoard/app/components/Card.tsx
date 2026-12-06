import { useId, type ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import './Card.css'

type CardProps = {
  title: string
  subtitle?: ReactNode
  icon?: LucideIcon
  /** Link of knop rechts in de kop, bv. "Alle deadlines →" */
  action?: ReactNode
  /** Titel enkel voor screen readers (kaart zonder zichtbare kop) */
  hideHeader?: boolean
  className?: string
  children: ReactNode
}

/**
 * Kaart = <section aria-labelledby> met de titel als <h2> (Figma: CardHeader).
 * Zo wordt elke kaart een landmark waar een screen reader naartoe kan springen.
 */
export function Card({
  title,
  subtitle,
  icon: Icon,
  action,
  hideHeader = false,
  className = '',
  children,
}: CardProps) {
  const titleId = useId()

  return (
    <section className={`c-card ${className}`} aria-labelledby={titleId}>
      {hideHeader ? (
        <h2 id={titleId} className="visually-hidden">
          {title}
        </h2>
      ) : (
        <div className="c-card__header">
          {Icon && (
            <span className="c-card__icon">
              <Icon aria-hidden="true" />
            </span>
          )}
          <div className="c-card__heading">
            <h2 id={titleId} className="text-heading-sm">
              {title}
            </h2>
            {subtitle && <p className="text-body-sm text-subtle">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}
