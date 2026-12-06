# Finish Review

Step 8. A reviewer that never saw the work being built judges it against the contract. The builder can't do this: after hours inside a direction it sees what it meant, not what's there.

## Contents

- [When It Runs](#when-it-runs)
- [Captures](#captures)
- [The Packet](#the-packet)
- [Reviewer Brief](#reviewer-brief)
- [Acting on the Disposition](#acting-on-the-disposition)
- [Reporting](#reporting)

## When It Runs

After formalization for a design-only exploration, reviewing the Figma screens. Again after the build if code was in scope, reviewing the running result. Once per stage, not after every edit.

## Captures

The reviewer has no browser, no simulator, and no Figma access. It judges only what you hand it, so the captures are the review.

| What's reviewed | Capture | Files |
| --- | --- | --- |
| Figma screens | `get_screenshot` of each formalized screen, both schemes | `review/<screen>-light.png`, `review/<screen>-dark.png` |
| Web build | The running page at 1440 and 390 wide, full page from the top, both schemes. Serve it with `slim` | `review/desktop-<scheme>.png`, `review/mobile-<scheme>.png` |
| iOS build | Simulator, per `apple-platform`: every device class shipped, both appearances, plus one at the largest Dynamic Type size | `review/<device>-<scheme>.png` |
| Android build | Emulator or device, per `android-platform`: phone, plus tablet if shipped, both themes, plus font scale 1.3 | `review/<device>-<scheme>.png` |
| Any interactive surface | One extra pass through open, focus, error, empty, and overlong-content states | `review/state-<name>.png` |

Put them in `design/directions/<surface>/review/`, next to the contract. Settle or disable entrance motion before capturing, since an element hidden mid-animation reads as missing. Then look at each file and check it matches its name: nothing blank, nothing mid-load, every filename pointing at the screen it says. An invalid capture wastes a whole review round.

## The Packet

Everything the reviewer gets, as paths and quoted text:

1. My original request, quoted, and my answers along the way, including the pick and any change I asked for.
2. The contract file.
3. The chosen direction frame's screenshot, labeled as the reference: what the direction dared at its best.
4. Every capture, each marked required.
5. The surface mode and the platform.
6. Paths to the rules it checks against: `figma-design-system/reference/screen-composition.md`, `anti-slop/SKILL.md` and its `reference/detection.md`, the platform skill's `SKILL.md`, and the chosen direction's style file if a challenger won.
7. One line on what wasn't captured and why, if anything.

Never pass your own summary of how it went. The reviewer gets the evidence, not the narration.

## Reviewer Brief

Spawn a fresh subagent with no conversation history (the Agent tool in Claude Code, a new session elsewhere). Tell it it may not edit files, then give it the packet and this brief:

> You're the finishing reviewer for a design exploration. You edit nothing. Read the captures and the reference frame first, and list the reference's salient elements in your own words before you read the contract. Then run these checks in order:
>
> 0. **Evidence.** Every required capture exists and is valid: no blank regions, content matching its filename, plausible dimensions. If any fails, return `disposition: recapture` and one section, `recapture`, listing each bad file and what a valid one shows. Stop there.
> 1. **Fidelity.** For each salient element of the reference: match, adaptation (cite why), missing, or contradicted. Also list anything added that the reference doesn't show and the contract doesn't promise.
> 2. **Ceiling.** Which of the direction's own devices did the result leave unused? Frame, depth, type treatment, density, motion, the signature move. Judge commitment and finish, not layout.
> 3. **Contract.** The FORM block has a roll line, or a quoted pin. Then each block, promise by promise: does the result keep it? Then the recall check on the first screen: after a single look, what would a person still be able to describe later? If all they'd retain is a feeling, it fails.
> 4. **Truth.** Demonstration data is labeled synthetic. No invented prices, customers, metrics, or capabilities. Unanswered claims show as marked placeholders, not gaps.
> 5. **Floor.** Hold every capture against `screen-composition.md` (text budget, eyebrows, minimums), the `anti-slop` catalog and its makeover test, and the platform rules. Anything banned counts as a material fix, even when the reference frame contains it.
>
> First line of your return: `disposition: ship`, `fix`, `rebuild`, or `recapture`. Never another word. It's derived, not felt: `recapture` when check 0 failed; `rebuild` when the focal craft falls far below the reference, or the result reads as the category default rather than the direction; `fix` when there's anything material to fix; `ship` only when there's nothing material and no missing or contradicted element. Calibrate against the reference and the contract, never against the effort that went in.
>
> Then exactly five sections: `fidelity` (the element list), `ceiling` (unused devices, or "reached"), `contract` (each promise kept or broken), `material_fixes` (at most eight, ordered by weight, fidelity before craft, one line each, tied to a check or promise), `keep` (one line: what must not be diluted while fixing). No praise, no summary.

Wait for it with one long timeout, not repeated polling. If it comes back empty or missing sections, spawn it once more with the same packet.

## Acting on the Disposition

| Word | What happens |
| --- | --- |
| **recapture** | The evidence failed, not the work. Recapture what it named and send a full review, never a scoring pass |
| **fix** | Apply every material fix in one batch, recapture the same files, and return them to that reviewer for a verdict pass |
| **rebuild** | The work failed wholesale. Rebuild the named parts from the reference frame and the contract, tell me it's happening, recapture, and send a full review |
| **ship** | Report it and stop |

**Verdict pass.** On a return after `fix`, the reviewer scores rather than re-hunting. Each material fix is `resolved`, `partial`, or `unresolved`, based on what the new captures visibly show. A claimed fix it can't see is unresolved. It names up to three regressions the batch introduced, nothing else, and recomputes the disposition. Partial or unresolved never recomputes to `ship`.

**Bounds.**
- **Attended:** fix rounds continue while they resolve something. After a second verdict that still has open items, show me the table and let me choose between shipping as it stands and another round.
- **Unattended:** one correction round, `fix` or `rebuild`, and the review after it is final. Report what stays open.
- **Either way,** stop the moment a round resolves nothing. Work only from the reviewer's list, never a hunt of your own.
- **My evidence outranks yours.** If I answer a `ship` with a screenshot or a named mismatch, that's a new full review with my material as the primary evidence. Patching and self-certifying is how a rejected result ships twice.

## Reporting

The final report opens with the result and how to see it: the Figma link, the `slim` URL, or the build command. Then the disposition word, verbatim and at its actual scope. "The reviewer scored all four fixes resolved" is what a verdict pass supports. "No issues remain" isn't. Then the list of synthetic content to replace with real material, and the open items, if any.

If the review was skipped or substituted (no subagent available, so a fresh pass was run in-thread), say so in one line. Never silently.
