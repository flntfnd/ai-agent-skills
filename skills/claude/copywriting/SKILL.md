---
name: copywriting
description: How to write every word a person reads so it sounds like a person wrote it for them -- interface copy (buttons, labels, errors, empty states, confirmations, toasts, notifications, onboarding, permission prompts), documentation, READMEs, skill files, release notes, commit bodies, and marketing pages. Covers plain language, front-loading, sentence length and rhythm, active voice, plain verbs, specific detail, one term per concept, voice versus tone and tone by the reader's state, writing that keeps a human voice instead of flattening it, accessible and translatable copy, and an editing process that cuts without changing what the text claims. anti-slop owns the list of tells; this skill owns how to write the replacement.
when_to_use: Use when writing, editing, or reviewing any text a person will read -- UI strings and microcopy, error messages, empty states, button labels, onboarding, notification text, docs, READMEs, skill or reference files, changelogs, release notes, commit and PR bodies, landing-page and marketing copy -- and when asked to make writing clearer, shorter, friendlier, more human, less robotic, less corporate, or "sound less like AI."
---

# Copywriting

Write for one reader, about one thing they need, in words they already use. Most bad copy fails one of those three before it fails anything else.

`anti-slop` is the list of what never ships, and its `reference/copy.md` names the tells. This skill is how to write the text that replaces them. On a screen, the text budget (how much text a screen gets at all) is `figma-design-system`'s `reference/screen-composition.md`. Writing inside that budget is here.

## Contents

