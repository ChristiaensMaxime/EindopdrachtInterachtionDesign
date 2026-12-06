# Contrastrapport design tokens

Gegenereerd met `node tools/contrast.mjs` uit `tools/tokens.json` (WCAG 2.x-formule).
Vereiste: 4.5:1 voor tekst, 3:1 voor UI-elementen, iconen en grafieken.

| Wat | Paar | Vereist | Light | Dark |
|---|---|---|---|---|
| Leestekst op kaart | `color/text` op `color/background/surface` | 4.5 | 17.60 ✓ | 16.40 ✓ |
| Leestekst op achtergrond (h1) | `color/text` op `color/background` | 4.5 | 16.40 ✓ | 17.86 ✓ |
| Meta tekst op kaart | `color/text/subtle` op `color/background/surface` | 4.5 | 7.19 ✓ | 10.74 ✓ |
| Meta tekst op achtergrond | `color/text/subtle` op `color/background` | 4.5 | 6.70 ✓ | 11.70 ✓ |
| Meta tekst op hover-rij | `color/text/subtle` op `color/background/surface/hover` | 4.5 | 6.70 ✓ | 9.14 ✓ |
| Placeholder in input | `color/text/subtlest` op `color/background/input` | 4.5 | 4.67 ✓ | 5.86 ✓ |
| As-labels grafiek | `color/text/subtlest` op `color/background/surface` | 4.5 | 4.67 ✓ | 5.38 ✓ |
| Link / brand tekst op kaart | `color/text/brand` op `color/background/surface` | 4.5 | 5.98 ✓ | 9.80 ✓ |
| Actieve nav-tekst | `color/text/brand` op `color/background/brand/subtle` | 4.5 | 5.30 ✓ | 8.16 ✓ |
| Primaire knop | `color/text/on-brand` op `color/background/brand` | 4.5 | 4.55 ✓ | 4.55 ✓ |
| Primaire knop hover | `color/text/on-brand` op `color/background/brand/hover` | 4.5 | 5.98 ✓ | 5.98 ✓ |
| Primaire knop pressed | `color/text/on-brand` op `color/background/brand/pressed` | 4.5 | 8.17 ✓ | 8.17 ✓ |
| Danger knop (Afmelden) | `color/text/on-danger` op `color/background/danger` | 4.5 | 5.22 ✓ | 5.22 ✓ |
| Danger knop hover | `color/text/on-danger` op `color/background/danger/hover` | 4.5 | 7.44 ✓ | 7.44 ✓ |
| Danger knop pressed | `color/text/on-danger` op `color/background/danger/pressed` | 4.5 | 9.63 ✓ | 9.63 ✓ |
| Danger knop t.o.v. kaart | `color/background/danger` op `color/background/surface` | 3 | 5.22 ✓ | 3.37 ✓ |
| Secundaire knop / chip | `color/text` op `color/background/neutral` | 4.5 | 15.38 ✓ | 13.95 ✓ |
| Secundaire knop hover | `color/text` op `color/background/neutral/hover` | 4.5 | 13.50 ✓ | 10.33 ✓ |
| Secundaire knop pressed | `color/text` op `color/background/neutral/pressed` | 4.5 | 10.74 ✓ | 6.70 ✓ |
| Ghost knop pressed | `color/text/brand` op `color/background/neutral/hover` | 4.5 | 4.59 ✓ | 6.17 ✓ |
| Tooltip | `color/text/inverse` op `color/background/inverse` | 4.5 | 17.60 ✓ | 16.40 ✓ |
| Datumblok / tekst op blauw vlak | `color/text/accent` op `color/background/accent` | 4.5 | 7.24 ✓ | 11.02 ✓ |
| Les-blok: titel | `color/text` op `color/background/accent` | 4.5 | 15.59 ✓ | 13.66 ✓ |
| Les-blok: meta | `color/text/subtle` op `color/background/accent` | 4.5 | 6.37 ✓ | 8.95 ✓ |
| Labo-blok: titel | `color/text` op `color/background/accent/strong` | 4.5 | 13.22 ✓ | 10.31 ✓ |
| Labo-blok: meta | `color/text/subtle` op `color/background/accent/strong` | 4.5 | 5.40 ✓ | 6.75 ✓ |
| Labo-blok: tijd | `color/text/accent` op `color/background/accent/strong` | 4.5 | 6.14 ✓ | 8.31 ✓ |
| Icon op blauwe tegel | `color/icon/accent` op `color/background/accent` | 3 | 5.30 ✓ | 8.16 ✓ |
| Icon in labo-blok | `color/icon` op `color/background/accent/strong` | 3 | 5.40 ✓ | 6.75 ✓ |
| Ghost knop hover | `color/text/brand` op `color/background/neutral` | 4.5 | 5.23 ✓ | 8.33 ✓ |
| Tag neutraal / badge Te doen | `color/text/subtle` op `color/background/neutral` | 4.5 | 6.28 ✓ | 9.14 ✓ |
| Tag Nu bezig / huidige les | `color/text/brand` op `color/background/brand/subtle` | 4.5 | 5.30 ✓ | 8.16 ✓ |
| Badge Te laat | `color/text/danger` op `color/background/danger/subtle` | 4.5 | 6.51 ✓ | 8.10 ✓ |
| Badge Ingediend | `color/text/success` op `color/background/success/subtle` | 4.5 | 6.35 ✓ | 8.48 ✓ |
| Badge Te doen | `color/text/warning` op `color/background/warning/subtle` | 4.5 | 6.01 ✓ | 8.63 ✓ |
| Foutmelding onder veld | `color/text/danger` op `color/background/surface` | 4.5 | 7.44 ✓ | 8.94 ✓ |
| Icon op kaart | `color/icon` op `color/background/surface` | 3 | 7.19 ✓ | 10.74 ✓ |
| Actief nav-icon | `color/icon/brand` op `color/background/brand/subtle` | 3 | 4.03 ✓ | 5.57 ✓ |
| Icon Te laat | `color/icon/danger` op `color/background/danger/subtle` | 3 | 4.57 ✓ | 5.40 ✓ |
| Icon Ingediend | `color/icon/success` op `color/background/success/subtle` | 3 | 4.43 ✓ | 6.33 ✓ |
| Icon Te doen | `color/icon/warning` op `color/background/warning/subtle` | 3 | 4.01 ✓ | 6.65 ✓ |
| Rand input / checkbox | `color/border/input` op `color/background/surface` | 3 | 3.27 ✓ | 3.77 ✓ |
| Rand input op input-vlak | `color/border/input` op `color/background/input` | 3 | 3.27 ✓ | 4.10 ✓ |
| Focus ring op kaart | `color/border/focus` op `color/background/surface` | 3 | 4.55 ✓ | 6.68 ✓ |
| Focus ring op achtergrond | `color/border/focus` op `color/background` | 3 | 4.24 ✓ | 7.28 ✓ |
| Rand input fout | `color/border/danger` op `color/background/input` | 3 | 5.22 ✓ | 6.49 ✓ |
| Primaire knop / checkbox aan t.o.v. kaart | `color/background/brand` op `color/background/surface` | 3 | 4.55 ✓ | 3.87 ✓ |
| Grafiek accent (bar, donut) | `color/chart/accent` op `color/background/surface` | 3 | 4.55 ✓ | 6.68 ✓ |
| Grafiek context (grijze bars) | `color/chart/context` op `color/background/surface` | 3 | 4.67 ✓ | 3.77 ✓ |

Alle paren halen de vereiste ratio in beide thema's.
