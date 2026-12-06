# Screen Composition

Three rules for composing any screen: how much text it carries, what a status label is, and how much room everything gets. They're mine. A model's default output fails all three the same way every time, so they're checked on every screen I didn't hand over finished. The surface mode decides where they bend. The other patterns a model reaches for unasked are in `anti-slop`.

## Contents
- [Surface Mode](#surface-mode)
- [Text Budget](#text-budget)
- [Status Is an Element, Not an Eyebrow](#status-is-an-element-not-an-eyebrow)
- [Room](#room)
- [Generated Defaults](#generated-defaults)
- [Wrong If](#wrong-if)

## Surface Mode

Name the mode before composing. It comes from what the person on this screen came to do, not from the product. One product has all three: the app is Operate, its docs are Read, its landing page is Persuade.

| Mode | The person came to | What leads | Where the rules below change |
| --- | --- | --- | --- |
| **Operate** | Get a task done: app screens, dashboards, settings, tools | Scanability, the task path, consistency, standard controls | Nothing. The rules below are written for this mode |
| **Read** | Understand something: docs, articles, help, changelogs | Comprehension and wayfinding: where am I, what's next | The text budget doesn't apply to the reading column. Body runs as long as the content needs, at a real measure. The budget still applies to the chrome around it: nav, headers, sidebars |
| **Persuade** | Decide and act: landing, marketing, pricing | The offer, a visible primary action, proof only this product can show | One headline, at most one supporting sentence per section, and one primary action per viewport. Display type may go far past the minimums. Everything else holds, eyebrows included |

A Read screen still reads as its kind: documentation as documentation, an article as an article. A Persuade screen still works as a page: navigation reads as links, the action is plainly clickable, text reads against what's behind it. Expression never costs the mode its job.

## Text Budget

Informational text stays at a minimum unless I ask for more. The screen is an interface, not a document about itself.

Per screen:
- One headline.
- At most one supporting sentence under it. If the headline is clear, none.
- Labels only where a value or control can't be read without one.

Cut on sight:
- Text that describes the interface: "Drag to adjust", "Tap to review", "Swipe for more".
- Section labels over content that explains itself: "Why", "Details", "Options", "Ways forward".
- Sentences that restate the headline, the badge, or a value already on screen.
- Explanations of how the product works. That's onboarding or a detail view, not this screen.
- Counters written as prose: "Step 2 of 3", "1 of 3". Use a step indicator.
- Captions, rationale, and annotations placed beside frames on the canvas. If I want notes, I'll ask.

When detail matters it goes one level down: a detail view, a disclosure, a sheet. Not a smaller font size.

Copy inside the budget is short and concrete. A row is a name and a value, not a sentence.

## Status Is an Element, Not an Eyebrow

The eyebrow is the small line of text above a headline: uppercase or monospaced, tinted, often with a dot and a separator-joined phrase. "PAUSED · PRICE LEFT YOUR 2% BAND". It reads as generated because it's information dressed as decoration. Don't make one.

What sits above a headline is a UI element or nothing:

| Need | Element |
| --- | --- |
| State of the thing on screen (Paused, Needs you, Verified) | Badge component: container, icon, label of one to three words |
| Position in a flow | Step indicator |
| Whose or which object this is | Chip with an avatar or icon |
| Category or section | Nothing. The navigation already says it. |

Rules for the badge:
- It's a component with a container: fill, border, radius, padding. Never bare tinted text.
- One state per badge. The reason belongs in the headline or the single supporting sentence, not after a separator.
- Sentence case in the body typeface. No monospace, no all caps, no letterspacing.
- Color goes on the icon or the container, from a semantic status token. The label stays a text token.
- If tapping it would do something (filter, explain, open), it's built and sized as a control.

This holds everywhere a small tinted label would appear: above headings, at the top of cards, over sections. Monospace is for values that are data: prices, tickers, timestamps, code.

## Room

Cramped is the other default. Fix it with fewer things, never smaller things.

Minimums on a phone frame. Spacing steps are from [token-architecture.md](token-architecture.md), type sizes from the platform skill.

| What | Minimum |
| --- | --- |
| Screen side margin | `spacing/7` (24) |
| Card or panel padding | `spacing/6` (20) |
| Gap between sections | `spacing/8` (32) |
| Gap between sibling cards or rows | `spacing/4` (12). `spacing/5` (16) preferred. |
| Element above a headline, to the headline | `spacing/5` (16) |
| Headline to its supporting sentence | `spacing/4` (12) |
| Screen headline | `typography/size/title-lg` (28) |
| Reading text | `typography/size/body` (17) |
| Secondary text | `typography/size/subhead` (15) |
| Smallest informational text | `typography/size/footnote` (13), metadata only |
| Text inside a badge or tag | `typography/size/caption` (12). 11 only for a one-word tag. |
| List row height | 56 |

These are floors. A platform skill's own number wins when it's larger, and an active style from `visual-styles` can raise them. Nothing lowers them.

Where a file already has its own scale, use the project step with the same value. Token names follow gate 3 in [gates.md](gates.md).

When content doesn't fit at these sizes:
1. Cut text. The budget above.
2. Cut elements. Move them one level down.
3. Let the screen scroll.

Never shrink type, padding, or gaps to make it fit. A screen that needs 13pt body text has too much on it.

Every screen has one focal point. The largest, highest-contrast thing is the decision or the number the screen exists for. If three things share a size and weight, nothing is the focus.

## Generated Defaults

The structures, surfaces, motion, and copy a model reaches for when a brief leaves room are owned by `anti-slop`. The eyebrow above is one of them. Every screen is checked against that skill's catalog and its pre-ship check before it's done, and nothing on it ships unless I asked for it by name or a style I chose defines it.

## Wrong If

- There's a line of small tinted or monospaced text above a headline.
- A status label has no container.
- A status label carries a reason after a separator.
- Any text tells the user how to operate a control they can already see.
- A section label sits over a single obvious block.
- Two paragraphs appear on one phone screen outside a reading view.
- Reading text is under 17, or any informational text is under 13.
- Side margins are under 24 or card padding is under 20.
- There are notes or captions on the canvas I didn't ask for.
- The screen only fits because something was made smaller.
- Nobody can say which mode the screen is in, or a Read or Persuade screen fails at its mode's job.
- Anything from the `anti-slop` catalog is on it and I didn't ask for it.
