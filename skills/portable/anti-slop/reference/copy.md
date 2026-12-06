# Copy Tells

Words that read as generated. They apply to every string a person will read: UI labels, marketing pages, empty states, error messages, alt text, docs, release notes. Writing rules for the interface itself (text budget, labels, status as badges) are in `screen-composition.md`. This file is about the voice.

## Contents

- [Sentence Shapes](#sentence-shapes)
- [Vocabulary](#vocabulary)
- [Decoration in Text](#decoration-in-text)
- [Fake Proof](#fake-proof)
- [Writing It Instead](#writing-it-instead)

## Sentence Shapes

These are structures, so swapping the words doesn't fix them. Rewrite the sentence.

| Shape | Example | Why it reads as generated |
| --- | --- | --- |
| Negative parallelism | "It's not just a CSS framework, it's a load-bearing accelerant." "That's not a dashboard upgrade. That's a fundamental rethinking." | It invents a smaller claim to knock down instead of making the real one |
| Manufactured contrast fragment | "Not a tool. A teammate." "Stop managing X. Start orchestrating it." | Same move, compressed. Once is a line. Twice is a tic |
| The fragment triad | "No silos. No guesswork. Just alignment." "No clutter. No compromise. Just presence." | A rhythm engine with no content in it |
| The false reveal | "Here's the thing:" "Here's where it gets interesting:" "The quiet truth?" "The best part?" | Announces an insight instead of having one |
| Rule-of-three lists | "velocity, clarity, and outcomes," "seamless, scalable, and delightful" | Three abstract nouns or adjectives where one concrete fact belongs |
| The landscape opener | "In today's rapidly evolving landscape..." "We stand at a pivotal inflection point..." "For decades, X waited for its own moment." | Throat-clearing before the point |
| The testament close | "serves as a testament to," "stands at the intersection of," "bridges the gap between" | Sounds like a conclusion, says nothing |
| The "theater" dismissal | "Security theater," "productivity theater" | A recurring generated tic. Say what the thing does or doesn't do |

## Vocabulary

Cut on sight in product and marketing copy. Each has a plain replacement that says what actually happens.

- **Hype verbs:** empower, supercharge, unlock, elevate, revolutionize, reimagine, transform, orchestrate, streamline, accelerate, harness, leverage, delve.
- **Hollow nouns:** tapestry, landscape, ecosystem, paradigm, synergy, fabric, substrate, journey, cadence, north star, game-changer, force multiplier.
- **Smoothness adjectives:** seamless, frictionless, effortless, holistic, intuitive, robust, cutting-edge, next-generation, world-class, enterprise-grade, best-in-class, game-changing, mission-critical.
- **Quiet adverbs:** quietly, effortlessly, relentlessly, seamlessly, thoughtfully, deeply, genuinely, truly.
- **Scale filler:** at scale, at hyper-scale, 10x, in milliseconds, from day one, zero-config, measurable ROI.
- **Hype status text:** "Thinking Really Hard," "Quantum Synced," "AI Engine Active," "RGB Overclocked," "All vibes green."

A word from this list is fine when it's literally true and the plainest option ("the export is seamless" is never that). The test: could a competitor paste the sentence onto their own page unchanged? Then it's slop.

## Decoration in Text

| Tell | Instead |
| --- | --- |
| Emoji prefixed to headings, nav items, buttons, alerts, list items, or badges (⚡ 🚀 ✨ 🤖 💎 🔥 🧠 🌌) | No emoji in interface text. Icons come from the platform set, as components, with labels |
| ✨ prepended or appended to anything | Nothing |
| CTA grammar: emoji, verb, arrow ("✨ Generate with AI →") | A verb phrase that names the action: "Generate a summary" |
| Alert labels as hype ("✨ AI Insight:", "🚀 Deployment Ready:", "⚡ Pro Tip:") | The alert's content, led by what happened, with a semantic status component for severity |
| Em dashes | Commas, colons, periods, or parentheses. Already a rule in `AGENTS.md`, and it applies to shipped copy |
| Title Case Hype On Every Heading | Sentence case, per the platform |
| "Introducing," "Now available," "v2.0" announcement chrome in the hero | A real release goes in a dismissible banner or a changelog |

## Fake Proof

This is the one family that stays banned even when I ask. See [SKILL.md](../SKILL.md#the-override-rule). A page that claims what isn't true misleads the people reading it, and logos and names carry legal weight too.

| Tell | Instead |
| --- | --- |
| Testimonials from people who don't exist. The generated cast repeats across models: Dr. Sarah Chen, Marcus Vance, Elena Rostova, Alex Rivera, Liam Thorne, Priya Patel, at companies like NexusAI, ApexFlow, OrbitLabs, VeloSynapse, AetherCloud. Initials in a gradient circle as the avatar | Real quotes from real customers, with permission. Or no testimonials |
| "Trusted by innovative teams at the world's leading companies" above logos of companies that aren't customers (OpenAI, Anthropic, Vercel, Stripe, YC, Supabase, Figma, Linear) | Real customer logos, with permission. Or no logo row |
| Invented metrics: 99.99% uptime, 14.8M+ users, +420% YoY, 10x faster, "Join 50,000+ teams" | Real numbers with a source and a date. Or no number |
| Certification and compliance badges the product doesn't hold (SOC 2, HIPAA, ISO) | Only certifications that exist, linked to proof |
| Five-star ratings with no source | A real rating, linked to where it lives |
| Stats with joke-vague labels standing in for data ("Users, probably") | The real figure, or nothing |

**When I ask for placeholders** (a mockup, a layout test), they go in as visibly marked placeholders, never as plausible content:
- Name: `[Customer name]`. Quote: `[Real customer quote, 1 to 2 sentences]`. Logo: an empty, labeled box.
- Numbers: `[Metric: source needed]`.
- A placeholder that could pass for real content is fake proof. If a stranger could mistake it for a claim, it's wrong.

Demonstration data inside the product (sample names in a table, a sample chart) isn't proof, and is allowed when labeled synthetic. That's the rule in `design-exploration`.

## Writing It Instead

1. **Say what it does.** The concrete action, the object, the result. "Finds leaks behind drywall and fixes them." A small local business's site usually already gets this right.
2. **Use the product's own nouns.** The ones on its screens and in its data, not category words.
3. **One claim per sentence, with its evidence** where evidence exists.
4. **Cut the opener and the closer.** Most generated paragraphs improve by deleting their first and last sentences.
5. **Read it aloud.** If it sounds like a keynote, rewrite it as if explaining to a customer on the phone.
