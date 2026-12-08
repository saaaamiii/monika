// The guest wall: photos from the photo booth, each with an optional message,
// and congratulations on their own. Guests post from their phones and the
// posts are shown on the invitation at once; the couple can remove any of
// them. The same logic runs on the studio's own server (files on disk) and on
// Netlify (a function over Netlify Blobs) — only the store differs.
//
// A store is four calls:
//   get(key)           → Uint8Array | null
//   set(key, bytes)
//   remove(key)
//   keys(prefix)       → string[]
//
// Every post is its own key, so two guests posting at once never overwrite
// each other. Photos must be JPEG (the booth re-encodes on the phone, which
// also drops the camera's location data); everything else is plain text.

export const LIMITS = { name: 60, message: 400, wording: 3000, photoBytes: 2.5 * 1024 * 1024, perHour: 15, listed: 300, guest: 80, book: 1000, party: 20, replies: 1000 };

const text = new TextEncoder(), untext = new TextDecoder();
const ID = /^[a-z0-9-]{8,64}$/;
const POST = /^[0-9]{13}-[a-z0-9]{8}$/;
const REPLY = /^(g-[0-9a-f]{24}|a-[0-9]{13}-[a-z0-9]{8})$/;
const NICK = /^[a-z0-9-]{1,60}$/;
// How an English nickname is filed: "Mr. Heng Sophea" → "mr-heng-sophea".
export const nicknameKey = v => String(v ?? '').normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);

export class WallError extends Error { constructor(status, message) { super(message); this.status = status; } }
const fail = (status, message) => { throw new WallError(status, message); };

// Plain text only: no control characters, whitespace tidied, length capped.
function clean(value, limit) {
  return String(value ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '')
    .replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, limit);
}
const isJPEG = bytes => bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
function decodePhoto(dataURL) {
  const match = /^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/.exec(String(dataURL || ''));
  if (!match) fail(400, 'The photo could not be read. Please take it again.');
  if (match[1].length * 0.75 > LIMITS.photoBytes) fail(413, 'That photo is too large to post.');
  const bytes = Uint8Array.from(atob(match[1]), c => c.charCodeAt(0));
  if (!isJPEG(bytes)) fail(400, 'The photo could not be read. Please take it again.');
  return bytes;
}

