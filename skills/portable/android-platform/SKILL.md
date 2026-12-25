---
name: android-platform
description: "Android platform design and implementation with Kotlin, Jetpack Compose and Material 3 Expressive (M3E). Covers Compose BOM and material3 version setup, M3 color roles and dynamic color (Material You), type scale and Roboto Flex variable fonts, shape scale and shape morphing, MotionScheme springs, M3E components (LoadingIndicator, ButtonGroup, SplitButtonLayout, FloatingToolbar, FAB menu), edge-to-edge and window insets, adaptive layouts (window size classes, NavigationSuiteScaffold, list-detail), Navigation 3, predictive back, haptics, accessibility, and custom rendering with Canvas, AGSL shaders and RenderEffect. Use when building, reviewing, or designing Android UI in Compose, implementing or auditing Material 3 / M3E theming, checking which M3E APIs are stable or experimental, matching Android's visual signature (edge-to-edge, NavigationBar, FAB, Roboto, dynamic color), supporting tablets and foldables, or setting up spacing/shape/type/motion tokens for an Android app or a Figma file targeting Android."
---

# Android Platform (Jetpack Compose / Material 3 Expressive)

Current stable Android. Kotlin. Compose only. Material 3 Expressive (M3E) is an evolution of Material You, not a replacement: spring motion, emphasized type, shape morphing, and a revised component set on the same token system. Motion, type, and shape work together. One without the others looks like M3E but doesn't feel like it. Support dynamic color, with a brand palette as the fallback.

Design values follow m3.material.io. API names follow AndroidX. Load only the reference file the task needs.

| Topic | Reference |
| --- | --- |
| Gradle setup, theme wiring, color roles, dynamic color, contrast, elevation | [reference/theme-and-color.md](reference/theme-and-color.md) |
| Type scale, Roboto Flex, shape scale, shape morphing, `MotionScheme`, reduce motion | [reference/typography-shape-motion.md](reference/typography-shape-motion.md) |
| Spacing, M3E components, insets, adaptive layout, Navigation 3, predictive back | [reference/components-and-navigation.md](reference/components-and-navigation.md) |
| Ripple, state layers, haptics, touch targets, semantics, contrast | [reference/interaction-and-accessibility.md](reference/interaction-and-accessibility.md) |
| Canvas, mesh gradients, AGSL, `RenderEffect`, blur, rich text | [reference/custom-rendering.md](reference/custom-rendering.md) |

## Version Snapshot

