import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

type CardLinkProps = {
  to: string
  children: React.ReactNode
}

/** "Alle deadlines →" rechts in een kaartkop: interne navigatie = <Link>. */
export function CardLink({ to, children }: CardLinkProps) {
  return (
    <Link to={to} className="c-link text-label-md">
      {children}
      <ArrowRight aria-hidden="true" />
    </Link>
  )
}
