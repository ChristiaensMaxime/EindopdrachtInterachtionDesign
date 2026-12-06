import { GraduationCap } from 'lucide-react'
import { Card } from '~/components/Card'
import { Donut } from '~/components/charts/Donut'
import { ProgressBar } from '~/components/ProgressBar'
import { student } from '~/lib/data'
import './StudyPointsCard.css'

type StudyPointsCardProps = {
  /** Resultatenpagina: grotere donut, ook jaar 3 en extra uitleg */
  detailed?: boolean
}

/**
 * Vraag 3 van het dashboard: hoe sta ik ervoor met studiepunten?
 * Donut = één waarde tegenover een totaal; per jaar een balk met de waarde als tekst.
 */
export function StudyPointsCard({ detailed = false }: StudyPointsCardProps) {
  const { totaal, perJaar } = student.studiepunten
  const earned = perJaar.reduce((sum, year) => sum + year.behaald, 0)
  const percent = Math.round((earned / totaal) * 100)
  const years = detailed ? perJaar : perJaar.filter(year => year.behaald > 0)
  const openYear1 = perJaar[0].max - perJaar[0].behaald

  const subtitle = detailed ? (
    <>
      {percent}% van {totaal} <abbr title="studiepunten">SP</abbr> · {openYear1}{' '}
      <abbr title="studiepunten">SP</abbr> open uit jaar 1
    </>
  ) : (
    <>
      {percent}% van {totaal} <abbr title="studiepunten">SP</abbr> behaald
    </>
  )

  return (
    <Card title="Studiepunten" subtitle={subtitle} icon={GraduationCap}>
      <figure className={`c-study-points ${detailed ? 'c-study-points--detailed' : ''}`}>
        <Donut value={earned} max={totaal} size={detailed ? 'lg' : 'md'}>
          <span className="text-heading-lg">{earned}</span>
          <span className="text-body-sm text-subtle">
            {detailed ? (
              <>
                van {totaal} <abbr title="studiepunten">SP</abbr>
              </>
            ) : (
              <abbr title="studiepunten">SP</abbr>
            )}
          </span>
        </Donut>
        <figcaption className="visually-hidden">
          {earned} van {totaal} studiepunten behaald.
        </figcaption>
        <ul className="c-study-points__years">
          {years.map(year => (
            <li key={year.jaar} className="c-study-points__year">
              <span className="c-study-points__labels">
                <span className="text-label-md">Jaar {year.jaar}</span>
                <span className="text-label-md-strong">
                  {year.behaald} / {year.max}
                  <span className="visually-hidden"> studiepunten</span>
                </span>
              </span>
              <ProgressBar value={year.behaald} max={year.max} />
            </li>
          ))}
        </ul>
      </figure>
    </Card>
  )
}
