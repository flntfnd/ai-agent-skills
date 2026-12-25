# ai-agent-skills

Skills and a global rules file for Claude Code and every other agent. Built to stop re-explaining the same context in every session.

> **August 2026: this repo moved from flat files to Anthropic's Agent Skills format.** Same goal, different mechanism. The previous version (`CLAUDE.md` plus flat `skills/*.md` files, wired together with hand-written routing lines) is gone. The live system is everything below.

---

## Structure

```
CLAUDE.md                                     global config, loads on every session
AGENTS.md                                     the same rules for every other agent, plus a skill index (generated)
skills/claude/apple-platform/SKILL.md         iOS / iPadOS / macOS      (SwiftUI, Liquid Glass)
skills/claude/android-platform/SKILL.md       Android                   (Jetpack Compose, M3 Expressive)
skills/claude/web-platform/SKILL.md           Web                       (Next.js, Astro, Supabase)
skills/claude/motion-design/SKILL.md          Animation                 (all platforms, GSAP, Three.js)
skills/claude/rust-conventions/SKILL.md       Rust                      (services, CLIs, audio, FFI)
skills/claude/backend-conventions/SKILL.md    Railway backend services  (API servers, workers, cron; non-Next.js)
skills/claude/figma-design-system/SKILL.md    Figma design systems      (process, gates, token naming)
skills/claude/visual-styles/SKILL.md          16 visual styles          (all platforms)
skills/claude/design-exploration/SKILL.md     Agent-originated design   (only when I hand over the look)
skills/claude/anti-slop/SKILL.md              AI tells that never ship  (visual, motion, copy, proof, code)
skills/claude/copywriting/SKILL.md            Writing like a person     (interface copy, docs, marketing)
skills/claude/color-system/SKILL.md           Curated color library     (Swiss + Bauhaus + modernist)
skills/claude/code-audit/SKILL.md             Audit checklists          (and the verification loop)

skills/portable/                              the same skills for other agents (generated)
skills/bundled/                               one self-contained file per topic (generated)
scripts/build.mjs                             builds portable/, bundled/ and AGENTS.md
scripts/check.mjs                             lint, plus a check that the generated files are current
scripts/package.mjs                           zips portable/ for upload to the Claude apps
dist/claude-desktop/                          one zip per skill for the Claude apps (generated)
checks/                                       compiles every code sample, per language
```

Each skill directory also holds `reference/*.md` files for anything too deep to keep in the top-level `SKILL.md`: API detail, per-style implementations, per-platform code. Claude reads those only when a task needs them.

---

## Why this changed shape

This repo used to be flat files (`APPLE.md`, `STYLES.md`, etc.) referenced by hand-written routing lines in `CLAUDE.md`, "when working on Apple UI, read apple.md before writing any view code." That was the only mechanism before Agent Skills existed. A skill was a file, and the only way Claude knew to read it was being told to, explicitly, every time. As of 2026 Claude Code discovers and loads skills on its own: every skill's `name` and `description` sit in context by default (a few hundred tokens each), and Claude reads the full `SKILL.md`, and whichever `reference/*.md` files it needs, only once a task matches. A 2,000-line file that used to cost the same whether you needed one paragraph of it or all of it now costs nothing until the relevant paragraph is read.

The old version was deleted, not patched. Everything maintained lives under `skills/` and `CLAUDE.md` at the repo root.

Two consequences that shaped the new structure:

- **The manual routing lines are gone.** Discovery already does their job, and they can fight it. If a skill isn't triggering when it should, the fix is a sharper `description`, not a `CLAUDE.md` line telling Claude to read it. `CLAUDE.md` now holds only what's true on every task regardless of what Claude decides is relevant: stack, lane rules, platform target pins, the design-fidelity rule and its one exception, and floor-level code, UI, screen-composition, AI-tell, motion, and privacy rules.
- **Every file over ~500 lines got split.** `SKILL.md` is the table of contents; the detail moved into topic-scoped `reference/` files one level deep (`visual-styles`, for instance, went from one 1,567-line file to a short `SKILL.md` plus one reference file per style). It's the difference between Claude loading the whole Apple skill to answer a Liquid Glass question and loading only `reference/liquid-glass.md`.

---

## Who owns what

Every topic has one owner. The other skills point at it. They don't keep their own copy, because the copies drift.

