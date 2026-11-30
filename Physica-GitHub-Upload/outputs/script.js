const events = [
  {id:'nobel',name:'The Nobel Nexus',kind:'offline',format:'Paper Presentation',symbol:'▤',venue:'LS Hall',time:'11:15 AM – 12:15 PM',short:'Build a clear, compelling case for a physics idea.',entry:'Individual · 1 participant per college, per shift',rules:['Topics must relate to the event theme and be presented in English.','Presentation time is limited to 5 minutes, followed by a 2-minute Q&A.','Bring the presentation on a pen drive or email it to loyolaphysica26@gmail.com before the event begins.','Submit in PowerPoint (.pptx) format only.','Judging considers subject knowledge, presentation skills and time management.','The judges’ decision is final.'],lead:'Jeno Essac J',phone:'97474 65458'},
  {id:'beyond',name:'Beyond the Ice',kind:'offline',format:'Lab Experiments',symbol:'⚗',venue:'See venue note below',time:'10:30 AM – 11:30 AM',short:'Put your understanding of physics and electronics to work.',entry:'Team · Up to 2 participants · 1 team per college, per shift',rules:['The event is based on experiments in electronics and consists of three rounds.','Complete all experiments within the allotted time.','Evaluation considers understanding of physics and electronics principles, plus time management.','The judges’ decision is final.'],lead:'Darunesh S',phone:'86672 75689',venueNote:'The schedule lists UG Lab I (JG 11); the event page lists PG Lab II (JG 11). Confirm the room with the event in-charge.'},
  {id:'cosmic',name:'The Cosmic Commercial',kind:'offline',format:'Adzap',symbol:'◖',venue:'LS Hall',time:'2:15 PM – 3:15 PM',short:'Turn a surprise topic into a quick, creative performance.',entry:'Team · Up to 6 members, including MC · 1 team per college, per shift',rules:['Topics are given on the spot.','Preparation time is 2 minutes; performance time is 5 minutes.','Props are not allowed. Costumes and appropriate attire are permitted.','Vulgarity or obscenity leads to immediate disqualification.','The judges’ decision is final and binding.'],lead:'Annline Refheya J.B',phone:'75502 40099'},
  {id:'glacier',name:'Glacier Nemesis',kind:'offline',format:'Shipwreck',symbol:'◉',venue:'LS Hall',time:'1:45 PM – 2:15 PM',short:'Make your case when the topic is revealed.',entry:'Individual · 1 participant per college, per shift',rules:['Topics are strictly based on Physics and announced on the spot.','Participants get one minute to prepare. Role exchanges are not allowed.','Vulgarity or obscenity leads to immediate disqualification.','Judges consider humour, presence of mind and content.','The judges’ decision is final.'],lead:'Gowtham R',phone:'97885 32002'},
  {id:'neutinovel',name:'Neutinovel',kind:'offline',format:'Creative Writing',symbol:'✎',venue:'Smart Room (JG 15)',time:'11:00 AM – 12:00 PM',short:'Write a fresh story, poem or letter inspired by the theme.',entry:'Individual · 1 participant per college, per shift',rules:['Choose poetry, prose, letters or short-form writing; first-person or third-person voice is welcome.','Non-poetry must be 400–500 words. Poetry must be 14–20 lines; haikus may be written in multiples to meet the limit.','Writing time is 45 minutes. Organisers provide writing materials.','All work must be original. AI-generated or pre-written work leads to disqualification.','The judges’ decision is final.'],lead:'Akilan A.R.',phone:'94458 69473'},
  {id:'frozen-focus',name:'Frozen in Focus',kind:'offline',format:'Photography',symbol:'◌',venue:'Venue not specified',time:'Not listed in timetable',short:'Capture an on-campus moment when the topic is announced.',entry:'Individual · 1 participant per college, per shift',rules:['This is an offline event and the topic is given on the spot.','Photographs must be taken within the college campus.','Do not use editing software or crop the images. Plagiarism is prohibited.','Mobile phones or DSLR cameras may be used.','Submit a JPEG to loyolaphysica26@gmail.com with a 100–150 word description and the phone or camera model used, including its date and time stamp.','The judges’ decision is final.'],lead:'Godwin A',phone:'73056 46190'},
  {id:'quiz',name:'Ghosts of Genius',kind:'offline',format:'Quiz',symbol:'?',venue:'LS Hall',time:'9:45 AM – 11:00 AM',short:'Qualify with your team, then take on the main rounds.',entry:'Team · Up to 3 participants · 1 team per college, per shift',rules:['A preliminary round selects six teams for the main rounds.','The main rounds consist of three rounds; details are announced at the venue.','Aggregate team scores determine final standings.','The judges’ decision is final.'],lead:'Kishore G',phone:'91766 67623'},
  {id:'potpourri',name:'Frozen Dessert',kind:'offline',format:'Potpourri',symbol:'✳',venue:'Ph.D. Hall (JG 14)',time:'11:00 AM – 11:45 AM',short:'A team challenge with round details revealed at the venue.',entry:'Team · 3 members · 1 team per college, per shift',rules:['The rulebook describes one preliminary qualification round followed by two main rounds; details are revealed at the venue.','The top six teams qualify for the main rounds.','The rulebook also says the top three teams are chosen by performance across five rounds, which conflicts with its earlier three-round description. Confirm the scoring format with the event in-charge.','The judges’ decision is final.'],lead:'Derek Nithin Salvador S',phone:'86106 47768'},
  {id:'prompt-cosmos',name:'Prompt the Cosmos',kind:'offline',format:'AI Poster Making',symbol:'✧',venue:'Smart Room (JG 15)',time:'10:30 AM – 11:00 AM',short:'Two rounds: create a poster, then reverse-engineer a reference.',entry:'Individual · 1 participant per college, per shift',rules:['Round 1: topic is announced on the spot. Use ChatGPT Free or Go tier only; other AI models lead to disqualification. Create a 2:3 or 3:4 poster in 15 minutes. Submit PNG or JPG plus the full ChatGPT conversation link, including editing instructions.','Round 1 judging considers originality, creativity, topic relevance, design and visual impact. The five highest-scoring participants qualify for Round 2; ties at the qualifying position also advance.','Round 2: all qualified participants are shown a reference poster at the same time. Study it, write a prompt and generate one poster in 15 minutes using ChatGPT Free or Go tier only. Submit both to the email announced at the venue.','Round 2 judging considers accuracy of the subject, theme and key visual elements; visual similarity; and prompt effectiveness. The generated poster carries 80% of the marks and the prompt 20%.','The judges’ decision is final.'],lead:'Sarang Anil',phone:'77369 17331'},
  {id:'polarity',name:'Polarity Shift',kind:'offline',format:'Block and Tackle',symbol:'⇄',venue:'Ph.D. Hall (JG 14)',time:'10:00 AM – 10:30 AM',short:'Argue both sides of a topic with clarity and evidence.',entry:'Individual · 1 participant per college, per shift',rules:['Judges provide the topics. Participants present arguments both for and against, using relevant facts, examples and illustrations; judges decide the order of presentation.','Preparation time and presentation time are set by the judges.','Use respectful language; personal attacks and offensive remarks are prohibited.','Judging considers relevance, argument quality and logic, contrasting perspectives and clarity. Misconduct may lead to disqualification.','The organisers may change the format or regulations. The judges’ decision is final and binding.'],lead:'Rijesh Karthik',phone:'87783 95591'},
  {id:'project-cher',name:'Project Cherenkov',kind:'offline',format:'Model Making',symbol:'⌘',venue:'UG Lab I (JG 11)',time:'10:30 AM – 11:30 AM',short:'Build a physics model and explain the idea behind it.',entry:'Team · 2 participants · 1 team per college, per shift',rules:['The model must be made by the participants and relate to Physics.','Explain its principle, working, applications and limitations.','Working, demonstrative and conceptual models are allowed; working models receive priority during evaluation.','Judging is based on relevance and clarity of the model and explanation.','The judges’ decision is final.'],lead:'Indhumathi',phone:'63858 35969'},
  {id:'cryocrack',name:'CryoCrack',kind:'offline',format:'Escape Room',symbol:'⌑',venue:'UG Lab II (JG 13)',time:'11:30 AM – 12:15 PM',short:'Solve physics challenges to unlock the station before time runs out.',entry:'Team · 3 members · 1 team per college, per shift',description:'A snowstorm cuts off communication at a South Pole neutrino observatory. A rare burst has been recorded, and the emergency access code is split across physics challenges. Solve puzzles, answer questions and complete experiments to unlock the station.',rules:['Complete every challenge within the allotted time.','Challenges cover Particle and Nuclear Physics, Electromagnetism, Optics and Special Relativity.','The event includes physics puzzles, conceptual questions, clues and practical experiments.','Teams collect clues from each completed challenge to unlock the final code.','Follow coordinator instructions. The judges’ decision is final and binding.'],lead:'Sam Masilamani',phone:'80728 30032'},
  {id:'frame',name:'Frame the Invisible',kind:'online',format:'E-Content Making',symbol:'▣',venue:'Online submission',time:'Due 2 December 2026',short:'Create an educational video about the science behind the theme.',entry:'1–2 participants per college, per entry, per shift',rules:['Create an educational video related to “Eyes on the Ice,” such as particle physics, neutrinos, IceCube or Cherenkov radiation.','Keep it informative, creative and scientifically accurate. Duration: 3–5 minutes. Use English and landscape orientation.','Animations, demonstrations, presentations, experiments and other creative approaches are welcome.','Submit an original MP4 to loyolaphysica26@gmail.com by 2 December 2026. Plagiarism or direct copying is prohibited.','The selected best entries will be screened before the valedictory ceremony, and the best videos will also be featured on the official website of Loyola College (Autonomous), Chennai, with creator acknowledgement.','The judges’ decision is final.'],lead:'Harshanth',phone:'86680 28831'},
  {id:'aurora',name:'60 Seconds to Aurora',kind:'online',format:'Reel Making',symbol:'◍',venue:'Online submission',time:'Due 2 December 2026',short:'Make a short, engaging science reel in portrait format.',entry:'1–2 participants per college, per entry, per shift',rules:['Create a reel based on “Eyes on the Ice,” with accurate science related to particle physics, neutrinos, IceCube or Cherenkov radiation.','Duration: 30–60 seconds. Portrait orientation, aspect ratio 9:16.','Animations, demonstrations, transitions, visual effects and other creative approaches are welcome.','Submit an original MP4 to loyolaphysica26@gmail.com by 2 December 2026. Plagiarism or direct copying is prohibited.','The selected best reels will be screened before the valedictory ceremony and may also be featured on the official website of Loyola College (Autonomous), Chennai, with creator acknowledgement.','The judges’ decision is final.'],lead:'Prabhakaran P.T',phone:'93844 34128'}
];

