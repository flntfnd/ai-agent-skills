#!/usr/bin/env python3
"""Refreshes the Version snapshot table in rust-conventions' crate-selection.md.

  sync_snapshot.py            rewrite crate versions from Cargo.lock (no network)
  sync_snapshot.py --online   also take Rust stable from the release channel, and move crates
                              the lockfile doesn't hold to their newest release on the same line

Crates in Cargo.lock get the locked version, which every gate in run.sh has passed. A crate
outside the lockfile only moves within its major.minor line; a newer minor or major is printed
for a person to read the release notes. Notes columns are never touched, so security floors
("has to be at or past ...") stay as written.
"""
import datetime, json, os, re, sys, tomllib, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
DOC = os.path.join(HERE, '..', '..', 'skills', 'claude', 'rust-conventions', 'reference', 'crate-selection.md')
LOCK = os.path.join(HERE, 'Cargo.lock')
AGENT = 'skills-snapshot-sync (+https://github.com/flntfnd/ai-agent-skills)'
ONLINE = '--online' in sys.argv

def parse(v):
    return tuple(int(x) for x in v.split('.')) if re.fullmatch(r'\d+(\.\d+)*', v) else None

def line(v):
    return v.split('.')[:2]

def fetch(url):
    req = urllib.request.Request(url, headers={'User-Agent': AGENT})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()

locked = {}
for pkg in tomllib.load(open(LOCK, 'rb')).get('package', []):
    v = pkg['version']
    if parse(v) and (pkg['name'] not in locked or parse(v) > parse(locked[pkg['name']])):
        locked[pkg['name']] = v

def published(crate):
    data = json.loads(fetch(f'https://crates.io/api/v1/crates/{crate}/versions'))
    return [v['num'] for v in data['versions'] if not v['yanked'] and parse(v['num'])]

doc = open(DOC, encoding='utf-8').read()
changes, review = [], []

def row(m):
    names, versions, rest = m.group(1), m.group(2), m.group(3)
    crates = re.findall(r'`([a-z0-9_-]+)`', names)
    vs = [v.strip() for v in versions.split('/')]
    if not crates or not all(parse(v) for v in vs):
        return m.group(0)
    pairs = list(zip(crates, vs)) if len(vs) == len(crates) else [(crates[0], vs[0])]
    out = []
    for crate, old in pairs:
        new = old
        # An older locked copy is a transitive dependency, not the crate the skill recommends.
        if crate in locked and (line(locked[crate]) == line(old) or parse(locked[crate]) > parse(old)):
            new = locked[crate]
        elif ONLINE:
            try:
                nums = published(crate)
            except OSError as e:
                review.append(f'{crate}: crates.io lookup failed ({e})')
                nums = []
            same = [n for n in nums if line(n) == line(old)]
            if same:
                new = max(same, key=parse)
            newest = max(nums, key=parse) if nums else None
            if newest and line(newest) != line(old) and parse(newest) > parse(old):
                review.append(f'{crate}: {old} -> {newest} is a new minor or major. Read the release notes, then update the row by hand.')
        if new != old:
            changes.append(f'{crate} {old} -> {new}')
        out.append(new)
    return f'| {names} | {" / ".join(out)} |{rest}'

doc = re.sub(r'^\| ((?:`[^|]+`(?:\s*(?:/|,)\s*)?)+) \| ([\d./ ]+?) \|(.*)$', row, doc, flags=re.M)

if ONLINE:
    channel = tomllib.loads(fetch('https://static.rust-lang.org/dist/channel-rust-stable.toml').decode())
    stable = channel['pkg']['rust']['version'].split(' ')[0]
    m = re.search(r'^\| Rust stable \| (\d+\.\d+\.\d+) \|', doc, flags=re.M)
    if m and parse(stable) > parse(m.group(1)):
        changes.append(f'Rust stable {m.group(1)} -> {stable}')
        doc = doc.replace(m.group(0), f'| Rust stable | {stable} |')

if changes:
    today = datetime.date.today().isoformat()
    doc = re.sub(r'(## Version snapshot\n\nAs of )\d{4}-\d{2}-\d{2}', rf'\g<1>{today}', doc)
    open(DOC, 'w', encoding='utf-8').write(doc)
for c in changes:
    print(f'updated  {c}')
for r in review:
    print(f'review   {r}')
if not changes and not review:
    print('snapshot already current')
