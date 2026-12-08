import { personalLink, splitGuestLine } from '/guest-name.js';
// The couple's guest manager: two guest lists (English and Khmer), each guest
// with their own link and whether they have left a wish or a photo; the message
// sent with each link; and the guest wall, where any post can be removed.
// Each guest's RSVP shows beside their name; replies with no row of their own
// (the general link) are listed under "Other replies", with the totals at the top.
// No key: the couple chose to keep this page private by not sharing its address.
// The guest list is kept on the site (/api/wall/<id>/book) so it is the same on
// any phone, and on this phone at once; whichever copy is newer wins.
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const KHMER = /[ក-៿]/;
const key = v => String(v || '').toLowerCase().replace(/\s+/g, ' ').trim();
const base = location.origin + '/';
const icon = {
  check: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7"/></svg>',
  link: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M6.5 9.5a3 3 0 0 0 4.2 0l2.1-2.1a3 3 0 0 0-4.2-4.2l-.7.7"/><path d="M9.5 6.5a3 3 0 0 0-4.2 0L3.2 8.6a3 3 0 0 0 4.2 4.2l.7-.7"/></svg>',
};

let id = '', couple = { english: '', khmer: '' }, hasRsvp = false, omit = [];
let guests = [], posts = [], replies = [], opens = [], tab = 'en', saveTimer = 0;
const LOCAL_BOOK = () => 'guestBook:' + id;

// ── The invitation: its id, the couple, their colours and crest ────────────
async function invitation() {
  const d = await (await fetch('/invitation.json')).json();
  id = d.id || document.documentElement.dataset.invitation || '';
  hasRsvp = d.rsvp === true;
  // This phone is the couple's: its own opens of a guest's link are not counted.
  try { if (id) localStorage.setItem('manage-device:' + id, '1'); } catch {}
  // Sections the couple left out of their invitation: no wishes, no booth photos to track.
  omit = Array.isArray(d.omit) ? d.omit : [];
  if (omit.includes('wishes')) $('#n-wishes').closest('.stat').hidden = true;
  if (omit.includes('photos')) $('#n-photos').closest('.stat').hidden = true;
  if (omit.includes('wishes') && omit.includes('photos')) $('#wall-title').closest('.card').hidden = true;
  const k = d.letter?.khmer || {}, en = d.letter?.english || {};
  const given = n => String(n || '').trim().split(/\s+/).pop();
  couple = { english: (en.groom && en.bride ? [en.groom, en.bride] : [d.partner1, d.partner2]).filter(Boolean).join(' & '), khmer: [k.groom, k.bride].filter(Boolean).join(' និង ') || [d.partner1, d.partner2].filter(Boolean).join(' & ') };
  const title = en.groom && en.bride ? `${given(en.groom)} & ${given(en.bride)}` : couple.english;
  if (title) { $('#couple').textContent = title; if (KHMER.test(title)) $('#couple').lang = 'km'; document.title = `Guest manager · ${title}`; }
  if (d.date) $('#date').textContent = new Date(d.date + 'T12:00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const c = d.style || d.design?.palette;
  if (c && ['background', 'ink', 'accent'].every(x => HEX.test(c[x] || ''))) dress(c);
  const crest = (d.elements || []).find(e => e.role === 'crest' && e.src)?.src;
  if (crest) { const img = $('.crest'); img.src = /^(https?:|\/)/.test(crest) ? crest : '/' + crest; img.hidden = false; }
}

// ── Its colours: the invitation's own, not its type colours ────────────────
// style.band is the invitation's signature colour (the navy velvet, the
// burgundy, the blush of the book's margin): the header band and, where it is
// dark enough to carry white text, the main buttons. style.page is the colour
// of its reading pages, the page here. Without them: band = ink, page =
// background, as before. A night design (dark background, light ink) is turned
// round, so the cards are light and their text dark. Text on the band and the
// buttons is whichever of the invitation's colours reads, deepened if need be.
const HEX = /^#[0-9a-f]{6}$/i;
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const hexOf = a => '#' + a.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
const lum = h => { const [r, g, b] = rgb(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
// The better of two text colours on a ground, darkened or lightened until it reads (4.5:1).
function textOn(ground, a, b) {
  let t = contrast(ground, a) >= contrast(ground, b) ? a : b;
  const toward = lum(ground) > .4 ? [0, 0, 0] : [255, 255, 255];
  for (let i = 0; i < 12 && contrast(ground, t) < 4.5; i++) t = hexOf(rgb(t).map((v, k) => v + (toward[k] - v) * .15));
  return t;
}
function dress(c) {
  let page = HEX.test(c.page || '') ? c.page : c.background, ink = c.ink;
  if (lum(page) < .18 && lum(ink) > lum(page)) [page, ink] = [ink, page];
  const band = HEX.test(c.band || '') ? c.band : ink;
  const fill = contrast(band, page) >= 3 ? band : ink;
  const r = document.documentElement.style;
  r.setProperty('--paper', page); r.setProperty('--ink', ink); r.setProperty('--gold', c.accent);
  r.setProperty('--band', band); r.setProperty('--on-band', textOn(band, page, ink));
  r.setProperty('--fill', fill); r.setProperty('--on-fill', textOn(fill, page, ink));
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', band);
}

// ── The guest list ──────────────────────────────────────────────────────────
// (The link follows the name itself, whichever list it is on: a Khmer name may
// carry an English spelling for a shorter link.)
const khmerName = g => KHMER.test(g.name);
const linkName = g => khmerName(g) && g.english ? g.english : g.name;
const linkOf = g => khmerName(g) ? personalLink(base, g.name, g.english || '') : personalLink(base, g.name);
const local = () => { try { return JSON.parse(localStorage.getItem(LOCAL_BOOK())) || null; } catch { return null; } };
const keepLocal = at => { try { localStorage.setItem(LOCAL_BOOK(), JSON.stringify({ guests, at })); } catch {} };

async function loadBook() {
  let site = null;
  try { const r = await fetch(`/api/wall/${encodeURIComponent(id)}/book`, { cache: 'no-store' }); if (r.ok) site = await r.json(); } catch {}
  const mine = local();
  const pick = (mine?.at || '') > (site?.at || '') ? mine : site || mine;
  guests = Array.isArray(pick?.guests) ? pick.guests : [];
  if (pick === mine && mine && (mine.at || '') > (site?.at || '')) saveBook();   // this phone was ahead: bring the site up to date
}
function saveBook() {
  keepLocal(new Date().toISOString());
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    const r = await fetch(`/api/wall/${encodeURIComponent(id)}/book`, { method: 'PUT', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ guests }) }).catch(() => null);
    if (r?.ok) keepLocal((await r.json()).at);
    else say('#add-status', 'Saved on this phone — the site could not be reached just now, so other phones will not see these yet.');
  }, 500);
}

