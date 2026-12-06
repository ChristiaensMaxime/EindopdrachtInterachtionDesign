# Student dashboard: projectinstructies

MCT · Interaction design & Data visualisation. Claude Code leest dit bestand bij elke sessie.
De leerstof uit de lessen staat hier als regels. **Bij twijfel gaat de leerstof voor** op algemene "best practices" of je eigen voorkeur. Komt een regel niet uit de slides, dan staat de bron erbij. Staan de slides (PDF) in `leerstof/`, lees dan bij twijfel de juiste PDF in plaats van te gokken.

## Werkwijze

- Antwoord in het Nederlands. Leg kort uit **waarom** en noem de les waar de regel uit komt (bv. "→ les Routing"). Ik wil bijleren, niet enkel een resultaat.
- Code: "AI schrijft JSX in seconden. Jouw taak: de code begrijpen en kritisch reviewen" (les React intro). Schrijf dus leesbare code (kleine componenten, duidelijke namen, geen trucs) en leg per stuk uit wat het doet.
- Werk een taak in één keer volledig en grondig af. Vraag vooraf hoogstens één ding, en alleen als het echt nodig is.
- Ontwerpkeuzes (doelgroep, rangschikking, kleur, font) zijn van mij. Doe een voorstel met motivatie (max. 3 opties), ik beslis. Teksten voor de Figma-cover zijn een voorstel dat ik zelf herschrijf.
- Privacy:
  - Installeer geen packages, doe geen netwerkverzoeken, verwijder niets en schrijf niets buiten deze projectmap zonder het eerst te vragen.
  - Moet ik iets toestaan (een commando, een install, een bestand buiten het project), leg dan eerst in één zin uit wat het doet en waarom.
  - Mock data is realistisch maar fictief: echte vaknamen, datums en cijfers, verzonnen personen. Nooit echte namen, e-mails of studentennummers.
- Code is pas klaar als `npm run lint` en `npm run build` zonder fouten lopen en de checklist onderaan dit bestand gedaan is.
- Sluit **elke** taak af met dit blok:

```
### Wijzigingen
- Toegevoegd: <bestanden of "niets">
- Gewijzigd: <bestand: wat, in 1 regel>
- Verwijderd: <bestanden of "niets">
- Packages (npm): <geïnstalleerd of verwijderd, of "niets">
- Gedeeld met externe diensten: <"niets" of wat, met wie (npm install en npm audit sturen package-namen naar de npm-registry)>
```

## Mijn keuzes (vul ik aan, hou je eraan)

- Doelgroep: …
- 3 vragen die het dashboard in 5 seconden beantwoordt: 1. … 2. … 3. …
- Hoofdkleur: … · Font: … · Icon set: …
- De 2 interacties die ik in deel 2 bouw: 1. … 2. …
- React in JavaScript (.jsx) of TypeScript (.tsx): … (de slides gebruiken beide)

Staat er nog "…" en heb je het nodig voor een taak? Vraag het één keer.

## De opdracht

Een student dashboard: het startscherm dat een student elke dag wil openen om te zien wat er nu belangrijk is voor de studie. Algemeen, geen specifiek platform.

### Deel 1: design in Figma

Coverpagina, 3 à 5 zinnen: welk soort student (niet iedereen volgt het modeltraject, vakken uit verschillende jaren combineren kan), welke 3 vragen in 5 seconden, waarom deze rangschikking.

Verplicht in het dashboard:
- [ ] Navigatie met duidelijke actieve staat + aangepaste mobiele variant
- [ ] Een form element dat echt iets doet (zoekbalk, filter, date picker, select)
- [ ] Datavisualisaties
- [ ] Grid met verschillende soorten inhoud (lijst, kaart, grafiek, kalender), niet telkens dezelfde kaart

Design system:
- [ ] Local variables voor **alle** tokens. Kleur in 2 lagen: base tokens → design tokens (zoals Atlassian)
- [ ] Light/dark via variable modes
- [ ] Components met variants en properties
- [ ] Local text styles op basis van een type scale
- [ ] Overal auto layout
- [ ] Logische layer-namen; pagina's: Cover, Design system, Desktop, Mobile
- [ ] Eerst inspiratie zoeken en voorstellen (dribbble, behance). Geen UI kit, aangepast aan mijn doelgroep

Tonen: dashboard in light **en** dark, states van interactieve onderdelen (hover, focus, actief) en de 2 interacties voor deel 2.

