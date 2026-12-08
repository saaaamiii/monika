// Shared, constrained design vocabulary. Model output never becomes executable code.
export const choices = {
  typography: ['serif','script','modern'],
  layout: ['classic','editorial','minimal'],
  border: ['none','hairline','double','arch'],
  motif: ['none','botanical','geometric','classic'],
  spacing: ['compact','airy'],
  language: ['english','khmer-bilingual','khmer'],
};
export const sections = ['invitation','our-invitation','date','programme','venue','thank-you','rsvp','wishes','photos'];
export function cleanDesign(value) {
  if (!value || typeof value !== 'object') return null;
  const result = {};
  if(['olive-estate','navy-heirloom','rosewood-khmer','olive-damask','maroon-botanical','maroon-envelope','maroon-theatre','navy-baroque','burgundy-kbach','navy-drape','blush-book','ivory-garden'].includes(value.variant))result.variant=value.variant;
  // How the cover opens, where a design offers more than one way: 'simple'
  // is navy baroque v2's reel ("The Rotunda"), 'painted' the same cover and
  // reel on the painted invitation (v3, OPENING-REDESIGN-SCRIPT.md).
  if(['simple','painted'].includes(value.opening))result.opening=value.opening;
  for (const [key, values] of Object.entries(choices)) {
    if (!values.includes(value[key])) return null;
    result[key] = value[key];
  }
  if (!value.palette || !['background','ink','accent'].every(k => /^#[a-f0-9]{6}$/i.test(value.palette[k] || ''))) return null;
  result.palette = Object.fromEntries(['background','ink','accent'].map(k => [k,value.palette[k]]));
  // Optional: the invitation's signature colour and reading-page colour, for /manage/.
  for (const k of ['band','page']) if (/^#[a-f0-9]{6}$/i.test(value.palette[k] || '')) result.palette[k] = value.palette[k];
  for (const key of ['name','description','fontNotes']) result[key] = String(value[key] || '').slice(0,key === 'name' ? 100 : 600);
  const stored = Array.isArray(value.sectionOrder) ? value.sectionOrder.filter(x=>sections.includes(x)) : [];
  // RSVP came after most orders were saved: it joins just before the wishes,
  // not at the end with any other section an order predates.
  if (!stored.includes('rsvp') && stored.includes('wishes')) stored.splice(stored.indexOf('wishes'), 0, 'rsvp');
  result.sectionOrder = [...new Set([...stored,...sections])];
  return result;
}
export function pendingDesign(palette) {
  return cleanDesign({typography:'serif',layout:'minimal',border:'none',motif:'none',spacing:'airy',language:'english',palette:palette||{background:'#fffdf8',ink:'#292929',accent:'#59534c'},name:'New reference · awaiting design in chat',description:'A neutral preview while your new reference is waiting to be designed in chat.',fontNotes:'Font matching is pending.',sectionOrder:sections});
}

// The first thing a guest sees, before the page's script has run: the shared
// page says "Opening your invitation…"; a design with its own loading screen
// (Sokleng & Panhroat's navy drape, Alex & Borasy's painted navy baroque,
// Ratana & Meyhao's burgundy kbach) shows
// that screen from the first moment instead, so the guest sees one loading
// screen, never two. The server and the static export both write it into the page.
export const SHELL_MESSAGE = '<p class="loading-message">Opening your invitation…</p>';
export function guestShell(html, design) {
  const painted = design?.variant === 'navy-baroque' && design?.opening === 'painted';
  const kbach = design?.variant === 'burgundy-kbach';   // (Ratana & Meyhao: the same screen in burgundy and gold)
  const book = design?.variant === 'blush-book';        // (Alan & Nariyanne: blush and gold)
  const garden = design?.variant === 'ivory-garden';    // (Phanith & Monika: ivory and gold)
  if (design?.variant !== 'navy-drape' && !painted && !kbach && !book && !garden) return html;
  return html.replace(SHELL_MESSAGE, `<div class="dr-loader dr-loader-shell${kbach ? ' is-kbach' : book ? ' is-book' : garden ? ' is-garden' : painted ? ' is-navy-baroque' : ''}" role="status"><p lang="en">Loading your invitation</p><span aria-hidden="true"><i></i></span></div>`);
}