const registrationLinks = {
  nobel:'https://forms.gle/yiCHfodC6Y9crsyk6',
  quiz:'https://forms.gle/fkVuca35PsLZecWP9',
  beyond:'https://docs.google.com/forms/d/e/1FAIpQLSdkq5LNyvwliDkLdC7qKP9eIO65BXDa1hyrAobCzZsVhEZJTg/viewform',
  cosmic:'https://forms.gle/MDoE4B56oZaJRjjN7',
  glacier:'https://docs.google.com/forms/d/e/1FAIpQLSf9Yw3q5eL0ZTCW-M62QSe6Bs3rsvTkq_5hdGMO4gZP91n1zg/viewform?usp=dialog',
  potpourri:'https://docs.google.com/forms/d/e/1FAIpQLSc919IzOq1HJR-zSIU_vy-86v8XqIvMOQKI3j7vEs3cKzERRQ/viewform?usp=publish-editor',
  neutinovel:'https://docs.google.com/forms/d/e/1FAIpQLSe5Ieszqg1nh1poHDvp5Oy6ARDOQNGhlpXJKGO_gEZO5PuExQ/viewform?usp=dialog',
  'frozen-focus':'https://docs.google.com/forms/d/e/1FAIpQLSemK4COa_ETcMWmvrXxrnGyEuNk78AlT7qZCO7yjczZ35UIow/viewform?usp=header',
  'prompt-cosmos':'https://forms.gle/ffpm8JcQBCCnvy1C8',
  polarity:'https://docs.google.com/forms/d/e/1FAIpQLSc26plq2cvKf347AzDldWFNn4s4hvMrbXdp3IkCqXpDx2hSkA/viewform?usp=publish-editor',
  'project-cher':'https://docs.google.com/forms/d/e/1FAIpQLScWUdDEt49hB_wlEwS5Dz0VauDDkIUwfDcLEw5k_N60lFBuyg/viewform?usp=header',
  cryocrack:'https://docs.google.com/forms/d/e/1FAIpQLScXjdzVSTGq2-cNQ54K_OE-eB1OQzHed-jEYVu0k0FbTeaUJQ/viewform?usp=dialog',
  frame:'https://docs.google.com/forms/d/e/1FAIpQLSd63YwP891mSqmj1FCyvGqc9o1rZtMFoNRqcou7e5ctGeS4NQ/viewform?usp=sharing&ouid=117939098170820420587',
  aurora:'https://docs.google.com/forms/d/e/1FAIpQLScWUdDEt49hB_wlEwS5Dz0VauDDkIUwfDcLEw5k_N60lFBuyg/viewform?usp=header'
};