Inhoud is vrij. Inspiratie: deadlines (vak, datum, status te doen/ingediend/te laat), voortgang en punten (studiepunten, evolutie), vakken (docent, lesmoment), lesrooster (lokaal, les/labo/examen), mededelingen (gelezen/ongelezen), studieplanning (taken, pomodoro, weekdoelen), aanwezigheden en examens (countdown), welzijn en campus, profiel en instellingen (thema licht/donker/systeem, compact, taal).

### Deel 2: frontend in React (opdracht volgt)

Wat al vastligt: mock data als JSON of array (geen API, geen backend). CSS variables krijgen dezelfde namen als de Figma variables. De 2 interacties uit Figma worden gebouwd.

### Zo help je bij deel 1

Ik teken zelf in Figma. Jij:
1. Werkt tokens uit (base + design, light + dark) als tabel of JSON, met namen die 1-op-1 Figma variables én CSS variables worden.
2. Berekent contrast met de WCAG-formule voor elk tekst- en UI-paar in beide thema's: tabel met ratio, vereiste (4.5 of 3) en ✓/✗. Een script zonder dependencies in `tools/` mag.
3. Maakt mock data in `src/data/*.json` die het design geloofwaardig maakt en die React in deel 2 meteen kan importeren.
4. Reviewt screenshots of exports tegen de checklist hieronder: per punt ✓/✗ en een concrete fix.
5. Schrijft interacties uit als trigger → rules → feedback → loops & modes (les Micro interactions).

Is er een Figma-koppeling (MCP) actief, lees de waarden daaruit en verzin ze niet.

## Design checklist (lessen Design herhaling + Design checklist)

**Kleur**
- 60-30-10: 60% wit/lichtgrijs (light) of zwart/donkergrijs (dark), 30% grijswaarden (tekst, achtergrond, borders, schaduw), 10% hoofdkleur.
- 1 hoofdkleur (max. 2), fel: hoge brightness en saturation, niet flets en niet te donker.
- Hoofdkleur = accent voor wat moet opvallen (buttons, labels, actieve items). Ze overheerst niet.
- Geen groen, rood, oranje of geel als hoofdkleur: dat zijn system colors (rood = fout/negatief, groen = succes/stijging, oranje/geel = waarschuwing).
- Color scale op dezelfde hue: lichter = saturation omlaag en/of brightness omhoog, donkerder = omgekeerd.
- Light mode of dark mode, niets ertussenin.

**Grijswaarden**: ±10 stappen van (bijna) zwart tot heel lichtgrijs, met een beetje van de hue van de hoofdkleur. Achtergrond/voorgrond (bv. lichtgrijze achtergrond + witte kaders). Borders niet te hard en niet te zacht. Belangrijke tekst donkerder, meta tekst lichter (contrast!).

**Contrast**: leestekst ≥ 4.5:1. UI-elementen, meta tekst en grafieken ≥ 3:1 (absoluut minimum). Tekst op foto: gradient overlay of text-shadow.

**Schaduw**: licht komt van boven. Nooit zwart of grijs, getint met de hue.

**Typografie**
- Geen standaardfont van Windows/Mac. UI-geschikt: sans-serif, hoge x-height, duidelijk verschil tussen I/l/1 en O/0.
- Geen serif voor UI-elementen, geen display font voor body, geen 2 gelijkaardige sans-serifs.
- Min. 12px lowercase, min. 10px uppercase. 14–16px voor tekst en buttons, 12px voor meta en kleine buttons.
- Modular scale (bv. Carbon: 12 · 14 · 16 · 20 · 24 · 28 · 32 · 42). Geen nieuwe stijlen per scherm.
- Weight: geen 100–300 voor body, weinig verschillende weights. Line-height ≥ 1.5 voor kleine tekst (1.4 kan), voor grote tekst nooit kleiner dan de font-size, op de baseline grid.

**Layout**
- Alles op dezelfde afstand van de schermrand. Niets plakt tegen een rand (tekst in buttons en cards). Twijfel je, voeg witruimte toe.
- Spacing scale op een baseline grid (4/8px) voor ruimte tussen en in elementen, line-heights en icon sizes.
- Gestalt: groeperen = minder witruimte, scheiden = meer. Kaders of borders alleen als common ground nodig is.
- Hiërarchie via grootte, weight, kleur, oppervlakte en plaatsing.

**Icons**: monotoon, één set (Phosphor, Untitled UI, Heroicons…), zelfde pixel grid en bounding box, altijd SVG, op ware grootte.

## Design system en tokens (les Design Systems)