// Adding: one name per line, into the list it is pasted in, whatever its script
// (the couple, 27 Nov): the list only says which wording the guest's message is
// written in — English or Khmer. A Khmer name may carry its English spelling
// after a slash, for a shorter link.
$('#add').addEventListener('submit', e => {
  e.preventDefault();
  const lines = $('#paste').value.split(/\n/).map(l => l.replace(/\s+/g, ' ').trim()).filter(Boolean);
  const have = new Set(guests.map(g => g.lang + ':' + key(g.name)));
  let added = 0, dupes = 0;
  for (const line of lines.slice(0, 1000)) {
    const { name, english } = splitGuestLine(line);
    const g = KHMER.test(name) ? { name, ...(english ? { english } : {}), lang: tab } : { name: line.replace(/\s*[/|]\s*/g, ' '), lang: tab };
    if (have.has(g.lang + ':' + key(g.name))) { dupes++; continue; }
    have.add(g.lang + ':' + key(g.name)); guests.push(g); added++;
  }
  $('#paste').value = '';
  saveBook(); render();
  say('#add-status', !lines.length ? 'Paste or type at least one name.' :
    `${added} guest${added === 1 ? '' : 's'} added.` + (dupes ? ` ${dupes} already on the list.` : ''));
});

// Tabs
const hints = {
  en: ['Mr. Sok Dara\nលោក ហេង សុភា\nThe Lim family', 'Names in any language, one per line. Guests on this list get the English message.'],
  km: ['លោក ហេង សុភា\nMr. Sok Dara\nលោកស្រី ចាន់ ស្រីមុំ / Mrs. Chan Sreymom', 'Names in any language, one per line. Guests on this list get the Khmer message. A Khmer name may have an English spelling after a slash, for a shorter link.'],
};
function setTab(next) {
  tab = next;
  for (const t of document.querySelectorAll('.tab')) t.setAttribute('aria-selected', String(t.dataset.lang === tab));
  $('#panel').setAttribute('aria-labelledby', 'tab-' + tab);
  $('#paste').placeholder = hints[tab][0]; $('#hint').textContent = hints[tab][1];
  $('#paste').lang = tab === 'km' ? 'km' : 'en';
  say('#add-status', '');
  render();
}
document.querySelectorAll('.tab').forEach(t => t.addEventListener('click', () => setTab(t.dataset.lang)));
document.querySelector('.tabs').addEventListener('keydown', e => {
  if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  setTab(tab === 'en' ? 'km' : 'en'); $('#tab-' + tab).focus();
});
$('#search').addEventListener('input', render);