const schedule = [
  ['7:45 AM – 8:30 AM','Registration','LS Hall','▤','break'],
  ['8:30 AM – 9:30 AM','Inauguration','LS Hall','✳','break'],
  ['9:30 AM – 9:45 AM','Refreshments','LS Hall','☕','break'],
  ['9:45 AM – 11:00 AM','Ghosts of Genius · Quiz','LS Hall','?','event','quiz'],
  ['10:00 AM – 10:30 AM','Polarity Shift · Block and Tackle','Ph.D. Hall (JG 14)','⇄','event','polarity'],
  ['10:30 AM – 11:30 AM','Beyond the Ice · Lab Experiments','UG Lab I (JG 11)','⚗','event','beyond'],
  ['10:30 AM – 11:30 AM','Project Cherenkov · Model Making','UG Lab I (JG 11)','⌘','event','project-cher'],
  ['10:30 AM – 11:00 AM','Prompt the Cosmos · AI Poster Making','Smart Room (JG 15)','✧','event','prompt-cosmos'],
  ['11:00 AM – 11:45 AM','Frozen Dessert · Potpourri','Ph.D. Hall (JG 14)','✳','event','potpourri'],
  ['11:00 AM – 12:00 PM','Neutinovel · Creative Writing','Smart Room (JG 15)','✎','event','neutinovel'],
  ['11:15 AM – 12:15 PM','The Nobel Nexus · Paper Presentation','LS Hall','▤','event','nobel'],
  ['11:30 AM – 12:15 PM','CryoCrack · Escape Room','UG Lab II (JG 13)','⌑','event','cryocrack'],
  ['1:45 PM – 2:15 PM','Glacier Nemesis · Shipwreck','LS Hall','◉','event','glacier'],
  ['2:15 PM – 3:15 PM','The Cosmic Commercial · Adzap','LS Hall','◖','event','cosmic'],
  ['3:30 PM – 4:30 PM','Valedictory','LS Hall','✦','break']
];