- Token = naam + waarde. Tokens voor kleur, type scale, spacing, radius, elevation, opacity en motion (duration, easing).
- **Base tokens** (palet, Figma-collectie "Base"): `gray/50…950`, `brand/100…900`, `red/…`, `green/…`. Componenten gebruiken ze nooit rechtstreeks.
- **Design tokens** (semantisch, collectie "Tokens", modes Light/Dark): verwijzen naar base tokens, bv. `color/text` → `gray/900` (light) of `gray/100` (dark). Andere voorbeelden: `color/text/subtle`, `color/background/surface`, `color/background/brand`, `color/border`, `color/text/danger`. Componenten gebruiken alleen deze laag.
- Namen: Figma `color/text/subtle` = CSS `--color-text-subtle`.
- Spacing zoals Atlassian: `space/050` = 4px, `100` = 8, `150` = 12, `200` = 16, `300` = 24, `400` = 32, `600` = 48, `800` = 64.

## Affordances en states (les Affordances)

- Pattern affordances voor gevestigde patronen (nav bar, logo, account rechtsboven, toggle switch). Iets dat echt gebruikt moet worden krijgt meer signifiers (label, icon, nadruk, kleur).
- Hidden affordance (reveal on hover) enkel voor minder belangrijke acties, en ook bereikbaar via focus en touch.
- Geen false affordances: onderlijnd = link, een groene knop verwijdert niets.
- Negative affordance (disabled): gedempt, maar niet enkel via kleur.
- Elk interactief component heeft states: default, hover, focus (zichtbare focus ring, ≥ 3:1), active/pressed, selected/current, disabled en (voor inputs) error.

## Accessibility (les Accessibility)

In het design:
- AA in **beide** thema's (zie Contrast). Nooit info enkel via kleur: deadline-status = icoon + tekst + kleur, actieve nav = indicator + weight + kleur.
- Focus-staat zichtbaar op alles wat klikbaar is. Logische leesvolgorde = focusvolgorde. Voorzie een skip link.
- Forms: altijd een zichtbaar label (placeholder is geen label), fouten inline bij het veld.
- Keuze-controls (les Focus on Forms): switch = instant, binair (compacte weergave). Thema met 3 opties = radio group of select, geen switch. Toggle buttons = contextuele weergave op dit scherm (bv. Week/Maand). Checkbox nooit vormgeven als radio.

In de code:
- Eerste regel van ARIA: gebruik een native element als dat bestaat. Geen ARIA is beter dan slechte ARIA. Een role is een belofte: `role="tab"` betekent dat je de pijltjestoetsen zelf bouwt.
- Navigeren = een link (intern `<Link>`/`<NavLink>`, extern `<a href>`). Iets doen = `<button type="button">`. Nooit een button in een link.
- Landmarks: `header`, `nav`, `main`, `aside`, `footer`, zonder dubbele role. Meerdere `nav`'s krijgen elk een `aria-label`. Een `section` wordt alleen een landmark met `aria-labelledby`.
- Elke control heeft een naam. Icon-only: `aria-label` op de button + `aria-hidden="true"` op de svg. Extra hint via `aria-describedby`.
- States: `aria-current="page"` · `aria-expanded` + `aria-controls` · `aria-pressed` (toggle button) · `role="switch"` + `aria-checked` · `aria-invalid`. Nooit `aria-hidden` op iets dat focus kan krijgen.
- Popover API voor dropdowns en menu's (Esc, light dismiss, focus terug naar de knop). `<details name="…">` voor een accordion. `<dialog>` via `command="show-modal"` + `commandfor`, of via `showModal()`.
- Live region voor statusmeldingen, bv. "4 deadlines gevonden": `aria-live="polite"`, en het element staat al in de DOM voor de tekst verandert. `role="alert"` alleen voor dringende fouten.
- `<html lang="nl">`, per pagina een zinvolle `<title>`, een skip link naar `main`, DOM-volgorde = visuele volgorde. Afkortingen in `<abbr title="studiepunten">SP</abbr>`.
- Geen onverwachte contextwissel bij focus of input. Tijdslimieten (pomodoro) en bewegende content zijn pauzeerbaar.

## Forms (les Focus on Forms)

