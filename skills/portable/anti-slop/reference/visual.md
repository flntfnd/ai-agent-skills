# Visual tells

What each tell looks like, the narrow case where a legitimate version exists, and what goes there instead. "Legitimate" never means "allowed by default". The override rule in [SKILL.md](../SKILL.md#the-override-rule) still governs. It means the same shape can do real work when the content calls for it.

## Contents

- [Color](#color)
- [Surfaces and depth](#surfaces-and-depth)
- [Type](#type)
- [Layout and structure](#layout-and-structure)
- [Components](#components)
- [Unfinished defaults](#unfinished-defaults)
- [Native equivalents](#native-equivalents)

## Color

| Tell | Legitimate version | Instead |
| --- | --- | --- |
| Purple, violet, indigo, or cyan as the brand color because nothing else was chosen | A brand that already owns that hue | A palette from `color-system` or the project's own, chosen for this product |
| Purple-to-cyan, pink-to-indigo, or any two-saturated-hue gradient on a button, heading, border, or background | A gradient that depicts something real: a heat map, a sky, a spectrum, data | Flat fills. Depth from the elevation and shadow tokens |
| Dark slate (`#020617`, `#0f172a`) as the default ground | A product whose physical use scene is dark: night use, media, pro tools in dim rooms | Pick the scheme from who uses it, where, and under what light. Design both anyway |
| Washed-out gray body text (slate-400 on slate-950, gray on color) | None | `text/secondary` from the palette, checked at 4.5:1. On a colored surface, tint secondary text from that surface's hue |
| Seven accent colors in rotation (purple card, cyan card, emerald card, amber card...) | Data series and status, where each color means one thing | One accent. Status colors only where a state exists |
| Raw Tailwind palette values as brand tokens (`#6366f1`, `#8b5cf6`, `#a855f7`, `#06b6d4`, `#ec4899`, `#94a3b8`) | None. Even a purple brand gets its own values | Named primitives in the token file |
| Indigo or violet primary buttons (`bg-indigo-500`, `bg-violet-600`) copied from component-kit samples | A brand that owns that hue, set from its own token | The interactive color from the project's palette |
| Dark as the only scheme, with no light mode at all | A product used only in the dark, and even then the decision is written down | Both schemes, per `AGENTS.md` and the gates in `figma-design-system` |

## Surfaces and depth

| Tell | Legitimate version | Instead |
| --- | --- | --- |
| Colored glow: zero-offset colored shadow, glowing border, text-shadow halo | A chosen Futuristic style, where glow marks what is live | Shadows with an offset and a soft blur, from the shadow token, in a neutral or ground-tinted color |
| Ambient orbs: blurred color blobs floating behind content | None | A ground made of the product's material: its imagery, its colors at full commitment, or nothing |
| A faint grid or dot field behind the page | The page is a canvas, map, blueprint, or measuring surface, and the grid measures something | A plain ground |
| Glass (backdrop blur plus translucency) as the card finish | Liquid Glass on an Apple app's navigation layer. A chosen Glassmorphism style | Opaque surfaces from the elevation tokens |
| A hairline white border at 10% on every dark card, under a wide soft shadow | One floating panel that needs both | Declare elevation once: border or shadow |
| Hover lift (`translateY(-2px)` plus a bigger shadow) on every card | A card that is a single link or drag target, where the lift says "this moves" | No hover change on static content. For links, a state change on the link itself |
| One corner radius on every element, from chips to page sections | A chosen style whose rule is a single radius (Brutalism's zero, for one) | A radius scale tied to component size. A nested corner is the outer radius minus the padding |

## Type

| Tell | Legitimate version | Instead |
| --- | --- | --- |
| Inter (or the platform sans) for everything on an expressive web surface, by default | Operate and Read surfaces, where a workhorse face is right. Native apps, where SF and Roboto Flex are the rule | On Persuade surfaces, a face chosen for this product. `design-exploration` has the overused list |
| Gradient text, static or animated | None | Emphasis from size, weight, and position |
| One italic serif word dropped into a sans headline ("Build the *future* of work") | A brand whose type system defines a second voice, used by rule, not by sprinkle | One voice per headline. If a word matters, the sentence should carry it |
| Hand-drawn marker underlines, swooshes, squiggles under a word | A brand whose illustration language is hand-drawn and used everywhere | Nothing. A headline that needs an underline to land needs rewriting |
| Monospace as "technical" decoration: class names as captions, mono micro-labels, mono stats | Code, parameters, IDs, timestamps, tabular data | The body face. Tabular numerals for numbers that align |
| Tiny tracked uppercase labels ("LIVE EXAMPLE," "NO BACKEND REQUIRED") | Short labels in a type system that uses them, at legible size | Sentence case, body face, only where a value needs a label |
| A gradient or glowing price ("$49/mo" in gradient) | None | The price in the type scale's display role, solid color |

## Layout and structure

| Tell | Legitimate version | Instead |
| --- | --- | --- |
| The three-card feature grid as the page's structure: icon tile, heading, two lines, times three | Items that are truly parallel and equal, rendered as a list or table | A structure that shows which feature matters: a lead and supporting items, a sequence, a comparison |
| Bento as the default way to show features | A chosen Bento Grid style, where tile size encodes importance | The structure the content has. A paragraph is not a grid |
| Cards inside cards | None | Space, type, or a divider inside one container |
| Every section boxed in a card | Content that is a discrete, movable object (a post, a product, a file) | Sections separated by space and type |
| A uniform 1200px centered column with identical section padding everywhere | A Read surface with a real measure | Rhythm: dense passages and quiet ones, tight groups and generous separations, per `screen-composition.md` |
| Numbered sections (01, 02, 03) where order means nothing | A real sequence: steps, a process, a ranking | Headings alone |
| Hero, logo marquee, three features, stats row, testimonials, pricing, CTA band, in that order | None. It's a template, not a structure | The order this product's story needs. Start from what the visitor must believe, then pick the proof |
| Abstract 3D shapes, gradient blobs, or AI-generated imagery where the product or the people should be | Illustration that is the brand's real, commissioned art | A real screenshot, a real photo, or the product's own output. If none exists yet, a marked placeholder |
| Mock dashboards: a chart-and-cards collage that isn't any real screen of the product | A real screen, captured, with demonstration data labeled synthetic | The real interface, or nothing |
| No human anywhere on a page selling to humans: no founder, team, customer, or real face | Products where people truly aren't the point (an API, a library) | Who made it and who uses it, real and with permission |
| The stock pricing table: Starter $0, Pro $29, Enterprise "Custom," identical checkmark lists | Real tiers that happen to look like that | The real plans, with the real differences leading. If pricing isn't set, a marked placeholder |
| An FAQ accordion added because landing pages have one | Real questions real customers asked | Answer the questions in the page itself. If an FAQ exists, it holds real questions |
| A section that looks imported: its own type, radius, palette, density, or motion, unlike the rest of the page | None | Every section inherits the page's tokens. A section that needs different ones needs a reason written down |
| Several unrelated style ideas on one page (glass hero, brutalist cards, editorial footer) with no hierarchy between them | A chosen style that defines a contrast on purpose | One direction. A second idea only where the direction contract allows it, per `design-exploration` |
| A reference copied literally: its layout, its type, its signature moves, with the copy swapped | A design I handed over | Take the principle the reference shows and rebuild it for this product. `code-audit` (`reference/originality.md`) checks how close the result sits |
| Stock photography standing in as product evidence | Editorial photography that isn't claiming to show the product or its customers | Real photos of the real product, people, and place, or a marked placeholder |
| Generated imagery shipped without checking it: hands, text in the image, logos, lighting, context | None, on a surface that claims to show reality | Real imagery. Where generated art is the brand's chosen medium, check every image as closely as a photo |

## Components

| Tell | Legitimate version | Instead |
| --- | --- | --- |
| A fat colored stripe down one side of a rounded card or callout, color rotating per card | A square-cornered callout whose stripe color is its severity, consistently | A full border, a tint of the container, or a leading icon with a label |
| Rounded-square "icon squircle" holding an emoji or glyph above every heading | None | An icon from the platform set beside the heading, or no icon |
| Eyebrow pill above the hero ("✨ Introducing v2.0, now with agentic workflows →") | None. The eyebrow ban in `screen-composition.md` covers it | A real announcement is a banner component, dismissible, outside the hero |
| Badges on everything: "AI-POWERED," "10X FASTER," "BETA," "EARLY ACCESS," "SOC2" | A badge that states a true, current, useful status, per `screen-composition.md` | Remove it. State lives in a badge component only when there is a state |
| Shiny gradient buttons, conic-gradient borders, ghost buttons in frosted glass | None | The button component from the design system, its states from `component-architecture.md` |
| The middle pricing card raised, glowing, and tagged "MOST POPULAR" by reflex | A plan that genuinely is the recommendation, marked the same way as any other emphasis in the system | Equal cards with an honest comparison. A recommendation, if real, as a badge component |
| Fake macOS window chrome (red, yellow, green dots) around code, a terminal, or a screenshot | A real screenshot of a real Mac app | The code block as a code block. A screenshot as an image with a caption |
| An "Ask AI anything..." input bar with a sparkle icon and a "Run" button | The product's actual AI input, wired to the real feature | Remove it if it isn't the feature. If it is, design it like any other input |
| Sparkle (✨, SF Symbol `sparkles`, Material `auto_awesome`) as decoration | The platform's own symbol on a feature that really is generative AI, in the place the platform uses it | No sparkle. A generative feature is named by what it does |
| A brand mark that is an emoji or a glyph | None | The real logo, or the name set in type. Never invent a brand mark |
| Icons from several families mixed on one surface: different stroke weights, fills, corner styles | None | One icon set, at one weight and grid, per platform |
| A brand mark approximated in text or redrawn as an invented SVG when the official asset exists | None | The official asset, from the brand's own press or design kit |
| A component kit as installed: shadcn/ui or Tailwind UI with its default theme (zinc neutrals, default radius, default ring), Lucide line icons on every card (sparkles, rocket, shield, zap) | A kit used as primitives and themed entirely from the project's tokens | The kit's structure with the project's tokens. Icons only where they label something, from one chosen set |

## Unfinished defaults

The scaffold showing through. Each one says nobody looked at the finished product. None has a legitimate version on a shipping surface.

| Tell | Instead |
| --- | --- |
| The framework's favicon (the Vite bolt, the React atom, the Vercel triangle) or none | The product's own icon, in every size the platforms ask for |
| The scaffold's page title ("Create Next App," "Vite + React + TS," "React App") or one title on every page | A title per page: what it is, then the product |
| No link preview: a blank card when shared | Open Graph and Twitter card tags with a real image per shareable page |
| Builder badges and watermarks ("Built with Lovable," "Made in Bolt," "Powered by v0") and builder subdomains in production | Removed, on the product's own domain |
| The framework's default 404 and error pages | Designed pages in the product's voice, with a way back |
| Lorem ipsum, a placeholder meta description, or "Your tagline here" | Real copy, or a marked placeholder that can't pass for copy |

## Native equivalents

The same tells exist in native code. Each is the SwiftUI or Compose version of a row above.

| Tell | SwiftUI | Compose |
| --- | --- | --- |
| Gradient text | `.foregroundStyle(LinearGradient(...))` on `Text` | `TextStyle(brush = Brush.linearGradient(...))` |
| Colored glow | `.shadow(color: .purple, radius: 20)` with no offset | `Modifier.shadow(..., ambientColor = Purple, spotColor = Purple)` |
| Glass everywhere | `.background(.ultraThinMaterial)` on content cards | `Modifier.blur` or translucent `surface` on content cards |
| Ambient orbs | Blurred `Circle()`s in a `ZStack` behind content | Blurred `Box`es behind `Scaffold` content |
| Emoji as icons | Emoji in `Text` or `Label` | Emoji in `Text` |
| Pulsing status | `.symbolEffect(.pulse)` or a repeating animation on a static dot | `rememberInfiniteTransition` on a static dot |

On native, the platform's own component wins over all of these: system materials only where the platform uses them, SF Symbols and Material Symbols for icons, and the system's own status presentation. `apple-platform` and `android-platform` define it.