// What each guest has posted, by the personal link it came from.
function postedBy(g) {
  const k = key(linkName(g));
  const mine = posts.filter(p => p.guest && key(p.guest) === k);
  return { wishes: mine.filter(p => p.kind === 'wish').length, photos: mine.filter(p => p.kind === 'photo').length };
}
// A guest's RSVP, by the personal link it came from (the newest, should
// there be two spellings of one name).
const replyOf = g => replies.find(r => r.guest && key(r.guest) === key(linkName(g)));
function rsvpChip(r) {
  if (!r) return '<span class="chip">No reply</span>';
  return r.attending === 'yes' ? `<span class="chip yes">${icon.check}Coming${r.party > 1 ? ` · ${r.party}` : ''}</span>` : '<span class="chip no">Can\u2019t come</span>';
}
// Whether a guest's personal link has been opened (on someone else's phone).
const openOf = g => opens.find(o => key(o.guest) === key(linkName(g)));
function openChip(o) {
  if (!o) return '<span class="chip unopened">Not opened</span>';
  const d = new Date(o.last), when = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  return `<span class="chip opened" title="First opened ${new Date(o.first).toLocaleString('en-GB')} · ${o.devices} device${o.devices === 1 ? '' : 's'}">${icon.check}Opened · ${when}${o.devices > 1 ? ` · ${o.devices} devices` : ''}</span>`;
}
function chip(label, n) {
  return `<span class="chip${n ? ' on' : ''}">${n ? icon.check : ''}${label}${n > 1 ? ` ×${n}` : ''}</span>`;
}
function render() {
  const q = key($('#search').value);
  const list = guests.map((g, i) => ({ g, i })).filter(({ g }) => g.lang === tab && (!q || key(g.name + ' ' + (g.english || '')).includes(q)));
  const share = typeof navigator.share === 'function';
  $('#list').innerHTML = list.map(({ g, i }) => {
    const s = postedBy(g), r = replyOf(g);
    return `<li class="guest"><div class="who"><span class="line"><span class="name" lang="${khmerName(g) ? 'km' : 'en'}">${esc(g.name)}</span>${hasRsvp ? rsvpChip(r) : ''}</span>${g.english ? `<span class="alt">${esc(g.english)}</span>` : ''}${r?.note ? `<span class="note"${KHMER.test(r.note) ? ' lang="km"' : ''}>“${esc(r.note)}”</span>` : ''}</div>
      <div class="side">${openChip(openOf(g))}<button class="x" type="button" data-i="${i}" data-do="remove" aria-label="Remove ${esc(g.name)} from the list" title="Remove from the list">×</button></div>
      <div class="chips">${omit.includes('wishes') ? '' : chip('Wish', s.wishes)}${omit.includes('photos') ? '' : chip('Photo', s.photos)}</div>
      <div class="do"><button class="btn small primary" type="button" data-i="${i}" data-do="message">Copy message</button>
      <button class="btn small" type="button" data-i="${i}" data-do="link">${icon.link}Copy link</button>
      ${share ? `<button class="btn small" type="button" data-i="${i}" data-do="share">Share</button>` : ''}</div></li>`;
  }).join('');
  const total = guests.filter(g => g.lang === tab).length;
  $('#list-empty').hidden = list.length > 0;
  $('#list-empty').textContent = total ? 'No guest matches that search.' : `No ${tab === 'en' ? 'English' : 'Khmer'} guests yet — paste their names above.`;
  $('#copy-all').hidden = total < 2;
  renderReplies();
  $('#c-en').textContent = guests.filter(g => g.lang === 'en').length;
  $('#c-km').textContent = guests.filter(g => g.lang === 'km').length;
  $('#n-guests').textContent = guests.length;
}