- Altijd een `<form>` (Enter werkt). In React: `onSubmit` + `preventDefault()`.
- Elk veld heeft `<label htmlFor>` + `id` + `name`. Juiste type: `search`, `date`, `time`, `number`, `range`… Behoud de native `<select>` (beter op smartphone).
- `<button>` in plaats van `<input type="submit">`, en altijd met `type`.
- Welke control? checkbox = bevestiging nodig, meerdere opties, één ja/nee · switch = instant effect, binair aan/uit · toggle buttons = contextuele state op dit scherm · radio = 1 uit een groep (zelfde `name`), nooit voor één binaire keuze.
- Validatie: `required`, `min`/`max`/`step` om fouten te voorkomen, `:user-invalid` + JS. De fout staat inline onder het veld, met `aria-invalid="true"` en `aria-describedby` naar de boodschap.
- Layout: 1 kolom. Wat logisch samenhoort mag inline. Veldbreedte = verwachte invoer. Duidelijke knoptekst ("Filter toepassen", geen "OK"). Groepeer met `fieldset` + `legend`.
- States: hover, active, focus-visible, disabled (wordt niet verzonden), readonly (wordt wel verzonden).

## Datavisualisatie (lessen Data visualisatie + SVG)

Per grafiek: welke vraag beantwoordt ze, welke soort data, wat wil ik tonen?

| Tonen | Gebruik | Vermijd |
|---|---|---|
| Vergelijking | bar (horizontaal + gesorteerd bij lange labels), gegroepeerd max. 2–3 reeksen | radar bij veel items |
| Trend | line, area, small multiples | pie, > 4 lijnen |
| Deel van geheel | donut/pie (max. 4–6 delen), stacked bar | pie met veel delen |
| Verdeling | histogram, box plot | enkel het gemiddelde |
| Correlatie | scatter, bubble | 2 lijnen met dubbele y-as |

Ontwerp:
- Losse perioden (totaal per week of maand) = bar. Doorlopende waarde = line.
- Donut: goed voor één waarde tegenover een totaal (bv. studiepunten). Waarde in het midden of bij het label.
- Dashboard: een algemene titel volstaat (de data verandert). Eenheden in ondertitel of as. Y-as van een bar chart begint bij 0.
- Weg met de ruis: lichte gridlines, geen kader, geen 3D, geen schaduw. Grijs voor context, één accentkleur voor de boodschap. Labels direct bij de data in plaats van een legende.
- Kleur: categorisch max. 5–6 (zelfde groep overal dezelfde kleur, grijs = "andere"). Sequentieel = 1 tint van licht naar donker, met een schaal. Divergerend = blauw/oranje (niet rood/groen) rond een zinvol midden.
- Niet enkel kleur: labels, vormen, lijnstijlen. Contrast ≥ 3:1.
- Mobiel: horizontale bars, minder labels, of een sparkline of tabel.
- Interactie (hover/focus highlight, tooltip, filter) werkt ook met keyboard en touch. Animatie eenmalig, 200–600ms, uit te schakelen.
- Elke grafiek krijgt een naam, een korte beschrijving met de boodschap, en de data ook als tabel.

In code:
- Zelf in inline SVG: sparkline, donut, progress ring, eenvoudige bar chart. Een library (in React: Recharts) bij echte assen, veel data of tooltips: eerst vragen. Ook dan gelden dezelfde tokens en a11y-regels.
- Kies een `viewBox` waarmee je makkelijk rekent (bv. `0 0 100 50`). De y-as loopt naar beneden: `height = value / max * H` en `y = H - height`. Reken opnieuw als de data verandert.
- Bar: elk item krijgt een vak (bv. 14 bar + 6 ruimte). Line: `<polyline>` met `fill: none`. Area: `<polygon>` met dezelfde punten + de 2 onderste hoeken. Punten: `<circle>`.
- Donut: `viewBox="0 0 42 42"`, `r="15.9155"` (omtrek 100), `stroke-dasharray="72 28"` (= 72%), `transform="rotate(-90 21 21)"` om op 12 uur te starten.
- Sparkline met `aria-hidden="true"`, de waarde als tekst ernaast. Volle breedte: `preserveAspectRatio="none"` + `vector-effect: non-scaling-stroke`, labels dan in HTML.
- Geen z-index: wat eerst staat ligt onder (gridlines eerst). Ruimte voor labels in de viewBox (bv. `-10 0 115 60`), tekst uitlijnen met `text-anchor` en `dominant-baseline`. Markers in `<defs>`, id's uniek op de pagina (`useId()`).
- Geen `fill`-, `stroke`- of `style`-attributen: classes + CSS met tokens (`fill: var(--chart-1)`) of `currentColor`. Dan werkt dark mode vanzelf.
- Toegankelijk: decoratief = `aria-hidden="true"`. Informatief = `role="img"` + `aria-labelledby` naar `<title>` (naam) en `<desc>` (boodschap). `<figure>` + `<details><summary>Toon de data</summary><table>` met `<caption>` en `th scope`, uit dezelfde data-array. Tooltip en highlight werken ook via focus en touch.
- Animatie: bars laten groeien met `transform-box: fill-box; transform-origin: bottom;` + keyframes `from { scale: 1 0; }` en delay `calc(var(--i) * 60ms)`. Lijn tekenen: `pathLength="1"`, `stroke-dasharray: 1`, `stroke-dashoffset` van 1 naar 0. Eenmalig bij het laden. Met Motion mag ook `motion.rect` of `motion.path` met `pathLength`.
- Highlight: `.chart:has(.bar:hover) .bar:not(:hover) { opacity: 0.4; }` (ook voor `:focus-visible`). Reduced motion: animatie uit **en** `stroke-dashoffset: 0`, anders blijft de lijn onzichtbaar.
- Typische fouten: bars hangen bovenaan (y-as niet omgekeerd) · hoogste bar te klein of buiten beeld (verkeerd maximum) · donut start op 3 uur (geen `rotate(-90)`) · afgesneden labels (buiten de viewBox) · animatie uit de verkeerde hoek (`transform-origin` zonder `transform-box`) · dark mode werkt niet (hardcoded `fill`) · onzichtbaar voor een screen reader (geen `role`, `title` of tabel). Reken één waarde zelf na en verander één waarde om te testen.

