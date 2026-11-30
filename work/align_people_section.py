from pathlib import Path

path = Path("outputs/index.html")
html = path.read_text(encoding="utf-8")
heading = '<div class="people-heading"><span class="eyebrow">THE PEOPLE BEHIND THE FESTIVAL</span><h2>Guided by purpose.<br><em>Powered by curiosity.</em></h2></div>'
assert heading in html
html = html.replace(heading, "", 1)
html = html.replace('01 · PATRONS', 'PATRONS', 1)
html = html.replace('02 · UNDER THE GUIDANCE OF', 'UNDER THE GUIDANCE OF', 1)
old = '<article class="people-card people-organizer"><span class="people-index">03 · ORGANIZED BY</span><span class="organizer-mark" aria-hidden="true">✳</span><h3>Loyola Physics<br>Students’ Association</h3><p>Department of Physics · Shift I<br>Loyola College, Chennai</p><span class="organizer-note">PHYSICA ’26 · EYES ON THE ICE</span><div class="office-roster"><span class="office-roster-label">OFFICE BEARERS</span>'
new = '<article class="people-card people-organizer"><span class="people-index">LOYOLA PHYSICS ASSOCIATION</span><div class="office-roster">'
assert old in html
html = html.replace(old, new, 1)
path.write_text(html, encoding="utf-8")
