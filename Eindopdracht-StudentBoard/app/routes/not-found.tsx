import { Link } from 'react-router'
import { PageHeader } from '~/components/PageHeader'

export default function NotFoundPage() {
  return (
    <>
      <PageHeader title="Pagina niet gevonden" />
      <p className="text-body-md">
        Deze pagina bestaat niet.{' '}
        <Link to="/" className="c-link">
          Terug naar het overzicht
        </Link>
      </p>
    </>
  )
}
