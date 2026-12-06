# UX Critique

The UX category: does a person get the task done, and how hard is it. The other categories check the build against rules. This one checks the experience against heuristics, so it carries more judgment. Every finding still needs a location and a concrete scenario. "Feels cluttered" isn't a finding. "The checkout screen shows nine actions at the payment step" is.

## Contents

- [How It Runs](#how-it-runs)
- [Heuristics](#heuristics)
- [Cognitive Load](#cognitive-load)
- [Severity](#severity)
- [Report](#report)

## How It Runs

1. **Name the task and the mode.** One sentence for what the person came to do, and the surface mode from `figma-design-system` (`reference/screen-composition.md`): Operate, Read, or Persuade. A heuristic weighs differently per mode. Flexibility matters on an Operate tool someone uses daily, and barely at all on a landing page.
2. **Walk it as them.** Go through the real flow at the sizes it ships at, in both color schemes, from a cold start. Running build or simulator first, design file second, code last. Note where you hesitated, guessed, or backtracked. That's the raw material.
3. **Try to break it.** Wrong input, back mid-flow, cancel, the empty and error paths, the content stress cases in `figma-design-system` (`reference/component-architecture.md`).
4. **Score, then list.** Score each heuristic, then write findings in the standard format. The score summarizes. The findings are what gets fixed.

Narrow beats wide. One flow reviewed closely finds more than a whole app reviewed at a glance. If asked for "the app," pick the most-used flow, say so, and offer the next.

## Heuristics

Nielsen's ten. Score each 0 to 4:

| Score | Meaning |
| --- | --- |
| 0 | Absent or broken. People get stuck here |
| 1 | Rare. Most of the flow fails it |
| 2 | Partial. The main path holds, edges don't |
| 3 | Good. Minor gaps, nothing that confuses |
| 4 | Complete. Nothing to find |

| # | Heuristic | Look for |
| --- | --- | --- |
| 1 | Visibility of system status | Every action acknowledged. Loading, saving, syncing, and progress visible. No silent waits over about a second |
| 2 | Match with the real world | The person's words, not the schema's. Order and grouping follow how they think about the task, not how the data is stored |
| 3 | User control and freedom | Back, cancel, and undo everywhere they're expected. No flow that can only be escaped by finishing or reloading. Destructive actions undoable, or confirmed where undo is impossible |
| 4 | Consistency and standards | Same thing, same look, same behavior, same word, everywhere. Platform conventions kept (the platform skill's navigation and control rules) |
| 5 | Error prevention | Constraints over warnings: disabled until valid, sensible defaults, pickers over free text where the set is known, confirmation only where the cost is real |
| 6 | Recognition over recall | Options visible, not memorized. Context carried between steps. No "remember the code from the previous screen" |
| 7 | Flexibility and efficiency | Shortcuts for frequent users that don't get in a new user's way: keyboard paths, bulk actions, remembered choices, search |
| 8 | Aesthetic and minimalist design | Every element earns its place. The text budget in `screen-composition.md`, and no tells from `anti-slop`. One focal point per screen |
| 9 | Recognize, diagnose, recover from errors | Errors in plain words, at the field or action that caused them, saying what happened and what to do. Input preserved |
| 10 | Help and documentation | Needed rarely. When it is, it's in context, at the moment of need, and short |

Total out of 40. Report it, but don't lead with it. A 34 with one 0 is worse than a flat 30, because the 0 is a place people get stuck.

## Cognitive Load

Working memory holds about four things. At every decision point, count what the person has to weigh at once: visible options, competing actions, things to keep in mind from earlier.

| Count | Reading |
| --- | --- |
| 4 or fewer | Fine |
| 5 to 7 | Group them, or move some behind progressive disclosure |
| 8 or more | Overloaded. People skim, misclick, or leave. A finding |

Also flag:
- **More than one primary action** on a screen. One filled button, at most one secondary.
- **Load from the interface, not the task**: decoding icons with no labels, parsing a dense layout, reading copy that explains the UI. The task's own difficulty is fine. The interface adding to it isn't.
- **Choices before value**: a setup or settings step before the person has seen what the product does.
- **Long forms in one block**: past about seven fields, group them or split into steps with a step indicator.

## Severity

Same three levels as every other category:

| Level | In UX terms |
| --- | --- |
| **critical** | Blocks the task: a dead end, a trap with no exit, data lost, an action with no feedback that people repeat. Also any WCAG AA failure on the flow's main path |
| **warning** | The task completes with real difficulty: a guess, a backtrack, a misread, a missing state, a heuristic scored 0 or 1 |
| **minor** | Friction with an obvious workaround. Polish |

## Report

Findings go in the standard format under `## UX`. Above the findings, one block:

```
Task: <one sentence>. Mode: <Operate | Read | Persuade>. Walked on: <build / simulator / design file>, <sizes>, <schemes>.
Heuristics: 1:3 2:4 3:1 4:3 5:2 6:3 7:2 8:2 9:1 10:3  (24/40)
```

Each finding names the heuristic it breaks: `[warning] Checkout > Payment step -- (H3) no way back to edit the address without losing the card details. Fix: keep step state and add Back.`

End with what works. One or two lines on what to keep, so a fix round doesn't sand it off.
