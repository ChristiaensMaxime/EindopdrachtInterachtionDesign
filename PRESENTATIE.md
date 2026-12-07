# Studieboard: samenvatting voor de presentatie

Spiekbrief per vraag van de opdracht: wat je toont, waar het in de code staat en wat je erbij zegt.
Paden zijn relatief vanaf de repo-root. De app start met `npm run dev` in `Eindopdracht-StudentBoard/`.

---

## 1. Doelgroep, 3 vragen, rangschikking

**Gebruiker:** een MCT-student met een flexibel traject. Persona "Luna Christiaens" zit in het 2e jaar en neemt nog vakken uit het 1e jaar op (Programming Fundamentals als herkansing, Computer Networks). Ze combineert dus vakken uit 2 jaren. Daarom krijgen 1e-jaarsvakken overal een `1e jaar`-tag.

**De 3 vragen die het dashboard in 5 seconden beantwoordt:**
1. Wat moet ik deze week indienen? → kaart "Deze week indienen"
2. Waar en wanneer is mijn volgende les? → kaart "Vandaag"
3. Hoe sta ik ervoor met mijn studiepunten? → kaart "Studiepunten"

**Rangschikking** ([overzicht.css](Eindopdracht-StudentBoard/app/routes/overzicht.css)):
- **Rij 1:** vraag 1 (breed, 2 kolommen) + vraag 2. Deadlines staan linksboven, dus je leest ze eerst. Ze zijn het dringendst: te laat = rood met icoon.
- **Rij 2:** vraag 3, "Vandaag plannen" en "Examens". Dit is minder dringend en verandert minder vaak.
- DOM-volgorde = visuele volgorde = focusvolgorde, dus een screen reader en het toetsenbord volgen dezelfde rangschikking.
- **Mobiel:** dezelfde volgorde in 1 kolom.

---

## 2. Figma (zelf tonen)

Figma-file: pagina's Cover, Moodboard, Design system, Desktop, Mobile, Interacties.

Wat je laat zien, en hoe het in de code terugkomt:
- **Base tokens** (collectie Base: `gray/…`, `brand/…`, `red/…`, `green/…`) → in [tokens.css](Eindopdracht-StudentBoard/app/styles/tokens.css) bovenaan: `--gray-100`, `--brand-500`…
- **Design tokens** (collectie Tokens, modes Light/Dark) → `--color-text`, `--color-background-surface`… Componenten gebruiken alleen deze laag.
- **Naamregel:** Figma `color/text/subtle` = CSS `--color-text-subtle`. Je kan er live een opzoeken in DevTools.
- **Hoofdkleur** `#2D75D5` = `brand/500`. Font Outfit, iconen Lucide.
- **Contrast:** alle 49 tekst- en UI-paren halen AA in light én dark. Zie [contrast-report.md](tools/contrast-report.md), gemaakt met [contrast.mjs](tools/contrast.mjs) (de WCAG-formule, zonder packages).
- **Components met variants** → in React een component met een modifier. Voorbeelden:
  - `DeadlineItem` met layout Default/Compact (via container query)
  - `StatusBadge` met status te doen/te laat/ingediend
  - `NavItem` met layout sidebar/rail/bottom
  - `Button` met primary/danger/ghost
- **Text styles** → classes `.text-heading-lg`, `.text-body-md`, `.text-label-sm`… in [global.css](Eindopdracht-StudentBoard/app/styles/global.css), op een modular scale (12 · 14 · 16 · 20 · 24 · 28 · 32 · 42).

---

## 3. React op desktop en mobiel: verschillen met het design

**Desktop:** sidebar die inklapt tot een smalle rail (`aria-expanded`), header met de bel en de avatar rechtsboven.

**Mobiel (< 48rem):**
- App bar bovenaan, bottom bar met 5 items: Overzicht, Rooster, Deadlines, Resultaten, Meer.
- Een "Meer"-pagina voor Vakken, Mededelingen, Account en Instellingen.
- Lesrooster: dagweergave met een weekstrip in plaats van de weekweergave.
- Resultaten: een lijst in plaats van een tabel.
- Detailpagina's hebben een terug-link in de app bar.

