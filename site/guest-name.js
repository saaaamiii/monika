// A personal invitation carries the guest's name in its link, as a clean path:
// /guest=Mr.-Sok-Dara (no question mark; spaces as -, Khmer left as it is). Older links put it after a
// question mark (?guest=Mr.+Sok+Dara); those still open. Only the few
// characters that would break a link are escaped. The first links were coded
// (?to=<base64url>); those still open. The name is only shown on the
// cover; the invitation, its wishes and its photo wall are the same for every
// guest, so a personal link never splits the wall.

const MAX = 80;

export function encodeGuest(name) {
  const clean = String(name || '').replace(/\s+/g, ' ').trim().slice(0, MAX);
  if (!clean) return '';
  let bin = '';
  for (const b of new TextEncoder().encode(clean)) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeGuest(param) {
  try {
    const b64 = String(param || '').replace(/-/g, '+').replace(/_/g, '/');
    if (!/^[A-Za-z0-9+/]{2,200}$/.test(b64)) return '';
    const bin = atob(b64 + '==='.slice((b64.length + 3) % 4));
    const text = new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(bin, c => c.charCodeAt(0)));
    return text.replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim().slice(0, MAX);
  } catch { return ''; }
}

const tidy = v => String(v || '').replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim().slice(0, MAX);

// The guest named in this page's address, if any.
export function guestFromLocation(loc = globalThis.location) {
  const q = new URLSearchParams(loc?.search || '');
  if (!q.has('kh') && !q.has('guest') && !q.has('to')) return fromPath(loc?.pathname);
  // Older links carry a Khmer name coded (?kh=) beside its English spelling;
  // newer ones only ?guest=, the Khmer being looked up (khmerForGuest).
  return decodeGuest(q.get('kh')) || tidy(q.get('guest')) || decodeGuest(q.get('to'));
}

// The name in a clean link: the one segment of the path (after guest=, which a
// clean link begins with), its dashes spaces.
// Anything that is a file or one of the site's own pages is not a name.
const FILE = /\.(html?|js|mjs|css|png|jpe?g|webp|gif|svg|ico|json|txt|xml|mp3|mp4|ics|ttf|woff2?)$/i;
const PAGES = new Set(['index.html', 'manage', 'photobooth', 's', 'i', 'preview', 'studio', 'login', 'logout']);
function fromPath(pathname = '') {
  const parts = String(pathname).split('/').filter(Boolean);
  if (parts.length !== 1 || FILE.test(parts[0]) || PAGES.has(parts[0].toLowerCase())) return '';
  try { return tidy(decodeURIComponent(parts[0].replace(/^guest=/i, '').replace(/-/g, ' '))); } catch { return ''; }
}

// A personal link: the invitation's own address with the name added.
// `english`, for a Khmer name: what the link shows in place of the Khmer.
export function personalLink(base, name, english = '') {
  const clean = tidy(name), latin = tidy(english);
  if (!clean) return '';
  const url = new URL(base);
  url.search = '';
  // Only what would break a path is escaped; a real dash is kept as %2D so it is
  // not read back as a space, and a final full stop is escaped because chat
  // apps leave it out of the link they underline.
  const path = v => v.replace(/[%\/?#&<>"'`\\]/g, c => encodeURIComponent(c)).replace(/-/g, '%2D').replace(/ /g, '-').replace(/\.$/, '%2E');
  // A Khmer name with an English spelling: the link carries only the English, short
  // and readable; the Khmer is kept on the site against it (see khmerForGuest).
  return url.origin + '/guest=' + path(latin && /[\u1780-\u17ff]/.test(clean) ? latin : clean);
}

// One line from the couple's list: a name, or a Khmer name and its English
// spelling separated by a slash or a bar, in either order.
export function splitGuestLine(line) {
  const parts = String(line || '').split(/\s*[\/|]\s*/).map(tidy).filter(Boolean);
  const khmer = parts.find(p => /[\u1780-\u17ff]/.test(p));
  const english = parts.find(p => !/[\u1780-\u17ff]/.test(p));
  return khmer ? { name: khmer, english: english || '' } : { name: parts.join(' / '), english: '' };
}

// The Khmer name the couple filed for an English nickname, if any — asked of the
// site's wall (one name, never the list). Waits up to 4s (a Netlify function can start cold;
// at 1.5s a Khmer guest could get the English cover), then gives up quietly, so a
// slow or absent wall only means the guest is greeted by their English name.
export async function khmerForGuest(id, english, { wait = 4000 } = {}) {
  const nick = String(english || '').normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
  if (!id || !nick) return '';
  try {
    const r = await Promise.race([fetch(`/api/wall/${encodeURIComponent(id)}/guest/${nick}`), new Promise(res => setTimeout(() => res(null), wait))]);
    if (!r?.ok) return '';
    const k = String((await r.json()).khmer || '');
    return /[\u1780-\u17ff]/.test(k) ? tidy(k) : '';
  } catch { return ''; }
}