| Topic | Owner |
| --- | --- |
| Motion token names and values | `motion-design` (`reference/cross-platform-tokens.md`) |
| Token naming, and the Figma path to CSS/Swift/Kotlin name conversion | `figma-design-system` (`reference/token-architecture.md`) |
| Palette values | `color-system` |
| Liquid Glass | `apple-platform`. The `visual-styles` file is a stub, the Figma file is Figma mechanics only. |
| Browser support status | `web-platform` (`reference/browser-compatibility.md`) |
| Supabase publishable key and SSR | `web-platform` |
| Supabase secret key, JWT verification | `backend-conventions` |
| Rust CI commands | `rust-conventions`. `code-audit` runs them, it doesn't redefine them. |
| Design-file gates and the minimum screen set | `figma-design-system` (`reference/gates.md`) |
| Surface modes, text budget, status badges in place of eyebrows, minimum spacing and type on a screen | `figma-design-system` (`reference/screen-composition.md`) |
| AI tells that never ship, the override rule, grep patterns, the makeover and cover tests | `anti-slop` |
| How to write: plain language, voice and tone, editing passes, interface copy, docs, marketing | `copywriting` |
| Collection empty states and content stress cases | `figma-design-system` (`reference/component-architecture.md`) |
| Web typography craft (measure, line breaks, `text-box`, fallback metrics) | `web-platform` (`reference/typography.md`) |
| UX heuristic critique | `code-audit` (`reference/ux-critique.md`) |
| Calling work done: acceptance gates, the independent judge, scoring, screenshot evidence | `code-audit` (`reference/verification-loop.md`). `design-exploration`'s finish review is the same loop for a direction. |
| Originality risk against a reference | `code-audit` (`reference/originality.md`) |
| Layout and production defects (clipped popovers, wrapped buttons, content stuck invisible) | `anti-slop` (`reference/layout-and-production.md`) |
| Web animation performance and lifecycle: offscreen pausing, WebGL context loss, teardown, leak verification | `motion-design` (`reference/performance-and-lifecycle.md`) |
| Apple performance profiling | `apple-platform` (`reference/performance.md`). `xctrace` mechanics stay with the `xcode-integration:xctrace` plugin skill. |
| Originating a direction when I hand over the look: the rut list, the roll, the direction contract, the fresh-context review | `design-exploration` |

Version numbers and anything else that moves fast live in one dated place per skill. Nowhere else.

---

## Skills

### `apple-platform`

iOS / iPadOS / macOS, SwiftUI only. Full Liquid Glass API surface (`.glassEffect()`, `GlassEffectContainer`, morphing, button styles, GPU/performance rules), semantic color and typography tokens, HIG motion, navigation patterns, design-file frame structures, custom rendering (SwiftUI Canvas, `Animatable`, `AttributedString`, Metal shader modifiers), and accessibility. `reference/performance.md` picks the Instruments template by symptom and covers scheme diagnostics, `OSSignposter`, field data, and the 27 `MetricManager` (only under an opt-in the spec names). `reference/web-content.md` hosts a bundled web build in SwiftUI's `WebView` and `WebPage`: a custom URL scheme instead of `file://`, a navigation decider, script messages without a retain cycle, and reloading after the content process ends. OS versions and what changed between releases live in `reference/platform-status.md` so the rest of the skill doesn't go stale when a release ships.

### `android-platform`

Jetpack Compose, Material 3 Expressive, current stable Android. M3 color roles and dynamic color, Roboto Flex typography, shape morphing, spring-based `MotionScheme`, the M3E component set, edge-to-edge and window insets, adaptive layouts, Navigation 3, predictive back, custom rendering (Compose Canvas, AGSL shaders, `RenderEffect`). Library versions are pinned in one table in `SKILL.md`.

### `web-platform`

Semantic HTML, custom CSS, TypeScript, Next.js App Router (Cache Components, `"use cache"`, `proxy.ts`), Astro (content collections, server islands), and Supabase through `@supabase/ssr` with the Vercel/Railway lane rules applied in the code samples. Typography craft in `reference/typography.md`: measure, `text-wrap`, heading rhythm, `text-box` trim in controls, fallback font metrics, tabular numerals, themed browser surfaces. Advanced visual techniques (blend modes, clip-path, masks and edge fades, progressive blur, SVG, Canvas 2D), security headers, Core Web Vitals, WCAG 2.2. The largest skill in the library, split into reference files by subtopic. `reference/browser-compatibility.md` is the one answer to "is this safe to ship."