As of 2026-12-25. This is the only place the skill names versions, as release lines. `checks/kotlin` pins the exact patches and fails when a new minor or major lands, which is the cue to read its release notes and update this table. Before pinning anything, check the [BOM mapping](https://developer.android.com/develop/ui/compose/bom/bom-mapping) and the [material3 release notes](https://developer.android.com/jetpack/androidx/releases/compose-material3). If they disagree with this table, they win.

| Thing | Current |
| --- | --- |
| Platform | Android 17, API 37. Compile against 37.2 (Compose 1.13 needs 37.1+). Google Play requires targetSdk 36+ |
| Kotlin | 2.5 |
| Compose BOM | 2026.12.00: Compose 1.13.1, `material3` 1.5.0, `material3-adaptive-navigation-suite` 1.5.0, adaptive 1.3.0 |
| `material3` with M3E | 1.5, stable, in the BOM since 2026.12.00 |
| Navigation 3 | 1.2 (`navigation-compose` 2.10.2 still maintained) |
| Other | `navigationevent` 1.2, `activity` 1.13, `window` 1.5, `graphics-shapes` 1.1 |

**M3E needs `material3` 1.5.0, which is stable and in the BOM since 2026.12.00.** `material3` 1.4.0 has no M3E API at all, not even behind an opt-in. A project on an older BOM gets M3E by moving to 2026.12.00 or later (see theme-and-color.md), not by pinning `material3` alone.

- **In 1.4.0 (older BOMs):** baseline M3 components, `ShortNavigationBar`, `WideNavigationRail`, `NavigationSuiteScaffold`, surface container and fixed color roles, `ripple()`.
- **1.5.0, stable:** `MaterialExpressiveTheme`, `expressiveLightColorScheme()`, `MotionScheme` / `MaterialTheme.motionScheme`, emphasized type styles (`titleLargeEmphasized`...), `Typography(fontFamily)`, shape tokens `largeIncreased` / `extraLargeIncreased` / `extraExtraLarge`, `ButtonShapes` and the `shapes` parameter on buttons, `ToggleButton`, `ButtonGroup`, `SplitButtonLayout`, `HorizontalFloatingToolbar` / `VerticalFloatingToolbar`, `FloatingActionButtonMenu`, `Modifier.animateFloatingActionButton`, `LinearWavyProgressIndicator` / `CircularWavyProgressIndicator`, `MediumFlexibleTopAppBar` / `LargeFlexibleTopAppBar`.
- **1.5.0, `@OptIn(ExperimentalMaterial3ExpressiveApi::class)`:** `LoadingIndicator`, `ContainedLoadingIndicator`, `MaterialShapes`, `RoundedPolygon.toShape()`.
- **Don't exist:** `expressiveDarkColorScheme()`, a composable named `SplitButton`, a plain `FloatingToolbar`.

By targetSdk: 35 enforces edge-to-edge. 36 removes the opt-out, turns predictive back on (`onBackPressed` and `KEYCODE_BACK` are no longer delivered), and ignores orientation and resizability locks on displays 600dp and wider. 37 removes the opt-out for that last one.

## Platform Visual Signature

A correct Android / M3E design looks like Google made it. If it reads as iOS or as a website, it's wrong.

- Navigation bar at the bottom with 3-5 labeled destinations on compact widths. Navigation rail (3-7 destinations, optional FAB) on wider windows
- Edge-to-edge: system bars are transparent and content draws behind them
- Dynamic color: the primary hue changes per device
- Roboto Flex or Roboto throughout. Not SF Pro, not Inter. Roboto is the M3 default. I use Roboto Flex for its variable axes
- FAB for the screen's most important action, lower right on compact and medium, in the rail on expanded
- Large flexible top app bar that collapses on scroll, not a static header
- Moderate, consistent rounding from the shape scale (4, 8, 12, 16, 28dp). Not sharp, not everything a pill
- Ripple on every interactive surface

M3E replaced several components. Use the right-hand column in new work.

| No longer recommended | Use |
| --- | --- |
| Baseline navigation bar (80dp) | Flexible navigation bar, 64dp (`ShortNavigationBar`) |
| Baseline navigation rail (80dp) | Collapsed / expanded navigation rail, 96dp collapsed (`WideNavigationRail`) |
| Navigation drawer | Expanded navigation rail |
| Medium / large top app bar | Medium flexible (112dp) / large flexible (120dp) |
| Bottom app bar | Docked toolbar |
| Segmented button | Connected button group |
| Small FAB, speed dial, stacked FABs | FAB / medium FAB / large FAB, FAB menu |

**Figma frame, phone (412 × 915, compact):**
```
Frame: 412 × 915
  ├── Status Bar (transparent, content shows through)
  ├── Large flexible top app bar (120px, 152px with subtitle, collapses to 64px)
  ├── Content Area (extends behind both system bars, 16px side margins)
  ├── Navigation bar (64px)
  └── System Navigation (gesture bar or 3-button)
```

**Figma frame, tablet / unfolded foldable (840 × 1080, expanded):**
```
Frame: 840 × 1080
  ├── Status Bar
  ├── Navigation rail (96px wide collapsed, leading edge, full height)
  └── Content Area: two panes, 24px margins, 24px spacer between panes
```

System bar heights depend on the device and aren't in the Material spec. Take them from the Android UI kit in use.

**Wrong if** any signature item above is missing, or:
- Primary navigation is a row of tabs at the top
- Top-level destinations are reached by pushing screens instead of switching bar / rail destinations
- A navigation bar and a toolbar are on screen together
- A phone layout is stretched across a tablet

## Standing Rules

Every rule has a reason. If the reason doesn't apply, say so and proceed. Don't drop a rule silently.

- **Compose only.** I don't use XML layouts or Fragments in new code. `AndroidView` is for views with no Compose equivalent (maps, WebView, camera preview).
- **No colors outside the theme.** A `Color(0xFF...)` in a composable bypasses dynamic color, dark theme, and contrast levels at once.
- **No hardcoded dp/sp in composables.** Spacing, shape, type, and motion come from `MaterialTheme` or token objects.
- **Edge-to-edge and every window size.** The platform enforces both on current targets.
- **Springs for user-triggered motion**, from `MaterialTheme.motionScheme`. Duration-based `tween` only for system-triggered motion with no gesture behind it. Never linear for a UI transition. Token names beyond the scheme come from the `motion-design` skill.
- **Indeterminate waits of 200ms to 5s use `LoadingIndicator`.** Over 5s, a progress indicator. Under 200ms, nothing.
- **No deprecated APIs** when a replacement exists: `rememberRipple()` (use `ripple()`), `calculateWindowSizeClass()` and `currentWindowAdaptiveInfo()` (use `currentWindowAdaptiveInfoV2()`), `onBackPressed()`, Accompanist system UI controller, `ClickableText`, and from `material3` 1.5.0 the `Slider(value, onValueChange)` overloads (use `Slider(state, onValueChange)` with a `SliderState`).
- **I build custom.** When stock doesn't match the design, build the component. It still honors 48dp targets, semantics, ripple, theme tokens, and the motion scheme.
- **Measure before optimizing.** Recomposition counts in Layout Inspector, release build, mid-tier hardware.
