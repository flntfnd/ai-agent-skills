// Zips each skill in skills/portable for upload to the Claude apps (Customize > Skills).
// The upload wants one zip per skill with the skill's folder at its root, named to match `name`.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const src = join(root, 'skills/portable');
const out = join(root, 'dist/claude-desktop');

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const skills = readdirSync(src, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);

for (const skill of skills) {
  const manifest = join(src, skill, 'SKILL.md');
  if (!existsSync(manifest)) throw new Error(`${skill}: no SKILL.md`);
  const name = readFileSync(manifest, 'utf8').match(/^name:\s*(\S+)/m)?.[1];
  if (name !== skill) throw new Error(`${skill}: folder name and frontmatter name (${name}) differ`);
  execFileSync('zip', ['-qr', join(out, `${skill}.zip`), skill, '-x', '*.DS_Store'], { cwd: src });
}

console.log(`package: wrote ${skills.length} zips to dist/claude-desktop`);
