# Mike Matas — Style Reference (v0)

> Ink on fresh snow. A personal page reduced to one whisper-thin display headline floating in vast white space.

**Theme:** light

**Source:** [Refero — Mike Matas](https://styles.refero.design/style/04f6cb02-de90-4d78-9c5f-0eb52f826484)

This unpublished v0 follows that system strictly, with two project constraints:

- Lab Grotesque is unavailable; Inter is the geometric-grotesque substitute.
- There are no real product shots. Do not invent MacBook or iPhone mockups. Use whitespace instead of stock photos.

No logo. No avatar. No accent color. No radius. No shadow. No borders. No CTA buttons.

## Tokens — Colors

| Name | Value | Token | Role |
|------|-------|-------|------|
| Paper | `#ffffff` | `--surface-paper` | Full-bleed page background — the only surface |
| Ink Black | `#000000` | `--color-ink-black` | All text — display headlines, body copy, navigation links |
| Ash Gray | `#999999` | `--color-ash-gray` | Secondary text — link hover or muted labels |

Accent: none. Border: none.

## Tokens — Typography

### Inter — sole typeface (Lab Grotesque substitute)

Geometric grotesque with a true thin weight. Weights 100, 400, 600 only. Line height 1.20. Letter spacing normal at all sizes.

| Role | Size | Weight | Line height | Token |
|------|------|--------|-------------|-------|
| display | 40px | 100 | 1.2 | `--text-display` |
| subheading / nav | 20px | 600 | 1.2 | `--text-subheading` |
| body | 18px | 400 | 1.2 | `--text-body-sm` |

Display treatment: owner name on line one, year on line two. No decoration, no period, no mark.

## Tokens — Spacing & Layout

**Base unit:** 8px  
**Density:** spacious

| Name | Value | Token |
|------|-------|-------|
| element gap | 9px | `--spacing-9` / `--element-gap` |
| outer margin / section gap | 135px | `--spacing-135` / `--section-gap` |
| page max-width | 1200px | `--page-max-width` |

All radii are 0px. No box-shadow. No hairline dividers. Vertical rhythm is margin alone.

On viewports narrower than the 1200px corridor, outer margin may shrink so the column remains readable. Desktop keeps ~135px.

## Components (v0)

### Display name headline

40px Inter weight 100, `#000000`, line-height 1.20. Two lines, left-aligned:

1. David Oh
2. 2026

### Navigation

20px Inter weight 600, `#000000`, stacked vertically, right-aligned, 9px gap. No underlines, no bullets, no separators.

- About → `#about`
- Mail → `mailto:davidoh2018@gmail.com`

Hover may recede to `#999999`.

### About body

18px Inter weight 400, line-height 1.20, `#000000`. One short paragraph: data engineering, finance background, Southern California.

Do not name an employer. Do not mention a hospital or residency. Do not invent clients, companies, or testimonials.

## CSS custom properties

```css
:root {
  --color-ink-black: #000000;
  --color-ash-gray: #999999;
  --surface-paper: #ffffff;

  --font-lab-grotesque: "Inter", ui-sans-serif, system-ui, sans-serif;
  --text-body-sm: 18px;
  --leading-body-sm: 1.2;
  --text-subheading: 20px;
  --leading-subheading: 1.2;
  --text-display: 40px;
  --leading-display: 1.2;
  --font-weight-thin: 100;
  --font-weight-regular: 400;
  --font-weight-semibold: 600;

  --spacing-unit: 8px;
  --spacing-9: 9px;
  --spacing-135: 135px;
  --page-max-width: 1200px;
  --section-gap: 135px;
  --element-gap: 9px;

  --radius-tags: 0px;
  --radius-cards: 0px;
  --radius-images: 0px;
  --radius-buttons: 0px;
}
```

## Do

- Set the display headline at 40px weight 100.
- Push horizontal margins to ~135px on the outer column.
- Use only `#000000` text on `#ffffff`. No brand accent.
- Keep nav item gaps at 9px against the 135px section air.
- Let the name and year carry identity.

## Don't

- Do not apply border-radius, box-shadow, borders, or gradients.
- Do not introduce a CTA button or filled background.
- Do not use any font other than Inter (the Lab Grotesque substitute).
- Do not add a logo, mark, or avatar.
- Do not add fake device mockups or stock photography.
- Do not keep the old CS-grad showcase (scrapers, LeetCode, calendar CLI) on the public homepage.
- Peng Zheng / pengzhe.ng is not this v0. Do not add a photo grid, “last seen at”, 3D diorama, bilingual bio, Grok Bot pipeline, or a work list copied from Peng.
