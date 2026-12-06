# Decide and Contract

Steps 4 and 5. The directions become three Figma frames, I pick one, and the pick is written down as a contract before anything else gets built.

## Contents

- [4. The Frames](#4-the-frames)
- [4. The Choice](#4-the-choice)
- [The Usual](#the-usual)
- [Unattended Runs](#unattended-runs)
- [5. The Contract](#5-the-contract)

## 4. The Frames

Three directions, in this order:

1. **Assigned**: the rolled direction, with its raises.
2. **Strongest alternate**: a winning or competitive challenger, or your pick.
3. **The usual**: the category standard, played straight.

Build them in Figma, with `figma-design-system` and the `figma:figma-use` and `figma:figma-generate-design` plugin skills loaded.

**Where they live.** A page named `🧪 Directions` in the project's file, with a dark canvas (gate 1). If no file exists yet, create one. Each direction is one frame, side by side, named `A · <label>`, `B · <label>`, `C · The usual`.

**What each frame is.** The surface's first viewport at its real device size, plus the start of whatever comes next. Portrait at device size for phone and mobile-first surfaces, landscape at 1440 for desktop web. Drawing a phone surface sideways invalidates the comparison. Same surface, same size, same real content in all three, so only the direction differs.

**Variables, not raw values.** Create a `Directions` collection holding the semantic token names the project uses (`color/semantic/...`, `typography/...`, `radius/...`, per `token-architecture.md`), with one mode per direction: `A`, `B`, `C`. Set each frame to its mode. Gate 3 holds from the first rectangle, and the chosen mode becomes the real values at formalization. Frames still differ in structure, not only in values. Applying a direction isn't a token swap, the same as applying a style.

**One scheme per direction.** Each direction is explored in the scheme its scene sentence implies: who uses it, where, under what light. Write that sentence on the frame's description, not on the canvas. The other scheme is owed at formalization, not here.

**Equal fidelity.** All three at full finish in their own grammar: real product name, real content, authored demonstration data labeled synthetic, no invented claims. The usual gets the same care as the others. Fairness means equal finish, never shared roughness.

**Everything in `screen-composition.md` applies** to every frame, the usual included: the text budget, no eyebrows, the minimums. So does `anti-slop`: no tell appears unless the direction is a chosen style whose signature it is.

**Check each frame before showing it.** `get_screenshot` it, then:
- Cover the product name. Is it still recognizably this product's direction, not any product's?
- Could you name the direction's signature move by pointing at it?
- Does it pass its mode's check in [mode-reach.md](mode-reach.md)?
- Do the three look different at thumbnail size? A variant only its description can tell apart offers no choice.

Fix what fails, then recheck all three in one batch.

## 4. The Choice

Ask with the structured question tool (AskUserQuestion in Claude Code). One question, three options in frame order, each with:

- **label**: two or three everyday words, the way I'd describe it to someone who isn't a designer ("Seed packet", "Station clock"). No design jargon.
- **description**: one sentence comparing it to something familiar ("Reads like the back of a seed packet."), then the real risk.

Put the Figma link to the `🧪 Directions` page in the question text so I can look before answering. Note the re-roll pool in one line: how many alternates are waiting, and that "re-roll," "safer," or "bolder" in the answer deals a new hand ([derive-and-roll.md](derive-and-roll.md#re-rolls)).

An answer can carry words. A pick plus a change ("B, but less orange") means build B with that change, and the change goes into the contract. Never pick for me while I'm present. The verdicts inform the choice, they don't make it.

## The Usual

The category standard is always one of the three, because familiar and effective is a legitimate place to end up. It's there for me to choose, not you. Don't recommend it, don't compare it with the roll, and don't let its presence tone the other two down.

If I pick it, the convention is what gets committed to. Ask me once for a few products it should stand next to, and match their level of craft. Build the standard at full fidelity, with no irony and no smuggled quirk. If I say it's a standing preference for this product, record it in the project's brand notes so future explorations start there.

## Unattended Runs

When nobody can answer (a background or headless agent, a long autonomous task), build all three frames anyway, take the assigned direction, and say so in the first line of the report, with the Figma link, so I can switch. An unattended run gets one review correction round (see [finish-review.md](finish-review.md)), then stops and reports.

## 5. The Contract

Write it before formalizing, in `design/directions/<surface>.md` at the project root, committed with the work. Six short blocks, about 150 words total:

```
THESIS          The single idea this surface stands for, and which category norm it rejects.
OWN-WORLD       Palette and component language, specific enough to recognize with all
                content removed. Includes the raises, each named for its donor.
STORY           In order: what the visitor learns, what they come to trust, what they do.
FIRST VIEWPORT  Placement of every element, its scale, and the location of the main
                action. Name the signature move.
FORM            The chosen direction, its position in the ordered seven, and the roll
                line (or "roll: none (pinned)" with the quoted pin).
FINISH          Unreviewed is unfinished. This ends with the fresh review's verdict,
                the formalized Figma file, and both schemes.
```

Add the Figma link to the chosen frame and the change I asked for, if any.

If a block reads like a mood ("warm, inviting, modern"), the direction isn't decided yet. Make it concrete before going on. The reviewer audits the result against these blocks one promise at a time, so a vague contract is an unreviewable one.

The contract is development material. It never goes into shipped source, comments, metadata, or anything a client receives.
