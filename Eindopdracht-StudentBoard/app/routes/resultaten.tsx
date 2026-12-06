import { BookOpen, TrendingUp } from 'lucide-react'
import { Link } from 'react-router'
import { Card } from '~/components/Card'
import { ChartTable } from '~/components/charts/ChartTable'
import { LineChart } from '~/components/charts/LineChart'
import { CourseStatus, scoreText } from '~/components/CourseStatus'
import { PageHeader } from '~/components/PageHeader'
import { StudyPointsCard } from '~/components/StudyPointsCard'
import { StudyTimeCard } from '~/components/StudyTimeCard'
import { YearTag } from '~/components/Tag'
import { MOBILE_QUERY, useMediaQuery } from '~/hooks/useMediaQuery'
import { courses, student, studytime } from '~/lib/data'
import { decimal } from '~/lib/dates'
import './resultaten.css'

export default function ResultatenPage() {
  return (
    <>
      <PageHeader
        overline={`Academiejaar ${student.academiejaar} · semester ${student.semester}`}
        title="Resultaten"
      />
      <div className="p-results">
        <StudyPointsCard detailed />
        <StudyTimeCard />
        <AverageCard />
      </div>
      <ResultsPerCourse />
    </>
  )
}

/** Trend van het gemiddelde per semester = lijn (doorlopende waarde). */
function AverageCard() {
  const data = studytime.averages
  const last = data[data.length - 1]
  const previous = data[data.length - 2]
  const change = last.score - previous.score
  const description = `Je gemiddelde stijgt elk semester: van ${decimal(data[0].score)} naar ${decimal(last.score)} op 20.`

  return (
    <Card title="Gemiddelde score" subtitle="Per semester, op 20" icon={TrendingUp}>
      <p className="p-results__kpi">
        <span className="text-heading-lg">{decimal(last.score)}</span>
        <span className="text-body-sm text-subtle">
          / 20 · {change >= 0 ? '+' : ''}
          {decimal(change)} t.o.v. vorig semester
        </span>
      </p>
      <figure>
        <LineChart
          title="Gemiddelde score per semester"
          description={description}
          data={data}
          min={10}
          max={16}
          ticks={[10, 13, 16]}
        />
        <figcaption className="text-body-sm text-subtle">
          Je gemiddelde stijgt elk semester.
        </figcaption>
      </figure>
      <ChartTable
        caption="Gemiddelde score per semester, op 20"
        columns={['Semester', 'Score']}
        rows={data.map(point => ({ id: point.id, label: point.long, value: decimal(point.score) }))}
      />
    </Card>
  )
}

function ResultsPerCourse() {
  const isMobile = useMediaQuery(MOBILE_QUERY)
  const [year1, year2] = student.studiepunten.perJaar
  const scored = courses.filter(course => course.score !== null)
  const average = scored.reduce((sum, course) => sum + (course.score ?? 0), 0) / scored.length

  return (
    <Card
      title="Resultaten per vak"
      subtitle={
        isMobile
          ? `Tussentijds · gemiddeld ${decimal(average)} / 20`
          : 'Tussentijdse scores dit semester'
      }
      icon={BookOpen}
    >
      {isMobile ? (
        <ul className="p-results__list">
          {courses.map(course => (
            <li key={course.id}>
              <Link to={`/vakken/${course.id}`} className="p-results__row">
                <span className="p-results__row-text">
                  <span className="text-label-md-strong">{course.name}</span>
                  <span className="p-results__row-meta">
                    <YearTag year={course.year} />
                    <CourseStatus status={course.status} />
                  </span>
                </span>
                <span className="p-results__score text-heading-sm" data-status={course.status}>
                  {scoreText(course)?.replace(/ \(.*\)/, '') ?? (
                    <NoScore />
                  )}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="p-results__table-wrap">
          <table className="p-results__table">
            <caption className="visually-hidden">Tussentijdse scores per vak</caption>
            <thead>
              <tr>
                <th scope="col">Vak</th>
                <th scope="col">Jaar</th>
                <th scope="col">
                  <abbr title="studiepunten">SP</abbr>
                </th>
                <th scope="col">Tussentijds</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {courses.map(course => (
                <tr key={course.id}>
                  <th scope="row">
                    <Link to={`/vakken/${course.id}`} className="p-results__course-link">
                      {course.name}
                    </Link>
                  </th>
                  <td>
                    <YearTag year={course.year} />
                  </td>
                  <td>{course.credits}</td>
                  <td className="p-results__score" data-status={course.status}>
                    {scoreText(course) ?? <NoScore />}
                  </td>
                  <td>
                    <CourseStatus status={course.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="text-body-sm text-subtle">
        Vorig academiejaar behaald: {year1.behaald}{' '}
        <abbr title="studiepunten">SP</abbr> uit jaar 1 en {year2.behaald}{' '}
        <abbr title="studiepunten">SP</abbr> uit jaar 2.
      </p>
    </Card>
  )
}

/** Streepje op het scherm, woorden voor een screen reader. */
function NoScore() {
  return (
    <>
      <span aria-hidden="true">–</span>
      <span className="visually-hidden">nog geen score</span>
    </>
  )
}
