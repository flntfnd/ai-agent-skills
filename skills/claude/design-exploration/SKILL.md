---
name: design-exploration
description: Process for letting the agent originate a visual direction instead of implementing a given one -- derive seven candidate directions from the audience's world rather than the product category, roll real randomness to assign one and deal challengers from the visual-styles catalog, weigh and raise them, show three directions as Figma frames (assigned, strongest alternate, the category standard), lock a written direction contract, formalize the winner as Figma tokens and screens, then review the result in a fresh context against the contract. Covers the rut list of looks models drift to, surface modes and how far a direction may reach on native platforms, the direction contract, re-rolls, unattended runs, and the reviewer's ship / fix / rebuild / recapture dispositions.
when_to_use: Use only when the user explicitly hands the look to the agent -- "experiment with the design," "your call on the look," "come up with your own direction," "explore some directions," "surprise me," "go wild on the landing page," "show me three takes on this screen." Not for implementing a Figma design, applying a named style, or refining an existing look.
---

# Design Exploration

The one time the agent designs. Normally the design comes from me and the job is fidelity: anything unspecified gets asked, never invented. When I explicitly hand the look over, this process replaces asking. It exists because an agent left to its own taste lands on the same few looks every time, and the process is built to stop that.

## When It Applies

Only on an explicit handover, in words I said. Silence about the look is not a handover. A missing detail in a design I gave you is still a question, not an exploration.

Scope it to what I handed over:
- **A surface** (a landing page, an onboarding flow, one screen): explore that surface. Everything outside it stays as it is.
- **A whole product with no visual system yet**: explore the world, then build its surfaces in it.
- **A refinement inside an established look** ("make the pricing section yours"): no roll. The existing world holds. Vary composition only, and say so.

If an established system exists and I didn't ask to replace it, it's the world. Exploration varies structure inside it.

## The Flow

```
1. Derive     seven candidates from the audience's world      reference/derive-and-roll.md
2. Roll       random assignment plus two style challengers    reference/derive-and-roll.md
3. Weigh      verdict per challenger, raises written down     reference/derive-and-roll.md
4. Decide     three Figma frames, one choice                  reference/decide-and-contract.md
5. Contract   six blocks, written before anything is built    reference/decide-and-contract.md
6. Formalize  winner becomes tokens and full screens          figma-design-system
7. Build      code from the Figma file, if code is in scope   platform skill
8. Review     fresh context, contract against the result      reference/finish-review.md
```

Steps run in order. No frame before the roll, no build before a locked contract, no "done" before the review returns `ship`.

Name the surface mode before step 1, per `figma-design-system` (`reference/screen-composition.md`): Operate, Read, or Persuade. The mode decides how far a direction may reach. [reference/mode-reach.md](reference/mode-reach.md) has the limits per mode and per platform.

## Rules That Hold Throughout

- **Platform behavior isn't up for exploration.** On iOS and Android, navigation, controls, gestures, and system materials stay native. A direction expresses itself through the layer the platform leaves open: palette, type, density, motion, content, one signature move. `apple-platform` and `android-platform` define that layer.
- **Commit fully, then clarify.** The assigned direction is built at full strength, not a safer version of it. Later passes make the committed thing clearer, never weaker.
- **Claims are never invented.** Prices, customers, metrics, endpoints, capabilities: real or left as marked placeholders. Demonstration data (sample names, entries, charts) is authored at full fidelity and labeled synthetic, and I get a list of what to replace.
- **Every other rule still holds.** Tokens only, the craft floor in `screen-composition.md`, the `anti-slop` catalog, accessibility, both color schemes by the end. Exploration lifts the "ask, don't invent" rule for the look. It lifts nothing else.
- **Nothing from the process ships.** The contract, roll numbers, and rejected directions stay out of source, comments, metadata, and anything a browser or app bundle carries.

## Step 6: Formalize

Once a direction is chosen and its contract is written, it stops being an experiment. Load `figma-design-system` and run it as a new-system build (or a new-screen build inside an existing file), with these specifics:

1. The chosen direction's variable mode becomes the values of the real Semantic collection, in the scheme the direction was explored in. Then design the other scheme. Gate 4 is owed here in full.
2. Build the full screen set the task needs, per the gates. The direction frame is the reference for composition, signature move, and density.
3. Delete the Directions collection once nothing references it. Leave the unchosen frames on the 🧪 Directions page, labeled, unless I say to remove them.

From here on, the Figma file is the source and normal fidelity applies. Code is built from it through the usual design-to-code path, with no further invention.

## Lanes

| Need | Owner |
| --- | --- |
| Surface modes, text budget, minimums | `figma-design-system` (`reference/screen-composition.md`) |
| AI tells no frame or build may carry | `anti-slop` |
| Gates, token names, building frames and variables in Figma | `figma-design-system` |
| The challenger pool | `visual-styles` |
| Palette values once a direction needs real colors | `color-system`, unless the direction's world supplies its own |
| Motion grammar and tokens | `motion-design` |
| What a native platform leaves open to expression | `apple-platform`, `android-platform` |
| Web support status for any technique a direction names | `web-platform` (`reference/browser-compatibility.md`) |
| Figma MCP call syntax | `figma:figma-use` and its sibling plugin skills |
