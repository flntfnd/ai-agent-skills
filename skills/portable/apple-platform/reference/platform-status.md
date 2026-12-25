# Platform status

Version numbers, release dates, and beta state live here and nowhere else in this skill. When a point release or a major version lands, update this file first.

**As of December 25, 2026.**

## Contents

- [Current versions](#current-versions)
- [Baseline](#baseline)
- [Design changes from 26 to 27](#design-changes-from-26-to-27)
- [SwiftUI changes from 26 to 27](#swiftui-changes-from-26-to-27)
- [Names that changed before release](#names-that-changed-before-release)
- [New hardware](#new-hardware)
- [Apple docs](#apple-docs)

## Current versions

| | Stable | In beta |
| --- | --- | --- |
| iOS / iPadOS | 27.3.1 (December 21, 2026). 27.3 shipped December 14, 2026; 27.0 shipped September 14, 2026. | 27.4 beta 1 (December 15, 2026) |
| macOS | macOS 27 Golden Gate, 27.3.1 (December 21, 2026) | 27.4 beta 1 |
| Xcode | 27.3 (December 14, 2026). Xcode 27 shipped September 14, 2026. Requires macOS Tahoe 26.6 or later. | No 27.4 beta yet |
| Swift | 6.4 (6.4.4 in Xcode 27.3) | |

Xcode 27.1 carries the iOS 27.1 SDK, which is where the fold-aware layout APIs start.

iOS 27 runs on iPhone 11 and later and iPhone SE (2nd generation and later). A target that deploys to macOS 27 no longer builds x86_64 by default.

App Store uploads need Xcode 26 or later (since April 28, 2026). There's no Xcode 27 requirement yet. Two rules apply as soon as a project builds with the 27 SDK: Info.plist must have a launch screen key, and UIKit apps must use the scene-based life cycle or they fail to launch.

## Baseline

Build with the current Xcode 27.x. Deploy to iOS 27 / iPadOS 27 / macOS 27. That's current stable.

- Building with the 27 SDK is what gives an app the 27 look. `UIDesignRequiresCompatibility` is ignored when building for 27 or later, so there's no holding the 26 look or the pre-glass look.
- A project that still deploys to 26 can use everything in this skill except the APIs marked (27). Gate those with `if #available(iOS 27, macOS 27, *)`.
- Design files follow 27. An inset floating sidebar or per-app toolbar transparency means it's a 26 file.

## Design changes from 26 to 27

None of this needs code. Standard components pick it up when the app builds with the 27 SDK.

**All platforms**

- Liquid Glass was retuned for legibility. Apple's words: "more uniform refraction and improved contrast."
- A Liquid Glass slider replaces the Clear / Tinted choice from 26.1. Settings > Appearance > Liquid Glass. Left is more clear, right is more tint, "ultraclear to fully tinted." It's unavailable while Reduce Transparency or Increase Contrast is on. Standard glass and `.glassEffect()` follow it automatically. Apple doesn't expose the slider value to apps.
- App icons are sharper. Icon Composer 2.0 adds a sharper rendering mode with refractivity, outside specular, and deeper shadows.

**macOS 27**

- Uniform toolbars. One toolbar treatment in every app. Tahoe let transparency vary per app.
- Edge-to-edge sidebars. The sidebar runs to the top, bottom, and side edge of the window. Tahoe's sidebar was an inset floating panel with its own corners.
- Updated window shapes, with consistent corner radii across windows. The radius is the system's, not the app's.
- Sidebar icons take the app accent color and follow the user's accent color.
- Menu item icons are sparse again. Symbol images in the menu bar and context menus are hidden by default, on the iPadOS menu bar too. Settings, Share, Print, and a few other system items keep theirs.
- `TabView` in an inspector matches its appearance in a sidebar. Both use the tabs picker style.

**iPadOS 27**

- Windows get an inactive appearance like the Mac. Icons and text in an inactive window dim.
- An app built with the 27 SDK resizes continuously no matter which interface orientations it declares.

**HIG pages revised for 27** (June 8, 2026 unless noted): Sidebars (icon colors, adaptable sidebar style), Tab bars (terminology), Search fields (search as a tab), Menus (menu item icons), App icons (also October 28, 2026), Layout (September 9, 2026). The Layout page no longer lists per-device dimensions. Take point sizes and safe areas for iPhone 18 Pro, iPhone 18 Pro Max, and iPhone Duo from the design tool's device preset or the simulator.

## SwiftUI changes from 26 to 27

Availability is iOS / iPadOS / macOS 27 unless noted. Usage for the navigation items is in `navigation-components.md`.

**Navigation and presentation**

- Toolbars: `.visibilityPriority(_:)` (macOS 26.1, everything else 27), `ToolbarOverflowMenu` and `.topBarPinnedTrailing` (not macOS), `.toolbarMinimizationBehavior(_:for:)` and `.toolbarMinimizationSafeAreaAdjustment(_:for:)` (navigation bar only, so not macOS), `.toolbarColorScheme(_:for: .statusBar)`.
- Tabs: `Tab(role: .prominent)`, `.pickerStyle(.tabs)`. `TabView` requires a visible selection.
- Sheets: `.navigationTransition(.crossFade)` (not macOS). Item- and error-driven `alert` and `confirmationDialog`, which back-deploy to iOS 15 / macOS 12. Sheets and popovers reset control size and button shape environment values.
- Menus: symbol images are hidden by default in the menu bar and Mac context menus. `.labelStyle(.titleAndIcon)` opts in. `LabeledContent` in a `Menu` becomes a subtitle.

**Containers, controls, text**

- `.reorderable()` on `ForEach` plus `.reorderContainer(for:isEnabled:move:)`: drag to reorder in lists, stacks, grids, and custom layouts.
- `.swipeActions` on any view inside a container marked `.swipeActionsContainer()`.
- `.textInputBorderShape(_:)` and the `.bordered` text field style. `.roundedBorder` and `.squareBorder` are soft deprecated.
- Selectable `Text` uses the full system selection UI on iOS, adds its own gestures, and works with `TextRenderer`.
- `GeometryProxy.concentricCornerRadii`.
- macOS: `Slider` is no longer backed by `NSSlider`. `.glass` and `.glassProminent` buttons outside a toolbar have a hover state.
- 27.1: `ArrangementView`, `ReservedRegion`, `onHingeChange`, and vertical-axis toolbar APIs for iPhone Duo.

**Data flow and language**

- `@State` is a macro when building with Xcode 27. A class stored in `@State` is created once, not on every view re-init. Back-deploys to iOS 17 / macOS 14. Source break: a `@State` property with a default value that's also assigned in `init` no longer compiles. Drop the default. `@State` no longer composes with other property wrappers or macros.
- `@ContentBuilder` replaces the type-specific builders such as `ToolbarContentBuilder` and `CommandsBuilder`.
- `AsyncImage` caches by standard HTTP rules by default. `AsyncImage(request:)` and `.asyncImageURLSession(_:)` give control.
- Documents: `Document`, `ReadableDocument`, `WritableDocument`, `DocumentReader`, `DocumentWriter`, with `@concurrent` read and write. `FileDocument` and `ReferenceFileDocument` are deprecated.

**Deprecated**

- `controlActiveState` (macOS, soft deprecated). Use `@Environment(\.appearsActive)`. It isn't new: it back-deploys to macOS 10.15 and exists on iOS 18 and later.
- UIKit: `canOpenURL(_:)`. `UINavigationItem.navigationBarMinimization` replaces `barMinimizeBehavior`.

**Unchanged from 26**: the whole Liquid Glass API. `Glass` has exactly `.regular`, `.clear`, `.identity`, `tint(_:)`, and `interactive(_:)`. Nothing was renamed in `glassEffect`, `GlassEffectContainer`, the glass button styles, scroll edge effects, `ConcentricRectangle`, or `tabBarMinimizeBehavior`. There is no `.containerConcentric`. It's `.rect(corners: .concentric)`.

## Names that changed before release

Code written from the summer betas or the WWDC session has these wrong.

| Beta or WWDC session | Shipped |
| --- | --- |
| `.toolbarMinimizeBehavior(_:for:)` | `.toolbarMinimizationBehavior(_:for:)` |
| `nonisolated` on `DocumentReader.read` / `DocumentWriter.write` | `@concurrent` |
| `FileWrapperDocumentWriter` `makeFileWrapper` closure with one argument | Takes a second `previous: FileWrapper?` argument |
| `URLDocumentConfiguration` is `Sendable` | `@MainActor`, `@Observable`, not `Sendable` |
| Separate `ReadableDocument` + `WritableDocument` conformance for read-write | `Document` combines them |

## New hardware

iPhone Duo is a folding iPhone. Its layout APIs are 27.1. Layout rules are in `navigation-components.md` under Foldable layout.

## Apple docs

Open these to update this file.

- Release index: https://developer.apple.com/news/releases/
- Xcode 27 release notes: https://developer.apple.com/documentation/xcode-release-notes/xcode-27-release-notes
- Xcode 27.2 release notes: https://developer.apple.com/documentation/xcode-release-notes/xcode-27_2-release-notes
- Xcode 27.3 release notes: https://developer.apple.com/documentation/xcode-release-notes/xcode-27_3-release-notes
- iOS and iPadOS 27 release notes: https://developer.apple.com/documentation/ios-ipados-release-notes/ios-ipados-27-release-notes
- iOS and iPadOS 27.2 release notes: https://developer.apple.com/documentation/ios-ipados-release-notes/ios-ipados-27_2-release-notes
- iOS and iPadOS 27.3 release notes: https://developer.apple.com/documentation/ios-ipados-release-notes/ios-ipados-27_3-release-notes
- macOS 27 Golden Gate release notes: https://developer.apple.com/documentation/macos-release-notes/macos-27-release-notes
- SwiftUI updates: https://developer.apple.com/documentation/updates/swiftui
- WWDC26 session 269, What's new in SwiftUI: https://developer.apple.com/videos/play/wwdc2026/269
- `UIDesignRequiresCompatibility`: https://developer.apple.com/documentation/bundleresources/information-property-list/uidesignrequirescompatibility
- macOS 27: https://www.apple.com/os/macos/
- iOS 27: https://www.apple.com/os/ios/
- Liquid Glass setting, iPhone User Guide: https://support.apple.com/guide/iphone/adjust-iphone-display-and-text-settings-iphd6804774e/ios
- Upcoming App Store requirements: https://developer.apple.com/news/upcoming-requirements/
- HIG: https://developer.apple.com/design/human-interface-guidelines/
