from pathlib import Path

page = Path("outputs/index.html")
text = page.read_text(encoding="utf-8")
panel_start = text.index('<div class="office-bearers">')
panel_end = text.index("</div></section>", panel_start)
text = text[:panel_start] + text[panel_end + len("</div>"):]

marker = '<span class="organizer-note">PHYSICA ’26 · EYES ON THE ICE</span>'
roster = '''<div class="office-roster"><span class="office-roster-label">OFFICE BEARERS</span><div class="office-roster-list"><div><small>DEPARTMENT SECRETARY</small><span>Gowri Shankar S</span></div><div><small>EXECUTIVE SECRETARY</small><span>Andre Sneha Marie Anella</span></div><div><small>CULTURAL SECRETARY</small><span>Rayon Angelo G</span></div><div><small>SPORTS SECRETARY</small><span>Hemanth S</span></div><div><small>FINANCE SECRETARY</small><span>Santhosh L</span></div><div><small>JOINT SECRETARY</small><span>Saravana Kumar</span></div><div><small>EVENT SECRETARY</small><span>Prabhakaran P T</span></div><div><small>CLASS REPRESENTATIVE</small><span>Manish Kumaran J</span></div><div><small>CLASS REPRESENTATIVE</small><span>Lionel Shane Samuel M</span></div><div><small>CLASS REPRESENTATIVE</small><span>Gowtham R</span></div><div><small>CLASS REPRESENTATIVE</small><span>Berjin Geo C</span></div><div><small>CLASS REPRESENTATIVE</small><span>Andrew T</span></div><div><small>SPORTS CAPTAIN</small><span>Renith Diana A</span></div><div><small>SPORTS CAPTAIN</small><span>Naveen S</span></div></div></div>'''
if marker not in text:
    raise ValueError("Organizer card anchor not found")
text = text.replace(marker, marker + roster, 1)
page.write_text(text, encoding="utf-8")