export function createWall(store, { now = () => Date.now(), random = () => Math.random() } = {}) {
  const json = async key => { const b = await store.get(key); return b ? JSON.parse(untext.decode(b)) : null; };
  const checkId = id => { if (!ID.test(String(id))) fail(404, 'This invitation has no wall.'); };

  return {
    // Newest first. A photo's file is served separately, by its post id.
    async list(id) {
      checkId(id);
      const keys = (await store.keys(`post/${id}/`)).sort().reverse().slice(0, LIMITS.listed);
      const posts = (await Promise.all(keys.map(json))).filter(Boolean);
      return {
        photos: posts.filter(p => p.kind === 'photo').map(p => ({ ...p, photo: `/api/wall/${id}/photo/${p.id}` })),
        wishes: posts.filter(p => p.kind === 'wish'),
      };
    },

    async add(id, input, who = 'unknown') {
      checkId(id);
      const kind = input?.kind === 'photo' ? 'photo' : input?.kind === 'wish' ? 'wish' : fail(400, 'Unknown kind of post.');
      const name = clean(input.name, LIMITS.name);
      const message = clean(input.message, LIMITS.message);
      if (kind === 'wish' && !message) fail(400, 'Write a few words first.');
      const photo = kind === 'photo' ? decodePhoto(input.photo) : null;
      // A loose limit per guest per hour, so a stuck button or a prank cannot flood the wall.
      const hour = Math.floor(now() / 3600000);
      const rateKey = `rate/${id}/${hour}/${await digest(who)}`;
      const count = (await json(rateKey))?.n || 0;
      if (count >= LIMITS.perHour) fail(429, 'Thank you — that is plenty for now. Please try again a little later.');
      await store.set(rateKey, text.encode(JSON.stringify({ n: count + 1 })));
      const postId = `${now()}-${random().toString(36).slice(2, 10).padEnd(8, '0')}`;
      const post = { id: postId, kind, name, message, at: new Date(now()).toISOString() };
      // The personal link the guest came by (the name it carries), so the couple's
      // guest list can show who has posted. Absent for the plain invitation link.
      const guest = clean(input.guest, LIMITS.guest).replace(/\n/g, ' ');
      if (guest) post.guest = guest;
      if (photo) await store.set(`photo/${id}/${postId}`, photo);
      await store.set(`post/${id}/${postId}`, text.encode(JSON.stringify(post)));
      return kind === 'photo' ? { ...post, photo: `/api/wall/${id}/photo/${postId}` } : post;
    },

    async photo(id, postId) {
      checkId(id);
      if (!POST.test(postId)) fail(404, 'Photo not found.');
      const bytes = await store.get(`photo/${id}/${postId}`);
      if (!bytes) fail(404, 'Photo not found.');
      return bytes;
    },

    // The wording the couple sends with each personal link, in English and in
    // Khmer, kept here so their last edit is there on any phone. Anyone may read
    // it (it is no secret); saving is for the couple: the caller checks.
    async wording(id) {
      checkId(id);
      return (await json(`wording/${id}`)) || {};
    },
    async saveWording(id, input) {
      checkId(id);
      const saved = (await json(`wording/${id}`)) || {};
      for (const lang of ['english', 'khmer']) if (typeof input?.[lang] === 'string') saved[lang] = clean(input[lang], LIMITS.wording);
      saved.at = new Date(now()).toISOString();
      await store.set(`wording/${id}`, text.encode(JSON.stringify(saved)));
      return saved;
    },

    // A Khmer guest's name, kept against the English nickname their link
    // carries (?guest=Sambath), so the link stays short and the cover can still
    // greet them in Khmer. Looked up one name at a time: never listed.
    async guestName(id, nick) {
      checkId(id);
      if (!NICK.test(nick)) fail(404, 'Not found.');
      return (await json(`guest/${id}/${nick}`)) || {};
    },
    async saveGuestNames(id, input) {
      checkId(id);
      const list = Array.isArray(input?.guests) ? input.guests.slice(0, 500) : fail(400, 'Invalid request.');
      let saved = 0;
      for (const g of list) {
        const nick = nicknameKey(g?.english), khmer = clean(g?.khmer, LIMITS.name);
        if (!nick || !/[\u1780-\u17ff]/.test(khmer)) continue;
        await store.set(`guest/${id}/${nick}`, text.encode(JSON.stringify({ khmer })));
        saved++;
      }
      return { saved };
    },

    // The couple's guest book: every guest they made a personal link for, in
    // the English list or the Khmer one, kept here so it is the same on any
    // phone. For the couple only (the caller checks). A Khmer guest with an
    // English spelling is also filed for their short link, as saveGuestNames.
    async book(id) {
      checkId(id);
      return (await json(`book/${id}`)) || { guests: [] };
    },
    async saveBook(id, input) {
      checkId(id);
      const list = Array.isArray(input?.guests) ? input.guests.slice(0, LIMITS.book) : fail(400, 'Invalid request.');
      const guests = [], seen = new Set();
      for (const g of list) {
        const name = clean(g?.name, LIMITS.guest).replace(/\n/g, ' '), english = clean(g?.english, LIMITS.guest).replace(/\n/g, ' ');
        const lang = g?.lang === 'km' ? 'km' : 'en';
        const key = `${lang}:${name.toLowerCase()}`;
        if (!name || seen.has(key)) continue;
        seen.add(key);
        // (A name stays on whichever list the couple put it — the list is only the
        // message's language; a Khmer name keeps its English spelling on either.)
        const khmer = /[\u1780-\u17ff]/.test(name);
        guests.push(english && khmer ? { name, english, lang } : { name, lang });
        if (khmer && english && nicknameKey(english))
          await store.set(`guest/${id}/${nicknameKey(english)}`, text.encode(JSON.stringify({ khmer: name })));
      }
      const saved = { guests, at: new Date(now()).toISOString() };
      await store.set(`book/${id}`, text.encode(JSON.stringify(saved)));
      return saved;
    },

    // RSVP: whether a guest is coming, and with how many. Unlike the wall it is
    // not public: guests send a reply, only the couple lists them. One reply per
    // personal link, so a guest who changes their mind replaces their answer; a
    // reply from the plain link (no guest name) is kept on its own.
    async rsvps(id) {
      checkId(id);
      const keys = (await store.keys(`rsvp/${id}/`)).slice(0, LIMITS.replies);
      const replies = (await Promise.all(keys.map(json))).filter(Boolean);
      return { replies: replies.sort((a, b) => b.at.localeCompare(a.at)) };
    },
    async reply(id, input, who = 'unknown') {
      checkId(id);
      const attending = input?.attending === 'yes' ? 'yes' : input?.attending === 'no' ? 'no' : fail(400, 'Please say whether you can come.');
      const guest = clean(input.guest, LIMITS.guest).replace(/\n/g, ' ');
      const name = clean(input.name, LIMITS.name).replace(/\n/g, ' ') || guest;
      if (!name) fail(400, 'Please write your name.');
      const party = attending === 'yes' ? Math.min(LIMITS.party, Math.max(1, Math.floor(Number(input.party)) || 1)) : 0;
      const note = clean(input.note, LIMITS.message);
      // Shares the wall's hourly limit per guest.
      const hour = Math.floor(now() / 3600000);
      const rateKey = `rate/${id}/${hour}/${await digest(who)}`;
      const count = (await json(rateKey))?.n || 0;
      if (count >= LIMITS.perHour) fail(429, 'Thank you — that is plenty for now. Please try again a little later.');
      await store.set(rateKey, text.encode(JSON.stringify({ n: count + 1 })));
      const key = guest ? `g-${(await digest('rsvp:' + guest.toLowerCase().replace(/\s+/g, ' '))).slice(0, 24)}`
        : `a-${now()}-${random().toString(36).slice(2, 10).padEnd(8, '0')}`;
      const saved = { id: key, name, attending, party, note, at: new Date(now()).toISOString() };
      if (guest) saved.guest = guest;
      await store.set(`rsvp/${id}/${key}`, text.encode(JSON.stringify(saved)));
      return saved;
    },
    async removeReply(id, key) {
      checkId(id);
      if (!REPLY.test(key)) fail(404, 'Reply not found.');
      await store.remove(`rsvp/${id}/${key}`);
      return { removed: key };
    },

    // Opens: that a personal link was opened, for the couple's guest list (the
    // team, 3 Nov). Per guest name: the first and the latest time, and how many
    // devices — each device a random id the page keeps, never an address.
    // The couple's own device (the one that has opened /manage/) does not report.
    async opens(id) {
      checkId(id);
      const keys = (await store.keys(`open/${id}/`)).slice(0, LIMITS.book);
      return { opens: (await Promise.all(keys.map(json))).filter(Boolean) };
    },
    async opened(id, input, who = 'unknown') {
      checkId(id);
      const guest = clean(input?.guest, LIMITS.guest).replace(/\n/g, ' ');
      if (!guest) fail(400, 'Invalid request.');
      const device = String(input?.device || '').replace(/[^a-z0-9]/gi, '').slice(0, 32);
      if (device.length < 8) fail(400, 'Invalid request.');
      const hour = Math.floor(now() / 3600000);
      const rateKey = `rate/${id}/${hour}/${await digest(who)}`;
      const count = (await json(rateKey))?.n || 0;
      if (count >= LIMITS.perHour * 4) fail(429, 'Please try again a little later.');
      await store.set(rateKey, text.encode(JSON.stringify({ n: count + 1 })));
      const key = `g-${(await digest('open:' + guest.toLowerCase().replace(/\s+/g, ' '))).slice(0, 24)}`;
      const was = await json(`open/${id}/${key}`);
      const at = new Date(now()).toISOString();
      const devices = [...new Set([...(was?.devices || []), await digest('device:' + device)])].slice(0, 20);
      const saved = { guest, first: was?.first || at, last: at, devices };
      await store.set(`open/${id}/${key}`, text.encode(JSON.stringify(saved)));
      return { ok: true };
    },

    // For the couple only: the caller checks who is asking.
    async remove(id, postId) {
      checkId(id);
      if (!POST.test(postId)) fail(404, 'Post not found.');
      await store.remove(`post/${id}/${postId}`);
      await store.remove(`photo/${id}/${postId}`);
      return { removed: postId };
    },
  };
}

