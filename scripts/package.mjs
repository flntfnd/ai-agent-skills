// Zips each skill in skills/portable for upload to the Claude apps (Customize > Skills).
// The upload wants one zip per skill with the skill's folder at its root, named to match `name`.
//
//   node scripts/package.mjs          write dist/claude-desktop/<skill>.zip
//   node scripts/package.mjs --check  exit 1 if the committed zips' contents don't match the skills
//
// The zips are committed, so they're built byte-reproducible to keep diffs quiet: files are added
// in sorted order from a staging copy with one fixed mtime and mode, zip runs in UTC (DOS
// timestamps are local time), and -X drops uid/gid and extended timestamp fields.
import { execFileSync } from 'node:child_process';
import { chmodSync, copyFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, utimesSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const SRC = join(ROOT, 'skills/portable');
const OUT = join(ROOT, 'dist/claude-desktop');
const EPOCH = new Date('2026-01-01T00:00:00Z');
const check = process.argv.includes('--check');

function filesUnder(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? filesUnder(join(dir, e.name)) : e.name === '.DS_Store' ? [] : [join(dir, e.name)],
  );
}

function packageAll(outDir) {
  const stage = mkdtempSync(join(tmpdir(), 'skill-package-'));
  try {
    mkdirSync(outDir, { recursive: true });
    const skills = readdirSync(SRC, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();
    for (const skill of skills) {
      const manifest = join(SRC, skill, 'SKILL.md');
      if (!existsSync(manifest)) throw new Error(`${skill}: no SKILL.md`);
      const name = readFileSync(manifest, 'utf8').match(/^name:\s*["']?([^"'\s]+)/m)?.[1];
      if (name !== skill) throw new Error(`${skill}: folder name and frontmatter name (${name}) differ`);

      const files = filesUnder(join(SRC, skill)).map((f) => relative(SRC, f)).sort();
      for (const rel of files) {
        const dest = join(stage, rel);
        mkdirSync(join(dest, '..'), { recursive: true });
        copyFileSync(join(SRC, rel), dest);
        chmodSync(dest, 0o644);
        utimesSync(dest, EPOCH, EPOCH);
      }
      execFileSync('zip', ['-q', '-X', '-D', join(outDir, `${skill}.zip`), '-@'], {
        cwd: stage,
        input: files.join('\n'),
        env: { ...process.env, TZ: 'UTC' },
      });
    }
    return skills;
  } finally {
    rmSync(stage, { recursive: true, force: true });
  }
}

// Compares entries and their bytes, not the archive itself, so a different zip build on CI
// can't fail the check over header bytes.
function contents(zipPath) {
  const names = execFileSync('unzip', ['-Z1', zipPath], { encoding: 'utf8' }).split('\n').filter(Boolean).sort();
  return names.map((n) => `${n}\0${execFileSync('unzip', ['-p', zipPath, n], { encoding: 'utf8' })}`).join('\0\0');
}

if (check) {
  const fresh = mkdtempSync(join(tmpdir(), 'skill-package-check-'));
  try {
    const skills = packageAll(fresh);
    const committed = existsSync(OUT) ? readdirSync(OUT).filter((f) => f.endsWith('.zip')) : [];
    const stale = skills.filter((s) => {
      const path = join(OUT, `${s}.zip`);
      return !existsSync(path) || contents(path) !== contents(join(fresh, `${s}.zip`));
    });
    const extra = committed.filter((f) => !skills.includes(f.replace(/\.zip$/, '')));
    if (stale.length || extra.length) {
      const parts = [...stale.map((s) => `${s}.zip is stale or missing`), ...extra.map((f) => `${f} has no skill`)];
      console.error(`package: ${parts.join(', ')}. Run node scripts/package.mjs`);
      process.exit(1);
    }
  } finally {
    rmSync(fresh, { recursive: true, force: true });
  }
} else {
  rmSync(OUT, { recursive: true, force: true });
  const skills = packageAll(OUT);
  console.log(`package: wrote ${skills.length} zips to ${relative(ROOT, OUT)}`);
}