### `motion-design`

Cross-platform animation: the spring-vs-ease decision, duration bounds, and reduced-motion policy inline in `SKILL.md`, then per-platform reference files (SwiftUI, Compose, CSS/view transitions, GSAP, Three.js core, Three.js shaders/particles). It defines the motion tokens every other skill uses. Reduced motion means the final state, never a shorter version of the same travel. `reference/performance-and-lifecycle.md` is the web lifecycle: measure what's running, pause offscreen CSS animations and loops, a complete first frame with a poster under every canvas, WebGL context loss, a teardown checklist, and route cycling to prove nothing leaks. Three.js sizes from the canvas with `ResizeObserver` and keeps the renderer's and the composer's pixel ratios in step. GSAP's plugin set (ScrollTrigger, SplitText, Flip, MorphSVG) is fully free now, no license key needed.

### `figma-design-system`

My design-system process, not MCP tool mechanics. It leaves mechanical `use_figma`/`get_design_context` call syntax to the installed `figma:figma-use` plugin skills. Carries the four hard gates for design-file work: dark canvas first, no empty pages/frames plus the minimum screen set (Auth, Home w/ 4 states, Detail, Settings, Nav shell), token names must match the codebase, both light and dark mode required. `reference/gates.md` has the reasons and how the gates scale, from a full system build down to a one-off edit. Also the single definition of token naming for the whole library. `reference/screen-composition.md` holds the three composition rules: keep informational text to a minimum, build status as a badge component and never as an eyebrow line, and give screens room by cutting content, not by shrinking type or spacing. It also names the surface mode (Operate, Read, Persuade) that decides where those rules bend, and points to `anti-slop` for everything else a model reaches for unasked. `reference/component-architecture.md` has the five distinct empty states every collection needs and the content stress cases (long, RTL, CJK, enlarged text, 1,000+ items). Figma plan gates, limits, and tool names are dated in `reference/platform-status.md`.

### `visual-styles`

Sixteen visual languages (Neo-Minimalism, Neo-Brutalism, Brutalism Pure, Liquid Glass, Glassmorphism, Neumorphism, Claymorphism, Kinetic Typography, Futuristic/Sci-Fi, Bento Grid, Editorial/Structural, Organic/Biomorphic, Texture/Tactile, Retro Computing, Calm/Anti-Distraction, Skeuomorphism), each with its own reference file: visual signature, "Wrong if" checklist, token modifications, component rules, accessibility, and iOS/Android/Web implementation code. `SKILL.md` only routes. Each style file is self-contained, so one style loads one file. Four of them (Neo-Minimalism, Editorial, Futuristic, Neo-Brutalism) are also the looks models drift to unprompted, so those files carry an extra "Wrong if (default rendition)" line: the style with nothing of the product in it fails.

### `design-exploration`

The one time the agent designs instead of implementing, and only when I explicitly hand over the look. An agent left to its own taste lands on the same few looks every time, so the process is built against that. It derives seven candidate directions from the audience's world (never the product category, never the four looks models drift to). A shell one-liner reading `/dev/urandom` assigns one, so the agent's favorite doesn't win by default, and deals two challengers from `visual-styles`. Each challenger gets a verdict, and even a declined one has to lend the assigned direction one discipline. Three directions go into Figma as frames on a `🧪 Directions` page, on a variable collection with one mode per direction: assigned, strongest alternate, and the category standard played straight. I pick. The pick is written as a six-block contract, formalized through `figma-design-system` into real tokens and screens, and from there normal fidelity applies. A subagent with no history reviews the result against the contract and returns ship, fix, rebuild, or recapture, with bounded correction rounds. `reference/mode-reach.md` limits how far a direction reaches: on working screens and on native platforms, it lends type, palette, density, and one signature move, never navigation or controls.

### `anti-slop`