**Waar het afwijkt van Figma, en waarom:**

| Afwijking | Waarom |
|---|---|
| Aantallen deadlines in badges komen uit de data (incl. d6 en d10) | Ze worden berekend, niet hardgecodeerd. Klopt de data, dan klopt de badge. |
| Status (te laat / te doen / ingediend) staat niet in de JSON | Wordt berekend uit de datum, dus kan nooit verouderd zijn ("hou state minimaal") |
| Mededelingen toont een placeholder als niets geselecteerd is | Figma toonde enkel de geselecteerde staat |
| Zoekterm bij Deadlines staat niet in de URL (status en vak wel) | Typen moet direct reageren; een router-navigatie per toets is zwaar en zou elke toets animeren |
| Vak-detail op mobiel: kaarten in de desktop-volgorde | Eén DOM-volgorde = dezelfde focusvolgorde op elk scherm |
| "Taak toevoegen" verborgen op mobiel | Ruimte in de app bar; de taken blijven af te vinken |
| De bel slingert, chevrons schuiven, de X draait (hover) | Extra icoon-animaties, toegevoegd na het design |

---

## 4. Verplichte onderdelen

| Onderdeel | Waar | Wat je toont |
|---|---|---|
| **Navigatie** met actieve staat | [NavItem.tsx](Eindopdracht-StudentBoard/app/components/NavItem.tsx), [NavItem.css](Eindopdracht-StudentBoard/app/components/NavItem.css) | `<NavLink>` zet zelf `aria-current="page"`. De CSS stijlt op dat attribuut met een vlak, SemiBold en de hoofdkleur, dus niet enkel kleur. Mobiele variant = bottom bar. |
| **Form element dat iets doet** | [DeadlineFilter.tsx](Eindopdracht-StudentBoard/app/components/DeadlineFilter.tsx) | `<form role="search">` met `type="search"` en 2 native `<select>` (status, vak). Een live region zegt "4 deadlines gevonden". Extra's: de dialoog "Taak toevoegen" met inline validatie, en Instellingen (radio group voor het thema, switches, select). |
| **Datavisualisatie (custom SVG)** | [charts/](Eindopdracht-StudentBoard/app/components/charts/) | Donut (studiepunten), BarChart (studietijd), LineChart (gemiddelde score), StatusBar (gestapelde balk). Alles inline SVG, geen library. |
| **Grid met verschillende inhoud** | [overzicht.tsx](Eindopdracht-StudentBoard/app/routes/overzicht.tsx) | Lijst (deadlines), tijdlijn (vandaag), donut en balken (studiepunten), checklist met voortgang (plannen), countdown (examens). |

**Uitleg bij de SVG-grafieken:**
- Donut: `viewBox="0 0 42 42"`, `r="15.9155"` (omtrek = 100), dus `stroke-dasharray="43 57"` = 43%. `rotate(-90)` laat hem op 12 uur starten.
- Bar: `height = value / max * H` en `y = H - height`, want de y-as van SVG loopt naar beneden.
- Kleuren via classes en tokens (`fill: var(--…)`), geen `fill`-attributen. Daardoor werkt dark mode vanzelf.

---

## 5. Micro interactions (+ reduced motion)

> De opdracht vraagt er 2. Je bouwde er 3. Kies welke 2 je demonstreert (voorstel: 1 en 2) en toon 3 als extra.

**Interactie 1: taak afvinken** ([TaskPlanner.tsx](Eindopdracht-StudentBoard/app/components/TaskPlanner.tsx), [TaskItem.css](Eindopdracht-StudentBoard/app/components/TaskItem.css))
- **Trigger:** klik of Space op de checkbox. De hele rij is het label.
- **Rules:** de taak wordt `done`; de voortgangsbalk en "1 van 3 klaar" rekenen opnieuw. Bij alles klaar: "Alles klaar voor vandaag".
- **Feedback:**
  - het vakje veert in (scale 0.9);
  - het vinkje tekent zich (`stroke-dashoffset` van 1 naar 0, 200 ms);
  - de titel wordt doorstreept en gedempt via `:has(:checked)`;
  - een groen vinkje komt in met een pop;
  - de live region meldt het aan de screen reader.