## CSS (lessen CSS Variables + CSS Nesting)

Tokens als CSS variables, in 3 niveaus:
1. **Base tokens** (palet): `--gray-100`, `--brand-600`. Worden alleen gebruikt in niveau 2.
2. **Design tokens** (semantisch, op `:root`): `--color-text`, `--color-background-surface`, `--space-200`. Formule: `--concept-modifier-state-property`.
3. **Component variables**: `--block__element--modifier-state-property`. Hun waarde is **altijd** een design token.

```css
.c-alert {
  --c-alert-padding: var(--space-200);
  --c-alert-background: var(--color-background-surface);
  padding: var(--c-alert-padding);
  background-color: var(--c-alert-background);
}
.c-alert--error { --c-alert-background: var(--color-background-danger); }
```

- Geen hardcoded kleur, spacing, radius of font-size in componenten. Namen identiek aan de Figma variables.
- Variables zijn case sensitive. Rekenen kan alleen met `calc()`. Fallback: `var(--x, var(--y))`. Een property-naam kan geen variable zijn. Cascade en inheritance werken: herdefiniëren in een `@media` of op een parent mag.
- `rem` voor font-size en spacing, zodat de lettergrootte van de browser gerespecteerd wordt (les Accessibility).
- Thema (licht / donker / systeem): alleen de design tokens wisselen.

```css
:root { --color-text: var(--gray-900); --color-background: var(--gray-50); }
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) { --color-text: var(--gray-100); --color-background: var(--gray-950); }
}
:root[data-theme="dark"] { --color-text: var(--gray-100); --color-background: var(--gray-950); }
```

- Nesting (native, geen preprocessor): `&:hover` = `.demo:hover`, maar `:hover` zonder `&` = `.demo :hover` (descendant!). `&.is-open` = `.card.is-open`. `.header &` = `.header .card`. `&__header` is **niet** `.card__header`: schrijf BEM-elementen als aparte regel. `@media` mag genest. Nest niet dieper dan nodig.
- Style op de state die al in de HTML staat: `[aria-current="page"]`, `[aria-expanded="true"]`, `[aria-invalid="true"]`, `:checked`, `:user-invalid`, `[open]`, `:popover-open`, `:has()`. Geen extra class als er een attribuut is.
- Parent zet variables, child beslist: `.link:hover { --link-arrow-translate: 0.5rem; }`.
- Focus: `:focus-visible` met een duidelijke ring (≥ 3:1). Nooit `outline: none` zonder vervanging.

## Motion en micro interactions (les Micro interactions)

- Schrijf een interactie eerst uit: trigger → rules → feedback → loops & modes. In React: state → attribuut (bij voorkeur ARIA) of class → CSS doet de feedback. Duidelijke feedback bij voltooien en verwijderen (bv. een taak afvinken).
- Zet de transition op de **initiële** state, dan werkt ze in beide richtingen.
- Animeer `opacity`, `translate`, `scale`, `rotate`. Geen width, height, top of left. `will-change` spaarzaam.
- Duration: UI 200–500ms, hover en selection controls ±100–200ms. < 100ms zie je niet, > 1s is hinderlijk. Grotere afstand = langer.
- Frequentie: wat tientallen keren per dag gebeurt (menu, tabs, checkbox) = 100–200ms `ease-out` of geen transition, geen bounce. Eén keer per sessie mag meer karakter hebben.
- `ease-out` voor wat binnenkomt, `ease-in` voor wat vertrekt. Back/bounce alleen voor beweging (niet voor kleur) en zelden.

