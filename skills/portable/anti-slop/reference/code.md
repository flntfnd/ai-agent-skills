# Code Tells

Generated code has a voice too, and it shows up in review before anyone runs the program. `AGENTS.md` already says comments are for complex code only. These are the specific forms that break that rule loudest.

## Contents

- [Comments](#comments)
- [Logs, Messages, and Names](#logs-messages-and-names)
- [Structure](#structure)

## Comments

| Tell | Example | Instead |
| --- | --- | --- |
| Emoji in comments | `// 🚀 Render testimonials!` `/* 🖤 Tailwind gray-950 void! */` | No emoji. A comment is plain text |
| Narrating the obvious | `// 🛑 Abort safely if element wasn't found!` above `if (!el) return;` | Delete it. The code says it |
| Hype and exclamation marks | `// Clean, lightweight & zero-overhead!` `// silky 60fps!` | Delete it. If performance matters, state the constraint and the number |
| "Pro tip" and "Note:" asides addressed to nobody | `// 💡 Pro tip: ...` | Delete it. If it's a real constraint, write it as one |
| Decorative banner comments | `// ======= 🌈 SECTION 2: ... 🌈 =======` | File and function structure. A file that needs banners needs splitting |
| Comments that restate the name | `// Initialize the counter` above `initCounter()` | Delete it |
| Section-by-step narration | `// Step 1: ...` `// Step 2: ...` through a function | A function per step with a real name, or no comments |
| Apologies and hedges | `// This might not be the best approach but...` | Pick the right approach, per `AGENTS.md` |

A good comment explains why: a constraint, an invariant, a workaround with its issue link, a buffer-size assumption. Those stay. Everything above is what, or nothing.

## Logs, Messages, and Names

| Tell | Instead |
| --- | --- |
| Emoji in log lines, console output, CLI output, and errors (`console.log("✅ Done!")`) | Plain structured messages. Logs are for machines and grep first |
| Exclamation marks in errors and logs ("Something went wrong!") | The fact: what failed, with the identifier that helps fix it. No PII, per `AGENTS.md` |
| Emoji or hype in commit messages and PR descriptions | Conventional commits, per `AGENTS.md` |
| Hype in identifiers (`supercharge()`, `magicHelper`, `slopEngine`) and in user-facing class names | Names that say what the thing does |
| README sections with emoji headings ("🚀 Quick Start," "✨ Features") | Plain headings |

## Structure

These aren't decoration, but they show up with the rest and mark code as unattended:

- **Defensive checks for impossible states**, each with its own comment, instead of types that make the state impossible.
- **Backwards-compatible aliases nobody asked for** ("`const FAKE_LOGOS = STARTUP_LOGOS; // Backwards-compatible alias`" in a first release).
- **Options objects merged with "defaults"** for a function with one caller.
- **A utility file of one-line wrappers** around platform APIs.
- **Every branch logging**, so the log is a transcript of control flow.
- **Hard-coded dummy data in shipping code**: `mockUsers`, `sampleProducts`, a `const data = [...]` standing in for the real query.
- **`alert()` and `confirm()` for errors and decisions** instead of the design system's error and dialog components.
- **Two ways of doing one job**: two routers, two fetching styles, two date libraries, two class-merging helpers. Each generation pass added its own.
- **Dependencies nothing imports**, left from an approach that was abandoned.
- **Utility class lists that fight**: repeated or conflicting spacing and color classes on one element.

`code-audit` reports these under Code. `rust-conventions` covers the Rust-specific forms.