// Guests are counted by a hash of their address, never the address itself.
async function digest(value) {
  const bytes = await crypto.subtle.digest('SHA-256', text.encode('wall:' + value));
  return [...new Uint8Array(bytes)].slice(0, 12).map(b => b.toString(16).padStart(2, '0')).join('');
}

// One HTTP surface for both hosts. `request` is a web Request; `who` identifies
// the guest for the hourly limit; `isCouple` says whether removal is allowed.
export async function handleWall(wall, request, { who, isCouple }) {
  const url = new URL(request.url);
  const m = url.pathname.match(/^\/api\/wall\/([a-z0-9-]+)(?:\/(photo|guest|rsvp)\/([0-9a-z-]+)|\/([0-9a-z-]+))?\/?$/);
  const reply = (status, body, headers = {}) => new Response(
    body instanceof Uint8Array ? body : JSON.stringify(body),
    { status, headers: { 'Content-Type': body instanceof Uint8Array ? 'image/jpeg' : 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers } });
  try {
    if (!m) fail(404, 'Not found.');
    const [, id, kind, photoId, postId] = m, isPhoto = kind === 'photo';
    if (kind === 'rsvp') {
      if (request.method !== 'DELETE') fail(405, 'Not allowed.');
      if (!(await isCouple(request))) fail(401, 'Only the couple can remove replies.');
      return reply(200, await wall.removeReply(id, photoId));
    }
    if (postId === 'opens') {
      if (request.method === 'POST') {
        let input;
        try { input = await request.json(); } catch { fail(400, 'Invalid request.'); }
        return reply(201, await wall.opened(id, input, who));
      }
      if (request.method !== 'GET') fail(405, 'Not allowed.');
      if (!(await isCouple(request))) fail(401, 'Only the couple can see who has opened it.');
      const { opens } = await wall.opens(id);
      return reply(200, { opens: opens.map(o => ({ guest: o.guest, first: o.first, last: o.last, devices: o.devices.length })) });
    }
    if (postId === 'rsvp') {
      if (request.method === 'POST') {
        let input;
        try { input = await request.json(); } catch { fail(400, 'Invalid request.'); }
        return reply(201, await wall.reply(id, input, who));
      }
      if (request.method !== 'GET') fail(405, 'Not allowed.');
      if (!(await isCouple(request))) fail(401, 'Only the couple can see the replies.');
      return reply(200, await wall.rsvps(id));
    }
    if (kind === 'guest') return request.method === 'GET' ? reply(200, await wall.guestName(id, photoId), { 'Cache-Control': 'public, max-age=60' }) : fail(405, 'Not allowed.');
    if (postId === 'guests') {
      if (request.method !== 'PUT') fail(405, 'Not allowed.');
      if (!(await isCouple(request))) fail(401, 'Only the couple can do that.');
      let input;
      try { input = await request.json(); } catch { fail(400, 'Invalid request.'); }
      return reply(200, await wall.saveGuestNames(id, input));
    }
    if (isPhoto && request.method === 'GET') return reply(200, await wall.photo(id, photoId), { 'Cache-Control': 'public, max-age=31536000, immutable' });
    if (!postId && request.method === 'GET') return reply(200, await wall.list(id));
    if (!postId && request.method === 'POST') {
      let input;
      try { input = await request.json(); } catch { fail(400, 'Invalid request.'); }
      return reply(201, await wall.add(id, input, who));
    }
    if (postId === 'book') {
      if (!(await isCouple(request))) fail(401, 'Only the couple can see the guest list.');
      if (request.method === 'GET') return reply(200, await wall.book(id));
      if (request.method !== 'PUT') fail(405, 'Not allowed.');
      let input;
      try { input = await request.json(); } catch { fail(400, 'Invalid request.'); }
      return reply(200, await wall.saveBook(id, input));
    }
    if (postId === 'wording') {
      if (request.method === 'GET') return reply(200, await wall.wording(id));
      if (request.method !== 'PUT') fail(405, 'Not allowed.');
      if (!(await isCouple(request))) fail(401, 'Only the couple can change the message.');
      let input;
      try { input = await request.json(); } catch { fail(400, 'Invalid request.'); }
      return reply(200, await wall.saveWording(id, input));
    }
    if (postId && request.method === 'DELETE') {
      if (!(await isCouple(request))) fail(401, 'Only the couple can remove posts.');
      return reply(200, await wall.remove(id, postId));
    }
    fail(405, 'Not allowed.');
  } catch (error) {
    if (error instanceof WallError) return reply(error.status, { error: error.message });
    console.error('Guest wall:', error);
    return reply(500, { error: 'The wall could not be reached. Please try again.' });
  }
}