- **Loops & modes:** opnieuw klikken = de taak terug open zetten.

**Interactie 2: deadlines filteren** ([deadlines.tsx](Eindopdracht-StudentBoard/app/routes/deadlines.tsx))
- **Trigger:** typen in "Zoek deadline", of een status of vak kiezen.
- **Rules:** de zichtbare lijst wordt tijdens het renderen gefilterd (geen extra state, geen `useEffect`). Status en vak staan in de URL, dus de terugknop zet de vorige filter terug.
- **Feedback:** weggefilterde items faden weg, blijvende items schuiven naar hun nieuwe plek (view transition). De teller staat in een live region.
- **Loops & modes:** 0 resultaten = een lege staat met "Filters wissen", en de focus gaat terug naar het zoekveld.

**Interactie 3 (extra): Week/Semester** ([StudyTimeCard.tsx](Eindopdracht-StudentBoard/app/components/StudyTimeCard.tsx))
- Toggle buttons met `aria-pressed`. Bij een wissel komt er andere data en een nieuw maximum; de bars groeien opnieuw van onder, met 60 ms vertraging per bar.

**Als `prefers-reduced-motion: reduce` aan staat** ([motion.css](Eindopdracht-StudentBoard/app/styles/motion.css)):
- Alle `animation`s en `transition`s gaan uit, ook de view transitions. React doet dat niet zelf, dus de media query is verplicht.
- Alles staat meteen in de eindstaat. Het vinkje is er meteen, de bars hebben meteen hun volle hoogte en de lijn is volledig getekend (`stroke-dashoffset: 0`).
- De functionaliteit blijft hetzelfde; je verliest alleen beweging.
- Er zijn 2 bronnen: de OS-instelling, en de switch "Animaties beperken" in Instellingen (`data-motion="reduce"` op `<html>`).

**Demo:** DevTools > ⋮ > More tools > Rendering > "Emulate CSS media feature prefers-reduced-motion: reduce". Vink daarna een taak af en filter.

---

## 6. View transition in het Animations-paneel

**Openen:** DevTools > ⋮ > More tools > Animations. Zet de snelheid op 10% of 25%. Klik dan op een navigatie-item: de animaties van `::view-transition-…` verschijnen in de tijdlijn.

**Waar** ([AppLayout.tsx](Eindopdracht-StudentBoard/app/layouts/AppLayout.tsx)):
```jsx
<ViewTransition default={{ 'in-page': 'auto', default: 'page' }}>
  <main id="main"><Outlet /></main>
</ViewTransition>
```

| Moment | Element (pseudo) | Beweging | Duur | Easing |
|---|---|---|---|---|
| Paginawissel | `::view-transition-old(.page)` | fade uit | 150 ms (`--duration-fast`) | ease-in-quart `cubic-bezier(0.5, 0, 0.75, 0)` |
| Paginawissel | `::view-transition-new(.page)` | fade in + 0.5rem omhoog | 300 ms (`--duration-normal`) | ease-out-quart `cubic-bezier(0.25, 1, 0.5, 1)` |
| Filter: item of groep valt weg | `::view-transition-old(.deadline-out)` | fade uit + 0.25rem omhoog | 150 ms | ease-in-quart |
| Filter: item komt erbij | `::view-transition-new(.deadline-in)` | fade in | 150 ms | ease-out-quart |
| Filter: item blijft | `::view-transition-group(.deadline-move)` | schuift naar zijn nieuwe plek | 300 ms | ease-out-quart |
| Week/Semester, volgende week | `<main>` met type `in-page` | standaard cross-fade van de browser | 250 ms | ease |

