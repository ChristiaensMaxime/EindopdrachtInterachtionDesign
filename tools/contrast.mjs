// Contrastcheck voor de design tokens (WCAG 2.x), zonder dependencies.
// Gebruik: node tools/contrast.mjs
// Leest tools/tokens.json, lost elk design token op naar zijn base token
// (per thema) en berekent de contrastratio voor elk paar in "pairs".
// Schrijft het resultaat als Markdown-tabel naar tools/contrast-report.md.

import { readFileSync, writeFileSync } from 'node:fs'

const file = new URL('./tokens.json', import.meta.url)
const { base, tokens, pairs } = JSON.parse(readFileSync(file, 'utf8'))

// "#2D75D5" -> [45, 117, 213]
function hexToRgb(hex) {
  const value = hex.replace('#', '').slice(0, 6)
  return [0, 2, 4].map(i => parseInt(value.slice(i, i + 2), 16))
}

// WCAG: relatieve luminantie van een sRGB-kleur
function luminance(hex) {
  const [r, g, b] = hexToRgb(hex).map(channel => {
    const c = channel / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

// WCAG: (L1 + 0.05) / (L2 + 0.05), met L1 de lichtste kleur
function contrast(hexA, hexB) {
  const [light, dark] = [luminance(hexA), luminance(hexB)].sort((a, b) => b - a)
  return (light + 0.05) / (dark + 0.05)
}

// design token + thema -> hex (via de base token)
function resolve(tokenName, theme) {
  const token = tokens[tokenName]
  if (!token) throw new Error(`Onbekend token: ${tokenName}`)
  const baseName = token[theme]
  const hex = base[baseName]
  if (!hex) throw new Error(`Onbekend base token: ${baseName}`)
  return { baseName, hex }
}

const rows = []
let failures = 0

for (const pair of pairs) {
  const cells = [pair.what, `\`${pair.fg}\` op \`${pair.bg}\``, pair.min]
  for (const theme of ['light', 'dark']) {
    const fg = resolve(pair.fg, theme)
    const bg = resolve(pair.bg, theme)
    const ratio = contrast(fg.hex, bg.hex)
    const ok = ratio >= pair.min
    if (!ok) failures++
    cells.push(`${ratio.toFixed(2)} ${ok ? '✓' : '✗'}`)
  }
  rows.push(`| ${cells.join(' | ')} |`)
}

const report = [
  '# Contrastrapport design tokens',
  '',
  'Gegenereerd met `node tools/contrast.mjs` uit `tools/tokens.json` (WCAG 2.x-formule).',
  'Vereiste: 4.5:1 voor tekst, 3:1 voor UI-elementen, iconen en grafieken.',
  '',
  '| Wat | Paar | Vereist | Light | Dark |',
  '|---|---|---|---|---|',
  ...rows,
  '',
  failures === 0
    ? 'Alle paren halen de vereiste ratio in beide thema\'s.'
    : `${failures} paar/paren halen de vereiste ratio niet.`,
  '',
].join('\n')

writeFileSync(new URL('./contrast-report.md', import.meta.url), report)
console.log(report)
process.exitCode = failures === 0 ? 0 : 1