const generalRules = [
  ['Who can take part?','The event is open to undergraduate and postgraduate students. All participants must present their college ID card and bonafide certificate at the main gate. Participants from other colleges must also carry a bonafide letter from their Head of Department or Principal permitting them to attend; entry may be denied if the required documents are missing.'],
  ['Registration and arrival','Register online through the Google Form before the deadline. Online registration closes at 6:00 PM on 3 December 2026. All participants should report to the registration desk by 8:00 AM on 4 December, regardless of event timing. On-the-spot registration is listed from 7:45 to 8:30 AM.'],
  ['Campus entry and materials','Only participants may enter campus; outsiders are not permitted. Gadgets and reference materials are prohibited during the event; using them leads to disqualification. Participants must join the respective WhatsApp groups mentioned in the Google Form.'],
  ['Conduct and decisions','Dress modestly; round-neck T-shirts and hoodies are not permitted. Vulgarity or obscenity leads to immediate disqualification. Attempts to influence judges can lead to disqualification. The judges’ decisions, including tie decisions, are final and binding.'],
  ['Event timing and grievances','If entering multiple events, check that their times do not conflict. Report event grievances to the respective event in-charge before results are announced.']
];

let collegeScores=[];
let leaderboardState='empty';
let leaderboardClient=null;
const localPreviewMode=['localhost','127.0.0.1'].includes(location.hostname);
const leaderboardConfig=window.PHYSICA_SUPABASE_CONFIG||{};

const eventGrid=document.querySelector('#event-grid');
const scheduleList=document.querySelector('#schedule-list');
const dialog=document.querySelector('#event-dialog');
const dialogContent=document.querySelector('#dialog-content');
let activeFilter='all';

