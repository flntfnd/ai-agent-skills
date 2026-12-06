# Derive, Roll, Weigh

Steps 1 to 3. The output is one assigned direction, already raised, plus the alternates that earned a place. Nothing is drawn yet.

## Contents

- [The Rut](#the-rut)
- [1. Derive](#1-derive)
- [2. Roll](#2-roll)
- [3. Weigh](#3-weigh)
- [Re-rolls](#re-rolls)

## The Rut

Write these down first, for this product. They're what every unguided run produces, so none of them may be one of the seven candidates. These are direction-level ruts. Element-level tells (gradient text, glow, fake proof) are `anti-slop`'s, and no candidate may need them:

- **The category default.** The page or screen this category always ships. For a SaaS landing page: centered headline, subcopy, two buttons, a row of feature cards, logos. Name it concretely.
- **Its predictable opposite.** The "edgy" version a model reaches for to avoid the default. Usually one of the drift looks below.
- **The drift looks.** Four renderings models land on regardless of subject. Legitimate when I ask for them. Out as an unprompted result:
  - Off-white or sand background, a sharp serif headline with one italic word, a burnt orange or bright red highlight.
  - Almost-black background, a single electric highlight color, lit edges, a fine grid.
  - Broadsheet hairlines, italic display serif, small tracked monospace labels.
  - Flat saturated blocks, black boxes, hard offset shadows, condensed display type.
- **The subject's costume.** A warm, bookish, or child-facing subject pulls toward cream and serif. A technical one pulls toward monospace and terminals. A subject association is never a reason for a look.

On Persuade surfaces only, note the faces that show the type search ended at the first result: Cormorant, DM Sans, DM Serif, Fraunces, IBM Plex, Instrument Sans, Inter (as a display face), Lora, Newsreader, Outfit, Playfair Display, Plus Jakarta Sans, Space Grotesk, Space Mono, Syne. Any of them can still be chosen, with a reason no other face satisfies. "It's a book app, so a serif" is not a reason. On Operate and Read surfaces the system face or a sturdy text face is the right call, and this list doesn't apply.

## 1. Derive

1. **State four facts** in one sentence each: the product's mechanism (what it does that others don't), the audience's real scene (who, where, under what light), its cultural home, and what this surface has to prove.
2. **List seven candidates.** Each is a concrete visual system, artifact, place, or ritual the audience knows by heart. That includes the graphic traditions it reads every day: its notation, publications, signage, identity programs, data graphics. For each, write:
   - why it resonates with this audience and can carry the mechanism (one line);
   - its look: background and key colors, the kinds of type it uses, and the single feature that identifies it (one line).
3. **Order them by resonance**, strongest first.
4. **Check the spread.** Near-duplicates count once. If more than three share a material family (all paper, all screens, all signage), the derivation stopped at the obvious artifact. Dig until the seven span at least three families. Two prompts that help: what would this product be as a physical object, and what did its world look like before screens?
5. **Mode limits on sources:**
   - **Operate and Read:** never take a candidate from the tools the audience operates (a terminal, an oscilloscope, a cockpit, a control panel). On a screen people work in, it turns into dress-up as that tool.
   - **Persuade:** at most one candidate from the audience's tools.
   - **When the brief already suggests an image** (a metaphorical product name, a named object), only one candidate may take it literally. The rest come from elsewhere in the audience's world.
6. **Drop any candidate that fails on truth**: it would need claims the product can't make, assets that don't exist and can't be authored, or a technique the platform can't ship. Replace it before the roll. The roll never rescues a bad candidate.

## 2. Roll

The roll exists because the agent's own ranking converges. It decides which candidate leads, so the first-ranked idea doesn't win by default. Use real randomness, never a number the agent picks:

```bash
od -An -N6 -tu2 /dev/urandom
```

That prints three numbers from 0 to 65535. Call them `r1 r2 r3`.

- **Assigned direction:** candidate `(r1 mod 7) + 1` from the ordered list.
- **Challengers:** two styles from `visual-styles`. Use the 15-row Quick Reference table, minus any row the mode or platform rules out ([mode-reach.md](mode-reach.md)). Liquid Glass is out everywhere except an Apple app's navigation layer. Number the remaining rows in table order. Challenger one is row `(r2 mod n) + 1`. Challenger two is row `(r3 mod (n - 1)) + 1`, counted with challenger one removed.
- **Record the line** for the contract: `roll: r1 r2 r3 -> candidate <k>, <style>, <style>`.

If `/dev/urandom` isn't available, use the platform's cryptographic random source, and say which. Never substitute a guess.

**Pinned directions skip the roll.** If I name both the world and the first-screen experience in words you can quote, there's nothing left to assign. Record `roll: none (pinned)` and the quoted words. If either is missing, roll anyway: a partial pin, or a direction you filled in from an incomplete brief.

## 3. Weigh

**Load each challenger's style file** (one reference file each) and fuse it with the product. The style supplies form and system grammar. The product supplies every fact. Where they conflict, clarity wins.

**Judge each fused challenger against the assigned direction on two axes only:** does the audience recognize itself in it, and is the product clearer through it.

| Verdict | Condition | What happens |
| --- | --- | --- |
| **Wins** | Better than the assigned direction on both | A full alternate, and probably the strongest one |
| **Competitive** | Holds one axis | Full alternate |
| **Declined** | Loses both | Off the decision, but it still raises the assigned direction (below) |

**Raise the assigned direction from every declined challenger.** Name the one discipline in that style the assigned direction lacks, and raise the direction to match. A discipline is a system property: a palette's total commitment, a grid's density, structural honesty, a restraint rule. A component treatment is not a discipline. A shadow recipe or a display face is clothing, and borrowing it makes a costume. Write each raise as its own line in the direction, named for its donor: `Raised by Brutalism (Pure): two type sizes only, hierarchy by position`. A raise nobody can read didn't happen.

**Your own pick.** If your top-ranked candidate wasn't assigned, it may become one alternate card, labeled as your pick. Give it an honest risk line, including "this is where most runs in this category land" when that's true. One pick at most, never a ranked list.

**Choose the strongest alternate** for the decision: a winning challenger, else a competitive one, else your pick. The rest wait in the re-roll pool, mentioned in one line.

## Re-rolls

When I ask for a re-roll, every direction already shown is eliminated, challengers included. Roll again over what's left and re-derive if fewer than three candidates remain. I can steer it:

- **Plain**: a fresh hand, same spread.
- **Safer**: conventional grounded candidates, judged against named competitors.
- **Bolder**: only candidates from outside the obvious families, at full commitment.

"Bolder" or "safer" said while a decision is open means these registers. After two re-rolls in a row, stop and ask what quality is missing instead of rolling a third time.

Re-roll on your own only for a factual reason: the assigned direction can't carry the product's truth or its task. Not liking it is not a reason.
