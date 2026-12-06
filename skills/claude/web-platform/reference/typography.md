Typography craft on the web: measure, line breaks, optical alignment, fallback metrics, numerals, and the browser surfaces that ship as defaults unless someone themes them. Type sizes, families and leading values come from the design file. Token names are in `figma-design-system/reference/token-architecture.md`. Fluid sizing is in [css.md](css.md#fluid-type-and-viewport-units). Font loading in Next.js is in [nextjs.md](nextjs.md#images-and-fonts). Support status is in [browser-compatibility.md](browser-compatibility.md).

## Contents

- [Measure](#measure)
- [Line Breaks](#line-breaks)
- [Vertical Rhythm](#vertical-rhythm)
- [Tracking](#tracking)
- [Optical Alignment in Controls](#optical-alignment-in-controls)
- [Fallback Metrics](#fallback-metrics)
- [Numerals](#numerals)
- [Light Text on Dark](#light-text-on-dark)
- [Browser Surfaces](#browser-surfaces)
- [Wrong If](#wrong-if)

## Measure

Reading text runs 45 to 75 characters per line, 65 as the target. Set it on the text, in `ch`, so it holds when the size changes:

```css
.prose > :is(p, ul, ol, blockquote) {
    max-inline-size: 65ch;
}
```

Wider lines need more leading, narrower lines less. A 75ch column takes `--typography-leading-relaxed`; a 45ch sidebar is fine at `--typography-leading-normal`. Never go under 1.3 for anything that wraps.

Measure is a reading rule. Tables, code blocks, and data grids take the width they need.

## Line Breaks

```css
:is(h1, h2, h3, h4, blockquote, figcaption) { text-wrap: balance; }
:is(p, li, dd) { text-wrap: pretty; }
```

`balance` evens out the lines of short blocks. It's capped at a few lines, so it's for headings, not paragraphs. `pretty` keeps a lone word off the last line of a paragraph. Both are ignored where unsupported and the default wrap takes over.

A hard break in a heading goes between phrases only, and gets checked at every width the heading renders. On a narrow screen, a forced break that falls in the middle of a line looks worse than letting the browser wrap. Where a column is too narrow for either property to help, the fix is shorter copy or a wider column.

Long unbroken strings (URLs, IDs, user names) get `overflow-wrap: anywhere` on the container that holds user content, so they wrap instead of pushing the layout sideways.

## Vertical Rhythm

A heading belongs to what follows it, so it sits closer to that than to what came before. Space above a heading is larger than space below:

```css
.prose :is(h2, h3) {
    margin-block: var(--spacing-8) var(--spacing-3);
}
```

Paragraph breaks are marked once: space between paragraphs, or a first-line indent with no space. Both at once double-marks the break.

Use `margin-block` or `gap` from the spacing scale. One rhythm across the page. A section that needs a different density is a deliberate change, not drift.

## Tracking

- Body text: zero. The face was spaced for it.
- Display sizes: tighten a little, from the design. The floor is `-0.04em`. Past that, letters lose their shapes. `-0.02em` to `-0.03em` usually reads better.
- Short uppercase labels: open up, around `0.05em` to `0.1em`. Lowercase body text never goes past `0.05em`.
- All caps is for labels a few words long. A paragraph in caps loses the word shapes readers rely on.

Tracking values are `typography/tracking/<name>` tokens from the design file, in `em` so they scale with the size.

## Optical Alignment in Controls

A label's line box includes space above the capitals and below the baseline, so text looks low in a button even when it's mathematically centered. `text-box` trims the line box to the glyphs (**Newer**):

```css
.button {
    display: inline-flex;
    align-items: center;
    padding-block: var(--spacing-3);
    padding-inline: var(--spacing-5);
}

.button-label {
    display: block;
    text-box: trim-both cap alphabetic;
}
```

Apply the trim to the span holding the label, never to the button itself. Text directly inside an `inline-flex` button is an anonymous flex item, and a trim on the button never reaches it.

With the trim, `padding-block` is the true space from cap height to edge, so the padding tokens from the design file apply exactly. Without support, the button falls back to untrimmed text, which is slightly taller but still works. That's polish, not function, so no `@supports` wrapper.

Check the rendered control with a real label. Mixed-case text sits mostly in the x-height, below the cap center, so a trimmed lowercase label can still look a hair low. That's a design call, not a bug to fix with magic offsets.

## Fallback Metrics

When the web font swaps in, any difference in its metrics from the fallback moves the layout. Prevent that by describing the fallback with the web font's metrics:

```css
@font-face {
    font-family: "Sans Fallback";
    src: local("Arial");
    size-adjust: 104%;
    ascent-override: 92%;
    descent-override: 24%;
    line-gap-override: 0%;
}

:root {
    --typography-family-sans: "Sans", "Sans Fallback", system-ui, sans-serif;
}
```

The percentages are per face. Compute them from the two fonts' metrics. Don't eyeball them. In Next.js, `next/font` generates this fallback for you. Everywhere else, write it.

Load only the weights and subsets that are used. `font-display: swap` for text faces, so text is never invisible while the file loads. Self-host. No third-party font host.

## Numerals

Numbers that get compared line to line, or that change in place, use tabular figures so the columns line up and a ticking value doesn't jitter:

```css
:is(td, .price, .timer, .stat) {
    font-variant-numeric: tabular-nums;
}
```

Numbers in running prose keep the face's default proportional figures. Monospace is not the fix for alignment. Most text faces have tabular figures built in.

## Light Text on Dark

Light text on a dark ground looks thinner and tighter than the same settings dark on light, most of all at light weights and small sizes. Review every text role in the dark render, not only the light one. If body text looks thin in dark, the fix is a weight or leading change from the design file for the dark scheme, not a contrast bump past the palette.

## Browser Surfaces

These ship as the browser's defaults unless something themes them, and the defaults rarely match the palette:

```css
:root {
    accent-color: var(--color-semantic-interactive-primary);
    caret-color: var(--color-semantic-interactive-primary);
    scrollbar-color: var(--color-semantic-border-default) transparent;
}

::selection {
    background: var(--color-semantic-interactive-primary);
    color: var(--color-semantic-text-inverse);
}

a {
    text-underline-offset: 0.2em;
    text-decoration-thickness: from-font;
}
```

`accent-color` themes native checkboxes, radios, range inputs, and progress bars. `scrollbar-color` (**Newer**) only sets colors. Scrollbar width and shape stay native. The selection pair is a text and fill pair like any other, so it needs 4.5:1 checked in both schemes. Focus rings are covered in [accessibility.md](accessibility.md#keyboard-and-focus).

## Wrong If

- A paragraph runs past 75 characters, or a reading column has no `max-inline-size`.
- A heading ends on one stranded word, or a paragraph ends with one word on its last line.
- Space below a heading is equal to or larger than the space above it.
- Paragraphs have both a space between them and a first-line indent.
- Display tracking is tighter than `-0.04em`, or body text is tracked at all.
- A paragraph is set in all caps.
- A button label looks low in its control.
- The layout shifts when the web font loads.
- Numbers in a table or a live counter don't line up or jitter as they change.
- Selection, caret, checkboxes, or scrollbars show the browser's default blue or gray against a themed palette.
