// Navy baroque v2's inside letter, after Song & Phaveeda's: one clean centred
// column on cream, every section headed alike (Khmer title, English subtitle,
// small gold ornament), a light floral border at the top and foot of the
// screen (generated-design.css), and English for the practical parts (the
// design is khmer-bilingual).
//
// What this script adds is the Khmer letter as one page: the couple's gold
// scroll curving down above it and up beneath it, the letter between, shrunk
// only when it would not fit between the corner buttons and the menu.
//
// (The earlier per-section illustrations are kept in
// output/versions/kinly-borasy-v2-illustrated-letter/.)

export function decorate(root, { scroller, painted = false, info = {} }) {
  // The small motif on rules, the rail and day markers: the couple's own —
  // navy's quatrefoil, or one lotus of Ratana & Meyhao's kbach lattice.
  // (Sokleng & Panhroat's drape: the gold rosette from their card's corner.)
  // (Alan & Nariyanne's book: the rosette at the heart of their frame's diamonds.)
  // (Phanith & Monika's garden: the small gold fleur at the foot of their envelope's flap.)
  const motif = root.querySelector('.e-kbach') ? '/assets/kb-lotus.png' : root.querySelector('.e-drape') ? '/assets/dr-rosette.png' : root.querySelector('.e-book') ? '/assets/an-motif.png' : root.querySelector('.e-garden') ? '/assets/pm-motif.png' : '/assets/nb-motif.png';
  // A couple's own set worn over this layout keeps its own letter and date.
  const skinned = /\/(kb|dr|an|pm)-/.test(motif);
  // (The garden is set in the same faces as the drape: their print's body face,
  // Kantumruy Pro, and Moul for its Krasar headings.)
  const drape = motif.includes('/dr-'), garden = motif.includes('/pm-');
  // v3 is set in the printed invitation's own faces: every Khmer heading and
  // name (WeddingKhmer) in Khmer OS Muol Light, every Khmer text line
  // (WeddingKhmerBody) in Khmer OS. Declared again under the page's own family
  // names, after its stylesheets, so these win (the later rule does) on this
  // invitation only, wherever the design names them.
  let faces = null;
  if (painted) {
    faces = document.createElement('style');
    // (The drape set's own faces instead: Moul for headings — their print's
    // Krasar cannot be had for the web — and Kantumruy Pro, their body face,
    // a variable font, so its bold is real.)
    // (Alan & Nariyanne's book: their print's own faces — Khmer OS Muol Light for
    // the headings and gold lines, Khmer OS Battambang for the text.)
    const book = !!root.querySelector('.e-book');
    faces.textContent = book
      ? "@font-face{font-family:WeddingKhmer;src:url('/fonts/khmeros-muollight.ttf') format('truetype');font-weight:400;font-display:swap}" +
        "@font-face{font-family:WeddingKhmerBody;src:url('/fonts/battambang.ttf') format('truetype');font-weight:400;font-display:swap}" +
        "@font-face{font-family:WeddingKhmerBody;src:url('/fonts/battambang-bold.ttf') format('truetype');font-weight:700;font-display:swap}"
      : drape || garden
      ? "@font-face{font-family:WeddingKhmer;src:url('/fonts/moul.ttf') format('truetype');font-weight:400;font-display:swap}" +
        "@font-face{font-family:WeddingKhmerBody;src:url('/fonts/kantumruy-pro.ttf') format('truetype');font-weight:100 900;font-display:swap}"
      : "@font-face{font-family:WeddingKhmer;src:url('/fonts/khmeros-muollight.ttf') format('truetype');font-weight:400;font-display:swap}" +
        "@font-face{font-family:WeddingKhmerBody;src:url('/fonts/khmeros.ttf') format('truetype');font-weight:400 700;font-display:swap}";
    document.head.append(faces);
  }
  // The page measures where each line sits, to fade lines as they scroll away.
  // Moving the letter into its page changes those places, and the fonts load
  // late, so it is told to measure again (its resize handler does that).
  let remeasure = 0;
  const measureAgain = () => { clearTimeout(remeasure); remeasure = setTimeout(() => dispatchEvent(new Event('resize')), 60); };

  const letter = root.querySelector('#invitation .e-km-letter');
  let fitLetter = null, page = null, ro = null, restoreCrest = null;
  if (letter && painted) {
    // The painted invitation (v3) now resembles the printed letter (the
    // client's request): the couple's own card from their PDF
    // (scripts/navy_letter_card.py) on its navy damask — the shaped top with
    // its gold and periwinkle border, its straight sides repeated down as far
    // as the words need at reading size, and the gold-scroll pocket at the
    // foot holding the thanks and the date mark as printed. The words are live.
    page = document.createElement('div');
    page.className = 'nv-kmpage nv-kmpage-painted nv-kmcard';
    letter.before(page);
    const top = document.createElement('div'), body = document.createElement('div'), pocket = document.createElement('div');
    top.className = 'nv-kc-top';
    body.className = 'nv-kc-body';
    pocket.className = 'nv-kc-pocket';
    top.setAttribute('aria-hidden', 'true');
    body.append(letter);
    // The crest crowns the letter, above its title (the team's sketch); the
    // couple's names then sit side by side in equal halves.
    const crestHome = letter.querySelector('.e-km-couple>.e-crest-art');
    let crestNext = null;
    // (Ratana & Meyhao keep their lettering in the couple row, between the
    // names, as their own letter sets it.)
    // (Alex & Borasy, 9 Nov: the emblem between the groom's and bride's names, not above the title.)
    if (crestHome && !skinned && !root.querySelector('.e-straight')) { crestNext = crestHome.nextElementSibling; crestHome.classList.add('nv-km-crown'); letter.prepend(crestHome); }
    restoreCrest = () => { if (crestHome && crestNext) { crestHome.classList.remove('nv-km-crown'); crestNext.before(crestHome); } };
    // Opened by the same gold rule and motif as the English letter, so the two read as a pair.
    const rule = document.createElement('div');
    rule.className = 'nv-en-rule nv-km-rule';
    rule.setAttribute('aria-hidden', 'true');
    rule.innerHTML = `<i></i><img src="${motif}" alt=""><i></i>`;
    body.prepend(rule);
    const km = n => String(n).replace(/\d/g, d => '០១២៣៤៥៦៧៨៩'[d]);
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(info.date || '');
    pocket.innerHTML = `<p class="nv-kc-thanks" lang="km">សូមអរគុណ!</p>${m ? `<p class="nv-kc-mark" lang="km">អប ${km(m[3])}.${km(m[2])}.${km(m[1])}</p>` : ''}`;
    page.append(top, body, pocket);
    document.fonts?.ready.then(measureAgain);
  } else if (letter) {
    page = document.createElement('div');
    page.className = 'nv-kmpage';
    letter.before(page);
    page.append(letter);
    // As tall as the letter, so the scrolls wrap it; never taller than the
    // screen between the buttons and the menu (--kmpage-max, read by a probe).
    const probe = document.createElement('i');
    probe.style.cssText = 'position:absolute;visibility:hidden;height:var(--kmpage-max)';
    page.append(probe);
    fitLetter = () => {
      letter.style.zoom = '';
      const cs = getComputedStyle(page);
      const room = probe.getBoundingClientRect().height - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      const need = letter.getBoundingClientRect().height;
      if (room > 0 && need > room) letter.style.zoom = Math.max(.62, room / need).toFixed(3);
    };
    fitLetter();
    document.fonts?.ready.then(() => { fitLetter(); measureAgain(); });
    addEventListener('resize', fitLetter, { passive: true });
    // The invitation is laid out while still closed (everything measures
    // zero); fit again whenever the scroller takes its size — on opening, on
    // turning the phone.
    if (typeof ResizeObserver !== 'undefined') {
      let last = 0;
      ro = new ResizeObserver(() => { const h = scroller.clientHeight; if (h && h !== last) { last = h; fitLetter(); measureAgain(); } });
      ro.observe(scroller);
    }
  }
  // ── The painted invitation's day (v3) ──────────────────────────────────
  // A classic save-the-date, clean: the month spaced in small capitals, then
  // the weekday and the hour between fine gold rules either side of the day
  // itself, large in gold; the year beneath, and the day in the couple's own
  // Khmer words (their card's line). The rules draw outward as it comes into
  // view. The countdown below is set as plain figures (CSS). No month grid.
  let dateCard = null, monthPage = null;
  const dateSec = root.querySelector('#date');
  // (Switched off for now: the team asked for Song & Phaveeda's calendar, the design's own
  // month page, which shows when this is off. Set OWN_CALENDAR to bring the arched one back.)
  const OWN_CALENDAR = false;
  if (OWN_CALENDAR && painted && dateSec && /^\d{4}-\d{2}-\d{2}$/.test(info.date || '')) {
    const d = new Date(`${info.date}T00:00:00`);
    const month = d.toLocaleDateString('en-GB', { month: 'long' }), weekday = d.toLocaleDateString('en-GB', { weekday: 'long' });
    const [h, m] = String(info.time || '').split(':').map(Number);
    const time = Number.isFinite(h) ? `${(h % 12) || 12}:${String(m || 0).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}` : '';
    const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    // The month in an arch — the shaped top of the couple's printed letter
    // card, in its gold · periwinkle · gold — crowned by their gold motif; the
    // day bloomed with the motif behind it and ringed in gold (drawn as it
    // comes into view). Beneath: the weekday and the hour, then their Khmer line.
    const y = d.getFullYear(), mo = d.getMonth(), lead = new Date(y, mo, 1).getDay(), count = new Date(y, mo + 1, 0).getDate();
    const cells = Array.from({ length: lead }, () => '<i></i>').concat(Array.from({ length: count }, (_, k) => k + 1 === d.getDate()
      ? `<i class="is-day"><img src="${motif}" alt=""><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17"/></svg><span>${k + 1}</span></i>`
      : `<i>${k + 1}</i>`));
    dateCard = document.createElement('div');
    dateCard.className = 'nv-sd nv-cal';
    dateCard.setAttribute('role', 'img');
    dateCard.setAttribute('aria-label', `${weekday}, ${d.getDate()} ${month} ${y}${time ? `, ${time}` : ''}`);
    dateCard.innerHTML =
      `<div class="nv-cal-arch" aria-hidden="true">` +
      `<p class="nv-cal-km" lang="km">ខែ${['មករា','កុម្ភៈ','មីនា','មេសា','ឧសភា','មិថុនា','កក្កដា','សីហា','កញ្ញា','តុលា','វិច្ឆិកា','ធ្នូ'][mo]} ${String(y).replace(/\d/g, c => '០១២៣៤៥៦៧៨៩'[c])}</p>` +
      `<p class="nv-cal-month">${month}<span>${y}</span></p>` +
      `<div class="nv-cal-grid">${'SMTWTFS'.split('').map(c => `<b>${c}</b>`).join('')}${cells.concat(Array.from({ length: (7 - cells.length % 7) % 7 }, () => '<i></i>')).join('')}</div></div>` +
      `<p class="nv-cal-when" aria-hidden="true"><span>${weekday}</span><i></i><span>${time || ''}</span></p>` +
      (info.kmDate ? `<p class="nv-sd-km" lang="km" aria-hidden="true">${esc(info.kmDate)}</p>` : '');
    monthPage = dateSec.querySelector('.e-month');
    if (monthPage) monthPage.replaceWith(dateCard);
    else dateSec.querySelector('.e-reveal')?.append(dateCard);
    dateSec.classList.add('nv-date-painted');
  }

  // ── v3's countdown, after the team's mock-up ──────────────────────────
  // The page's own ticking countdown (and its caption), lifted into a navy
  // panel between carved gold edges with a gold filigree cartouche
  // (nv-countdown.webp, the mock-up with its words painted out); the date and
  // hour beneath it. Put back where it was on dispose.
  let cdPanel = null, cdHome = null;
  const kmOnly = info.language === 'khmer';
  // (Ratana & Meyhao keep the house date section, as Song & Phaveeda's: the
  // month calendar, the countdown and its caption, in their own colours.)
  const cdBox = painted && !skinned && dateSec?.querySelector('.e-countdown');
  if (cdBox && /^\d{4}-\d{2}-\d{2}$/.test(info.date || '')) {
    const d = new Date(`${info.date}T00:00:00`);
    const [h, m] = String(info.time || '').split(':').map(Number);
    const when = Number.isFinite(h) ? `${(h % 12) || 12}:${String(m || 0).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}` : '';
    cdHome = document.createComment('countdown');
    cdBox.before(cdHome);
    cdPanel = document.createElement('div');
    cdPanel.className = 'nv-cd';
    cdPanel.setAttribute('data-hold', '');   // the page's line fade leaves it whole
    // Built from the mock-up's parts (scripts/navy_countdown_parts.py): the
    // carved edges full width, the navy field the page's own, the filigree
    // drawn round the live words.
    cdPanel.innerHTML = `<div class="nv-cd-edge is-top" aria-hidden="true"><i class="nv-cd-glint"></i></div>` +
      `<div class="nv-cd-field"><div class="nv-cd-frame" aria-hidden="true"></div><div class="nv-cd-body">` +
      `<p class="nv-cd-title" lang="${kmOnly ? 'km' : 'en'}">${kmOnly ? 'ថ្ងៃរាប់ថយក្រោយ' : 'Counting down to forever'}</p><div class="nv-cd-dials"></div>` +
      `<div class="nv-cd-rule" aria-hidden="true"><i></i><b></b><i></i></div>` +
      `<p class="nv-cd-when" lang="en">${d.getDate()} ${d.toLocaleDateString('en-GB', { month: 'long' })} ${d.getFullYear()}${when ? `<br>${when}` : ''}</p></div></div>` +
      `<div class="nv-cd-edge is-bottom" aria-hidden="true"><i class="nv-cd-glint"></i></div>`;
    cdPanel.querySelector('.nv-cd-dials').append(cdBox);
    dateSec.querySelector('.e-countdown-caption')?.classList.add('nv-cd-hidden');
    const calBtn = dateSec.querySelector('.calendar-button');
    calBtn?.before(cdPanel);
    // The calendar button inside the navy panel, under the day and hour (Alex &
    // Borasy, 4 Nov); put back after the panel on dispose.
    if (calBtn) { cdPanel.querySelector('.nv-cd-body').append(calBtn); calBtn.classList.add('nv-cd-cal'); }
    dateSec.classList.add('nv-has-cd');
    if(!dateSec.querySelector('.e-overline')){
      const subtitle=document.createElement('span');subtitle.className='e-overline nv-date-subtitle';subtitle.lang='en';subtitle.textContent='OUR WEDDING DAY';
      dateSec.querySelector('h2')?.after(subtitle);
    }
  }

  // ── Sokleng & Panhroat's countdown (the team's design, 3 Nov): a navy
  // velvet panel under a fringed swag, hydrangeas and a carved rail at its
  // foot (drape_scenes.py countdown); in it, in gold, one line in the guest's
  // language, the page's own ticking countdown, a rule with
  // their rosette, the day and hour, and the calendar button. English in both
  // views, as the countdown's figures and date are. Put back on dispose.
  let drCd = null, drCdHome = null, drCalHome = null, drFit = null;
  const drCount = drape && dateSec?.querySelector('.e-countdown');
  const drCal = drCount && dateSec.querySelector('.calendar-button');
  if (drCount && drCal && /^\d{4}-\d{2}-\d{2}$/.test(info.date || '')) {
    const d = new Date(`${info.date}T00:00:00`);
    const [h, m] = String(info.time || '').split(':').map(Number);
    const when = Number.isFinite(h) ? `${(h % 12) || 12}:${String(m || 0).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}` : '';
    drCdHome = document.createComment('countdown'); drCount.before(drCdHome);
    drCalHome = document.createComment('calendar'); drCal.before(drCalHome);
    drCd = document.createElement('div');
    drCd.className = 'dr-cd';
    drCd.setAttribute('data-hold', '');
    // One line over the figures, in the guest's language, as Alex & Borasy's
    // panel has it (the team, 3 Nov): the Khmer words, or "Counting down to forever".
    drCd.innerHTML = (kmOnly ? '<p class="dr-cd-script" lang="km">ថ្ងៃរាប់ថយក្រោយ</p>' : '<p class="dr-cd-script" lang="en">Counting down to forever</p>') +
      '<div class="dr-cd-dials"></div><div class="dr-cd-rule" aria-hidden="true"><i></i><img src="/assets/dr-rosette.png" alt=""><i></i></div>' +
      `<p class="dr-cd-date" lang="en">${d.toLocaleDateString('en-GB', { weekday: 'long' })}, ${d.getDate()} ${d.toLocaleDateString('en-GB', { month: 'long' })} ${d.getFullYear()}</p>` +
      (when ? `<p class="dr-cd-time" lang="en">${when}</p>` : '') + '<div class="dr-cd-act"></div>';
    drCd.querySelector('.dr-cd-dials').append(drCount);
    drCd.querySelector('.dr-cd-act').append(drCal);
    (dateSec.querySelector('.e-month') || drCdHome).before(drCd);
    dateSec.classList.add('dr-has-cd');
    // Edge to edge under the page border, whatever the column's own offset:
    // measured, so no strip of paper shows on either side.
    drFit = () => {
      const st = root.querySelector('.e-stage'); if (!st || !drCd.isConnected) return;
      drCd.style.marginLeft = '0px';
      // From the layout itself (offsetLeft), not the screen: the section's
      // reveal slides it in, and a measurement taken mid-slide left a strip.
      let off = 0;
      for (let n = drCd; n && n !== st; n = n.offsetParent) off += n.offsetLeft;
      drCd.style.setProperty('--w', `${st.clientWidth}px`);
      drCd.style.marginLeft = `${-off}px`;
    };
    drFit(); requestAnimationFrame(drFit); addEventListener('resize', drFit);
    root.querySelector('.e-stage')?.addEventListener('e-opened', drFit); document.fonts?.ready.then(drFit);
  }

  // ── v3's wishes: a short intro under the heading, then the form written
  // into the couple's printed pocket letter (below). Undone on dispose.
  let wishCard = null, wishIntro = null, wishPocket = null;
  const wishForm = painted && root.querySelector('#wishes .e-wish-form');
  if (wishForm) {
    const crestSrc = root.querySelector('.e-crest-art img')?.getAttribute('src');
    wishIntro = document.createElement('p');
    wishIntro.className = 'nv-wish-intro';
    wishIntro.textContent = kmOnly ? 'សូមផ្ញើសេចក្តីស្រឡាញ់ និងពាក្យជូនពរដល់គូស្វាមីភរិយា ដើម្បីរក្សាទុកជាអនុស្សាវរីយ៍។' : 'Send the couple your love and blessings. Every wish is kept here for them to read on their day and long after.';
    // The couple's own printed letter: its arched card (nv-c-top, the sides
    // nv-c-side), the crest under the arch, the cover's name box for the
    // guest's name, ruled notepaper for the wish, and the pocket (nv-c-pocket)
    // whose gold scroll cradles the button where the print holds the names.
    wishCard = document.createElement('div');
    wishCard.className = 'nv-wletter';
    wishCard.innerHTML = '<i class="nv-wl-top" aria-hidden="true"></i><div class="nv-wl-body">' +
      (crestSrc ? `<img class="nv-wl-crest" src="${crestSrc}" alt="">` : '') + '</div>';
    wishForm.before(wishIntro, wishCard);
    wishCard.lastChild.append(wishForm);
    // Written as a note: "Dear Kenly & Borasy," over the ruled wish, then
    // "With love," and the guest's name on a signature line. The fields keep
    // their own aria-labels; the name moves below the wish (put back on dispose).
    const nm = wishForm.querySelector('.e-wish-name'), tx = wishForm.querySelector('.e-wish-text');
    const given = n => String(n || '').trim().split(/\s+/).pop();
    const [g, b] = ((kmOnly ? info.couple?.km : info.couple?.en) || []).map(given);
    const note = (cls, text) => { const p = document.createElement('p'); p.className = 'nv-wl-note ' + cls; p.textContent = text; return p; };
    if (nm && tx) {
      tx.dataset.nvPlaceholder = tx.placeholder;
      tx.placeholder = kmOnly && root.querySelector('.e-straight') ? 'សូមសរសេរនៅទីនេះ' : 'Type here';   // (in Khmer on Alex & Borasy's, 4 Nov)
      const dear = note('nv-wl-dear', kmOnly ? 'ជូនចំពោះគូស្វាមីភរិយា' : 'Dear bride and groom,');
      // (Alex & Borasy, 4 Nov: "To the bride and groom", not their names.)
      const straightIn = !!root.querySelector('.e-straight');
      if (straightIn) dear.textContent = kmOnly ? 'ជូនចំពោះកូនកំលោះ និងកូនក្រមុំ' : 'To the bride and groom,';
      else if (g && b) {
        // Each name kept whole (nv-name): Khmer has no spaces inside a name,
        // so a narrow card could otherwise break one between its syllables.
        const whole = t => { const n = document.createElement('span'); n.className = 'nv-name'; n.textContent = t; return n; };
        dear.textContent = '';
        dear.append(kmOnly ? 'ជូនចំពោះ ' : 'Dear ', whole(g), kmOnly ? ' និង ' : ' & ', whole(b), kmOnly ? '' : ',');
      }
      tx.before(dear);
      tx.after(note('nv-wl-sign', kmOnly ? 'ដោយក្តីស្រឡាញ់' : 'With love,'), nm);
    }
    wishPocket = document.createElement('div');
    wishPocket.className = 'nv-wl-pocket';
    wishPocket.append(...[wishForm.querySelector('button'), wishForm.querySelector('.e-wish-status')].filter(Boolean));
    wishForm.append(wishPocket);
  }

  // ── v3's English names write themselves on as they come into view ─────
  // As the opening writes the names: the team's calligraphy (nv-name-kb.webp)
  // as two layers — Kenly, then Borasy, parted by their strokes — each revealed left to right behind a soft pen edge with a
  // gold glint at its tip (the opening's .nv-band / .nv-glint, driven by
  // --draw 0 → 1). Shown finished under reduced motion.
  let nameArt = null, nameRaf = 0;
  const nameBox = painted && root.querySelector('.nv-en-script');
  if (nameBox) {
    nameArt = document.createElement('div');
    nameArt.className = 'nv-en-draw';
    nameArt.setAttribute('aria-hidden', 'true');
    // (The client, 28 Oct 2026: the couple's crest here, not the names — their
    // full names are written beneath it. It rises gently as it comes into view.)
    const crestSrc = root.querySelector('.e-crest-art img')?.getAttribute('src');
    nameArt.innerHTML = crestSrc ? `<img class="nv-en-crest" src="${crestSrc}" alt="">` : '';
    nameBox.classList.add('nv-en-drawn');
    nameBox.append(nameArt);
    nameArt.style.setProperty('--draw', '0');
  }
  const writeNames = () => {
    if (!nameArt || !nameArt.querySelector('.nv-band')) return;
    const t0 = performance.now(), D = 2800;
    const step = now => { const u = Math.min(1, (now - t0) / D), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      nameArt.style.setProperty('--draw', e.toFixed(4)); if (u < 1) nameRaf = requestAnimationFrame(step); };
    nameRaf = requestAnimationFrame(step);
  };

  // ── Dividers ──────────────────────────────────────────────────────────
  // As in the team's inside-page reference, the sections are parted by
  // full-width artwork of their own, each with its own movement; the
  // sections themselves stay clean. A divider sits between two sections and
  // never over text. It plays once as it comes into view (.nv-in), then lives
  // on quietly; under reduced motion it stands in its finished pose.
  // Each piece's own pixel size (output/navy-rotunda/assets.json), so its room is
  // kept before it loads and the page below never jumps (a menu tap lands true).
  const SIZE = { balustrade: [952, 209], lattice: [990, 194], tiles: [989, 165], windows: [954, 321], cornice: [1022, 172], columns: [927, 292] };
  const art = (src, cls, extra = '') => { const wh = SIZE[(/nv-r-div-(\w+)/.exec(src) || [])[1]];
    return `<img class="nv-d ${cls}" src="${src}" alt="" loading="lazy" decoding="async"${wh ? ` width="${wh[0]}" height="${wh[1]}"` : ''}${extra}>`; };
  const FLAMES = [[.158, .49], [.262, .38], [.377, .26], [.501, .08], [.626, .263], [.738, .39], [.842, .495]];
  const DIVIDERS = {
    // Pieces of the photos' building between the sections (The Rotunda).
    date: ['r-windows', `${art('/assets/nv-r-div-windows.webp', 'is-windows')}<i class="nv-glow"></i>`],
    programme: ['r-balustrade', art('/assets/nv-r-div-balustrade.webp', 'is-balustrade')],
    venue: ['r-cornice', art('/assets/nv-r-div-cornice.webp', 'is-cornice')],
    'thank-you': ['r-tiles', art('/assets/nv-r-div-tiles.webp', 'is-tiles')],
    wishes: ['r-lattice', `${art('/assets/nv-r-div-lattice.webp', 'is-lattice')}<i class="nv-shine"></i>`],
    photos: ['r-columns', art('/assets/nv-r-div-columns.webp', 'is-columns')],
  };

  const dividers = [];
  // v3 follows the printed set: the sections are parted by the letter card's
  // own border, a fine gold–periwinkle–gold band, with the couple's gold motif.
  const BAND = ['band', `<i class="nv-band-line"></i><img class="nv-band-motif" src="${motif}" alt=""><i class="nv-band-line"></i>`];
  // (The team asked for the Rotunda's art back between the sections, 2026-10-25;
  // BAND is kept for a plainer look.)
  // (v3: the Rotunda pieces are taken out at the team's request, 2026-10-27,
  // until dividers drawn for the cover arrive — output/navy-section-dividers/.)
  const parts = painted ? {} : DIVIDERS;
  for (const [id, [kind, html]] of Object.entries(parts)) {
    const sec = root.querySelector(`#${id}`);
    if (!sec) continue;
    const d = document.createElement('div');
    d.className = `nv-div nv-div-${kind}`;
    d.setAttribute('aria-hidden', 'true');
    d.innerHTML = html;
    sec.before(d);
    dividers.push(d);
  }
  // The programme: a fine gold line down the times, and the couple's small
  // gold flower travelling down it with the scroll (it rests two fifths of the
  // way down the screen); each time lights as the flower reaches it.
  const agenda = root.querySelector('#programme .e-agenda');
  let onScroll = null, rail = null;
  if (agenda) {
    agenda.classList.add('nv-track');
    rail = document.createElement('div');
    rail.className = 'nv-rail';
    rail.setAttribute('aria-hidden', 'true');
    rail.setAttribute('data-hold', '');   // the page's line fade leaves it alone
    rail.innerHTML = `<i class="nv-rail-line"></i><i class="nv-rail-fill"></i><img class="nv-rail-flower" src="${motif}" alt="">`;
    agenda.prepend(rail);
    const events = [...agenda.querySelectorAll('.e-event')];
    // v3: a small gold node on the line at each entry, which fills as the
    // line reaches it — instead of a flower riding the line on its own.
    // They sit on the line itself (which holds still), not in the entries
    // (which recede as they scroll away), each at its entry's middle.
    let nodes = [], days = [];
    if (painted) {
      agenda.classList.add('nv-track-nodes');
      nodes = events.map(() => { const n = document.createElement('i'); n.className = 'nv-node'; rail.append(n); return n; });
      // Each day heading: the day itself large and bold, its date quieter
      // beneath. The heading's text is unchanged, only wrapped.
      for (const h of agenda.querySelectorAll('.e-agenda-day')) {
        const m = h.textContent.match(/^(Day \S+|កម្មវិធីថ្ងៃទី\S+)\s*(?:·\s*)?(.+)$/);
        if (!m) continue;
        h.dataset.nvDay = h.textContent;
        h.classList.add('nv-day-split');
        h.innerHTML = '<span class="nv-day-name"></span><span class="nv-day-date"></span>';
        h.firstChild.textContent = m[1]; h.lastChild.textContent = m[2];
        // Alex & Borasy (straightIn, 3 Nov): one line, the date first and the
        // day after it — "Sunday, 20 December 2026 (Day 1)".
        if (root.querySelector('.e-straight')) {
          const n = { one: 1, two: 2, three: 3, four: 4 }[m[1].replace(/^Day\s+/, '').toLowerCase()];
          const km = /^កម្មវិធីថ្ងៃទី(\S+)/.exec(m[1]);
          h.classList.add('nv-day-line');
          h.textContent = km ? m[2] + ' ' : `${m[2]} (Day ${n || m[1].replace(/^Day\s+/, '')})`;
          // (In Khmer the day goes in the lighter text face: Moul's brackets are heavy.)
          // (The day in the heading's own Moul; only its brackets in the lighter face, Moul's being heavy.)
          if (km) { const b = t => { const x = document.createElement('span'); x.className = 'nv-day-which'; x.textContent = t; return x; }; h.append(b('('), `ថ្ងៃទី${km[1]}`, b(')')); }
        }
      }
      // One line per day, so the first day's line ends before the second
      // day's heading instead of running on through it.
      let day = null;
      for (const el of agenda.children) {
        if (el.classList.contains('e-agenda-day')) days.push(day = { events: [] });
        else if (el.classList.contains('e-event')) (day || days[days.push(day = { events: [] }) - 1]).events.push(el);
      }
      days = days.filter(d => d.events.length);
      if (days.length > 1) {
        agenda.classList.add('nv-track-days');
        for (const d of days) { d.seg = document.createElement('i'); d.seg.className = 'nv-rail-seg'; d.seg.innerHTML = '<b></b>'; rail.append(d.seg); }
      } else days = [];
    }
    const update = () => {
      const r = agenda.getBoundingClientRect(), view = scroller.getBoundingClientRect();
      const y = Math.max(0, Math.min(r.height, view.top + view.height * .4 - r.top));
      rail.style.setProperty('--y', `${y.toFixed(1)}px`);
      for (const d of days) {
        const first = d.events[0], last = d.events[d.events.length - 1];
        const top = first.offsetTop + first.offsetHeight / 2 - 20, end = last.offsetTop + last.offsetHeight / 2 + 20;
        d.seg.style.top = `${top.toFixed(1)}px`;
        d.seg.style.height = `${(end - top).toFixed(1)}px`;
        d.seg.style.setProperty('--f', `${Math.max(0, Math.min(end - top, y - top)).toFixed(1)}px`);
      }
      if (painted) events.forEach((ev, i) => {
        const mid = ev.offsetTop + ev.offsetHeight / 2;
        nodes[i].style.top = `${mid.toFixed(1)}px`;
        nodes[i].classList.toggle('is-on', mid <= y);
        ev.classList.toggle('is-passed', mid <= y);
      });
      else for (const ev of events) ev.classList.toggle('is-passed', ev.offsetTop + 12 <= y);
    };
    let frame = 0;
    onScroll = () => { if (!frame) frame = requestAnimationFrame(() => { frame = 0; update(); }); };
    scroller.addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll, { passive: true });
    update();
  }

  // ── The navy & gold border (the team's border kit) ──────────────────────
  // A solid navy band round the screen (their #1c2b4a, the gatefold's damask
  // faint in it) with a gold filigree along its inner edge, gold baroque
  // corners, a gold ornament at the middle of the top and the foot, gold sprigs
  // swaying beside the corners, and now and then a gold swallow flying along
  // the top. A light runs along the gold as the guest scrolls; a touch makes
  // the nearest corner glint. Drawn to the screen's size, held while the letter
  // scrolls inside it, brought in as the opening's last page gives way.
  const stage = root.querySelector('.e-stage');
  let frame = null, drawFrame = null, onFrameScroll = null, onTap = null;
  if (stage) {
    frame = document.createElement('div');
    frame.className = 'nv-frame nv-frame-kit';
    frame.setAttribute('aria-hidden', 'true');
    stage.append(frame);
    drawFrame = () => {
      const W = stage.clientWidth, H = stage.clientHeight;
      if (!W || !H) return;
      if (painted) return drawPainted(W, H);
      const band = Math.round(Math.max(12, Math.min(16, W * .036)));   // navy
      const edge = Math.round(band * .82);                               // gold filigree
      const C = Math.round(Math.max(72, Math.min(96, W * .22)));         // corner
      const inner = band + edge;
      frame.style.cssText = `--band:${band}px;--edge:${edge}px;--c:${C}px;--w:${W}px`;
      frame.innerHTML =
        '<i class="nv-k-band"></i>' +
        ['t', 'b', 'l', 'r'].map(k => `<i class="nv-k-edge is-${k}"></i>`).join('') +
        '<i class="nv-k-glint"></i>' +
        ['tl', 'tr', 'bl', 'br'].map(k => `<i class="nv-k-corner is-${k}"></i>`).join('') +
        '<i class="nv-k-centre is-t"></i><i class="nv-k-centre is-b"></i>' +
        '<img class="nv-k-sprig is-tl" src="/assets/nv-r-sprig-2.webp" alt=""><img class="nv-k-sprig is-tr" src="/assets/nv-r-sprig-2.webp" alt="">' +
        '<img class="nv-k-sprig is-bl" src="/assets/nv-r-sprig-4.webp" alt=""><img class="nv-k-sprig is-br" src="/assets/nv-r-sprig-4.webp" alt="">' +
        '<div class="nv-k-bird"><img class="is-up" src="/assets/nv-r-bird-up.webp" alt=""><img class="is-down" src="/assets/nv-r-bird-down.webp" alt=""></div>';
      // The page lives inside the border: the scroller within the gold, the
      // two buttons on the sides just below the corners.
      stage.style.setProperty('--nv-rule-x', `${inner + 4}px`);
      stage.style.setProperty('--nv-rule-y', `${inner + 4}px`);
      stage.style.setProperty('--nv-corner-h', `${C + 6}px`);
      stage.style.setProperty('--nv-btn-x', `${Math.max(2, band + edge / 2 - 18)}px`);
      stage.style.setProperty('--nv-btn-y', `${C + 22}px`);
    };
    // The painted invitation's border (v3): lighter, after its own album
    // frames — the same slim gold double rule with small acanthus corners
    // (nv-r-photo-frame.webp as a border-image), a fine ivory margin outside
    // it, no navy; one watercolour bud hanging at the top right and one
    // magnolia stem rising at the bottom left, both swaying. Nothing else.
    const drawPainted = (W) => {
      // The couple's gatefold leaf frame in gold alone (nv-c-frame-gold): its
      // double gold rule with the letter card's periwinkle between, and the
      // corner filigree, close to the screen's edge; no navy.
      // (Navy again — the client: "the physical invite is all blue": the leaf
      // frame itself, nv-c-frame.webp, navy damask band, gold rules, corners.)
      // (Its outer navy margin trimmed, nv-c-frame-slim.webp, for more room.)
      const B = Math.round(Math.max(46, Math.min(60, W * .14)));         // the corner art
      // (Sokleng & Panhroat's drape: their navy and gold border, dr-border-b.png,
      // drawn at half the corner; its piping ends 19/40 of the way in.)
      // (Phanith & Monika's garden: their card's gold double rule, pm-frame.png,
      // drawn at the corner's size; its rule ends 50/190 of the way in.)
      const inner = drape ? Math.round(B * .5 * 19 / 40) : garden ? Math.round(B * 50 / 190) : Math.round(B * 56 / 223);
      frame.className = 'nv-frame nv-frame-kit nv-frame-painted nv-frame-card';
      frame.style.cssText = `--b:${B}px`;
      frame.innerHTML = '<i class="nv-pf-rule"></i>';
      // The page reaches right to the inner gold rule (a full-width piece — the
      // countdown — tucks under it, no ivory gap); text keeps its own padding.
      stage.style.setProperty('--nv-rule-x', `${inner - 1}px`);
      stage.style.setProperty('--nv-rule-y', `${inner + 6}px`);
      stage.style.setProperty('--nv-corner-h', `${B + 8}px`);
    };
    drawFrame();
    addEventListener('resize', drawFrame, { passive: true });
    // The light along the gold follows the scroll.
    onFrameScroll = () => {
      const max = Math.max(1, scroller.scrollHeight - scroller.clientHeight);
      frame.style.setProperty('--run', (scroller.scrollTop / max).toFixed(4));
    };
    scroller.addEventListener('scroll', onFrameScroll, { passive: true });
    onFrameScroll();
    // A touch makes the nearest corner glint.
    onTap = e => {
      if (!stage.classList.contains('is-open') || stage.classList.contains('nv-at-prologue')) return;
      const r = stage.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      const k = (y < r.height / 2 ? 't' : 'b') + (x < r.width / 2 ? 'l' : 'r');
      const c = frame.querySelector(`.nv-k-corner.is-${k}`);
      if (!c) return;
      c.classList.remove('is-tap'); void c.offsetWidth; c.classList.add('is-tap');
    };
    stage.addEventListener('pointerdown', onTap, { passive: true });
  }

  // The opening's last page (the garden and the calligraphy) is kept clear of
  // the corner buttons and the menu; they come in once the guest scrolls on.
  let onTopScroll = null;
  if (stage) {
    const prologue = root.querySelector('.np-prologue');
    // Measured each time: the scroller has no size until the invitation opens.
    onTopScroll = () => stage.classList.toggle('nv-at-prologue', scroller.scrollTop < (prologue?.offsetHeight || stage.clientHeight) * .45);
    onTopScroll();
    scroller.addEventListener('scroll', onTopScroll, { passive: true });
  }

  let io = null;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealed = [...dividers, dateCard, cdPanel, nameArt].filter(Boolean);   // each plays once as it comes into view
  if (reduced || typeof IntersectionObserver === 'undefined') { revealed.forEach(d => d.classList.add('nv-in')); nameArt?.style.setProperty('--draw', '1'); }
  else {
    io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('nv-in'); io.unobserve(x.target); if (x.target === nameArt) writeNames(); } }),
      { root: scroller, rootMargin: '0px 0px -12% 0px', threshold: .2 });
    revealed.forEach(d => io.observe(d));
  }

  measureAgain();

  return {
    dispose() {
      cancelAnimationFrame(nameRaf); nameArt?.remove(); nameBox?.classList.remove('nv-en-drawn');
      if (wishCard && wishForm) { if (wishPocket) { wishForm.append(...wishPocket.childNodes); wishPocket.remove(); } wishForm.querySelectorAll('.nv-wl-note').forEach(l => l.remove()); const nmBack = wishForm.querySelector('.e-wish-name'), txBack = wishForm.querySelector('.e-wish-text'); if (nmBack && txBack) txBack.before(nmBack); if (txBack?.dataset.nvPlaceholder != null) { txBack.placeholder = txBack.dataset.nvPlaceholder; delete txBack.dataset.nvPlaceholder; } wishCard.replaceWith(wishForm); wishIntro?.remove(); }
      if (drFit) removeEventListener('resize', drFit);
      if (drCd) { drCdHome.replaceWith(drCount); drCalHome.replaceWith(drCal); drCd.remove(); dateSec.classList.remove('dr-has-cd'); }
      if (cdPanel && cdHome) { cdHome.replaceWith(cdBox); cdPanel.remove(); dateSec.classList.remove('nv-has-cd'); dateSec.querySelector('.nv-date-subtitle')?.remove(); dateSec.querySelector('.nv-cd-hidden')?.classList.remove('nv-cd-hidden'); }
      faces?.remove();
      clearTimeout(remeasure);
      io?.disconnect();
      if (onTopScroll) scroller.removeEventListener('scroll', onTopScroll);
      stage?.classList.remove('nv-at-prologue');
      frame?.remove();
      if (drawFrame) removeEventListener('resize', drawFrame);
      if (onFrameScroll) scroller.removeEventListener('scroll', onFrameScroll);
      if (onTap) stage?.removeEventListener('pointerdown', onTap);
      dividers.forEach(d => d.remove());
      if (cdPanel) {
        cdHome?.replaceWith(cdBox);
        const cal = cdPanel.querySelector('.nv-cd-cal'); if (cal) { cal.classList.remove('nv-cd-cal'); cdPanel.after(cal); }
        cdPanel.remove();
        dateSec.querySelector('.e-countdown-caption')?.classList.remove('nv-cd-hidden');
        dateSec.classList.remove('nv-has-cd'); dateSec.querySelector('.nv-date-subtitle')?.remove();
      }
      if (dateCard) { if (monthPage) dateCard.replaceWith(monthPage); else dateCard.remove(); dateSec.classList.remove('nv-date-painted'); }
      if (onScroll) { scroller.removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); }
      rail?.remove();
      root.querySelectorAll('#programme .nv-day-split').forEach(h => { h.textContent = h.dataset.nvDay; h.classList.remove('nv-day-split'); delete h.dataset.nvDay; });
      root.querySelector('#programme .e-agenda')?.classList.remove('nv-track-days');
      root.querySelector('#programme .e-agenda')?.classList.remove('nv-track-nodes');
      root.querySelector('#programme .e-agenda')?.classList.remove('nv-track');
      ro?.disconnect();
      if (fitLetter) removeEventListener('resize', fitLetter);
      restoreCrest?.();
      if (page && letter) { letter.style.zoom = ''; page.replaceWith(letter); }
    },
  };
}
