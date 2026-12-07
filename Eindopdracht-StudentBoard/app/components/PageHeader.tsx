import { useEffect, useRef, type ReactNode } from 'react'
import { Avatar } from '~/components/Avatar'
import { pageLoad } from '~/lib/app-state'
import './PageHeader.css'

type PageHeaderProps = {
  title: string
  /** Overline boven de titel, bv. "Donderdag 3 december · lesweek 11" */
  overline?: ReactNode
  /** Vervangt de overline, bv. een link "← Alle vakken" */
  before?: ReactNode
  /** Icoon links van de h1 (vak-detail) */
  icon?: ReactNode
  /** Naast de h1, bv. tags */
  titleAddon?: ReactNode
  /** Regel onder de titel */
  after?: ReactNode
  /** Knoppen of filters rechts */
  actions?: ReactNode
}

/**
 * Kop van elke pagina: één <h1> + een eigen <title> (les Routing).
 * Na een paginawissel krijgt de h1 de focus, zodat een screen reader
 * de nieuwe pagina aankondigt (les Accessibility).
 *
 * PRESENTATIE §7: tabIndex={-1} = focusbaar via code, maar geen Tab-stop.
 * Niet bij de eerste keer laden (pageLoad.isInitial), anders sla je de skip link over.
 */
export function PageHeader({
  title,
  overline,
  before,
  icon,
  titleAddon,
  after,
  actions,
}: PageHeaderProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!pageLoad.isInitial) headingRef.current?.focus()
  }, [title])

  return (
    <header className="c-page-header">
      <title>{`${title} · Studieboard`}</title>
      <div className="c-page-header__text">
        {before ??
          (overline && <p className="text-overline text-subtle">{overline}</p>)}
        <div className="c-page-header__title-row">
          {icon}
          <h1 ref={headingRef} tabIndex={-1} className="c-page-header__title">
            {title}
          </h1>
          {titleAddon}
        </div>
        {after}
      </div>
      {actions && <div className="c-page-header__actions">{actions}</div>}
      <div className="c-page-header__avatar">
        <Avatar asLink />
      </div>
    </header>
  )
}