The patterns that make work read as unattended model output, and the rule that none of them ship. Five families, one reference file each: visual (purple-to-cyan gradients, gradient text, glow and orbs, glass cards, nested cards, colored side stripes, emoji squircles, eyebrow pills, the one italic serif word, marker underlines, bento by default), motion and interaction (pulsing status dots tied to nothing, shimmer, rotating border beams, count-up stats, marquees, fake AI input bars, scroll-jacking, hover-only menus, timer spinners), copy (negative parallelism, false reveals, fragment triads, inflated significance, trailing "-ing" clauses, stock headings, staccato fragments, the hype vocabulary, emoji in text, chat and placeholder leftovers), fake proof (invented testimonials, borrowed logos, made-up metrics), and code (emoji and narration in comments, hype in logs, dummy data, `alert()`, duplicate patterns). Visual also covers unthemed component kits, one radius everywhere, dark-only builds, AI imagery in place of the product, and unfinished scaffold defaults (favicon, page title, link preview, builder badges). Each tell has its legitimate version and what to do instead, with SwiftUI and Compose equivalents. A ban lifts only when I name the thing or a chosen style is built on it. Fake proof never ships as real, even on request. `reference/layout-and-production.md` covers what a model leaves behind because nobody looked at the render: headings closer to the section above than their own content, popovers clipped by `overflow`, wrapped button labels, dark mode as black plus neon, content stuck at opacity 0 when a script fails. `reference/detection.md` has `rg` patterns (each one tested against generated pages, native samples, and fixtures written to trip it), the makeover test (would ten stock edits turn a plain page into this?), the cover test (hide the name: could it be any product?), the clusters that turn ten hits into one root cause, and the removal test for fixing a tell: subtract first, replace only what was really lost. The rule's floor is in `CLAUDE.md` because a skill only loads when its description matches.

### `copywriting`

How to write the text that replaces the tells `anti-slop` bans. `SKILL.md` has fourteen writing rules (lead with what the reader needs, short common words, one term per concept, sentences short but varied, plain verbs, specific detail, say it once, sentence case, American spelling), a voice chart, tone by the reader's state, what keeps text sounding human once the tells are gone (the writer's position, real details, varied punctuation instead of a period everywhere), five editing passes that end by checking the edit didn't change a quote, a number, or the strength of a claim, and four questions for reviewing copy. `reference/interface-copy.md` covers buttons, links, labels and validation timing, four kinds of error with tone by stakes, empty states, confirmations, toasts, notifications, onboarding, permission prompts, loading, accessible strings, strings that get translated, and before-and-after rewrites. `reference/documentation.md` covers READMEs, skill files, changelogs, and commits. `reference/marketing.md` covers headlines, body copy, proof, calls to action, and email. The rules were checked against the GOV.UK writing standards, the Microsoft and Mailchimp style guides, Nielsen Norman Group's error-message guidelines, Christopher Greer's ux-writing-skill, and Wikipedia's "Signs of AI writing."

### `color-system`

Named primitives from Swiss International Style poster design and the Bauhaus primary triad, plus a mid-century palette and warm/cool neutral ramps. Semantic light/dark tokens, pairing rules, WCAG contrast ratios. The values are in `reference/palette.md`; writing them as CSS, SwiftUI, or Compose tokens is `reference/implementation.md`. This is a curated *palette*. It decides which colors, not how color spaces work. A project's own palette or a chosen visual style overrides it, and so will TASTE.md once it's built.

### `code-audit`

