// Edit this list to maintain the public command directory.
const commands = [
  { name: '!profile', category: 'Community', description: 'Display your community profile, level, rank, XP and stats on stream. Use !profile @username to view another viewer.', usage: '!profile' },
  { name: '!achievements', category: 'Community', description: 'Display your achievement collection and progress on stream. Use !achievements @username to view another viewer.', usage: '!achievements' },
  { name: '!clip', category: 'Chat Commands', description: 'Create a Twitch clip of the last 30s of the current stream.' },
  { name: '!bite', category: 'Chat Commands', description: 'Bite a fellow chatter. A fun way to interact with the community.' },
  { name: '!dihh', category: 'Chat Commands', description: 'Show off how big (or small) your dihh is to the chat.' },
  { name: '!puhh', category: 'Chat Commands', description: 'Show the chat what your puhh is looking like.' },
  { name: '!rizz', category: 'Chat Commands', description: 'Check how much rizz you have.' },
  { name: '!slap', category: 'Chat Commands', description: 'Take a chance to slap another chatter.' },
  { name: '!spit', category: 'Chat Commands', description: 'Take a chance to spit on another chatter.' },
  { name: '!tetas', category: 'Chat Commands', description: 'Show the chat your tetas.' },
  { name: '!goon', category: 'Chat Commands', description: 'Goon in chat, MendooBot will keep count.' },
  { name: '!followage', category: 'Chat Commands', description: 'Check how long you have been following AyeMendoo.' },
  { name: '!watchtime', category: 'Chat Commands', description: 'Check how long you have been watching the streams.' },
  { name: '!watchstreak', category: 'Chat Commands', description: 'Check your current twitch watch streak.' },
  { name: '!sr', category: 'Chat Commands', description: 'Request a song to be queued during the stream (asuming the music isn\'t playing).' },
  { name: '!merch', category: 'Chat Commands', description: 'Check out the MNDZ website for the latest merch.' },
  { name: '!dono', category: 'Chat Commands', description: 'While never expected but always appreciated, this takes you to the donation page for AyeMendoo.' },
  { name: '!discord', category: 'Chat Commands', description: 'Join the official MendooMobb Discord server to stay tuned to any news or just come hang out.' },
  { name: '!lurk', category: 'Chat Commands', description: 'Lets AyeMendoo know you are lurking in the chat.' },
  { name: '!vanish', category: 'Chat Commands', description: 'Times you out for 1s to delete anything sus you might\'ve said.' },
  { name: '!socials', category: 'Chat Commands', description: 'Provides a link to all of Mendo\'s socials.' },
  { name: '!commands', category: 'Chat Commands', description: 'Provides a link to all of Mendo\'s commands.' },
  { name: '!knock', category: 'Sound Commands', description: 'Plays a knock sound to get Mendo\s attention.' },
  { name: '!sybau', category: 'Sound Commands', description: 'Plays a sound for mendo to shut his bitch ass up.' },
  { name: '!sdiybt', category: 'Sound Commands', description: 'Plays a a sound for mendo to start digging in his butt.' },
  { name: '!gamble', category: 'Casino', description: 'Place a wager and hope for a lucky outcome.', usage: '!gamble 100' },
  { name: '!blackjack', category: 'Casino', description: 'Place a wager for a chance to win at blackjack, it is only one hand though.', usage: '!blackjack 100' },
  { name: '!highlow', category: 'Casino', description: 'Place a wager and choose whether the outcome will be high or low.', usage: '!highlow 100 high' },
  { name: '!roulette', category: 'Casino', description: 'Place a wager on red, black or green for a chance to win.', usage: '!roulette 100 (red/black/green)' },
  { name: '!flip', category: 'Casino', description: 'Flip a coin for a 50/50 chance to win.', usage: '!flip 100' },
  { name: '!dice', category: 'Casino', description: 'Roll the dice for a chance to win.', usage: '!dice 100' },
  { name: '!work', category: 'Economy', description: 'Work to earn MendoCoins. The work system has a two-minute cooldown.' },
  { name: '!daily', category: 'Economy', description: 'Claim your daily reward. Build your daily streak to earn more MendoCoins. Successful claims also award 25 community XP.' },
  { name: '!loan', category: 'Economy', description: 'Request a loan from the bank. Interest will be applied to your balance.', usage: '!loan 1000' },
  { name: '!loans', category: 'Economy', description: 'Check all current loans from all chatters.' },
  { name: '!debt', category: 'Economy', description: 'Check your current debt from the bank.' },
  { name: '!payloan', category: 'Economy', description: 'Pay off all or a portion of your loan.', usage: '!payloan 500 or !payloan all' },
  { name: '!stocks', category: 'Economy', description: 'Check the current stock market and see what stocks are available to buy or sell.' },
  { name: '!buystock', category: 'Economy', description: 'Buy a stock from the stock market.', usage: '!buystock (stock name) (# of shares)' },
  { name: '!sellstock', category: 'Economy', description: 'Sell a stock from your portfolio.', usage: '!sellstock (stock name) (# of shares)' },
  { name: '!portfolio', category: 'Economy', description: 'View your stock portfolio.' },
  { name: '!marketnews', category: 'Economy', description: 'View the latest news about the stock market.' },
  { name: '!rroulette', category: 'Chat Games', description: 'Play a round of Russian roulette alone, with others or 1v1.' },
  { name: '!bounty', category: 'Chat Games', description: 'Place a bounty on another chatter. Costs a minimum of 75k MendoCoins.', usage: '!bounty @user 75000' },
  { name: '!kill', category: 'Chat Games', description: 'Allows you to kill a chatter with a bounty and collect reward, so long as you have a weapon.', usage: '!kill @user' },
  { name: '!bounties', category: 'Chat Games', description: 'View all active bounties in chat.' },
  { name: '!killlist', category: 'Chat Games', description: 'View top killers in chat.' },
  { name: '!duel', category: 'Chat Games', description: 'Challenge another player for MendoCoins, if challenged, accept or deny request with !accept/!deny.', usage: '!duel @user 1000' },

];
const filters = document.getElementById('filters');
const list = document.getElementById('commandList');
const search = document.getElementById('commandSearch');
const categories = ['All', ...new Set(commands.map(c => c.category))];
let category = 'All';
document.getElementById('total').textContent = `${commands.length} commands`;
for (const name of categories) {
  const button = document.createElement('button');
  button.type = 'button'; button.className = 'filter'; button.textContent = name;
  button.addEventListener('click', () => { category = name; render(); });
  filters.append(button);
}
async function copy(text) {
  if (navigator.clipboard && window.isSecureContext) { try { await navigator.clipboard.writeText(text); return; } catch {} }
  const field = document.createElement('textarea'); field.value = text; field.style.position = 'fixed'; field.style.opacity = '0'; document.body.append(field); field.select();
  try { if (!document.execCommand('copy')) throw new Error('Copy failed'); } finally { field.remove(); }
}
function render() {
  for (const b of filters.children) { const active = b.textContent === category; b.classList.toggle('active', active); b.setAttribute('aria-pressed', String(active)); }
  const term = search.value.toLowerCase().trim();
  const matched = commands.filter(c => (category === 'All' || c.category === category) && [c.name,c.category,c.description,c.usage].some(x => String(x ?? '').toLowerCase().includes(term)));
  document.getElementById('count').textContent = `${matched.length} of ${commands.length} commands`;
  list.replaceChildren();
  if (!matched.length) { const p = document.createElement('p'); p.className = 'empty'; p.textContent = 'No matching commands found. Try another search or category.'; list.append(p); return; }
  for (const c of matched) {
    const card = document.createElement('article'); card.className = 'command-card';
    const head = document.createElement('div'); head.className = 'card-head';
    const title = document.createElement('h3'); title.textContent = c.name;
    const tag = document.createElement('span'); tag.className = 'command-tag'; tag.textContent = c.category;
    head.append(title,tag);
    const desc = document.createElement('p'); desc.textContent = c.description;
    const row = document.createElement('div'); row.className = 'command-copy-row';
    const text = c.usage || c.name;
    const code = document.createElement('code'); code.textContent = text;
    const button = document.createElement('button'); button.type = 'button'; button.className = 'command-copy-btn'; button.textContent = 'Copy'; button.setAttribute('aria-label', `Copy ${c.name}`);
    button.addEventListener('click', async () => { try { await copy(text); button.textContent = 'Copied!'; } catch { button.textContent = 'Failed'; } setTimeout(() => button.textContent = 'Copy', 1800); });
    row.append(code,button); card.append(head,desc,row); list.append(card);
  }
}
search.addEventListener('input',render); render();

