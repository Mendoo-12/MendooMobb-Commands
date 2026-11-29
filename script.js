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
  { name: '!socials', category: 'Chat Commands', description: 'Provides a link to all of AyeMendoo\'s socials.' },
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
  { name: '!credit', category: 'Economy', description: 'Check what your current credit status is.' },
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
  { name: '!clash', category: 'Chat Games', description: 'Challenge another player for MendoCoins, if challenged, accept or deny request with !accept/!deny.', usage: '!clash @user 1000' },
  { name: '!heist', category: 'Chat Games', description: 'Starts a heist with other chatters. If another player started one, type !joinheist to be part of it. 3 minimum players required and chance of success increases with more participants. 5K entrance fee for all players.' },
  { name: '!shop', category: 'Markets', description: 'View the shop and see what items are available for purchase. For more pages use:', usage: '!shop 1/2' },
  { name: '!shopbuy', category: 'Markets', description: 'Buy an item from the shop.', usage: '!shopbuy [itemId] [quantity]' },
  { name: '!blackmarket', category: 'Markets', description: 'View the black market and see what items are available for purchase.' },
  { name: '!buy', category: 'Markets', description: 'Buy an item from the black market.', usage: '!buy [itemId]' },
  { name: '!inventory', category: 'Markets', description: 'View your inventory and see what items you own.' },
  { name: '!equip', category: 'Markets', description: 'Equip an item from your inventory, usually a weapon for bounties.', usage: '!equip [itemId]' },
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
