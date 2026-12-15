# Nexcy

A one page marketing site for Nexcy, an agentic digital risk protection
company. Built with Vite 8, React 19 and Tailwind CSS 4.

The design is editorial and terminal inspired: warm cream canvas, near-black
ink, hairline rules, mono labels, one signal orange accent and oversized
grotesk headlines. No gradients, no glow, no decorative blur. Pill buttons sit
next to square panels. The look follows the current outtake.ai design language
in principle only: warm paper, an isometric lattice, corner crop marks, a
centered sentence-case nav and one orange call to action. No reference assets,
logos or copy are used.

## Run it

```bash
pnpm install
pnpm dev
pnpm build       # production build into dist/
pnpm preview
```

The repo uses `pnpm-lock.yaml`. There is no second lockfile.

## Where things live

```
index.html                  page shell, fonts and meta tags
src/index.css               base styles and @theme tokens (Tailwind 4 is CSS-first,
                            there is no tailwind.config), lattice, marquee, dialog
public/favicon.svg          the N mark
public/Hero-BG.jpeg         hero background
public/Platform.png         platform image, trimmed to its content
src/index.css               base styles, lattice texture, marquee, dialog
src/style.js                shared class recipes (container, headings, body)
src/constants/index.js      all page copy and data
src/App.jsx                 section order
src/components/             one file per section, icons from lucide-react
```

Component filenames match their sections. There is no alias map in
`src/components/index.js`; it imports each section under its own name.

## Page order

Numbered sections carry an index in the mono section header. `01` to `16` run:

1. Problem `01`, Platform `02` (dark), Coverage `03`
2. Solutions `04`, Narrative intelligence `05`, Outcomes `06`
3. Deployment `07`, Console `08` (dark), Case file `09` (dark)
4. Compare `10`, Industries `11`, Engagements `12`
5. Resources `13`, Labs `14`, FAQ `15`, Demo `16`

The hero, surface ticker and platform metrics sit between these sections and
carry no index. The footer closes the page.

## Editing content

Almost all copy lives in `src/constants/index.js`. Change it there, not in the
components. This includes the new `coverageGroups`, `narrativeStages`,
`narrativeOutputs`, `casefilePhases` and `casefileRecord` arrays.

## Design tokens

| Token | Value | Use |
| --- | --- | --- |
| `canvas` | `#F2F0ED` | page background |
| `panel` | `#E7E6E4` | panels |
| `line` | `#D3CEC5` | 1px borders |
| `ink` | `#0C0C0C` | main text and the primary button |
| `muted` / `faint` | `#5E5A52` / `#807B71` | secondary text |
| `night` / `night-raised` | `#0C0C0C` / `#151512` | dark sections and panels |
| `night-line` / `night-text` | `#2C2A25` / `#F2F0ED` | rules and text on dark |
| `night-muted` | `#A5A197` | secondary text on dark |
| `accent` / `accent-ink` | `#FF4D00` / `#B23A00` | one accent: fills and text-safe orange |
| `ok` / `warn` / `danger` | `#35701F` / `#8A5E0F` / `#B3311F` | status only |

Type: Archivo for display and body, Open Sans for labels and data.
Panels use `rounded-panel` (14px). Tags are square. Buttons are pills with a
small rounded arrow chip. The marquee lives in `src/index.css`, not in the
Tailwind theme.

## Interactive states

- Mobile menu: opens with the Menu button, closes with Escape or a link.
- Console: tab list with arrow key support, selectable case list, per-tab panels.
- Resources: accordion, one note open at a time, `aria-expanded` on the buttons.
- Legal dialog: native `<dialog>`, closes with Escape, the close button or a
  click outside.
- Demo form: inline validation with error text and focus on the first invalid
  field, then a success panel.
- Coverage, narrative and case file are static reading sections. Each ends with
  a link to the next useful place.

## Responsive checks

Checked at 360, 768, 1024 and 1440 wide with the browser MCP. No horizontal
scroll at any width. Grids collapse from four columns to two to one, section
heads wrap cleanly and the demo form keeps its labels above the fields.

## Before you launch

1. The demo form does not send anything. Connect your endpoint in
   `src/components/Demo.jsx`.
2. Replace the placeholder legal text in `src/constants/index.js`.
3. Replace the illustrative figures and outcome lines with your own measured
   results. They are marked as illustrative on the page.
4. Swap the favicon and social preview if you rename the brand.

## Accessibility notes

Semantic sections with labelled regions, a skip link, visible focus rings,
`aria-expanded` and `aria-controls` on the accordion and menu, labelled form
fields with described errors, and a native dialog. Body text contrast is at
least 4.5 to 1 on both canvases.
