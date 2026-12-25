# Layout and production defects

The tells in [visual.md](visual.md) are things a model adds by reflex. These are things it leaves behind because nobody looked at the result. None of them has a legitimate version. Each is a defect with one fix, and each reads to a person as "nobody checked this," which costs the same trust as a gradient headline.

Most of them only show up in the rendered surface. Source review misses them. Check at the widths the work ships at, in both schemes, with real content.

## Contents

- [Space and grouping](#space-and-grouping)
- [Edges and containers](#edges-and-containers)
- [Type in place](#type-in-place)
- [Material and scheme](#material-and-scheme)
- [States and actions](#states-and-actions)
- [Rendered truth](#rendered-truth)
- [Native equivalents](#native-equivalents)

## Space and grouping

| Defect | How it shows | Fix |
| --- | --- | --- |
| A heading sits closer to the section above it than to the content it introduces | The heading reads as the last line of the previous section | Space above a heading is larger than space below it. Set both from the spacing scale, as a pair |
| Related items far apart, unrelated items crowded together | The eye groups the wrong things | Proximity follows meaning. Tighten within a group, open between groups |
| One spacing value everywhere | Every gap the same, so nothing groups and nothing separates | Use the scale's range: small inside a component, larger between components, largest between sections |
| A dashboard or tool given marketing-page spacing | A person scanning data scrolls past three screens of air | Operate surfaces are dense by design, per `screen-composition.md`. Marketing rhythm belongs on Persuade surfaces only |
| Dense information spread into oversized sparse sections | Nine facts on four screens | Put the facts together. Space separates groups, it doesn't pad them out |
| A headline enlarged until it fills the first viewport | The product, the action, and the proof are all below the fold | Size the headline so the first screen shows what this is and what to do |
| One column runs far longer than its partner | Dead space beside the long column | Rebalance the content, stack the columns, or make the short one sticky if it's navigation |
| A horizontal scroller loses its trailing gutter | The last item hits the viewport edge and looks clipped | Inline padding on the scroll container, or `scroll-padding-inline`, matching the page gutter on both ends |
| Body content touching the viewport edge on narrow widths | Text flush against the glass | A page gutter token applied at every width |
| Desktop columns collapsed into one long stack on mobile with nothing re-ordered | The primary action ends up under three screens of secondary content | Decide mobile order on purpose. The action and the main content come first |

## Edges and containers

| Defect | How it shows | Fix |
| --- | --- | --- |
| A border and a wide diffuse shadow both defining the same edge | Two edges, slightly apart, on one surface | One edge per surface. Border or shadow, from the elevation tokens. Also in [visual.md](visual.md#surfaces-and-depth) |
| Several rings, inner highlights, borders, and shadows stacked on one component | The component looks wrapped, not built | Remove layers until one defines the edge and, at most, one defines elevation |
| A border on every surface because the background steps are too close | Lines everywhere doing the work the surface colors should | Fix the surface tokens so adjacent levels separate. Then remove the borders that were compensating |
| Extreme radius on small components | Chips and small cards turn into soft blobs | Radius scales with component size, per the radius tokens |
| Radii that drift between components of one family | A card at one radius, its sibling at another | One radius token per component size, used everywhere that size appears |
| A modal holding a page-sized workflow, multiple columns, or deep scrolling | A page trapped in a box | A modal asks one question. A workflow gets a screen or a sheet sized for it |
| A popover, tooltip, or menu clipped by an ancestor's `overflow` | The menu is cut off at the card edge | Render it in the top layer: the `popover` attribute or `<dialog>` on web, position with anchor positioning. Native popovers handle this already |
| A sticky or fixed layer covering content, controls, focus, or system UI | The focused field sits under the sticky header. The last list row is under the floating button | `scroll-padding` and `scroll-margin` sized to the sticky layer, safe-area insets on native, and content padding equal to any floating control |

## Type in place

| Defect | How it shows | Fix |
| --- | --- | --- |
| A button label wrapping to two lines | The button doubles in height at one width | Write the label and size the button together. Shorten the label, or let the button take the full width at that breakpoint. Never let it wrap |
| A centered paragraph longer than a short supporting line | Ragged left and right edges, hard to read | Center one or two lines at most. Longer text aligns to the start |
| Justified text on screen | Rivers of space through the paragraph | Start-aligned text. Screens don't have the hyphenation and spacing control print does |
| Display tracking tightened until letters collide, or body tracking widened until words fall apart | Letters touching in the headline, gappy body text | Tracking from the type tokens. Tight only at display sizes, and only as far as the face allows |
| Heading, subheading, and body sizes too close to rank | Three sizes that read as one | Use steps from the type scale that are far enough apart to see |
| A long run of all-caps text | Slow to read | Caps for short labels only, if the type system uses them |
| The same phrase in the label, the caption, the heading, and the button | Every element repeats the others | Each element says one new thing, or isn't there |
| A widow or orphan in focal copy | One word alone on the last line of a headline | `text-wrap: balance` on headings, `pretty` on paragraphs, per `web-platform` (`reference/typography.md`) |

## Material and scheme

| Defect | How it shows | Fix |
| --- | --- | --- |
| Dark mode built as black plus neon accents | Pure black ground, saturated accents glowing on it, nothing in between | A full tonal system: several surface levels, desaturated accents adjusted for dark, text roles checked at 4.5:1 |
| Light and dark sections alternating without adapting what sits on them | An image, an icon, or a border built for light sitting on dark | Every element in a section takes that section's scheme roles |
| Neutral grays that fight the accent's temperature | A warm accent on cold blue-gray surfaces | Tint the neutrals toward the accent, or pick a neutral ramp from `color-system` that matches |
| A warm cream ground chosen because it reads as tasteful | The same cream on every product that wants to look considered | The ground comes from the product's palette and its use scene. Cream is fine when the brand owns it |
| Status colors used as decoration | A green chip that isn't success, a red one that isn't an error | Success, warning, and error colors appear only on those states |
| Color as the only signal for a state | The error is red and nothing else | A label, an icon, or a shape change alongside the color |
| Texture applied evenly over everything | Grain across the text, lowering contrast | Texture on grounds and imagery, never under body text. A chosen Texture style defines where |

## States and actions

| Defect | How it shows | Fix |
| --- | --- | --- |
| Several primary actions with equal weight | Three filled buttons in a row | One primary action per view. The rest are secondary or tertiary |
| The primary action weaker than a decoration beside it | The eye goes to the illustration, not the button | Emphasis goes to the action first |
| A selected navigation state drawn as an uneven border or stray outline | The current tab looks broken rather than chosen | The design system's selected state, the same on every nav control |
| A destructive action styled like a routine one | "Delete account" in the same button as "Save" | The destructive role and color, separated from routine actions, with a confirmation or undo |
| A disabled control that looks enabled, or gives no reason when the reason isn't obvious | A tap that does nothing | The disabled state from the component, and a line saying what unlocks it when that isn't clear |
| Feedback shown far from the action | The error appears at the top of a long form | Feedback next to the control that caused it |
| Hover effects that move the target out from under the pointer | The card jumps, the cursor falls off the edge, the hover ends | Change color or elevation on hover, not position |
| Hover motion that shifts nearby layout | Neighbors reflow when one item grows | Transform, not size. Or reserve the space |
| Two components that do the same job behaving differently | One list swipes to delete, the other has a menu | One interaction pattern per job across the product |

## Rendered truth

The surface has to be checked as it renders. Every item here passes a source review and fails on screen.

| Defect | How it shows | Fix |
| --- | --- | --- |
| Success claimed from the source without looking at the render | "Done" with a broken layout at 390px | Open it at every shipped width, both schemes, before saying it's done. `code-audit` (`reference/verification-loop.md`) has the evidence rules |
| Content left at `opacity: 0` because a script or observer didn't run | Blank sections after a fast scroll, with JS off, or with Reduce Motion | Visible by default in the CSS. Motion starts from a class the script adds, never from a hidden resting state. Also in [motion-and-interaction.md](motion-and-interaction.md) |
| No complete first frame without JavaScript or WebGL | A blank hero until the bundle loads | The first paint is the finished composition. Script and GPU layers enhance it |
| Real content breaking a component built around short placeholders | A real product name overflows the card that held "Product" | Test with the content stress cases in `figma-design-system` (`reference/component-architecture.md`) |
| Locale, long names, or enlarged text breaking the layout | German labels clip, Dynamic Type overlaps | Same stress cases. Layout grows with content |
| Layout shift after fonts, images, or client state load | The button moves as the user reaches for it | Size media up front, use fallback font metrics (`web-platform`, `reference/typography.md`), reserve space for client-loaded content |
| Errors in a fresh tab's console, or interactions that don't work | A broken menu nobody clicked | Load in a fresh profile, click every control once, read the console |
| Dead links, missing assets, empty or broken image sources | A broken-image icon in the hero | Check every link and asset in the built output |
| Accidental horizontal scroll | The page wobbles sideways on a phone | Find the overflowing element at the narrowest width and constrain it |
| Reading order different from visual order | Tab order jumps across the layout | DOM order matches the visual order. Reorder with layout, not with `order` or absolute positioning |
| Focus hidden under a sticky layer or clipped by a container | Keyboard users lose the focus ring | `scroll-margin` on focusable targets, and no `overflow: hidden` cutting off focus rings |
| A polished state hiding an unfinished flow | The happy path is beautiful, the error path is a raw string | Build the states the flow needs before polishing any one of them |

## Native equivalents

| Defect | SwiftUI | Compose |
| --- | --- | --- |
| Content under a floating control | No `safeAreaInset` or `safeAreaPadding` for a custom floating bar | No `contentPadding` or inset padding for a FAB or custom bar |
| Destructive action styled as routine | `Button` without `role: .destructive` | Destructive action in the default `Button` colors instead of the error role |
| Text breaking at large sizes | Fixed `frame(height:)` on text containers | Fixed `height` on text containers, no `fontScale` testing |
| Equal primary actions | Several `.buttonStyle(.borderedProminent)` in one view | Several filled `Button`s in one view |
