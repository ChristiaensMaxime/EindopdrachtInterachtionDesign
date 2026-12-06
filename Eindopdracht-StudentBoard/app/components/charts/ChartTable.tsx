import './ChartTable.css'

type ChartTableProps = {
  caption: string
  columns: [string, string]
  rows: { id: string; label: string; value: string }[]
}

/**
 * Elke grafiek krijgt haar data ook als tabel (les Data visualisatie),
 * uit dezelfde array als de grafiek. Ingeklapt in <details>.
 */
export function ChartTable({ caption, columns, rows }: ChartTableProps) {
  return (
    <details className="c-chart-table">
      <summary className="text-label-md">Toon de data</summary>
      <table>
        <caption className="visually-hidden">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">{columns[0]}</th>
            <th scope="col">{columns[1]}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr key={row.id}>
              <th scope="row">{row.label}</th>
              <td>{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  )
}