Report-only audit checklist: code, UI/design-system coherence, audio thread, security, Figma file handoff, the Rust toolchain gates, and a UX critique that runs only when asked (Nielsen's ten heuristics scored 0 to 4, plus a cognitive-load count, in `reference/ux-critique.md`). Reports group symptoms by root cause and say what was checked and what couldn't be. `reference/verification-loop.md` is how work gets called done: the request turned into checkable gates before work starts, a judge with a fresh context who didn't build it, anchored scores that never round up, and real screenshots labeled for what they prove. `reference/originality.md` checks work built from a reference for originality risk, with evidence from both sides and never a legal conclusion. The UI pass runs the `anti-slop` checks, and the code pass flags emoji and narration in comments and logs. Fake proof on a shipping surface is critical. One severity scheme (critical, warning, minor) and one report format. It finds and reports. It doesn't fix unless asked.

### `rust-conventions`

Extends CLAUDE.md's floor rules (no bare `unwrap()`, `thiserror`/`anyhow` split, no `clone()`-to-dodge-the-borrow-checker) with the operational layer: edition/toolchain pinning, CI gates, async/Tokio discipline, the axum/sqlx/tower web stack with Supabase JWT verification, `tracing` observability, realtime audio-thread crates, testing, project structure, a crate selection guide with a dated version snapshot, and a Rust audit checklist.

### `backend-conventions`

Standalone Railway backend work that isn't behind a Next.js route: API servers, background workers, cron jobs, queue consumers. Covers health checks, graceful shutdown (SIGTERM/draining), deploy config as Infrastructure as Code in `.railway/railway.ts`, the Supabase secret-key admin client and why RLS-bypass is safe here per the lane rules, verifying user JWTs against the JWKS, Postgres connection modes, cron vs worker vs queue with retry and idempotency, and structured logging. Defers to `rust-conventions` when the language is Rust, and to `web-platform`'s Supabase integration reference for anything inside the Next.js request cycle. This skill exists for everything outside both of those.

---

## Writing a skill

The rules every edit to `skills/claude/` follows.

- **Name the mechanism in one sentence** before writing the rules. If it can't be said in one, it's two topics.
- **Every rule names the failure it prevents.** "Size from the canvas, not the window, or the scene blurs when a sidebar opens." A rule without its failure gets dropped the first time it's inconvenient.
- **Numbers, not adjectives.** "Cap the pixel ratio at 2," not "keep resolution reasonable." "250 ms," not "a short delay."
- **Keep the expensive gotchas, written symptom first.** Color space, layout timing, stacking contexts, ordering, platform quirks: the things that cost an afternoon. Say what it looks like when it goes wrong, then why.
- **Separate the mechanism from its staging.** What makes the technique work is the rule. The demo's colors, copy, and layout are incidental and don't go in.
- **Fold in accessibility and lifecycle.** Reduced motion, contrast, focus, teardown, offscreen pausing. A technique isn't documented until those are.
- **State the cost honestly.** Bundle size, GPU time, battery, implementation time.
- **One owner per topic.** Check the table above first. Add to the owner, or point at it. Never a second copy.
- **Verify against the current source.** The installed SDK, the pinned package, the official docs, dated in the file's Status block. Every code sample has to pass `checks/`.

## Other agents

`skills/claude/` is the source. It's the only folder I edit. Two more are built from it, so every agent gets the same rules without a second copy to keep in sync.

- **`skills/portable/`** is for agents that find skills by their descriptions. Same skills, Agent Skills spec fields only, with the Claude-specific wording swapped out.
- **`skills/bundled/`** is for agents that don't, or that won't follow a pointer from one skill to another. Local and personal models, mostly. Every topic file stands alone: the skill's rules, the topic, and whatever it needs from other skills copied in. Load one file, not the folder. `skills/bundled/INDEX.md` lists them.
- **`AGENTS.md`** is `CLAUDE.md` for everyone else, with a skill index at the bottom for agents that need a routing table.
- **`dist/claude-desktop/`** is for the Claude desktop and web apps, which can't read a skills folder on disk. Each zip is one `skills/portable/` skill, reference files included, ready to upload. `node scripts/package.mjs` rebuilds them, and the check fails if any zip's contents no longer match its skill, so the committed zips are always current. See Setup for the upload steps.

Don't edit the generated files. Edit `skills/claude/` or `CLAUDE.md`, then:

```bash
node scripts/build.mjs    # rebuild portable/, bundled/ and AGENTS.md
node scripts/package.mjs  # rebuild the zips in dist/claude-desktop
node scripts/check.mjs    # lint, and fail if anything generated is stale
```

Wording that has to differ for other agents goes in `scripts/portable.json`, not in the output. CI runs the check on every push.

---

## Checks

Every code sample in the skills goes through a real compiler. The checks read the samples straight out of the markdown each run, so there's no second copy to drift.

```
checks/swift/        every Swift sample, iOS and macOS SDKs          needs Xcode 27.3
checks/kotlin/       every Compose sample as an Android library      needs a JDK and the Android SDK
checks/rust/         every Rust sample through the skill's CI gates  needs rustup, Postgres, three cargo tools
checks/typescript/   every TS and TSX sample under strict tsc        needs Node
checks/javascript/   GSAP, Lenis and Three.js samples, motion tokens needs Node
checks/color/        palette, semantic mappings, contrast figures    needs Node
checks/triggers/     which skill loads for a given request
```

Each one is `checks/<name>/run.sh`, and `run.sh --self-test` proves it fails on a broken sample. Each folder's README says what it needs installed. Tokens come from the skill that owns them, so a sample that uses a token nobody defines fails.

CI runs them on every push that touches a skill. The Rust check also runs weekly, because `cargo audit` and `cargo deny` read the live advisory database and can go red without anyone touching the repo.

When a check fails, fix the skill, not the check.

### Keeping versions current

The checks pin exact versions, with lockfiles. A floating range would pull in a vulnerable or hijacked release the day it's published. Nobody updates the pins by hand, though:

- **Dependabot** (`.github/dependabot.yml`) proposes npm, Gradle and GitHub Actions bumps weekly, grouped into one patch PR and one minor-and-major PR per ecosystem. A release has to be seven days old before it's proposed. Security updates skip that wait.
- **`refresh (rust)`** does the same for Rust, which Dependabot can't see because `gen.py` writes the manifests. It re-resolves `checks/rust/Cargo.lock` and the toolchain, rewrites the version table in `crate-selection.md` (`checks/rust/sync_snapshot.py`), runs every gate, and opens a PR on Mondays. On any other day it opens one only when `cargo audit` flags the committed lockfile.
- **Actions are pinned to commit SHAs**, with the tag in a comment. Dependabot moves both.

The skills name release lines (`16.5`, `1.13`), not patches. Each check has a version-sync step that fails when a pin moves to a new minor or major while the doc row still names the old line. A patch PR merges on green CI with no doc edit. A minor or major PR stays red until someone reads the release notes and updates the row, which is the part that can't be automated: material3 1.5 going stable, or Compose 1.13 requiring compileSdk 37.1, changed what the skill tells you to do.

---

## Setup

Each skill is a self-contained directory. Personal skills go under `~/.claude/skills/`; project-only skills go under `.claude/skills/` in a given repo.

```bash
mkdir -p ~/.claude/skills
for s in skills/claude/*; do ln -s "$PWD/$s" ~/.claude/skills/; done
cp CLAUDE.md ~/.claude/CLAUDE.md
```

The skills are symlinks, so edits here are live with nothing to re-copy. `cp -r skills/claude/* ~/.claude/skills/` works too, but it only adds and overwrites: a retired skill stays installed until you delete it by hand.

For the Claude desktop and web apps, which only see skills uploaded to your account, download the zips you want from [`dist/claude-desktop/`](dist/claude-desktop/). If you've changed a skill locally, rebuild them first:

```bash
node scripts/package.mjs    # one zip per skill in dist/claude-desktop
```

Then upload each zip in Customize > Skills (+ > Create skill > Upload a skill). Code execution has to be on in Settings > Capabilities. Uploads belong to your account, so one upload covers both the desktop and web apps. They don't follow the repo: after a skill changes, take the new zip, delete the old version in Customize > Skills, and upload the new zip.

For another agent, link `skills/portable/*` into wherever it reads skills and give it `AGENTS.md`:

```bash
mkdir -p ~/.codex/skills
for s in skills/portable/*; do ln -s "$PWD/$s" ~/.codex/skills/; done
cp AGENTS.md ~/.codex/AGENTS.md
```

For a model with no skill support at all, there's nothing to install. Give it `AGENTS.md` as its system prompt or rules file, then hand it the one file from `skills/bundled/` that matches the task. `skills/bundled/INDEX.md` says which file covers what.

CLAUDE.md loads automatically on every session. Skills load automatically when Claude judges them relevant to the current task, no manual routing required. Run `/skills` in Claude Code at any point to see what's currently discoverable.

---

## Stack

- **Frontend**: Vercel (Next.js, SSR, proxy)
- **Backend**: Railway (API servers, workers, long-running processes)
- **Data/Auth**: Supabase (Postgres, Auth, RLS, Realtime, Storage)
- **Native**: SwiftUI (iOS/iPadOS/macOS), Jetpack Compose (Android)
- **Design**: Figma
- **Languages**: Swift, Kotlin, TypeScript, Rust

Stack is defined in CLAUDE.md. If yours differs, update the Lane Rules section. Everything else transfers.

---