**Waarom die keuzes:**
- **Ease-out voor wat binnenkomt, ease-in voor wat vertrekt.** Het oude beeld verdwijnt snel (150 ms), het nieuwe komt rustig binnen (300 ms).
- **Waarom op die plek:**
  - Bij een paginawissel verandert de content zonder dat de focus verhuist. De animatie toont dat er iets nieuws is.
  - Bij het filteren zie je welke deadlines wegvallen en waar de rest naartoe schuift. Zonder animatie springt de lijst en ben je je plaats kwijt.
- **Transition types:** filters en toggles krijgen via [transitions.ts](Eindopdracht-StudentBoard/app/lib/transitions.ts) het type `in-page` (met `addTransitionType`). Zonder dat type schoof de hele pagina mee terwijl maar één kaart veranderde.
- **Hoe het werkt in React:** React Router zet navigaties zelf in `startTransition`. Een gewone `setState` animeert niet, daarom gebruik je `startTransition`.

---

## 7. Accessibility

**Toetsenbord** (Tab, Shift+Tab, Enter, Space, Esc):
- De eerste Tab toont de **skip link** "Naar de inhoud" (naar `<main id="main">`).
- Overal is een zichtbare focus ring (`:focus-visible`, ≥ 3:1).
- **Na een navigatie** gaat de focus naar de `<h1>` van de nieuwe pagina, want anders merkt een screen reader niets ([PageHeader.tsx](Eindopdracht-StudentBoard/app/components/PageHeader.tsx)).
- **Bar chart:** elke bar is focusbaar en toont een tooltip; Esc sluit hem.
- **Dialoog "Taak toevoegen":** native `<dialog>` met `showModal()`. De focus blijft in de dialoog, Esc sluit hem en de focus gaat terug naar de knop.
- **Switches** in Instellingen: Space (`role="switch"` + `aria-checked`).

**Font-size vergroten:** Instellingen van de browser > Weergave > Lettergrootte "Zeer groot". Alle font-sizes en spacing zijn in `rem`, dus de hele layout schaalt mee. Ook zoomen tot 200% kan.

**Tekstalternatief van de datavisualisaties:**
- **BarChart en LineChart:** `<title>` (naam) en `<desc>` (de boodschap, bv. "17,5 uur gestudeerd in de laatste 7 dagen, doel 20 uur. Meeste uren op woensdag."), gekoppeld via `aria-labelledby` en `aria-describedby`.
- **Elke grafiek** heeft "Toon de data": een `<details>` met een echte `<table>` (`<caption>`, `<th scope>`) uit dezelfde data-array ([ChartTable.tsx](Eindopdracht-StudentBoard/app/components/charts/ChartTable.tsx)).
- **Donut en StatusBar** zijn `aria-hidden`. Hun waarde staat als gewone tekst ernaast ("78 van 180 SP", "Te laat 1 · Te doen 5 · Ingediend 4").
- **Nooit info enkel via kleur:** een deadline-status is icoon + tekst + kleur; de actieve nav is vlak + weight + kleur.

**Testen:** Lighthouse > Accessibility, het Accessibility-paneel in DevTools (rol, naam en state per element) en een screen reader (Verteller: Ctrl+Win+Enter).

---

## 8. Light/dark theme

- **De OS-instelling:** Windows > Instellingen > Persoonlijke instellingen > Kleuren > Donker. Of in DevTools > Rendering > `prefers-color-scheme: dark`. De pagina volgt meteen.
- **In de app:** Instellingen > Thema: Licht / Donker / Systeem. Dat is een radio group en geen switch, want het zijn 3 opties. Het zet `data-theme` op `<html>` en wordt bewaard in localStorage.
- **Hoe:** enkel de design tokens wisselen; componenten weten niet welk thema actief is.
```css
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) { --color-text: var(--gray-100); … }
}
:root[data-theme="dark"] { --color-text: var(--gray-100); … }
```
- **Favicon:** een gevulde tegel, zichtbaar op een lichte én donkere tabbalk. In dark mode krijgt hij een lichte rand via een media query in de SVG ([favicon.svg](Eindopdracht-StudentBoard/public/favicon.svg)).

