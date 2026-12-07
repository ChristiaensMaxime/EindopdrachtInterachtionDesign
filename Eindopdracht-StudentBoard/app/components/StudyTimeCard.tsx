import { Timer } from 'lucide-react'
import { useState } from 'react'
import { Card } from '~/components/Card'
import { BarChart } from '~/components/charts/BarChart'
import { ChartTable } from '~/components/charts/ChartTable'
import { ToggleGroup } from '~/components/ToggleGroup'
import { studytime } from '~/lib/data'
import { decimal } from '~/lib/dates'
import { startInPageTransition } from '~/lib/transitions'
import './StudyTimeCard.css'

type Period = 'week' | 'semester'

const PERIOD = {
  week: { subtitle: 'Uren per dag · laatste 7 dagen', step: 2, unit: 'Dag' },
  semester: { subtitle: 'Uren per lesweek · semester 1', step: 10, unit: 'Lesweek' },
}

/**
 * Interactie 3: grafiek Week/Semester.
 * Trigger: klik, Enter of Space op "Week" of "Semester" (aria-pressed).
 * Rules: andere data, nieuw maximum, hoogtes herberekend; KPI wisselt mee.
 * Feedback: bars groeien opnieuw van onder (60 ms per bar); hover/focus = tooltip.
 * Loops & modes: eenmalig per wissel; reduced motion = meteen de eindstaat.
 *
 * PRESENTATIE §5 (extra interactie): toggle buttons, geen tabs en geen switch,
 * want het is een contextuele weergave op dit scherm (les Focus on Forms).
 */
export function StudyTimeCard() {
  const [period, setPeriod] = useState<Period>('week')
  const data = studytime[period]
  const total = data.reduce((sum, point) => sum + point.hours, 0)
  const average = total / data.length
  const { subtitle, step, unit } = PERIOD[period]

  function changePeriod(next: Period) {
    // In een transition: React mag de wissel animeren met een view transition.
    startInPageTransition(() => setPeriod(next))
  }

  const description =
    period === 'week'
      ? `${decimal(total)} uur gestudeerd in de laatste 7 dagen, doel ${studytime.weekGoal} uur. Meeste uren op woensdag.`
      : `${decimal(total)} uur gestudeerd dit semester, gemiddeld ${decimal(average)} uur per week. De studietijd stijgt.`

  return (
    <Card title="Studietijd" subtitle={subtitle} icon={Timer}>
      <div className="c-study-time__kpi-row">
        <p className="c-study-time__kpi">
          <span className="text-heading-lg">{decimal(total)} u</span>
          <span className="text-body-sm text-subtle">
            {period === 'week'
              ? `van je weekdoel ${studytime.weekGoal} u`
              : `dit semester · gemiddeld ${decimal(average)} u per week`}
          </span>
        </p>
        <ToggleGroup
          label="Periode"
          value={period}
          onChange={changePeriod}
          options={[
            { value: 'week', label: 'Week' },
            { value: 'semester', label: 'Semester' },
          ]}
        />
      </div>

      {/* key = period: bij een wissel worden de bars opnieuw gemount en groeien ze opnieuw. */}
      <figure className="c-study-time__figure">
        <BarChart
          key={period}
          title={`Studietijd per ${unit.toLowerCase()}`}
          description={description}
          data={data}
          step={step}
          accentIndex={data.length - 1}
        />
        <figcaption className="visually-hidden">{description}</figcaption>
      </figure>

      <ChartTable
        caption={`Studietijd per ${unit.toLowerCase()} in uren`}
        columns={[unit, 'Uren']}
        rows={data.map(point => ({
          id: point.id,
          label: point.long,
          value: decimal(point.hours),
        }))}
      />
    </Card>
  )
}