function renderScoreboard(){
  const ranked=[...collegeScores].sort((a,b)=>b.points-a.points||a.college.localeCompare(b.college,undefined,{sensitivity:'base'}));
  const rankAt=index=>index===0?1:(ranked[index].points===ranked[index-1].points?rankAt(index-1):index+1);
  const podium=document.querySelector('#podium');
  const podiumOrder=[ranked[1],ranked[0],ranked[2]];
  const podiumIndexes=[1,0,2];
  const podiumClasses=['second','first','third'];
  const stateLabel=leaderboardState==='live'?'LIVE RESULTS':leaderboardState==='local'?'LOCAL RESULTS':leaderboardState==='unavailable'?'BOARD UNAVAILABLE':'AWAITING RESULTS';
  document.querySelector('#leaderboard-status-label').textContent=stateLabel;
  podium.innerHTML=podiumOrder.map((entry,index)=>{const rank=rankAt(podiumIndexes[index]);return entry?`<article class="podium-place ${podiumClasses[index]}"><span class="podium-rank">${String(rank).padStart(2,'0')}</span><span class="podium-star" aria-hidden="true">${rank===1?'✦':'✧'}</span><span class="podium-college">${escapeHtml(entry.college)}</span><strong>${entry.points}<small>PTS</small></strong><div class="podium-step">${rank}</div></article>`:''}).join('');
  document.querySelector('#scoreboard-rows').innerHTML=ranked.length?ranked.map((entry,index)=>`<tr><td><span class="rank-number">${String(rankAt(index)).padStart(2,'0')}</span></td><td class="college-name">${escapeHtml(entry.college)}</td><td class="points-cell">${entry.points}</td><td><span class="sample-status">${leaderboardState==='live'?'LIVE':leaderboardState==='local'?'LOCAL':'—'}</span></td></tr>`).join(''):`<tr><td colspan="4" class="scoreboard-empty">No leaderboard results have been posted yet.</td></tr>`;
}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
async function refreshLocalLeaderboard(){
  try{
    const response=await fetch('/api/leaderboard',{cache:'no-store'});
    if(!response.ok)return;
    const data=await response.json();
    collegeScores=(data.rows||[]).map(row=>({college:row.college,points:Number(row.points)}));
    leaderboardState=data.source==='local'?(collegeScores.length?'local':'empty'):'empty';
    renderScoreboard();
  }catch(error){leaderboardState='unavailable';renderScoreboard();console.warn('Could not load local leaderboard:',error.message)}
}
async function refreshLeaderboard(){
  if(!leaderboardClient)return;
  const {data,error}=await leaderboardClient.from('leaderboard_scores').select('college,points').order('points',{ascending:false}).order('college',{ascending:true});
  if(error){leaderboardState='unavailable';renderScoreboard();console.warn('Could not load shared leaderboard:',error.message);return}
  collegeScores=(data||[]).map(row=>({college:row.college,points:Number(row.points)}));
  leaderboardState=collegeScores.length?'live':'empty';
  renderScoreboard();
}
function connectLeaderboard(){
  if(localPreviewMode){refreshLocalLeaderboard();window.setInterval(refreshLocalLeaderboard,30000);window.addEventListener('focus',refreshLocalLeaderboard);return}
  if(!leaderboardConfig.url||!leaderboardConfig.publishableKey||!window.supabase?.createClient){leaderboardState='unavailable';renderScoreboard();return}
  leaderboardClient=window.supabase.createClient(leaderboardConfig.url,leaderboardConfig.publishableKey);
  refreshLeaderboard();
  window.setInterval(refreshLeaderboard,30000);
  window.addEventListener('focus',refreshLeaderboard);
}

