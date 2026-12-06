import type { ReactNode } from 'react'
import './Tag.css'

type TagProps = {
  tone?: 'neutral' | 'brand'
  children: ReactNode
}

/** Niet interactief label, bv. "1e jaar" of "Nu bezig". */
export function Tag({ tone = 'neutral', children }: TagProps) {
  return <span className={`c-tag c-tag--${tone}`}>{children}</span>
}

/** "1e jaar" met de volledige uitleg voor screen readers. */
export function YearTag({ year }: { year: number }) {
  return (
    <Tag>
      <abbr title={`vak uit het ${year}e jaar`}>{year}e jaar</abbr>
    </Tag>
  )
}