const copy = async (text, button, done = 'Copied') => {
  try {
    await navigator.clipboard.writeText(text);
    const was = button.innerHTML; button.innerHTML = icon.check + done; setTimeout(() => { button.innerHTML = was; }, 1400);
  } catch { say('#add-status', 'Copying was not allowed here — press and hold to copy instead.'); }
};
$('#list').addEventListener('click', e => {
  const b = e.target.closest('button[data-i]'); if (!b) return;
  const g = guests[+b.dataset.i]; if (!g) return;
  if (b.dataset.do === 'link') return copy(linkOf(g), b);
  if (b.dataset.do === 'message') return copy(messageFor(g), b);
  if (b.dataset.do === 'share') return shareTo(g);
  if (b.dataset.do === 'remove') {
    if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Remove?'; setTimeout(() => { if (b.isConnected) { b.dataset.sure = ''; b.textContent = '×'; } }, 3000); return; }
    guests.splice(+b.dataset.i, 1); saveBook(); render();
  }
});
// ── The invitation picture, sent with Share ─────────────────────────────────
// Messenger's encrypted chats can draw no link preview at all, even when the
// site's preview tags are right (2 Dec 2026), so Share attaches the
// invitation's own preview picture (og-image.jpg, the crest card) beside the
// message: the guest sees it whatever the app makes of the link. Fetched
// ahead, because iPhone Safari opens the share sheet only straight from a tap.
let picture = null;
async function loadPicture() {
  try {
    const r = await fetch('/og-image.jpg'); if (!r.ok) return;
    const f = new File([await r.blob()], 'invitation.jpg', { type: 'image/jpeg' });
    if (navigator.canShare?.({ files: [f] })) picture = f;
    $('#picture-img').src = URL.createObjectURL(f); $('#picture').hidden = false;
  } catch {}
}
async function shareTo(g) {
  const text = messageFor(g);
  if (picture) {
    try { await navigator.share({ files: [picture], text }); return; }
    catch (e) { if (e?.name === 'AbortError') return; }
  }
  navigator.share({ text }).catch(() => {});
}
$('#copy-all').addEventListener('click', e => copy(guests.filter(g => g.lang === tab).map(g => `${g.name} — ${linkOf(g)}`).join('\n'), e.currentTarget));