function renderSchedule(){
  scheduleList.innerHTML=schedule.map(([time,label,venue,symbol,type,id])=>`<a class="schedule-row ${type==='break'?'is-break':''}" ${id?`href="#${id}" data-event="${id}"`:''} ${!id?'aria-disabled="true"':''}><span class="schedule-icon" aria-hidden="true">${symbol}</span><span class="schedule-content"><span class="schedule-label"><span class="schedule-event-title">${label}</span><small class="schedule-type">${type==='event'?'EVENT':'FESTIVAL PROGRAMME'}</small></span><span class="schedule-time">${time}</span><span class="schedule-venue">${venue}</span></span></a>`).join('');
  scheduleList.querySelectorAll('[data-event]').forEach(row=>row.addEventListener('click',e=>{e.preventDefault();openEvent(row.dataset.event)}));
}
function cardTemplate(e,i){return `<article class="event-card" id="event-${e.id}" data-kind="${e.kind}"><div class="event-card-top"><span class="event-num">${String(i+1).padStart(2,'0')} / 14</span><span class="tag ${e.kind==='online'?'tag-blue':''}">${e.kind==='online'?'ONLINE':'ON CAMPUS'}</span></div><span class="event-symbol" aria-hidden="true">${e.symbol}</span><h3>${e.name}</h3><p>${e.format} · ${e.short}</p><div class="event-meta"><span>${e.entry.split(' · ')[0].toUpperCase()}</span><span>${e.time}</span></div><div class="card-actions"><a class="card-details" href="#event-${e.id}" data-event-details="${e.id}">VIEW RULES &amp; DETAILS <span aria-hidden="true">↗</span></a><a class="card-register" href="${registrationLinks[e.id]}" target="_blank" rel="noopener noreferrer">REGISTER <span aria-hidden="true">↗</span></a></div></article>`}
function renderEvents(){
  const query=document.querySelector('#event-search').value.trim().toLowerCase();
  const found=events.filter(e=>(activeFilter==='all'||e.kind===activeFilter)&&(!query||`${e.name} ${e.format} ${e.venue} ${e.short}`.toLowerCase().includes(query)));
  eventGrid.innerHTML=found.length?found.map(e=>cardTemplate(e,events.indexOf(e))).join(''):'<div class="no-results">No events match that search. Try another title or format.</div>';
  eventGrid.querySelectorAll('[data-event-details]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();openEvent(link.dataset.eventDetails)}));
}
function openEvent(id){
  const e=events.find(item=>item.id===id);if(!e)return;
  const detail=(e.description?`<h4>THE SCENARIO</h4><p>${e.description}</p>`:'')+(e.venueNote?`<div class="dialog-contact"><b>VENUE NOTE</b><br>${e.venueNote}</div>`:'');
  const duplicateQrNote=['project-cher','aurora'].includes(e.id)?'<p class="qr-note">Note: this QR link is the same one shown for the other event. Please confirm it with the organiser.</p>':'';
  const registerBlock=registrationLinks[e.id]?`<div class="dialog-register"><a class="button button-bright" href="${registrationLinks[e.id]}" target="_blank" rel="noopener noreferrer">Open registration form <span>↗</span></a><small>Registration link decoded from the PDF QR code</small>${duplicateQrNote}</div>`:'';
  dialogContent.innerHTML=`<span class="dialog-kicker">${e.kind==='online'?'ONLINE EVENT':'ON-CAMPUS EVENT'} · ${e.format.toUpperCase()}</span><h2 class="dialog-title" id="dialog-title">${e.name}</h2><p class="dialog-subtitle">${e.entry}</p><div class="dialog-body">${detail}<h4>EVENT DETAILS</h4><ul>${e.rules.map(rule=>`<li>${rule}</li>`).join('')}</ul>${registerBlock}<div class="dialog-contact"><b>EVENT IN-CHARGE</b><br>${e.lead}${e.phone?` · <a href="tel:+91${e.phone.replace(/\s/g,'')}">${e.phone}</a>`:''}<br>${e.venue==='Online submission'?'Submission details are listed above.':`Venue: ${e.venue}`}</div></div>`;
  dialog.showModal();
}
function renderGeneralRules(){document.querySelector('#rule-list').innerHTML=generalRules.map(([q,a],i)=>`<div class="rule-item"><button class="rule-question" aria-expanded="${i===0}" aria-controls="rule-answer-${i}">${q}<span aria-hidden="true">${i===0?'−':'+'}</span></button><div class="rule-answer ${i===0?'open':''}" id="rule-answer-${i}">${a}</div></div>`).join('');document.querySelectorAll('.rule-question').forEach(btn=>btn.addEventListener('click',()=>{const opened=btn.getAttribute('aria-expanded')==='true';btn.setAttribute('aria-expanded',String(!opened));btn.nextElementSibling.classList.toggle('open',!opened);btn.querySelector('span').textContent=opened?'+':'−'}))}
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelector('.filter.active').classList.remove('active');btn.classList.add('active');activeFilter=btn.dataset.filter;renderEvents()}));
document.querySelector('#event-search').addEventListener('input',renderEvents);
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
const menuToggle=document.querySelector('.menu-toggle');
menuToggle.addEventListener('click',()=>{const nav=document.querySelector('.nav');const open=nav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
document.querySelectorAll('.nav a').forEach(link=>link.addEventListener('click',()=>{document.querySelector('.nav').classList.remove('open');menuToggle.setAttribute('aria-expanded','false')}));
renderSchedule();renderEvents();renderGeneralRules();renderScoreboard();connectLeaderboard();

if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){
  const revealItems=document.querySelectorAll('.section-heading,.theme-panel,.schedule-row,.event-card,.update-item,.rules-layout,.people-card,.office-roster-list>div');
  revealItems.forEach(item=>item.classList.add('reveal-on-scroll'));
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}}),{threshold:.08,rootMargin:'0px 0px -24px 0px'});
  revealItems.forEach(item=>revealObserver.observe(item));
}