```css
:root {
  --duration-fast: 150ms; --duration-normal: 300ms;
  --ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1);
  --ease-in-quart: cubic-bezier(0.5, 0, 0.75, 0);
  --ease-out-back: cubic-bezier(0.34, 1.56, 0.64, 1);
}
```

- `display` animeren: `transition-behavior: allow-discrete` + `@starting-style`. `height: auto`: `interpolate-size: allow-keywords` (check caniuse, het moet ook zonder werken).
- `animation` alleen voor getimede dingen (loader, eenmalige intro). Geen animatie zonder actie van de gebruiker. Niets knippert meer dan 3 keer per seconde.
- Elke animatie heeft een `prefers-reduced-motion: reduce`-variant. Debug in DevTools > Animations (vertraag naar 10–25%).

## View transitions (lessen View transitions + Routing, React 19.3+)

- `import { ViewTransition, startTransition } from 'react'`. Check met `npm ls react` dat de versie 19.3 of hoger is.
- Paginawissel: zet in de layout `<ViewTransition><main><Outlet /></main></ViewTransition>`. React Router zet navigaties zelf in een transition, dus de cross-fade werkt meteen. Laat de boundary staan, zonder `key`.
- Eigen state (bv. Week/Maand): `startTransition(() => setView('maand'))`. Een gewone `setState` animeert niet.
- `<ViewTransition>` staat vóór elk DOM-element: zet er geen `<div>` boven, anders werken enter en exit niet.
- Eigen animatie: geef een class mee (`enter="slide-in" exit="slide-out" default="none"`). Richting kiezen: `addTransitionType('next')` binnen de `startTransition`.
- Shared element (bv. vakkaart → detailpagina): aan beide kanten ``<ViewTransition name={`course-${course.id}`}>``. Een naam mag maar één keer tegelijk gemount zijn in de hele app.
- In CSS schrijf je enkel de animatie, op die class. Boom: `::view-transition` > `-group()` > `-image-pair` > `-old` / `-new`. Zet `both` erbij, anders springt het oude beeld terug zodra zijn animatie klaar is.

```css
@keyframes slide-in { from { opacity: 0; translate: 0 1rem; } }
@keyframes slide-out { to { opacity: 0; translate: 0 -1rem; } }
::view-transition-new(.slide-in) { animation: slide-in var(--duration-normal) var(--ease-out-quart) both; }
::view-transition-old(.slide-out) { animation: slide-out var(--duration-fast) var(--ease-in-quart) both; }

@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) { animation: none !important; }
}
```

- React zet animaties niet zelf uit bij reduced motion: die media query is verplicht.
- Niet doen: zelf `document.startViewTransition()` of `flushSync` gebruiken (dat onderbreekt React) en `view-transition-name` in CSS zetten. Ook niet: `<Link viewTransition>` (staat in de slides), `useViewTransitionState` en de NavLink-class `transitioning`. Die zijn sinds React Router 8.5 (okt 2026) deprecated (bron: React Router changelog en react.dev).
- Terug en vooruit in de browser animeren soms niet. Dat is normaal, geen bug.

## Het React-project opzetten (lessen React intro + Routing in React)

Kijk eerst in `package.json` en de bestaande bestanden welke versies en werkwijze het project gebruikt, en volg die.

- Stack: Vite · React 19.3+ · React Router v8. Optioneel, pas na mijn ja: Motion en Recharts. Styling = eigen CSS volgens dit bestand, geen Tailwind of UI-kit tenzij ik het vraag.
- Nieuw project:
  - Map zonder spaties of speciale tekens, niet in OneDrive of een andere cloudmap. Het project staat in git.
  - `npm create vite@latest` → React → JavaScript of TypeScript (zie Mijn keuzes). Projectnaam `.` = in de huidige map (handig na een `git clone`).
  - Node-versie vastleggen voor `nvm use`. In PowerShell: `node -v | Out-File -Encoding utf8 .nvmrc` (utf8, niet utf16). React Router v8 vraagt Node 22.22+ (bron: React Router changelog).
  - Prettier zoals in de les: `semi: false`, `singleQuote: true`, `tabWidth: 2`, `trailingComma: "all"`, `arrowParens: "avoid"`, `printWidth: 80`, `endOfLine: "lf"`.
  - ESLint: alleen flat config (`eslint.config.js`). `.eslintrc` werkt niet meer sinds ESLint 10.
