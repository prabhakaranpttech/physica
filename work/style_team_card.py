from pathlib import Path

path = Path("outputs/index.html")
html = path.read_text(encoding="utf-8")
old = '<article class="people-card people-organizer"><span class="people-index">LOYOLA PHYSICS ASSOCIATION</span><div class="office-roster">'
new = '<article class="people-card people-organizer horizontal-team-card"><div class="association-intro"><span class="people-index">LOYOLA PHYSICS ASSOCIATION</span><span class="organizer-mark" aria-hidden="true">✳</span><h3>Office Bearers</h3><p>Department of Physics · Shift I<br>Loyola College, Chennai</p></div><div class="office-roster">'
if old not in html:
    raise ValueError("LPA section anchor not found")
path.write_text(html.replace(old, new, 1), encoding="utf-8")