---

## 9. Nieuwe CSS features

Niet meegeteld (grijs gemarkeerd in de opdracht of verplicht): native nesting, `interpolate-size`, view transitions.

### Feature 1: Container queries

**Wat:** een component past zich aan de breedte van zijn **container** aan, niet van het scherm. Daardoor werkt hetzelfde `DeadlineItem` in de brede lijst op de Deadlines-pagina én in de smalle kaart op het Overzicht.

```css
/* DeadlineItem.css: de lijst is de container */
.c-deadline-list {
  container-type: inline-size;
}

/* Smaller dan 30rem: badge onder de titel (= variant "Compact" in Figma) */
@container (width < 30rem) {
  .c-deadline {
    grid-template-areas:
      'date text   chevron'
      'date status chevron';
  }
}
```
Ook in [DeadlineFilter.css](Eindopdracht-StudentBoard/app/components/DeadlineFilter.css): het filterformulier herschikt zich naar 2 kolommen en daarna 1 kolom.

**Ondersteuning:** Baseline, in alle moderne browsers sinds 2023 (Chrome/Edge 105, Safari 16, Firefox 110).

**Testen:**
- Maak het venster smaller. De items op het Overzicht worden eerder compact dan die op de Deadlines-pagina, ook al is het hetzelfde scherm.
- In DevTools > Elements staat een `container`-badge bij de lijst. Klik erop om de container te highlighten.

### Feature 2: `:has()`

**Wat:** een parent stijlen op basis van wat erin zit. Zo stijl je op de state die al in de HTML staat, zonder extra class of JavaScript.

```css
/* TaskItem.css: afgevinkte taak = gedempt + doorstreept */
.c-task:has(:checked) {
  --c-task-title-color: var(--color-text-subtle);
}

/* BarChart.css: hover/focus op één bar dimt de andere */
.c-bar-chart__svg:has(.c-bar-chart__bar:hover, .c-bar-chart__bar:focus)
  .c-bar-chart__bar:not(:hover, :focus) {
  opacity: var(--opacity-dimmed);
}

/* CourseCard.css: focus op de link = ring rond de hele kaart */
.c-course-card:has(.c-course-card__link:focus-visible) { … }
```

**Ondersteuning:** Baseline, in alle moderne browsers sinds december 2023 (Chrome/Edge 105, Safari 15.4, Firefox 121).

**Testen:** vink een taak af. Alleen de checkbox verandert van state, maar de hele rij verandert van stijl. In DevTools > Elements kan je met `:hov` > `:checked` forceren.

### Ook gebruikt (reserve als de jury doorvraagt)

| Feature | Waar | Waarvoor |
|---|---|---|
| `@starting-style` | [AddTaskDialog.css](Eindopdracht-StudentBoard/app/components/AddTaskDialog.css) | de dialoog faadt in vanaf `display: none` |
| `:user-invalid` | [FormField.css](Eindopdracht-StudentBoard/app/components/FormField.css) | rode rand pas nadat de gebruiker iets ingevuld heeft, niet bij het laden |
| `color-mix()` | AddTaskDialog.css | doorschijnende backdrop op basis van een token, werkt in beide thema's |
| Nieuwe viewport units (`dvh`) | [AppLayout.css](Eindopdracht-StudentBoard/app/layouts/AppLayout.css), Sidebar.css | volle hoogte zonder te springen door de adresbalk op mobiel |
| Media query ranges | overal, bv. `@media (width < 48rem)` | leesbaarder dan `max-width: 47.99rem` |
| Individual transforms (`translate`, `rotate`, `scale`) | [icon-motion.css](Eindopdracht-StudentBoard/app/styles/icon-motion.css), Switch, bars | apart animeerbaar, zonder elkaars `transform` te overschrijven |
| Logical properties (`padding-inline`) | DeadlineFilter.css, TaskPlanner.css | ruimte langs de leesrichting |

Ondersteuning per feature kan je voor de presentatie nog even nakijken op caniuse.com of via de Baseline-badge op MDN.