- Commando's: `npm run dev` (dev server met hot reload) · `npm run build` · `npm run preview` (de build testen) · `npm run lint`.
- Packages (les React intro, "Veiligheid & AI"): AI verzint soms packages die niet bestaan (slopsquatting). Stel je er een voor: exacte naam, npmjs.com-link en waarom het niet zonder kan. Ik check downloads, onderhoud en auteur. Minder dependencies = minder risico.
- `npm install x` = nodig in de app, `npm install -D x` = enkel tijdens ontwikkelen. Daarna `npm audit`.
- `package-lock.json` altijd committen, `node_modules` nooit (staat in `.gitignore`). Kapot? Map verwijderen en `npm install` (of `npm ci`).

Mappen (voorstel; volg een bestaande structuur als die er al is, `.tsx` bij TypeScript):

```
src/
  main.jsx      createRoot + BrowserRouter (+ MotionConfig)
  App.jsx       de routes
  layouts/      AppLayout: header, nav, <Outlet />
  pages/        één component per route
  components/   kleine herbruikbare componenten, elk met eigen .css ernaast; charts/ voor grafieken
  data/         mock data (*.json)
  styles/       tokens.css (base + design tokens), global.css
```

## React-code (les React intro)

- React is data driven: data verandert → de UI update. Data stroomt in één richting: state → view, events → state.
- Alleen functional components. Elk onderdeel van de UI is een component: splits op in kleine stukken. Naam met hoofdletter, één component per bestand, bestandsnaam = componentnaam.
- JSX is JavaScript: `className` en `htmlFor`, `{}` voor expressies. HTML kan je niet zomaar plakken.
- Props zijn read-only. Destructure ze: `function DeadlineItem({ deadline, onToggle }) {…}`.
- Conditioneel renderen: ternary of early return. Valkuil: `{items.length && <List />}` toont `0`. Schrijf `items.length > 0 &&`.
- Lijsten: `.map()` met een `key` die uniek en stabiel is en uit de data komt (`deadline.id`), niet de index.
- Nooit `document.querySelector`, `getElementById` of `innerHTML` in een component: dat passeert de virtual DOM en maakt React zinloos. DOM-element nodig (focus, meten)? `useRef`. In React 19 is `ref` een gewone prop, `forwardRef` is niet meer nodig.
- Named imports (`import { useState } from 'react'`): alleen wat je importeert komt in de bundle (tree shaking, les Routing).
- Hooks alleen bovenaan een component of custom hook, nooit in een `if` of lus (bron: react.dev, Rules of Hooks).
- `useState`: state is een snapshot per render, de nieuwe waarde staat er pas bij de volgende render. Hangt de nieuwe waarde af van de vorige: `setCount(prev => prev + 1)`.
- Hou state minimaal. Wat je kan berekenen (gefilterde lijst, totaal studiepunten, aantal te laat) bereken je tijdens het renderen, niet in extra state en niet in een effect (bron: react.dev, "You Might Not Need an Effect"):

```jsx
const visible = deadlines.filter(d =>
  d.course.toLowerCase().includes(query.toLowerCase()),
)
```

- `useEffect` alleen om te synchroniseren met iets buiten React (timer, event listener, localStorage). Dependencies: geen array = elke render (gevaarlijk), `[]` = één keer, `[x]` = als x verandert. Ruim op met een return:

```jsx
useEffect(() => {
  if (!isRunning) return
  const id = setInterval(() => setSecondsLeft(s => s - 1), 1000)
  return () => clearInterval(id)
}, [isRunning])
```

- Context alleen voor echt app-brede data (thema, taal). React 19: `<ThemeContext value={…}>` zonder `.Provider`, lezen met `useContext(ThemeContext)`. Anders gewoon props.
- Geen `useMemo`, `useCallback` of `memo` "voor de zekerheid": dat doet de React Compiler grotendeels automatisch.
- Mock data: `import deadlines from '../data/deadlines.json'`. Geen fetch en geen loaders.

## Routing (les Routing in React, React Router v8)

- `npm i react-router` en importeer alles uit `'react-router'`. `react-router-dom` bestaat niet meer in v8. Nooit de oude v5-manier met `<Switch>`.
- Volg de werkwijze van het project. Beide staan in de les: declaratief (`<BrowserRouter>` + `<Routes>`) of een route config (`routes.ts` met `index`, `route`, `layout`, `prefix`). Declaratief:

```jsx
// main.jsx
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
)

// App.jsx
<Routes>
  <Route element={<AppLayout />}>
    <Route index element={<DashboardPage />} />
    <Route path="vakken" element={<CoursesPage />} />
    <Route path="vakken/:courseId" element={<CourseDetailPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Route>
</Routes>
```

