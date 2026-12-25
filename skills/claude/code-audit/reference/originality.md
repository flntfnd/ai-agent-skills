# Originality Check

Whether work built from a reference has turned into a copy of it. Run it when the work started from a reference (a live site, an app, a screenshot, a Figma community file, a design someone pointed to), and when I ask whether something is too close to its source.

Findings are **originality risks**. They're not legal conclusions. Never call a finding plagiarism or infringement, and never say the work is cleared. The check shows how close the work sits and what to change. Whether something is legally a problem isn't a call this check makes.

## Contents

- [What's Exempt](#whats-exempt)
- [How It Runs](#how-it-runs)
- [Layers](#layers)
- [Severity](#severity)
- [Report](#report)

## What's Exempt

- **A design I handed over.** If my Figma file draws it, it's the spec, not a reference.
- **Our own products.** Replicating a live app of ours in Figma, per `figma-design-system` (`reference/workflows-and-handoff.md`), copies on purpose.
- **Platform conventions.** A tab bar, a sidebar, a standard sheet, Material components. Everyone shares these, and the platform skills require them.
- **Licensed assets used under their license.** Check that the license covers this use, and that attribution is in place where the license requires it.

## How It Runs

1. **Collect the references.** Only the ones actually supplied or used: URLs, screenshots, files. Name each one. Don't search for lookalikes nobody used.
2. **Inventory each reference.** List what makes it recognizable: its layout skeleton, signature moves, type pairing, palette, copy lines, illustrations and photos, icons, motion, and any code it ships.
3. **Mark each item** against the work: **borrowed** (the same expression), **transformed** (the same principle, a different expression), or **absent**.
4. **Pair the evidence.** Every borrowed finding shows both sides: a screenshot crop from each, the two passages of copy, the two code blocks. A finding without both halves isn't reported.
5. **Check the history.** For copied text or code, `git log -S '<distinctive string>' --oneline` shows the commit that introduced it, and `git log -p -S` shows what came with it.
6. **Run the inverse cover test.** Cover both logos. If someone who knows the reference would name it when shown the work, the work is too close as a whole, whatever each item scored.

## Layers

| Layer | Borrowed looks like | Transformed looks like |
| --- | --- | --- |
| Structure | The same section order, grid, and proportions | The same idea (lead with the product, proof second) in a layout built for this content |
| Signature moves | The reference's one memorable gesture, reproduced | A gesture of this product's own, doing the same job |
| Type and color | The same pairing and the same palette | A pairing and palette chosen from this product's direction, per `color-system` or the project's own |
| Copy | Sentences or headlines carried over with the nouns swapped | Copy written from this product's facts |
| Assets | The reference's images, illustrations, icons, or fonts | Our own assets, or licensed ones |
| Motion | The same sequence, timing, and choreography | Motion designed for this content, per `motion-design` |
| Code | Source copied in: CSS, shaders, components | Code written for this project. Copied code under a license that allows it, with its notice kept |

## Severity

Uses the `code-audit` levels:

- **critical**: the reference's own assets shipping without a license (images, illustrations, fonts, icons), its copy shipping verbatim, or its code shipping without a license that allows it. The work fails the inverse cover test.
- **warning**: a borrowed signature move, a borrowed structure with the same proportions, or a borrowed type and palette pairing.
- **minor**: a borrowed detail that's close to common practice: a spacing rhythm, a hover treatment.

## Report

```
## Originality
References: <name and source of each one checked>
Inverse cover test: pass | fail (<why>)

- [critical] src/app/page.tsx:40 -- hero headline matches reference A's verbatim ("..." vs "..."). Introduced in a1b2c3d. Fix: write from the product's own facts.
- [warning]  Home, hero frame -- reference A's split hero with the oversized product crop at the same proportions (crops attached). Fix: keep the lead-with-product idea, build a layout for this content.

Transformed: <items that took the principle and changed the expression>
Unknowns: <anything that couldn't be compared, and why>
```

Each finding is an originality risk and is labeled as one. It is never a legal conclusion.
