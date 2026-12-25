# Motion and interaction tells

Motion that performs activity instead of reporting it, and controls that look interactive but do nothing. The rule underneath all of them is in `CLAUDE.md`: every animation has a behavioral purpose. These are the ones that never have one. Allowed motion, and how to build it, is `motion-design`.

## Contents

- [Fake liveness](#fake-liveness)
- [Decorative motion](#decorative-motion)
- [Fake interactivity](#fake-interactivity)
- [Reduced motion done wrong](#reduced-motion-done-wrong)
- [The test](#the-test)

## Fake liveness

| Tell | Legitimate version | Instead |
| --- | --- | --- |
| A pinging or pulsing dot beside a status ("All Systems Operational," "AI Engine Active," "Live") with nothing behind it | The dot is bound to real live data and changes when the state changes. Even then it's static at rest, and motion only marks a change | A static status badge component, or no status |
| A status indicator in the navbar of a marketing page | A real status page link that reports the real state | Remove it |
| Numbers counting up from zero when scrolled into view | None. The count-up animates a value that isn't changing | The number, set in place, with its source and date |
| A progress bar at an arbitrary percentage ("94%") | Real progress of a real task | Remove it |
| Typing effects or blinking cursors in a hero, simulating generation | The product's real output, captured | A real example of the output, static, labeled if synthetic |
| Text "streaming" into a fake response on submit | The real feature, streaming its real response | Remove it |

## Decorative motion

| Tell | Legitimate version | Instead |
| --- | --- | --- |
| Shimmer sweeps across buttons, pills, or skeleton-free content | A loading skeleton, while content is actually loading | Static controls. State changes on interaction only |
| Rotating conic "border beams" around cards or buttons | None | A static border, if the component needs one |
| Cursor-following spotlight glow on cards | None | Nothing. Hover state, if any, on the interactive element itself |
| Hover lift on every card | A draggable or single-link card | No motion on static content |
| Auto-scrolling marquees (logos, testimonials, ticker text) | A real live ticker whose content changes | A static row, or nothing. If it can't all be seen at once, it isn't proof |
| Floating ambient orbs, drifting blobs, hue-spinning backgrounds | None | A still ground |
| Cursor sparkle trails, emoji bursts on click or copy | None | The platform's normal feedback: a state change, a toast, a haptic |
| The same fade-up on every section as it scrolls in | None | Content visible by default. If the page earns authored motion, one designed moment, per `motion-design` |
| Underlines or strokes that draw themselves in on load | None | Static type |
| Animated gradient text or gradient borders that shift hue | None | Solid color |
| Meteors, shooting stars, beams, or lines that chase the scroll or the cursor | None | A still page |
| Content that only appears after a scroll-triggered animation, so a fast scroll, a failed script, or Reduce Motion leaves gaps | None | Content present in the HTML and visible by default. Motion, if any, enhances what's already there |
| Bounce or elastic easing on ordinary state changes: a toggle, a tab switch, a list update | A spring with overshoot on a gesture-driven element, from the spring tokens | The spring or ease token the state change calls for, per `motion-design` |
| Scale or rotate on image hover by default | An image that is a link, where the change marks the target | No hover motion on images. A link's hover state lives on the link |
| Parallax layers moving at different speeds behind text | A scrubbed sequence the design specifies, with the text on a still layer | Still layers under text. Depth, if any, on imagery away from reading |
| A pinned scroll story that holds the reader longer than its content earns | None | Pin only as long as the content changes. If the pinned frame doesn't change for a screen of scrolling, unpin it |
| Several perpetual animations running at once | One ambient loop the design specifies, paused off screen | At most one, and only when it reports something |

## Fake interactivity

| Tell | Legitimate version | Instead |
| --- | --- | --- |
| A "Copy" button on a code block that shows a sparkle burst or "✨ Copied!" | A copy button with the platform's standard confirmation | Standard feedback: the label changes to "Copied" for a moment, announced to assistive tech |
| A billing toggle that flips to a fabricated annual discount | A real annual price | Show the real prices |
| A demo input that accepts anything and returns canned text | A real demo, or a clearly labeled recording | A captured real interaction, labeled |
| Buttons that look primary but go nowhere ("Book a Demo" linked to `#`) | None | Every control does what its label says, or isn't there |
| Scroll-jacking: the page takes over the wheel or the swipe, snaps between panels, or scrolls at its own speed | A full-screen presentation the person entered on purpose, with a way out | Native scrolling. Scroll-driven effects, if any, follow the scroll, never replace it |
| Menus, actions, or key information that only appear on hover | Secondary affordances that also appear on focus and have a touch equivalent | Visible controls. Anything shown on hover is also reachable by focus and by touch |
| Spinners or skeletons on a timer with no request behind them, "to feel like it's working" | None | Show loading only while something is loading |
| Smooth scrolling added without checking what it breaks: anchors, keyboard scrolling, find in page, scroll restoration on back | A smoothed scroll the design asks for, built on native scroll (Lenis), checked against each of those | Native scrolling. With Lenis, test every one of those before calling it done. One smooth-scroll engine per page, never two |
| Transitions that block input until they finish | None | Interruptible motion. Input is accepted the moment the user acts |

## Reduced motion done wrong

| Tell | Instead |
| --- | --- |
| Reduce Motion only shortens the animation: the same travel, the same parallax, faster | The final state, shown directly. Spatial motion becomes a fade or an instant change, per `motion-design` (`reference/cross-platform-tokens.md`) |
| Reduce Motion skips the animation and leaves the content at its start state | The end state is the resting state. Skipping an animation lands on where it would have ended |
| Reduce Motion turns off feedback along with travel | Color, opacity, and state changes stay |

## The test

For each moving or interactive thing, answer: what changed in the world that this motion reports? If the answer is "nothing, it makes the page feel alive," it's on this list. Live data, a user action, a navigation, and real loading are the only valid answers.

Every motion that survives still honors Reduce Motion, per `motion-design`.
