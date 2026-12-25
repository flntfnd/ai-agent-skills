# Detection

How to find tells mechanically, and the tests that catch what a pattern can't. A hit is a candidate, not a verdict. Look at it, then either fix it or name the override that allows it ([SKILL.md](../SKILL.md#the-override-rule)).

## Contents

- [The grep pass](#the-grep-pass)
- [The makeover test](#the-makeover-test)
- [The cover test](#the-cover-test)
- [Clusters](#clusters)
- [The removal test](#the-removal-test)
- [Naming the fix](#naming-the-fix)
- [Reporting](#reporting)

## The grep pass

Run over the changed files, or the whole UI tree for a review. `rg` respects `.gitignore` and skips build output. Add `-g '!*.min.*'` if vendored files get in the way.

**Emoji anywhere in source, copy, logs, and comments.** Search first, because it's the most common tell and the cheapest to find:

```bash
rg -n '[\x{1F300}-\x{1FAFF}\x{2600}-\x{27BF}\x{2B50}]' src/
```

Without `rg`: `perl -CSD -ne 'print "$ARGV:$.: $_" if /[\x{1F300}-\x{1FAFF}\x{2600}-\x{27BF}]/; close ARGV if eof' $(git ls-files)`. Hits in test fixtures for emoji handling are fine. Everywhere else, fix them.

**Em dashes in copy and comments:**

```bash
rg -n '\x{2014}' src/ content/
```

**Web visual tells:**

```bash
rg -n -i 'background-clip:\s*text'                                  # gradient text
rg -n -i '(box|text)-shadow:\s*0(px)?\s+0(px)?\s+[1-9]'             # zero-offset glow
rg -n -i 'drop-shadow\(\s*0(px)?\s+0(px)?\s'                        # zero-offset glow, filter form
rg -n -i 'backdrop-filter'                                          # glass: count it
rg -n -i 'border-(left|right|inline-start|inline-end)(-width)?:\s*(var\(|[2-9]px)'  # one-sided stripe, tokenized or not
rg -n -i 'box-shadow:\s*inset\s+[2-9]px\s+0'                         # stripe drawn as an inset shadow
rg -n -i 'conic-gradient|@property\s+--[a-z-]*(angle|beam)'         # rotating beams
rg -n -i '@keyframes\s+[\w-]*(ping|pulse|shimmer|marquee|float|orb|glow|beam|sparkle|hue)'
rg -n -i 'translateY\(\s*-\d'                                       # hover lift: check each is a real drag or link target
rg -n -i 'Instrument Serif|JetBrains Mono'                          # the slop type stack
rg -n -i '#(6366f1|818cf8|8b5cf6|a855f7|7c3aed|06b6d4|22d3ee|ec4899|0f172a|020617|94a3b8|64748b)\b'  # Tailwind defaults
rg -n -i 'linear-gradient\([^)]*(purple|violet|indigo|8b5cf6|a855f7|6366f1)[^)]*(cyan|06b6d4|22d3ee|ec4899|pink)'
```

**Motion and fake liveness in scripts:**

```bash
rg -n -i 'count-?up|animateCounter|data-[\w-]*count'                # count-up stats
rg -n -i 'marquee'                                                  # auto-scroll
rg -n -i 'All Systems Operational|Live\b.*dot|status-dot'           # status dots: is anything bound to them?
```

**Copy, in content and components:**

```bash
rg -n -i "it['’]s not just|that['’]s not (a|an|just)|not just an? \w+[,.] (it|that)['’]s"
rg -n -i "here['’]s (the thing|where it gets)|the quiet truth|the best part\?"
rg -n -i '\bno \w+\. no \w+\. just\b'
rg -n -i 'tapestry|seamless|frictionless|effortless|supercharg|empower|unlock|orchestrat|revolutioniz|reimagin|game.chang|paradigm|next.gen|world.class|cutting.edge|best.in.class|enterprise.grade|holistic|synergy|serves as a testament|inflection point|at scale|\b10x\b'
```

**Fake proof:**

```bash
rg -n -i 'Sarah Chen|Marcus Vance|Elena Rostova|Alex Rivera|Liam Thorne|Priya Patel|NexusAI|ApexFlow|OrbitLabs|VeloSynapse|AetherCloud'
rg -n -i 'trusted by|loved by|join [0-9,.]+[kKmM]?\+|99\.99%|\+[0-9]{3,}%|SOC ?2|five.star|5.star'
```

Every number on a marketing surface gets checked against a source, grep hit or not.

**Unthemed kits and single-scheme builds:**

```bash
rg -n 'bg-(indigo|violet)-[4-6]00|from "lucide-react"|--radius:\s*0\.(5|625)rem'   # kit defaults: check each is themed from tokens
rg -l 'prefers-color-scheme|color-scheme' src/ || echo "no scheme handling: dark-only or light-only?"
```

**Unfinished defaults and leftovers**, over source, `public/`, and content:

```bash
rg -n '<title>\s*(Create Next App|Vite \+ React|React App)|(vite|next|vercel)\.svg|Built with Lovable|Made (in|with) Bolt|Powered by v0|lovable-tagger|gpteng\.co|lovable-uploads'
rg -n -i "certainly!|i hope this helps|let me know if you|here is (a|the) (revised|updated)|would you like me to|\[(insert|your|company)[^\]]*\]|INSERT_[A-Z_]+|20[0-9]{2}-XX-XX|example\.com|utm_source=(chatgpt|openai|copilot)|referrer=grok|lorem ipsum|it['’]s important to note"
```

Also open the built site once: favicon, the tab title on three pages, a shared link's preview, and a URL that doesn't exist.

**More copy shapes:**

```bash
rg -n -i "\b(stands|serves) as\b|pivotal|underscor|deeply rooted|indelible|evolving landscape|reflects broader|faces (several )?challenges|should not be confused with|in summary|in conclusion|everything you need to|built for (modern|teams)|from \w+ to \w+ in (minutes|seconds)|experts (say|argue)|industry reports"
rg -n -i ', (highlighting|underscoring|emphasizing|ensuring|reflecting|symbolizing|showcasing|fostering|cultivating|contributing)\b'   # trailing -ing clause
rg -n -i '\b(quietly|steady|dependable|multifaceted|universally)\b'   # newer vocabulary: only a cluster means anything
rg -n -i '\b(associated with|in connection (with|to)|linked to)\b'      # vague connection: is the real relationship known?
rg -n -i '\b(could|may|might) (potentially|possibly)\b|generally tends to'   # stacked qualifiers
rg -n -i "this (section|page|guide|document) (covers|explains|describes|will)|in this (guide|section),? we|below you['’]ll find|as (you know|mentioned (above|earlier))"   # writing about the document
rg -n -i 'featured in|profiled (in|by)|(national|regional|tech|trade) (media|outlets|publications)'   # coverage as substance
rg -n -i '^#{1,4} .*(challenges and|and recognition|future outlook|legacy)'   # formula headings
rg -n '^#{1,4} ([A-Z][a-z]+ ){2,}[A-Z][a-z]+' docs/ content/          # Title Case headings
rg -c '^\s*[-*] \*\*[^*]+\*\*:?' docs/ content/                       # bold-label bullets per file
```

**More motion and interaction:**

```bash
rg -n -i "addEventListener\(\s*['\"](wheel|touchmove)|scroll-snap-type:\s*(y|both)\s+mandatory"   # scroll-jacking
rg -n -i ':hover[^{]*\{[^}]*(display:\s*(block|flex)|visibility:\s*visible|opacity:\s*1)'        # hover-only reveal: is there a focus and touch path?
rg -n -i 'setTimeout\(.*(loading|spinner|skeleton)'                                              # timer loading
rg -n -i '@keyframes\s+[\w-]*(meteor|aurora|spotlight|shooting)'
```

**Layout and production defects**, the few a pattern can find. The rest need the rendered check in [layout-and-production.md](layout-and-production.md#rendered-truth):

```bash
rg -n -i '^\s*opacity:\s*0\s*;' -g '*.css'                          # hidden at rest: does it stay visible if no script runs?
rg -n -i 'text-align:\s*justify'                                      # justified text on screen
rg -n -i 'white-space:\s*nowrap' -g '*.css'                           # check it isn't hiding a wrap or an overflow
rg -n -A6 'prefers-reduced-motion:\s*reduce'                          # read each block: final state, or just shorter?
```

**Code:**

```bash
rg -n '\b(alert|confirm)\(' src/
rg -n -i '\b(mock|dummy|fake|sample)[A-Z_]?\w*\s*=' src/ -g '!**/*.test.*' -g '!**/__tests__/**' -g '!**/fixtures/**'
```

For dependencies nothing imports, run the ecosystem's own check (`npx knip` for JS and TS, `cargo machete` for Rust) rather than a pattern.

**SwiftUI:**

```bash
rg -n 'foregroundStyle\(\s*(Linear|Angular|Radial|Elliptical)Gradient'   # gradient text, when on Text
rg -n '\.shadow\(color:'                                                  # check for zero offset and a hue
rg -n '(ultraThin|thin|regular|thick)Material'                            # glass: only where the platform puts it
rg -n 'symbolEffect\(\.(pulse|variableColor|breathe)'                     # pulsing status: is it live?
rg -n '"sparkles"|systemName: "sparkle'                                   # sparkle decoration
```

**Compose:**

```bash
rg -n 'brush\s*=\s*Brush\.(linear|sweep|radial)Gradient'                  # gradient text, when in a TextStyle
rg -n '(spot|ambient)Color\s*='                                           # colored glow shadows
rg -n 'rememberInfiniteTransition'                                        # infinite motion: is it live or loading?
rg -n 'Icons\.\w+\.AutoAwesome'                                           # sparkle decoration
```

## The makeover test

These ten edits are enough to turn a plain, human-made page into something that reads as generated. Hold the work against them. If it already looks like the result, it fails, whatever else is true:

1. A dark slate ground, a grid overlay, rounded corners, and a purple glow on the container.
2. An eyebrow pill with a blinking green dot above the first heading.
3. The headline's last word turned into an italic serif, and the headline into gradient text.
4. An emoji prefixed to every subheading.
5. Body paragraphs washed out to low-contrast slate gray.
6. Every article, section, and quote wrapped in a frosted card with a colored left border, rotating colors.
7. Bullet lists turned into a three-column card grid, each item with an emoji squircle and a blinking dot.
8. The first button turned into a gradient button with ✨ before and → after. The rest go ghost.
9. A logo marquee appended.
10. Fake testimonials appended.

Picture the edits applied to a local plumber's site that says "we actually pick up the phone." The before-picture is the target: plain, specific, and obviously one business.

## The cover test

Cover the product name and logo, then ask:

- Could this be any product in the category? If yes, it fails even with zero grep hits. Fix the structure and the content, not the decoration.
- Can you point at one thing only this product would show? A real screen, a real number, a real customer, a real object.
- Do two or more tells share one screen? That fails on its own (the two-tell rule).

## Clusters

Tells travel together because one bad decision produces several. When hits cluster, report the decision, list its symptoms under it, and fix it once. Ten findings from one root cause is one finding.

| Cluster | Symptoms | The decision behind it |
| --- | --- | --- |
| **Generic AI SaaS** | Eyebrow pill, a sentence-long headline filling the viewport, purple gradient, ambient orbs, glass cards, icon squircles, bento, vague copy | No direction was chosen, so the model's default direction shipped |
| **Card pileup** | A section card holding feature cards, pills on each, a border and a shadow on every one, extreme radii | Containers used to make hierarchy that space and type should make |
| **Motion theater** | Content hidden at rest, the same reveal on every section, a marquee, pulsing status, scale on hover, smooth scroll, no reduced-motion path | Motion added to make a static page feel expensive, not to report anything |
| **Fake sophistication** | Mono micro-labels, a grid ground, a mock dashboard, invented metrics, fake window chrome, technical-sounding copy with no product behind it | Credibility borrowed from the look of engineering instead of shown with the product |
| **Imported section** | One section with its own font, radii, accents, imagery, motion, or density | A block pasted from a kit or a reference and never adapted |
| **Polish before truth** | Effects over unclear copy, weak actions, missing states, broken layouts at some widths, unchecked proof | The surface was decorated before the product's job on it was solved |

The fix for a cluster is the decision, not the symptoms. Generic AI SaaS gets a direction (`design-exploration`, or the native default). Card pileup gets a layout rebuilt with space. Motion theater gets every motion put through [the test in motion-and-interaction.md](motion-and-interaction.md#the-test). Polish before truth stops the polish until the flow and its states work.

## The removal test

How to fix a tell. Subtract first. A replacement has to earn its place.

1. **Name it.** Use the problem's real name: nested cards, zero-offset glow, hover lift, selected state, clipping context, layout shift. A vague name gets a vague fix.
2. **State its job.** One sentence: what does this element do for the person using it? Hierarchy, state, action, grouping, brand, or nothing.
3. **Remove it in your head.** What is lost? If nothing, delete it and stop. Most tells end here.
4. **If something real is lost, make the smallest change that keeps it.** A nested card that was grouping things becomes space and a divider. A glow that marked the live item becomes the selected-state token. Keep the direction. A cleanup that resets the whole look has thrown out the parts that were right.
5. **Check the neighbors.** Removing a border can expose surface tokens that were too close. Fix the token, not the instance.

## Naming the fix

Precise names keep revisions surgical. "Make it better" gets a restyle. These get one change each:

- "Replace the outlined selected state with the nav's own active-state token."
- "Remove the eyebrow. The heading already carries the hierarchy."
- "Remove the ambient orbs. Keep the product screenshot as the one focal image."
- "Flatten the nested cards. Group with space and one divider."
- "Adapt the pricing section to the page's type, radii, palette, and density."
- "Keep the overlap, and reserve a clear text area at tablet and mobile widths."
- "Replace the icon squircles with the real screens, or icons inline beside the headings."
- "Make the status static unless it's bound to live data."
- "Keep the direction. Remove the effects that repeat each other's job."

When reporting, write the fix line in this form.

## Reporting

In a review, findings use the `code-audit` format under the category they belong to (UI for visual and motion, Code for comments and logs, Security for any fake certification badge). Report a cluster as one finding with its locations listed under it. Severity:

- **critical**: fake proof on a shipping surface. It's a false claim to the people reading it.
- **warning**: any other tell or defect on a shipping surface, or two tells sharing a screen. A defect from [layout-and-production.md](layout-and-production.md) that blocks an action or hides content (a clipped menu, a covered control, content stuck invisible) is a warning, and critical when it stops the surface's main task.
- **minor**: a tell in internal tooling, docs, or comments.

When building, there's no report. Fix each hit before calling the work done, and say which overrides were used, if any.