- [The rules](#the-rules)
- [Voice and tone](#voice-and-tone)
- [Keep it human](#keep-it-human)
- [Editing](#editing)
- [Reviewing copy](#reviewing-copy)
- [Reference files](#reference-files)

## The rules

1. **Know who's reading and what they came for.** Write that down in one sentence before writing anything else. A settings toggle, a recovery email, and a README each have a different reader in a different state.
2. **Lead with what they need.** The answer, the action, or the change goes first. Background goes after, or nowhere. In a list, a heading, or a link, the word that tells the reader it's the right one comes first ("Delete account", not "Account deletion"). Readers scan the first words of a line and decide from them.
3. **Use the short, common word.** Use, not utilize. Buy, not purchase. Help, not assist. End, not terminate. About, not approximately. Words ending in -tion and -ment usually hide a verb: "make a selection" is "choose."
4. **Name terms once and keep them.** A specialist term the reader uses every day is fine, and so is one you define the first time it appears. After that, use the same word for the same thing every time. Rotating synonyms so the prose doesn't repeat makes the reader wonder whether "workspace," "project," and "space" are three different things.
5. **Keep sentences short, but not all the same length.** Split a sentence past about 25 words. Keep paragraphs to five sentences or fewer. Then read the run of sentences together: a page of eight-word sentences is as tiring as a page of forty-word ones. Vary length the way speech does.
6. **Name who does what.** Active voice, with the actor as the subject: "We sent your invoice," "You need a passport." Passive is right when the result matters more than who did it ("Your account was locked after five attempts").
7. **Use plain verbs.** Is, has, does. Not "serves as," "stands as," "boasts," "features," "functions as." "Refers to" is usually "is."
8. **Be specific.** A number with its unit, a name, a date, an example. "Exports now take 11 minutes, down from 14," not "exports are significantly faster." Do the arithmetic the reader would otherwise have to do. When a comparison would help, make it concrete.
9. **One idea per sentence, one topic per paragraph.** A sentence that needs "and also" and "which means" is two or three sentences.
10. **Say it once.** Don't open with a summary of what's coming, repeat a heading as the first sentence, or close with a restatement of what was just said. The last sentence is the last real point.
11. **Say what you think, at the strength you think it.** A recommendation is a recommendation: "Use `sqlx`." Real uncertainty is stated once, next to the claim it applies to ("This may change in 28"). Don't stack qualifiers ("could potentially perhaps") and don't hedge a claim you're sure of.
12. **Sentence case.** Headings, titles, buttons, menu items, and tabs capitalize the first word and proper nouns only. No period at the end of a heading or a button.
13. **Write like you'd say it.** Contractions (you'll, it's, don't) unless the sentence is a warning that must not be misread, where "do not" carries more weight. Read the text aloud. If you wouldn't say it to the reader across a desk, rewrite it.
14. **American English spelling.** Color, behavior, gray, center, organize, analyze, canceled, labeled, license (noun and verb), catalog, toward. One spelling across the whole product, so a page doesn't switch between "color" and "colour." The exceptions keep their own spelling: quotations, titles and proper names (an artist called Grey, an album called "There Goes the Neighbourhood"), code identifiers and APIs (`aria-labelledby`, tokio's `cancelled()`), and file paths.

## Voice and tone

**Voice** is who the product or the writer is, and it stays the same everywhere. A voice nobody wrote down drifts into the category's default, so write a voice chart before the first string:

| Trait | What it means here | Do | Don't |
| --- | --- | --- | --- |
| Plainspoken | We say what happened and what to do | "Your card was declined. Try another card." | "Oops! Looks like something went sideways." |
| Exact | Numbers, names, and times instead of adjectives | "Your bus arrives at Bay St. in 5 minutes." | "Your bus is arriving soon!" |
| Calm | Problems get facts, not alarm | "We couldn't reach GitHub. We'll retry in a minute." | "Connection error!!" |

Three to five traits. Each one gets a sentence on what it means for this product and a do and don't pair, written in the product's real strings. Traits are the product's, not the category's: "friendly" and "innovative" describe every product and constrain nothing.

**Tone** changes with the reader's state. Same voice, different register.

| Reader is | Tone | Example |
| --- | --- | --- |
| Stuck or frustrated | Calm, solution first, no apology theater | "We couldn't process your payment. Your card wasn't charged. Try another card." |
| Confused | Patient, one step at a time, no assumed knowledge | "First, open Settings. Then choose Account." |
| Moving fast, in control | Terse, out of the way | "Saved" |
| About to do something they can't undo | Serious, states the consequence, lets them back out | "Delete 3 photos? They'll be removed from all your devices." |
| Done, succeeded | Brief, proportional | "Payment sent to Ana." One exclamation mark a flow at most, and only when it's earned |

Being clear beats being entertaining. Humor is for moments where nothing is at stake, and it's never in an error, a warning, or anything the reader will see more than a few times. If a joke might not land, leave it out.

## Keep it human

Removing the tells isn't the whole job. Text with every tell removed and nothing put back reads as flat, cautious, and generated in its own way. What people put in that models leave out:

- **The writer's actual position.** An opinion, a preference, a "don't do this, it breaks under load." Owned in the first person when the writer is a person ("I use the BOM's version"), in the product's voice when it's the product.
- **Details only this writer would know.** The real file name, the real error, the real customer, the time it broke. Generic text is assembled from what's typical. Specific text is assembled from what happened.
- **Plain verbs and plain superlatives.** "Is," "has," "was the first," "is the only one." Models avoid committing; people commit when it's true.
- **Ordinary punctuation, varied.** Commas, colons, parentheses, a semicolon now and then. With em dashes banned, don't fall back to periods everywhere. A clipped run of short sentences is its own tell.
- **Repetition when it's the point.** The same word for the same thing, a parallel structure that's carrying a real list. Repetition by habit is a tell. Repetition on purpose is rhythm.
- **Comparisons.** "Faster than a full rebuild," "about the size of a credit card." A concrete comparison is how people explain size, speed, and difference.
- **Restraint.** Leave text that already works alone. An edit that makes good copy more polished usually makes it more generic.

## Editing

Draft fast, then edit in this order. Each pass has one job.

1. **Purpose.** Does every sentence help this reader do or understand the thing they came for? Delete the ones that don't, including the opening that warms up and the closing that sums up.
2. **Cut.** Remove words that don't change the meaning: "in order to" is "to," "please note that" is nothing, "you can" in an instruction is usually nothing ("You can export the file" is "Export the file").
3. **Plain.** Swap long words for short, passive for active, nouns-made-from-verbs back into verbs. Check for the tells in `anti-slop`'s `reference/copy.md`. Check spelling with:

   ```bash
   rg -n -i '\b(colou?r(s|ed|ing)?|behaviou?rs?|honou?r(ed|ing)?|favou?r|flavou?r|neighbou?r|cent(re|er)s?|licen[cs]e|catalogue|programme|grey|organis|recognis|analys(e|ed|ing)|optimis|customis|travell|cancell(ed|ing)|labell(ed|ing)|modell(ed|ing)|whilst|amongst|towards)\w*' -g '!*.png'
   ```

   It matches both spellings of some words so one search shows the mix. Fix the British ones that are prose, not the exceptions above.
4. **Clear.** Read it as the reader, cold. Is every term defined or familiar? Is the action obvious? Would it still make sense on a phone, in a screen reader, or translated into German?
5. **Compare against the original.** When editing someone else's text, check that the edit didn't change what it says:
   - Quotations, names, numbers, units, dates, and links are exactly as they were.
   - Every claim is still there, at the strength it had. A "should" didn't become a "must," and a "we found" didn't become "studies show."
   - Requests, deadlines, exceptions, and next steps the reader has to act on survived.
   - Code, commands, paths, config keys, and identifiers are untouched. Prose edits never reach into code.

   If a pass changed a fact, put the fact back. If the text had nothing to fix, return it unchanged.

## Reviewing copy

When asked to review text, or before calling copy done, check it against four questions, in this order. Each one has a failure that the next can't fix.

1. **Purposeful.** Does every line help this reader do or understand what they came for? Is the most important thing first?
2. **Concise.** Is every word doing work? Could a line be cut with nothing lost?
3. **Human.** Does it sound like a person said it to this reader? Is the tone right for their state and the stakes? Any tells from `anti-slop`?
4. **Clear.** Plain words, one term per concept, a specific verb on every action, nothing that only makes sense if you can see the screen or read English natively?

Report findings by location, quoting the current text and giving the rewrite, not a description of what's wrong with it. Don't score copy on a numeric scale unless asked. A number invites rounding up, and the rewrite is what's useful.

Ways to test it beyond reading:
- **Read it aloud**, or have a screen reader read it. Clumsy rhythm and unlabeled controls both show up immediately.
- **Run a readability check** (Hemingway or any Flesch-Kincaid tool) on docs and long-form text. Aim for about grade 8 for a general audience. Treat the score as a pointer to long sentences, not a target to game.
- **Try it with real content**: the longest name, a zero count, a translated string, the largest text size. Copy that works at the placeholder length often doesn't work at the real one.
- **Watch someone use it.** The fastest way to find a label nobody understands.

## Reference files

| Need | File |
| --- | --- |
| Buttons, links, labels and forms, errors, empty states, confirmations, success and toasts, notifications, onboarding, permission prompts, loading, accessible and translatable strings | [reference/interface-copy.md](reference/interface-copy.md) |
| Docs, READMEs, skill and reference files, changelogs and release notes, commit and PR bodies | [reference/documentation.md](reference/documentation.md) |
| Landing pages, product pages, launch posts, email | [reference/marketing.md](reference/marketing.md) |

Sources these rules were checked against: the GOV.UK writing standards (plain English, sentence length, front-loading, the words-to-avoid list), the Microsoft Writing Style Guide (voice, contractions, sentence case), the Mailchimp Content Style Guide (voice versus tone, writing for accessibility), Nielsen Norman Group's error-message guidelines, Christopher Greer's ux-writing-skill (MIT; the error and empty-state types, tone by stakes, the voice chart, the four review questions), and Wikipedia's "Signs of AI writing" (the newer tells, and what human writing does that generated text doesn't).
