import { useSearchParams } from 'react-router'
import { CourseCard } from '~/components/CourseCard'
import { PageHeader } from '~/components/PageHeader'
import { ToggleGroup } from '~/components/ToggleGroup'
import { courses, student } from '~/lib/data'
import './vakken.css'

type YearFilter = 'alle' | '1' | '2'

export default function VakkenPage() {
  // Filter in de URL (?jaar=1): deelbaar en terug-navigeren werkt.
  const [searchParams, setSearchParams] = useSearchParams()
  const yearParam = searchParams.get('jaar')
  const year: YearFilter = yearParam === '1' || yearParam === '2' ? yearParam : 'alle'

  const visible =
    year === 'alle' ? courses : courses.filter(course => String(course.year) === year)
  const totalCredits = courses.reduce((sum, course) => sum + course.credits, 0)

  function changeYear(next: YearFilter) {
    setSearchParams(next === 'alle' ? {} : { jaar: next })
  }

  return (
    <>
      <PageHeader
        overline={
          <>
            Academiejaar {student.academiejaar} · {courses.length} vakken · {totalCredits}{' '}
            <abbr title="studiepunten">SP</abbr> opgenomen
          </>
        }
        title="Vakken"
        actions={
          <ToggleGroup
            label="Jaar"
            value={year}
            onChange={changeYear}
            options={[
              { value: 'alle', label: 'Alle' },
              { value: '1', label: '1e jaar' },
              { value: '2', label: '2e jaar' },
            ]}
          />
        }
      />
      <p className="visually-hidden" aria-live="polite">
        {visible.length} vakken getoond
      </p>
      <ul className="p-courses">
        {visible.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
      </ul>
    </>
  )
}
