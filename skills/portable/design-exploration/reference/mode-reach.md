# Mode Reach

How much of a surface a direction gets to shape. The modes themselves are defined in `figma-design-system` (`reference/screen-composition.md`). This file says what a direction may take over in each one.

## Contents

- [Operate](#operate)
- [Read](#read)
- [Persuade](#persuade)
- [Native Platforms](#native-platforms)
- [Challenger Pool by Mode](#challenger-pool-by-mode)

## Operate

A regular user of tools in this category finds every control where they expect it, and only then notices the direction. The direction contributes **type, palette, density, and one signature move**. Layout, navigation structure, and controls stay conventional.

- Use the stock controls: buttons, tabs, inputs, selects, sortable tables, navigation that looks like navigation. If the screen can't be assembled from the platform's standard parts, it's an illustration of a tool rather than a working one.
- Give color work to do: the shell's palette, state, data series, selection, the signature move. A gray UI with a single accent isn't restraint. It's the generic look, minus the polish the leaders in the category have.
- Describe the signature move as a specific thing someone can point to: uptime drawn as a rail map, a rota laid out on a timetable grid. If the direction only exists as a set of colors, it has no move yet.
- Match the craft of the category's best product first: a held grid, even spacing, a proper type scale. The move is layered onto that, never a substitute for it.

What varies between frames is organization: navigation structure, how the work areas split the screen, which data comes first, density. Pushing more of the direction onto a working screen turns it into dress-up.

## Read

What the reader came to find out comes first. Docs look like docs, articles like articles. The direction gets the **shell**: masthead, nav rail, background, page and section openings, and the setting of code, tables, and callouts. The **text column** stays quiet: a reading face, solid contrast, a proper measure (`web-platform`, `reference/typography.md`), and nothing animated or decorative behind the body. Monospace is for code and parameters only.

The best sources here are the audience's own print traditions: reference works, specimen books, transit timetables, field guides, manuals, the way a newspaper signposts its sections.

Check each frame. Does the reader know where they are and what's next, and is the body easy to read? Then hide the product name. If it could be anyone's docs, the shell hasn't taken on the direction. If it registers as an object before it registers as something to read, the direction has spread into the column. Pull it back.

## Persuade

Here the visitor is judging the design itself, so the direction can shape the whole page. The first screen has to make the offer clear and appealing, put the visitor's real action on the page in a usable state (a search with its fields, bookable slots, an add-to-cart, not a link to somewhere else), and show something no other product could.

- **Build the page out of the direction, don't paint it on.** A shopfront, a book, or a roller shutter can be the page's actual structure. A first screen rendered as one flat illustration with nothing to click is artwork, not a site. Navigation still looks like links, and the main action still looks clickable.
- **Two failures, same result.** The page that's all poster, and the stock page (headline, subcopy, button, a row of matching cards) recolored. A split hero or a centered headline above cards is the template whatever its palette.
- **The object appears once.** If the direction is a physical thing, show it at one size, from one angle, with its real shape. A book spreads to two pages, not three. Extra content goes onto the object's own surfaces or into the next section, never onto duplicates of it.
- **Cover, don't perform.** The direction's material is the background and the main surfaces, and its type sets the headlines. One area acts out the idea. Everything else just sits in the material.

## Native Platforms

On iOS, iPadOS, macOS, and Android every mode gets tighter. Structure, navigation, and interaction belong to HIG or Material 3, as `apple-platform` and `android-platform` describe. A direction works inside the space the platform leaves:

- **Apple:** tint, the type ramp (a brand face for display moments, SF for UI text), content and imagery, motion inside the system transitions, one signature view. Liquid Glass stays on the navigation layer.
- **Android:** the Material color scheme (brand seed, dynamic color fallback), the type and shape scales, M3 Expressive motion, content and imagery, one signature component built from Material primitives.

If the direction needs its own tab bar, a different back gesture, or web-style controls, it has left the platform. Rework it, or move the idea into content and type.

## Challenger Pool by Mode

The roll deals from the `visual-styles` Quick Reference table, minus:

| Excluded | When |
| --- | --- |
| Liquid Glass | Everywhere except an Apple app, where it's the system navigation material, not a direction |
| Kinetic Typography | Operate. Type as layout fights scanning |
| Futuristic / Sci-Fi, Retro Computing | Operate and Read when the audience works in that kind of tool. There it's dress-up |

Every other style is in the pool. A challenger that only works by breaking the mode's limits gets declined at the weigh step, and still donates a discipline.
