// The skills name release lines ("16.5", "4"); package.json pins exact versions. A pin has to
// start with the line its doc names, so a patch bump passes and a new minor or major fails here
// until someone reads its release notes and updates the doc.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const skills = join(here, "..", "..", "skills", "claude");
const pkg = JSON.parse(readFileSync(join(here, "package.json"), "utf8"));
const pins = { ...pkg.dependencies, ...pkg.devDependencies };

const V = String.raw`(\d+(?:\.\d+)*)`;
const rules = [
    ["web-platform/SKILL.md", String.raw`\| Next\.js \| ${V}`, "next"],
    ["web-platform/SKILL.md", String.raw`\| React \| ${V}`, "react"],
    ["web-platform/SKILL.md", String.raw`\| Astro \| ${V}`, "astro"],
    ["web-platform/SKILL.md", String.raw`\| TypeScript \| ${V}`, "typescript"],
    ["web-platform/SKILL.md", String.raw`\| \`@supabase/ssr\` \| ${V}`, "@supabase/ssr"],
    ["web-platform/SKILL.md", String.raw`\| Zod \| ${V}`, "zod"],
    ["backend-conventions/reference/supabase-admin-client.md", String.raw`\`@supabase/supabase-js\` ${V}`, "@supabase/supabase-js"],
    ["backend-conventions/reference/supabase-admin-client.md", String.raw`\`jose\` ${V}`, "jose"],
    ["backend-conventions/reference/supabase-admin-client.md", String.raw`\`pg\` ${V}`, "pg"],
    ["backend-conventions/reference/background-jobs.md", String.raw`bullmq ${V}`, "bullmq"],
    ["backend-conventions/reference/background-jobs.md", String.raw`ioredis ${V}`, "ioredis"],
    ["backend-conventions/reference/deployment-config.md", String.raw`\`railway\` npm package is at ${V}`, "railway"],
    ["backend-conventions/reference/observability.md", String.raw`pino ${V}`, "pino"],
];

const errors = [];
for (const [file, pattern, name] of rules) {
    const match = new RegExp(pattern).exec(readFileSync(join(skills, file), "utf8"));
    const pin = pins[name];
    if (!match) errors.push(`${file}: no version found for ${name}`);
    else if (!pin) errors.push(`package.json doesn't pin ${name}`);
    else {
        const line = match[1].split(".");
        if (pin.split(".").slice(0, line.length).join(".") !== line.join("."))
            errors.push(`${file} says ${name} ${match[1]}, package.json pins ${pin}`);
    }
}
if (errors.length) {
    console.error("Versions out of step. A new minor or major: read its release notes, then update the docs.");
    for (const e of errors) console.error(`  ${e}`);
    process.exit(1);
}
console.log(`versions: ${rules.length} doc lines match package.json`);
