# Documentation

READMEs, guides, skill and reference files, changelogs, release notes, and commit and PR bodies. The reader is usually in the middle of a task, looking for one fact, and will leave as soon as they find it. Write for that reader.

## Contents

- [Structure](#structure)
- [Headings](#headings)
- [Lists and tables](#lists-and-tables)
- [Instructions](#instructions)
- [Code, versions, and dates](#code-versions-and-dates)
- [Skill and reference files](#skill-and-reference-files)
- [Changelogs and release notes](#changelogs-and-release-notes)
- [Commits and pull requests](#commits-and-pull-requests)

## Structure

- **Put the answer first.** The first paragraph says what this is and when to use it. A reader who stops there should already have the most important fact.
- **One topic per page or section.** If a section needs "and also" in its heading, it's two sections.
- **Show, then explain.** A working example teaches faster than a paragraph about one. Put the example next to the rule it illustrates.
- **Don't describe the document.** "This section covers...", "In this guide, we'll explore...", "Below you'll find..." all say nothing. Start with the content.
- **Don't re-explain what the reader already has.** "As you know," "As mentioned above," and a recap of the previous section all cost the reader time.

## Headings

- **Sentence case, no closing punctuation.** "Version snapshot," not "Version Snapshot" or "Version snapshot:".
- **Say what the section says.** "Errors return an `AppError`" is a heading a reader can act on. "Overview," "Introduction," "Details," and "Notes" aren't.
- **Front-load the keyword.** Headings get scanned, and the reader decides from their first two or three words.
- **Not a question.** "Why Rust?" as a heading makes the reader do work the heading should have done.
- **Don't nest deeper than three levels**, and never skip a level for the look of it. Screen readers navigate by heading level.

## Lists and tables

- **A list needs a reason to be a list:** steps in order, or several parallel things a reader will compare or scan. Running reasoning stays in paragraphs. A paragraph broken into bullets loses the "because" between the points.
- **Introduce it.** A lead-in sentence says what the list is.
- **Keep items parallel.** Every item starts the same way (all verbs, all nouns) and is one sentence or less where it can be.
- **Number steps, bullet everything else.**
- **Bold labels only when the label is the lookup key**, as in a reference list a reader scans for one entry. Bolding the start of every bullet by default is a tell. Bold in running prose is for a term being defined or a warning someone must not miss.
- **A table is for comparing things across the same attributes.** If every row has one cell of prose, it's a list.

## Instructions

- **Imperative, one action per step:** "Run `checks/rust/run.sh`." Not "You'll want to go ahead and run..."
- **Say where before what:** "In Settings, choose Account," so the reader is in the right place before reading the action.
- **State the expected result** after any step that can fail: "It prints `all gates passed`."
- **No "simply," "just," "easy," or "obviously."** They're only true for the writer, and they make a stuck reader feel worse.
- **Name the prerequisite before the step that needs it**, not in a note after the reader has already failed.

## Code, versions, and dates

- **Anything typed or read literally goes in code formatting:** commands, paths, identifiers, config keys, flags, and values.
- **Dates are absolute.** "As of 2026-12-25," not "currently," "recently," or "last month." Anything that changes gets a date in one place per skill.
- **Versions name what was checked.** "Checked against Xcode 27.3," not "the latest Xcode."
- **Links describe their target:** "the Xcode 27.3 release notes," not a bare URL or "here."

## Skill and reference files

A skill file is read by a model and by the person who maintains it. Both need the rule, the reason, and the exception, and neither needs encouragement.

- **The rule first, then why, then the exception.** "Use `sqlx`. It checks queries against the schema at compile time. Use `diesel` if the codebase is sync."
- **State it, don't sell it.** "This matters because...", "It's important to note...", and "Crucially," add nothing a well-stated rule doesn't already have.
- **Give the wrong version only when it's a mistake people actually make**, and say why it's wrong.
- **Owned facts live in one place.** If another skill owns a topic, link to it instead of restating it. Copies drift.
- **The description and `when_to_use` are for matching a request to the skill.** Write them as the words a person would actually type, not as a summary of the contents.

## Changelogs and release notes

- **Lead with what changed for the reader**, not what the team did: "Exports of large files are about 20 percent faster," not "Refactored the export pipeline."
- **Group by impact:** breaking changes first, with what to do about them, then new things, then fixes.
- **Name the version and the date.** Link the issue or PR when there is one.
- **No marketing voice.** A changelog that says "exciting," "powerful," or "we're thrilled" makes people skim past the line that breaks their build.

## Commits and pull requests

- **The subject says what changed and why**, in the repository's convention (here, conventional commits under 72 characters). "fix: keep the session cookie on token refresh," not "fix stuff" or "Update auth.ts."
- **The body is for what a reviewer can't see in the diff:** the reason, the alternative that was rejected, the risk, how it was tested.
- **No narration of the process** ("First I looked at..., then I tried..."), and no mention of the tools used to write it.