- Layout-route met `<Outlet />` voor wat blijft staan (header, nav). Een layout is geen deel van de URL.
- Intern navigeren met `<Link to>` of `<NavLink to>`. Een gewone `<a href>` herlaadt de hele SPA. Externe links blijven `<a href>`.
- Nav: `<NavLink>` zet zelf `aria-current="page"` en de class `active` op de actieve link. Style op `[aria-current="page"]`, met meer dan alleen kleur. `end` gebruik je als een link op subpagina's niet actief mag blijven.
- URL-parameters: `const { courseId } = useParams()`. Bestaat het vak niet in de mock data: nette melding, geen crash.
- Elke pagina heeft één `<h1>` en een eigen `<title>` in de component (React 19 zet die in de `<head>`). Page titles horen bij WCAG (les Accessibility).
- Een paginawissel verandert content zonder dat de focus verplaatst, dus een screen reader merkt niets (les Accessibility). Zet na navigatie de focus op de `<h1>` van de nieuwe pagina (`tabIndex={-1}`), niet bij de eerste keer laden.
- Loaders, protected routes en middleware bestaan, maar een SPA met mock data heeft ze niet nodig (les: "weet dat het kan").

## Motion, de library (les Animations in React)

Eerst denken, dan kiezen:
1. CSS: hover, focus en kleine state-wissels. Scroll-driven animations werken sinds okt 2026 in alle browsers.
2. `<ViewTransition>`: pagina's en elementen die verschijnen, verdwijnen of verhuizen.
3. Motion: wat CSS niet (goed) kan, zoals springs, gestures (drag, tap), animaties aan elkaar ketenen en layout-animaties.

- `npm install motion` (na mijn ja). Niet `framer-motion`, dat is de oude naam. `import { motion, AnimatePresence, MotionConfig } from 'motion/react'`. Geen Motion+ (betalend) en geen tweede library zoals GSAP ernaast.
- Elk HTML- en SVG-element heeft een motion-variant (`motion.div`, `motion.li`, `motion.circle`) en gewone props blijven werken. Declaratief: `animate` volgt de state, zonder re-renders.
- Exit-animatie bij verwijderen (bv. een afgevinkte taak): `<AnimatePresence>` rond de conditionele of gemapte elementen. Die krijgen een `key` en een `exit`-prop.
- Tijden in seconden, met dezelfde waarden als de CSS-tokens: `transition={{ duration: 0.15, ease: [0.25, 1, 0.5, 1] }}` = `--duration-fast` + `--ease-out-quart`. Zet ze samen in `src/motion.js`.
- Animeer `x`, `y`, `scale` en `opacity`. Geen `width` of `height`: gebruik de `layout`-prop.
- Reduced motion: `<MotionConfig reducedMotion="user">` rond de app, want standaard staat het op `"never"`. Dan vallen transform- en layout-animaties weg en blijft opacity werken. Maatwerk: `useReducedMotion()` (bron: motion.dev docs).
- De frequentieregels uit de les Micro interactions blijven gelden: wat vaak gebeurt is kort en zonder bounce.

## Controleer voor je "klaar" zegt

Waar AI-gegenereerde React-code vaak de mist in gaat (recapvraag les React intro):
- Verouderde API's: `react-router-dom`, `<Switch>`, `framer-motion`, `.eslintrc`, class components, `forwardRef`, `.Provider`.
- `document.querySelector` of `innerHTML` in plaats van state en refs. `<a href>` voor interne links. `class` of `for` in JSX.
- `useEffect` zonder dependency-array, of om data te filteren of state te kopiëren.
- State meteen na `setX` lezen, of twee keer `setCount(count + 1)` (dat geeft +1, niet +2).
- Geen `key`, of de index als key.
- Packages die niet bestaan, of een library voor iets wat CSS al kan.
- Een animatie zonder reduced-motion-variant. Hardcoded kleuren of px in `style={{…}}` in plaats van tokens.

Testen:
- `npm run lint` en `npm run build` zonder fouten.
- Keyboard: Tab, Shift+Tab, Enter, Space, Esc. Is de focus altijd zichtbaar?
- Lighthouse + Accessibility tree (DevTools > Elements > Accessibility): rol, naam en state per element.
- Dark mode en reduced motion emuleren (DevTools > Rendering). Bij grafieken: één waarde zelf narekenen.
- Heb je een browser-tool: open de pagina en bekijk een screenshot. Vraag mij daarna een screen reader-test te doen (NVDA of Verteller: Ctrl+Win+Enter).
