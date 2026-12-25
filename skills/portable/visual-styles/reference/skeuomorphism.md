# Skeuomorphism

Controls that look like the physical objects they stand for. Raised caps, recessed wells, rotary knobs, faders in slots, switches that throw. Every surface is lit from one fixed source above, so form comes from highlight, shade, and contact shadow, and a control's shape says how to operate it before anyone reads a label.

**When to use**: Audio plugins, instruments, mixers, and effects, where the controls map to hardware the user already knows. Companion apps for physical devices. Games and creative tools where a material feel is part of the product. Never for dense data, forms, or reading.

**Not to be confused with**: Neumorphism (every element matches the background and depth is paired shadow only; here controls have their own materials and colors), Claymorphism (inflated pastel toys, no physical model), Texture / Tactile (flat geometry with grain; here the form itself is rendered), Retro Computing's bevelled chrome (a period operating system's window frame, not physical objects).

## Visual signature

Identifiable at a glance by: controls you could imagine touching. A button is a cap that sits on the panel and casts a short shadow onto it. A meter sits in a recessed well. A knob has a pointer and turns. One light source, above, on every element.

**Structural requirements:**
- One light source, from the top, on everything. Highlights face up, shade faces down, shadows fall down.
- Raised elements: a fill graded light to dark from top to bottom, a 1px highlight along the top edge, a short tight contact shadow plus a softer ambient one below.
- Recessed elements (wells, slots, tracks, inputs): the opposite. Darker at the top, an inner shadow under the top edge, a 1px highlight along the bottom lip.
- Pressed: the cap moves down by the contact shadow's offset, the shadow collapses, the gradient darkens. The panel doesn't move.
- One or two materials across the product (a panel finish and a control finish), rendered with gradients and shapes. No photographs of leather, wood, or metal.
- The control's form matches the parameter: a knob or fader for a continuous value, a switch for binary, a stepped selector for a few discrete options.

