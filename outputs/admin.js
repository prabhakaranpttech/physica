const statusMessage=document.querySelector('#admin-status');
const loginForm=document.querySelector('#login-form');
const dashboard=document.querySelector('#admin-dashboard');
const scoreList=document.querySelector('#admin-score-list');
const saveStatus=document.querySelector('#save-status');
const localAdminMode=['localhost','127.0.0.1'].includes(location.hostname);

function setStatus(message){statusMessage.textContent=message}
function showLogin(message){loginForm.hidden=false;dashboard.hidden=true;if(message)setStatus(message)}
async function request(path,options={}){
  const response=await fetch(path,{credentials:'same-origin',cache:'no-store',...options,headers:{'Content-Type':'application/json',...(options.headers||{})}});
  const data=response.status===204?null:await response.json().catch(()=>({}));
  return {response,data};
}
function addScoreRow(college='',points=0){
  if(scoreList.querySelectorAll('.admin-score-row').length>=100){saveStatus.textContent='The leaderboard supports up to 100 colleges.';return}
  const row=document.createElement('div');
  row.className='admin-score-row';
  row.innerHTML='<label>College name<input class="score-college-input" type="text" maxlength="100" required></label><label>Points<input class="score-points-input" type="number" min="0" max="10000000" step="1" required></label><button class="remove-score" type="button" aria-label="Remove college">×</button>';
  row.querySelector('.score-college-input').value=college;
  row.querySelector('.score-points-input').value=String(points);
  scoreList.append(row);
}
function renderScores(rows){
  scoreList.replaceChildren();
  rows.forEach(row=>addScoreRow(row.college,Number(row.points)));
  if(!rows.length)scoreList.innerHTML='<p class="admin-empty">No colleges yet. Add the first leaderboard entry.</p>';
}
async function loadScores(){
  saveStatus.textContent=localAdminMode?'Loading scores from this computer…':'Loading shared scores…';
  try{
    const {response,data}=await request('/api/leaderboard');
    if(!response.ok)throw new Error(data.message||'Could not load scores.');
    renderScores(data.rows||[]);
    saveStatus.textContent=data.rows?.length?'Scores loaded.':'Add the first college to start the board.';
    return true;
  }catch(error){saveStatus.textContent=error.message||'Could not load scores.';return false}
}
async function checkSession(){
  try{
    const {response,data}=await request('/api/admin-auth');
    if(!response.ok||!data.authenticated)return showLogin('Sign in with the admin username and password.');
    loginForm.hidden=true;
    dashboard.hidden=false;
    document.querySelector('#signed-in-email').textContent=data.username;
    if(localAdminMode){
      document.querySelector('.admin-heading .eyebrow').textContent='LOCAL EDITOR · THIS COMPUTER';
      document.querySelector('.admin-heading p').textContent='Signed-in changes are saved on this computer only.';
      dashboard.querySelector('.admin-list-heading p').textContent='These changes stay on this computer and do not update the hosted website.';
    }
    setStatus('Admin access confirmed.');
    await loadScores();
  }catch(error){showLogin('Could not reach the admin service. Refresh and try again.')}
}

loginForm.addEventListener('submit',async event=>{
  event.preventDefault();
  const button=document.querySelector('#login-button');
  button.disabled=true;
  setStatus('Signing in…');
  try{
    const {response,data}=await request('/api/admin-auth',{method:'POST',body:JSON.stringify({username:document.querySelector('#admin-username-input').value.trim(),password:document.querySelector('#admin-password-input').value})});
    if(!response.ok)throw new Error(data.message||'Sign-in failed. Check your details and try again.');
    document.querySelector('#admin-password-input').value='';
    await checkSession();
  }catch(error){setStatus(error.message||'Could not sign in. Try again.')}
  button.disabled=false;
});

document.querySelector('#add-score').addEventListener('click',()=>{
  if(scoreList.querySelectorAll('.admin-score-row').length>=100)return saveStatus.textContent='The leaderboard supports up to 100 colleges.';
  scoreList.querySelector('.admin-empty')?.remove();
  addScoreRow('',0);
  scoreList.lastElementChild?.querySelector('.score-college-input')?.focus();
  saveStatus.textContent='Unsaved changes.';
});
scoreList.addEventListener('click',event=>{
  const removeButton=event.target.closest('.remove-score');
  if(!removeButton)return;
  removeButton.closest('.admin-score-row').remove();
  if(!scoreList.querySelector('.admin-score-row'))scoreList.innerHTML='<p class="admin-empty">No colleges yet. Add the first leaderboard entry.</p>';
  saveStatus.textContent='Unsaved changes.';
});
scoreList.addEventListener('input',event=>{if(event.target.matches('input'))saveStatus.textContent='Unsaved changes.'});
document.querySelector('#save-scores').addEventListener('click',async()=>{
  const rows=[...scoreList.querySelectorAll('.admin-score-row')].map(row=>({college:row.querySelector('.score-college-input').value.trim(),rawPoints:row.querySelector('.score-points-input').value.trim()})).map(row=>({...row,points:row.rawPoints===''?NaN:Number(row.rawPoints)}));
  if(rows.length>100)return saveStatus.textContent='The leaderboard supports up to 100 colleges.';
  if(rows.some(row=>!row.college||!Number.isSafeInteger(row.points)||row.points<0||row.points>10000000))return saveStatus.textContent='Enter a college name and a whole point total from 0 to 10,000,000 for every row.';
  if(new Set(rows.map(row=>row.college.toLocaleLowerCase())).size!==rows.length)return saveStatus.textContent='Each college name must be unique.';
  if(!rows.length&&!window.confirm('This will clear all scores from the public leaderboard. Continue?'))return;
  const button=document.querySelector('#save-scores');
  button.disabled=true;
  saveStatus.textContent=localAdminMode?'Saving on this computer…':'Saving shared leaderboard…';
  try{
    const {response,data}=await request('/api/leaderboard',{method:'POST',body:JSON.stringify({rows:rows.map(({college,points})=>({college,points}))})});
    if(!response.ok)throw new Error(data.message||'Could not save the leaderboard.');
    if(!await loadScores())throw new Error('Scores were saved, but the refreshed list could not be loaded. Refresh this page to confirm.');
    saveStatus.textContent=localAdminMode?'Leaderboard saved on this computer.':'Leaderboard saved and shared with the website.';
  }catch(error){saveStatus.textContent=error.message||'Could not save the leaderboard.'}
  button.disabled=false;
});
document.querySelector('#signout-button').addEventListener('click',async()=>{
  try{await request('/api/admin-auth',{method:'DELETE'});showLogin('You are signed out.');}
  catch(error){showLogin('Could not sign out. Try again.')}
});

checkSession();
