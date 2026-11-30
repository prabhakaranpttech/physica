from pathlib import Path
p=Path('outputs/script.js')
s=p.read_text(encoding='utf-8')
changes={
'email it to physica26.pp@gmail.com before the event begins.':'email it to loyolaphysica26@gmail.com before the event begins.',
"entry:'Team · Up to 6 members, including MC'":"entry:'Team · Up to 6 members, including MC · 1 team per college, per shift'",
'the phone or camera model.':'the phone or camera model used, including its date and time stamp.',
'Submit an original MP4 to physica26.ec@gmail.com by 2 December 2026. Plagiarism or direct copying is prohibited.':'Submit an original MP4 to loyolaphysica26@gmail.com by 2 December 2026. Plagiarism or direct copying is prohibited.',
'Selected entries may be screened at the valedictory and featured on Loyola College’s official website with creator acknowledgement.':'The selected best entries will be screened before the valedictory ceremony, and the best videos will also be featured on the official website of Loyola College (Autonomous), Chennai, with creator acknowledgement.',
'Submit an original MP4 to physica26.rm@gmail.com by 2 December 2026. Plagiarism or direct copying is prohibited.':'Submit an original MP4 to loyolaphysica26@gmail.com by 2 December 2026. Plagiarism or direct copying is prohibited.',
'Selected reels may be screened at the valedictory and may be featured on Loyola College’s official website with creator acknowledgement.':'The selected best reels will be screened before the valedictory ceremony and may also be featured on the official website of Loyola College (Autonomous), Chennai, with creator acknowledgement.',
"Participants from other colleges should bring their college ID and a bonafide letter from their Head of Department or Principal permitting attendance. Loyola students should carry their college ID and bonafide certificate for entry.":"All participants must present their college ID card and bonafide certificate at the main gate. Participants from other colleges must also carry a bonafide letter from their Head of Department or Principal permitting them to attend; entry may be denied if the required documents are missing.",
'Gadgets and reference materials are prohibited during events and may lead to disqualification.':'Gadgets and reference materials are prohibited during the event; using them leads to disqualification.'
}
for old,new in changes.items():
 count=s.count(old)
 if count!=1: raise SystemExit(f'Expected one occurrence, found {count}: {old}')
 s=s.replace(old,new)
p.write_text(s,encoding='utf-8')
print('Updated',len(changes),'rulebook details in outputs/script.js')