// ── The message sent with each link ─────────────────────────────────────────
// English guests get the English wording, Khmer guests the Khmer, with {name}
// and {link} filled in. Kept on this phone at once and on the site, so it is
// there on any phone — whichever edit is newer wins.
const LANGS = { english: '#msg-en', khmer: '#msg-km' };
const LOCAL = 'inviteWording';
const defaults = {
  english: c => `Dear {name},

It is with great joy that we share some happy news: we are getting married, and we would be honoured to have you with us as we begin this new chapter together.

Your presence on our special day would mean the world to us, and we can't wait to celebrate with the people we hold dearest.

Please open our invitation for the date, venue and all the details:
{link}

We look forward to sharing this beautiful day with you.

With love and gratitude,
${c.english}`,
  khmer: c => `សូមគោរពជូន {name}

ដោយក្ដីរីករាយ និងក្ដីស្រឡាញ់ យើងខ្ញុំសូមគោរពអញ្ជើញលោកអ្នក ចូលរួមជាភ្ញៀវកិត្តិយស ក្នុងពិធីអាពាហ៍ពិពាហ៍របស់យើងខ្ញុំ។ វត្តមានរបស់លោកអ្នក គឺជាកិត្តិយស និងជាអំណោយដ៏មានតម្លៃបំផុតសម្រាប់យើងខ្ញុំ។

សូមចុចតំណភ្ជាប់ខាងក្រោម ដើម្បីទស្សនាធៀបការ និងព័ត៌មានលម្អិតអំពីកាលបរិច្ឆេទ និងទីកន្លែង៖
{link}

យើងខ្ញុំទន្ទឹងរង់ចាំជួបលោកអ្នក ក្នុងថ្ងៃដ៏មានន័យនេះ។

ដោយក្ដីគោរព និងស្រឡាញ់
${c.khmer}`,
};
const messageFor = g => $(g.lang === 'km' ? LANGS.khmer : LANGS.english).value.replaceAll('{name}', g.name).replaceAll('{link}', linkOf(g));
let wordingTimer = 0;
const localWording = () => { try { return JSON.parse(localStorage.getItem(LOCAL)) || {}; } catch { return {}; } };
const keepWording = () => { try { localStorage.setItem(LOCAL, JSON.stringify({ english: $(LANGS.english).value, khmer: $(LANGS.khmer).value, at: new Date().toISOString() })); } catch {} };
async function saveWording() {
  const r = await fetch(`/api/wall/${encodeURIComponent(id)}/wording`, { method: 'PUT', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ english: $(LANGS.english).value, khmer: $(LANGS.khmer).value }) }).catch(() => null);
  if (r?.ok) { const saved = await r.json(); keepWording(); try { const l = localWording(); l.at = saved.at; localStorage.setItem(LOCAL, JSON.stringify(l)); } catch {} say('#wording-status', 'Saved — it will be here next time, on any phone.'); }
  else say('#wording-status', (await r?.json().catch(() => ({})))?.error || 'Saved on this phone only — the site could not be reached.');
}
const edited = () => { keepWording(); say('#wording-status', 'Saving…'); clearTimeout(wordingTimer); wordingTimer = setTimeout(saveWording, 900); };
for (const sel of Object.values(LANGS)) $(sel).addEventListener('input', edited);
$('#reset-message').addEventListener('click', () => { for (const [lang, sel] of Object.entries(LANGS)) $(sel).value = defaults[lang](couple); edited(); });
async function loadWording() {
  let site = {};
  try { const r = await fetch(`/api/wall/${encodeURIComponent(id)}/wording`, { cache: 'no-store' }); if (r.ok) site = await r.json(); } catch {}
  const mine = localWording();
  const pick = (mine.at || '') > (site.at || '') ? mine : site;
  for (const [lang, sel] of Object.entries(LANGS)) $(sel).value = pick[lang] || mine[lang] || site[lang] || defaults[lang](couple);
}

// ── The guest wall ──────────────────────────────────────────────────────────
const say = (sel, t) => { $(sel).textContent = t; };
async function loadWall() {
  const r = await fetch(`/api/wall/${encodeURIComponent(id)}`, { cache: 'no-store' }).catch(() => null);
  if (!r?.ok) { say('#status', 'The wall could not be reached.'); return; }
  const { photos, wishes } = await r.json();
  posts = [...photos, ...wishes].sort((a, b) => b.id.localeCompare(a.id));
  $('#n-wishes').textContent = wishes.length; $('#n-photos').textContent = photos.length;
  const when = at => new Date(at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  $('#posts').innerHTML = posts.map(p => `<article class="post" data-id="${esc(p.id)}">${p.photo ? `<img src="${esc(p.photo)}" alt="Photo from ${esc(p.name || 'a guest')}" loading="lazy">` : ''}
    <div class="txt"${KHMER.test(p.message) ? ' lang="km"' : ''}>${esc(p.message).replace(/\n/g, '<br>') || '<em>No message</em>'}</div>
    <p class="meta"><b${KHMER.test(p.name) ? ' lang="km"' : ''}>${esc(p.name || 'No name')}</b> · ${p.photo ? 'Photo' : 'Wish'} · ${esc(when(p.at))}${p.guest ? `<br>by the link for ${esc(p.guest)}` : ''}</p>
    <button class="btn small quiet danger" type="button">Remove</button></article>`).join('');
  say('#status', posts.length ? '' : 'Nothing has been posted yet.');
  render();
}
$('#posts').addEventListener('click', async e => {
  const button = e.target.closest('button'); if (!button) return;
  if (button.dataset.sure !== '1') { button.dataset.sure = '1'; button.textContent = 'Remove for good?'; setTimeout(() => { if (button.isConnected) { button.dataset.sure = ''; button.textContent = 'Remove'; } }, 3000); return; }
  const post = button.closest('.post');
  button.disabled = true;
  const r = await fetch(`/api/wall/${encodeURIComponent(id)}/${post.dataset.id}`, { method: 'DELETE' });
  if (r.ok) { say('#status', 'Removed.'); await loadWall(); }
  else { button.disabled = false; const out = await r.json().catch(() => ({})); say('#status', out.error || 'Could not remove it. Please try again.'); }
});
$('#refresh').addEventListener('click', () => { loadWall(); loadReplies(); loadOpens(); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && id) { loadWall(); loadReplies(); loadOpens(); } });

