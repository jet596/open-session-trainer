"""Adds the Mac download to the site banner and README once the release has it, and bumps the app version."""
import re

D = 'https://github.com/jet596/open-session-trainer/releases/latest/download/'
changed = False

s = open('index.html', encoding='utf-8').read()
if 'Session-Trainer-Mac.dmg' not in s:
    a = 'Session-Trainer-Windows.exe">Windows</a> · '
    assert s.count(a) == 1
    s = s.replace(a, a + '<a href="' + D + 'Session-Trainer-Mac.dmg">Mac</a> · ')
    open('index.html', 'w', encoding='utf-8', newline='').write(s)
    changed = True

r = open('README.md', encoding='utf-8').read()
if 'Session-Trainer-Mac.dmg' not in r:
    row = ('| Mac | [Session-Trainer-Mac.dmg](' + D + 'Session-Trainer-Mac.dmg) | '
           'Drag to Applications, then **right-click → Open** the first time (not signed by Apple) |')
    r = re.sub(r'^\| Mac \|.*$', row, r, count=1, flags=re.M)
    open('README.md', 'w', encoding='utf-8', newline='').write(r)
    changed = True

if changed:
    w = open('sw.js', encoding='utf-8').read()
    w = re.sub(r"open-trainer-v(\d+)", lambda m: 'open-trainer-v%d' % (int(m.group(1)) + 1), w, count=1)
    open('sw.js', 'w', encoding='utf-8', newline='').write(w)
print('changed' if changed else 'already linked')
