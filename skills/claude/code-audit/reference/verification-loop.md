# Verification Loop

How work gets called done. Building is one job and judging is another. This file is the judging half: turn the request into gates someone can check, have someone who didn't build it check them, show the evidence, and stop honestly. The rest of `code-audit` checks work against the house rules. This checks it against what was asked.

Run it when I ask for a result held to a bar ("make it polished," "get it to a 9," "make sure it matches the design," "keep going until it's right"), before reporting a multi-step build as finished, and whenever a claim of "done" is something I'll rely on without looking.

## Contents

- [The Contract](#the-contract)
- [The Acceptance Matrix](#the-acceptance-matrix)
- [Maker and Judge](#maker-and-judge)
- [Scoring](#scoring)
- [Evidence](#evidence)
- [Rounds and Stopping](#rounds-and-stopping)
- [Report](#report)

## The Contract

Before building, write down in a few lines:

- **What changes.** The files, screens, or surfaces in scope.
- **What must not change.** Behavior, layout, or content outside the scope that has to come through untouched.
- **Where it ships.** Platforms, widths, schemes, the content it has to hold.
- **What "done" means.** The gates below.

If a gate can't be written because the request is ambiguous, that's the one question to ask. Don't start on a guess.

## The Acceptance Matrix

Words like "polished," "perfect," "fast," "matches," and "clean" aren't checkable. Turn each one into gates with a method and a pass condition before work starts. Writing the bar after the work exists lets the work set the bar.

| Gate | Checked by | Passes when | Evidence |
| --- | --- | --- | --- |
| Matches the Figma frame | Screenshot at the frame's size beside the frame | No difference in layout, spacing, type, or color a reviewer can point to | The pair of images |
| Holds on mobile | Render at 390, 768, and 1280 wide | No overflow, clipping, overlap, or wrapped button label | Three screenshots |
| Both schemes | Render in light and dark | Every surface and text role switches, contrast passes | Two screenshots, contrast figures |
| No AI tells | The `anti-slop` grep pass, makeover and cover tests | Zero unexplained hits | The command output |
| Smooth | A performance trace while scrolling the page | No long frames in the trace's frame track. Offscreen animations paused | The trace summary |
| No leaks | Route away and back five times | DOM node, canvas, and listener counts back at baseline | Before and after counts |
| Works without the script | Load with JavaScript off, or with the effect's script blocked | Every piece of content visible | Screenshot |

Prefer a measurement to a judgment wherever one exists: a contrast ratio, a frame time, a count, a diff. Keep judgment gates for what can't be measured, and give those an anchor (see [Scoring](#scoring)).

## Maker and Judge

Whoever built it doesn't grade it. The builder knows what it was meant to look like and sees that instead of what's there.

- **The judge works from a fresh context.** A subagent with no conversation history (the Agent tool in Claude Code, a new session elsewhere), told it may not edit files. It gets the contract, the matrix, and the artifact: the running build, screenshots, or the files. It does not get the builder's reasoning, summary, or opinion of how it went.
- **Comparisons are blind.** When judging two versions, label them A and B in a random order and don't say which is new.
- **The judge reports, the maker fixes.** Findings go back as gate results in the [report](#report) format. The maker fixes, then a fresh judge checks again. Not the same judge, which has now seen the fix described.
- **When no subagent is available,** run the judging pass in-thread, starting from the matrix and the artifact only, and say in one line that it wasn't independent.

`design-exploration` (`reference/finish-review.md`) is this loop applied to a design direction. Use its packet there. Use this file everywhere else.

## Scoring

Only when I ask for a score or a target ("get it to an 8"). A number without anchors is a mood.

1. **Pick three to five criteria** that decide quality for this work: hierarchy, fidelity to the design, responsiveness, motion quality, copy. Fewer is sharper.
2. **Anchor each one at 0, 1, and 2** in writing, before scoring. "2: every heading sits closer to its content than to the section above, at every width. 1: one breakpoint fails. 0: several fail." The total scales to ten.
3. **Score the baseline first,** before changing anything, so the result has something to beat.
4. **Use measurements where a criterion has one.** A score that a measurement contradicts is wrong.
5. **Two independent judges, take the lower score.** Each judge scores from the anchors, blind to the other.
6. **Never round up.** A 7.5 is a 7. A criterion that half-passes scores the lower anchor.
7. **Fix the lowest criterion first.** Raising a 2 to a 2 does nothing.
8. **Lock what passes.** Where a criterion can become a check (a test, a lint rule, a grep, a screenshot diff), add it so the next change can't quietly undo it.

Keep the scorecard: criteria, anchors, baseline, each round's scores with the evidence. Report it with the result.

## Evidence

Show, don't describe. "The layout looks good on mobile" is a claim. A screenshot at 390 wide is evidence.

- **Real renders only.** A screenshot of the running build, simulator, or device. Never a mockup of what it should look like, and never an image generated to stand in for one.
- **Look at every image before showing it.** A blank canvas, a half-loaded font, a cookie banner over the subject, or the wrong page all happen. An unchecked screenshot that shows a failure is worse than none.
- **Same framing for before and after.** Same viewport, scroll position, scheme, and data, so the difference is the change.
- **Capture the start, the moment that matters, and the result,** for anything that moves or changes state. For motion, a short recording, or a frame sequence at fixed intervals.
- **Caption what it proves.** "390 wide, dark: no overflow, button label on one line." Not "mobile view."
- **Label it honestly.** A headless capture at 390 × 844 is a viewport test, not a device test. A simulator is not a device. Performance from a dev build on a desktop is not performance on a phone. Say which it was.
- **Let GPU work settle.** WebGL, video, and heavy animation need a few seconds after load before a capture means anything. Wait for the frame that matters, not the first frame.
- **One capture at a time.** Parallel captures share the GPU and the CPU, and they produce blank canvases and dropped frames that aren't in the real thing.

## Rounds and Stopping

- **A round** is: judge, fix, judge again with a fresh judge. Three rounds without passing means the approach is wrong, not the details. Stop and report.
- **Done** is every gate passing, with evidence attached. Not most gates. Not "should pass."
- **Blocked** is a gate that can't be checked here: no device, no access, no way to measure. Say which gate, what was tried, and what it needs. Never report a gate as passed that wasn't checked.
- **Don't move the bar.** If a gate turns out to be wrong, say so and ask. Don't quietly rewrite it to match the result.

## Report

```
## Verification: <what was built>
Contract: <one line>

| Gate | Result | Evidence |
| --- | --- | --- |
| Matches the Figma frame | pass | before-after pair, 1280 wide |
| Holds on mobile | fail | 390 wide: pricing button wraps to two lines |
| Smooth | blocked | no device here. Desktop trace clean, labeled as such |

Score (if asked): 7/10. Hierarchy 2, fidelity 2, responsiveness 1, motion 2. Baseline was 5.
Judge: fresh subagent | in-thread (not independent)
Rounds: 2
Open: <the gates still failing or blocked, and what each needs>
```