// ── Opened ──────────────────────────────────────────────────────────────────
// Which personal links have been opened, shown in each guest's row.
async function loadOpens() {
  const r = await fetch(`/api/wall/${encodeURIComponent(id)}/opens`, { cache: 'no-store' }).catch(() => null);
  if (!r?.ok) return;
  opens = (await r.json()).opens || [];
  render();
}

// ── RSVP ────────────────────────────────────────────────────────────────────
// Read only for the guest list: each reply is shown beside its guest's name.
async function loadReplies() {
  if (!hasRsvp) return;
  const r = await fetch(`/api/wall/${encodeURIComponent(id)}/rsvp`, { cache: 'no-store' }).catch(() => null);
  if (!r?.ok) return;
  replies = (await r.json()).replies || [];
  render();
}
// At a glance: how many replied, and how many people are coming (each reply's
// party). Below the guest list, the replies that have no row of their own —
// from the general link, or a link whose name is no longer on the list —
// so no answer is ever out of sight. (The couple, Nov 2026.)
function renderReplies() {
  if (!hasRsvp) return;
  $('#n-replies').closest('.stat').hidden = false; $('#n-coming').closest('.stat').hidden = false;
  $('#n-replies').textContent = replies.length;
  $('#n-coming').textContent = replies.reduce((n, r) => n + (r.attending === 'yes' ? (r.party || 1) : 0), 0);
  const listed = new Set(guests.map(g => key(linkName(g))));
  const other = replies.filter(r => !r.guest || !listed.has(key(r.guest)));
  const when = at => new Date(at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  $('#replies-card').hidden = !other.length;
  $('#replies').innerHTML = other.map(r => `<li class="guest" data-id="${esc(r.id)}"><div class="who"><span class="line"><span class="name"${KHMER.test(r.name) ? ' lang="km"' : ''}>${esc(r.name || r.guest || 'No name')}</span>${rsvpChip(r)}</span><span class="when">${esc(when(r.at))}${r.guest ? ` · by the link for ${esc(r.guest)}` : ' · from the general link'}</span>${r.note ? `<span class="note"${KHMER.test(r.note) ? ' lang="km"' : ''}>“${esc(r.note)}”</span>` : ''}</div>
    <div class="side"><button class="x" type="button" data-do="remove-reply" aria-label="Remove the reply from ${esc(r.name || 'this guest')}" title="Remove this reply">×</button></div></li>`).join('');
}
$('#replies').addEventListener('click', async e => {
  const button = e.target.closest('button[data-do="remove-reply"]'); if (!button) return;
  if (button.dataset.sure !== '1') { button.dataset.sure = '1'; button.textContent = 'Remove?'; setTimeout(() => { if (button.isConnected) { button.dataset.sure = ''; button.textContent = '×'; } }, 3000); return; }
  button.disabled = true;
  const r = await fetch(`/api/wall/${encodeURIComponent(id)}/rsvp/${button.closest('li').dataset.id}`, { method: 'DELETE' }).catch(() => null);
  if (r?.ok) { say('#replies-status', 'Removed.'); await loadReplies(); }
  else { button.disabled = false; say('#replies-status', (await r?.json().catch(() => ({})))?.error || 'Could not remove it. Please try again.'); }
});

(async () => {
  // The page is shown only once it wears this invitation's own colours (the
  // user, 29 Nov: never the template's navy first), or at once if it cannot.
  try { await invitation(); } catch { say('#status', 'The invitation could not be read.'); return; }
  finally { document.documentElement.classList.add('dressed'); }
  setTab('en');
  await Promise.all([loadBook(), loadWording(), loadPicture()]);
  render();
  await Promise.all([loadWall(), loadReplies(), loadOpens()]);
})();