// Public, read-only Supabase connection. Never put a secret key here.
(() => {
const base = 'https://ajzowzfiqaaiizlujgth.supabase.co/rest/v1/players';
const key = 'sb_publishable_UnFnlV0qSdQiJkqvyW7YHA_h84AFWa4';
const $ = id => document.getElementById(id);
const el = (tag, text, cls) => { const n=document.createElement(tag); if(text!=null)n.textContent=text; if(cls)n.className=cls; return n; };
const fmt = n => Number(n||0).toLocaleString('en-US');
const tools=$('communityTools'), content=$('communityContent'), status=$('communityStatus');
let version=0, timer;
async function query(params) {
 const r=await fetch(base+'?'+new URLSearchParams(params),{headers:{apikey:key}});
 if(!r.ok) throw Error('Database request failed ('+r.status+')');
 return r.json();
}
function avatar(p) {
 const a=el('div',null,'player-avatar'); a.textContent=(p.display_name||p.username||'?')[0].toUpperCase();
 try { const u=new URL(p.avatar_url); if(u.protocol==='https:'){const i=el('img');i.src=u.href;i.alt='';i.loading='lazy';i.onerror=()=>i.remove();a.append(i);} }catch{}
 return a;
}
function link(p, page='players') { const a=el('a',p.display_name||p.username,'player-link');a.href='#'+page+'/'+encodeURIComponent(p.username);return a; }
function achievements(p) {
 let arr=p.achievements; if(typeof arr==='string'){try{arr=JSON.parse(arr)}catch{arr=[]}}
 const grid=el('div',null,'achievement-grid');
 for(const a of Array.isArray(arr)?arr:[]){
 const c=el('article',null,'command-card');c.append(el('div',a.unlocked?'UNLOCKED':'LOCKED','eyebrow'),el('h3',a.name),el('p',a.description));
 const bar=el('progress');bar.max=100;bar.value=Math.max(0,Math.min(100,Number(a.progress)||0));c.append(bar,el('small',a.available===false&&!a.unlocked?'Not yet tracked':`${fmt(a.current)} / ${fmt(a.required)} ${a.unit}`));grid.append(c);
 }return grid;
}
function profile(p, page){
 const c=el('article',null,'profile-panel'), head=el('div',null,'player-head');
 const names=el('div');names.append(el('h2',p.display_name||p.username),el('div',p.rank+' · Level '+p.level,'eyebrow'));head.append(avatar(p),names);c.append(head);
 const xp=Number(p.total_xp)||0, level=Number(p.level)||1, start=100*(level-1)**2, end=100*level**2;
 const bar=el('progress');bar.max=end-start;bar.value=Math.max(0,xp-start);c.append(el('p',`${fmt(xp-start)} / ${fmt(end-start)} XP toward level ${level+1}`),bar);
 const stats=el('div',null,'stat-grid');
 for(const [label,value] of [['Total XP',fmt(xp)],['MendoCoins',fmt(p.mendocoins)],['Watchtime',(Number(p.watchtime_seconds||0)/3600).toFixed(2)+' hrs'],['Watch streak',fmt(p.watch_streak)],['Longest watch streak',fmt(p.longest_watch_streak)],['Daily streak',fmt(p.daily_streak)],['Best daily streak',fmt(p.best_daily_streak)],['Messages',fmt(p.messages)],['Clips',fmt(p.clips)],['Attendance',fmt(p.attendance)],['Followage',p.followage_days==null?'Not yet tracked':fmt(p.followage_days)+' days'],['Achievements',fmt(p.achievement_count)+' / 10']]){
 const s=el('div',null,'stat');s.append(el('small',label),el('strong',value));stats.append(s);}
 if(page!=='achievements')c.append(stats);
 const share=el('button','Copy profile link','filter');share.onclick=async()=>{try{await copy(location.href);share.textContent='Copied!'}catch{share.textContent='Copy failed'}};c.append(share);
 content.append(c,el('h2','Achievement collection'),achievements(p),el('p',p.updated_at?'Last synced: '+new Date(p.updated_at).toLocaleString():'','muted'));
}
const metrics={total_xp:'XP',mendocoins:'MendoCoins',watchtime_seconds:'Watchtime',watch_streak:'Watch streak',daily_streak:'Daily streak',messages:'Messages',clips:'Clips',attendance:'Attendance',achievement_count:'Achievements'};
async function load(page, user='', term='', metric='total_xp', offset=0){
 const token=++version;content.replaceChildren();status.textContent='Loading community data…';
 try{
 if(user){
 const rows=await query({select:'*',username:'eq.'+user.toLowerCase(),limit:1});if(token!==version)return;
 if(!rows.length){status.textContent='Player not found.';return;}profile(rows[0],page);status.textContent='';return;
 }
 const params={select:'username,display_name,avatar_url,level,rank,total_xp,'+Object.keys(metrics).filter(x=>x!=='total_xp').join(','),order:metric+'.desc,twitch_id.asc',limit:26,offset};
 if(page==='leaderboards')params.excluded='eq.false';
 if(term)params.username='ilike.*'+term+'*';
 const rows=await query(params);if(token!==version)return;
 status.textContent=rows.length?'':'No matching players.';
 const grid=el('div',null,'player-grid');
 rows.slice(0,25).forEach((p,i)=>{
 const c=el('article',null,'player-row');if(page==='leaderboards')c.append(el('strong','#'+(offset+i+1),'position'));
 const info=el('div');info.append(link(p,page==='achievements'?'achievements':'players'),el('small',p.rank+' · Level '+p.level));
 c.append(avatar(p),info,el('strong',metric==='watchtime_seconds'?(Number(p[metric])/3600).toFixed(1)+' hrs':fmt(p[metric])+' '+metrics[metric],'metric'));grid.append(c);
 });content.append(grid);
 const paging=el('div',null,'filters');
 if(offset){const b=el('button','Previous','filter');b.onclick=()=>load(page,'',term,metric,Math.max(0,offset-25));paging.append(b);}
 if(rows.length>25){const b=el('button','Next','filter');b.onclick=()=>load(page,'',term,metric,offset+25);paging.append(b);}content.append(paging);
 }catch(e){if(token===version)status.textContent=e.message+'. Please try again later.';}
}
function route(){
 clearTimeout(timer);++version;
 const parts=location.hash.slice(1).split('/');const page=['players','achievements','leaderboards'].includes(parts[0])?parts[0]:'commands';
 let user='';try{user=decodeURIComponent(parts[1]||'')}catch{}
 $('commands').hidden=page!=='commands';$('community').hidden=page==='commands';
 document.querySelectorAll('.hub-nav a').forEach(a=>{const active=a.hash==='#'+page;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 if(page==='commands')return;
 $('communityTitle').textContent={players:'Meet the Mobb.',achievements:'Achievement collection.',leaderboards:'Mobb rankings.'}[page];
 $('communityIntro').textContent={players:'Explore community profiles and progression.',achievements:'Find a player to explore their unlocked achievements.',leaderboards:'Compare community statistics. Excluded accounts are not ranked.'}[page];
 tools.replaceChildren();let metric=page==='achievements'?'achievement_count':'total_xp';
 if(user){const back=el('a','← Back to directory','filter');back.href='#'+page;tools.append(back);load(page,user);return;}
 const input=el('input');input.type='search';input.placeholder='Search Twitch username…';input.setAttribute('aria-label','Search Twitch username');
 const wrap=el('label',null,'search-wrap');wrap.append(input);tools.append(wrap);
 const term=()=>input.value.trim().replace(/^@/,'').toLowerCase().replace(/[^a-z0-9_]/g,'');
 if(page!=='leaderboards'){
 const form=el('form',null,'profile-search-form');
 wrap.remove();form.append(wrap);const submit=el('button','Find profile','filter');submit.type='submit';form.append(submit);tools.append(form);
 content.replaceChildren();status.textContent='Enter your exact Twitch username to find your profile.';
 form.onsubmit=e=>{e.preventDefault();const name=input.value.trim().replace(/^@/,'').toLowerCase();if(!/^[a-z0-9_]{1,25}$/.test(name)){status.textContent='Enter a valid Twitch username.';return;}location.hash=page+'/'+encodeURIComponent(name);};
 return;
 }
 if(page==='leaderboards'){const select=el('select',null,'filter');select.setAttribute('aria-label','Ranking statistic');for(const [k,v] of Object.entries(metrics)){const o=el('option',v);o.value=k;select.append(o);}select.onchange=()=>{metric=select.value;load(page,'',term(),metric)};tools.append(select);}
 input.oninput=()=>{clearTimeout(timer);++version;timer=setTimeout(()=>load(page,'',term(),metric),300)};
 load(page,'','',metric);
}
window.addEventListener('hashchange',route);route();
})();