**Wrong if:** the light comes from different directions on different elements, an element has a gradient but no edge highlight or contact shadow (that's a flat button with a gradient, not a form), a raster texture image stands in for a material, every button carries a glossy half-pill sheen (Web 2.0 gloss, not physical form), a continuous parameter is a text field, or a knob can only be operated by an exact circular drag.

## Token modifications

```
color/semantic/background/primary   → the panel finish (brushed aluminum, anodized dark, painted steel)
color/semantic/background/elevated  → the control finish, one step off the panel
color/semantic/background/tone-light → highlight: background toward white (35% light theme, 12% dark theme)
color/semantic/background/tone-dark  → shade: background toward black (25% light theme, 55% dark theme)
color/semantic/text/primary          → printed panel legends, 4.5:1 on the panel
color/semantic/interactive/primary   → indicator color: the knob pointer, the lit LED, the selected position
color/semantic/status/*              → meter zones and clip lights, by meaning only

shadow/contact: 0 1px 1px tone-dark                (raised: tight, right under the edge)
shadow/ambient: 0 3px 6px tone-dark at 40%         (raised: the soft spread)
shadow/well:    inset 0 2px 3px tone-dark          (recessed)
edge/highlight: 1px, tone-light, top edge on raised, bottom lip on recessed

radius: 4-10px. Physical caps and panels have small radii. Pills only where the object is round
```

## Component rules

- **Buttons** are caps on the panel. Pressed moves down by the contact offset and collapses the shadow. A latching button (on/off) stays down while on and shows an indicator light.
- **Switches** throw. The lever or thumb sits at one end with its own contact shadow on an inset track. On shows the indicator color.
- **Knobs** have a visible pointer in the indicator color, and an arc or scale around them for the range. Drag vertically to turn (up increases). A modifier (Shift, or a two-finger drag) gives fine adjustment. Double-click or double-tap resets to the default. Arrow keys step, Page Up and Page Down step by ten.
- **Faders** are a raised cap in an inset slot. The cap tracks the pointer directly.
- **Meters and displays** sit in recessed wells. Readouts use tabular numerals.
- **Panels** carry one material each, with printed legends in the text tokens. Screws, seams, and rivets only where they help group controls, and sparingly.

Every control's state is visible without its shadow: the pointer's angle, the lever's position, the light.

## Accessibility

- Legends and readouts meet 4.5:1 on the panel. An embossed or engraved text effect is decoration on top of that contrast, never a substitute for it.
- Every knob and fader is an adjustable control to assistive tech, with a label and its current value in units ("Cutoff, 1.2 kilohertz"). On the web that's a `role="slider"` element (or a real `<input type="range">` underneath) with `aria-valuetext`. In SwiftUI, `.accessibilityValue` with `.accessibilityAdjustableAction`. In Compose, `semantics { progressBarRangeInfo; setProgress }`.
- Increased contrast strengthens every edge: a 1px `text/secondary` outline on controls, and the highlight and shade tones pushed further apart.
- Hit targets are the platform minimum or larger, whatever the visual size of the knob. Small knobs get an invisible larger target.
- Focus is a solid accent ring outside the control, never a change in lighting.
- Reduce Motion: direct manipulation stays (the knob follows the finger). Decorative motion such as needle overshoot and animated lights settles instantly.

## Platform implementation

Signature technique: a raised cap built from three layers (a top-to-bottom gradient fill, a 1px top highlight stroke, a tight contact shadow), all derived from the panel's own tones so the light reads the same on every control. Pressing moves the cap, never the panel.

**iOS / SwiftUI**
```swift
struct SkeuomorphicButtonStyle: ButtonStyle {
    @Environment(\.colorSchemeContrast) private var contrast

    func makeBody(configuration: Configuration) -> some View {
        let shape = RoundedRectangle(cornerRadius: Radius.sm)
        let pressed = configuration.isPressed

        configuration.label
            .foregroundStyle(Color.Semantic.Text.primary)
            .padding(.horizontal, Spacing.s5)
            .padding(.vertical, Spacing.s4)
            .background {
                shape.fill(
                    LinearGradient(
                        colors: pressed
                            ? [Color.Semantic.Background.toneDark, Color.Semantic.Background.elevated]
                            : [Color.Semantic.Background.toneLight, Color.Semantic.Background.elevated],
                        startPoint: .top,
                        endPoint: .bottom
                    )
                )
            }
            .overlay {
                shape.strokeBorder(
                    LinearGradient(
                        colors: [Color.Semantic.Background.toneLight, Color.Semantic.Background.elevated],
                        startPoint: .top,
                        endPoint: .center
                    ),
                    lineWidth: 1
                )
            }
            .overlay {
                if contrast == .increased {
                    shape.strokeBorder(Color.Semantic.Text.secondary, lineWidth: 1)
                }
            }
            .shadow(color: Color.Semantic.Background.toneDark, radius: pressed ? 0 : 1, y: pressed ? 0 : 1)
            .offset(y: pressed ? 1 : 0)
            .animation(Motion.Spring.snappy, value: pressed)
    }
}
```
The literal shadow radius and offsets stand in for `shadow/contact` above.

**Android / Compose**
```kotlin
val pressed by interaction.collectIsPressedAsState()
val travel by animateDpAsState(if (pressed) contactOffset else 0.dp, Motion.Spring.snappy())
val fill = Brush.verticalGradient(
    if (pressed) listOf(toneDark, MaterialTheme.colorScheme.surfaceContainerHigh)
    else listOf(toneLight, MaterialTheme.colorScheme.surfaceContainerHigh)
)

Box(
    Modifier
        .offset { IntOffset(0, travel.roundToPx()) }   // lambda form: reads the animated value at layout, no recomposition
        .then(
            if (pressed) Modifier else Modifier
                .dropShadow(shape, Shadow(radius = contactOffset, color = toneDark, offset = DpOffset(0.dp, contactOffset)))
        )
        .background(fill, shape)
        .border(1.dp, Brush.verticalGradient(listOf(toneLight, Color.Transparent)), shape)
        .clickable(interactionSource = interaction, indication = null, onClick = onClick)
)
```
`contactOffset` is the contact shadow's offset token, so the cap travels exactly as far as its shadow and lands on the panel.

**Web**
```css
:root {
  --color-semantic-background-tone-light: color-mix(in oklch, var(--color-semantic-background-elevated), white 35%);
  --color-semantic-background-tone-dark:  color-mix(in oklch, var(--color-semantic-background-primary), black 25%);
  --skeuo-contact-offset: 1px;
  --shadow-contact: 0 var(--skeuo-contact-offset) var(--skeuo-contact-offset) var(--color-semantic-background-tone-dark);
  --shadow-ambient: 0 3px 6px color-mix(in oklch, var(--color-semantic-background-tone-dark), transparent 60%);
  --shadow-well: inset 0 2px 3px var(--color-semantic-background-tone-dark);
}

.skeuo-button {
  color: var(--color-semantic-text-primary);
  background: linear-gradient(var(--color-semantic-background-tone-light), var(--color-semantic-background-elevated));
  border: 0;
  border-radius: var(--radius-sm);
  box-shadow: inset 0 1px 0 var(--color-semantic-background-tone-light), var(--shadow-contact), var(--shadow-ambient);
  transition: translate var(--spring-snappy-duration) var(--spring-snappy),
              box-shadow var(--spring-snappy-duration) var(--spring-snappy);
}
.skeuo-button:active,
.skeuo-button[aria-pressed="true"] {
  translate: 0 var(--skeuo-contact-offset);
  background: linear-gradient(var(--color-semantic-background-tone-dark), var(--color-semantic-background-elevated));
  box-shadow: inset 0 1px 2px var(--color-semantic-background-tone-dark);
}
.skeuo-well {
  background: linear-gradient(var(--color-semantic-background-tone-dark), var(--color-semantic-background-primary));
  box-shadow: var(--shadow-well), 0 1px 0 var(--color-semantic-background-tone-light);
}
@media (prefers-contrast: more) {
  .skeuo-button { outline: 1px solid var(--color-semantic-text-secondary); }
}
@media (prefers-reduced-motion: reduce) {
  .skeuo-button { transition: none; }
}
```

A knob on the web is a `role="slider"` element with `tabindex="0"`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, and `aria-valuetext`, turned with Pointer Events and `setPointerCapture()` so the drag keeps tracking outside the knob. Its face is a `conic-gradient` for brushed metal and a `rotate` on the pointer layer driven by the value.
