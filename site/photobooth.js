// The wedding photo booth.
//
// A guest opens this from their invitation, frames themselves inside the
// couple's own wedding frame, and keeps the picture. Everything here happens on
// the guest's own device: the camera stream never leaves the phone, and the
// finished photo is only ever handed to the phone's own save or share sheet.
//
// Sending a copy to the couple's album is deliberately not built yet — see
// `keepPhoto` for the one place that would change.
import { escapeHTML as e, controlCopy, SKINS } from './invitation.js';

const root = document.querySelector('#photo-booth');
const id = "a02aa0f6-cb48-4a95-9fa3-316850f8665a";

// Colours come from the couple's own palette, exactly as the invitation does.
function paletteOf(data) {
  const colours = data.style || data.design?.palette;
  const ok = colours && ['background', 'ink', 'accent'].every(k => /^#[a-f0-9]{6}$/i.test(colours[k] || ''));
  return ok ? `--e-paper:${colours.background};--e-ink:${colours.ink};--e-gold:${colours.accent}` : '';
}
const placed = (data, role) => (data.elements || []).find(x => x.role === role && x.src);

const icons = {
  camera: '<path d="M4 8h3l1.6-2.4A1 1 0 0 1 9.4 5h5.2a1 1 0 0 1 .8.6L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="3.6"/>',
  flip: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 4v4h-4"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 20v-4h4"/>',
  save: '<path d="M12 3v12"/><path d="m7.5 10.5 4.5 4.5 4.5-4.5"/><path d="M4 19h16"/>',
  share: '<circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="m8.4 10.8 7.2-4.2m0 10.8-7.2-4.2"/>',
  back: '<path d="M15 5 8 12l7 7"/>',
  image: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 16 5-4 4 3 3-3 6 5"/><circle cx="8.5" cy="9.5" r="1.4"/>',
};
const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;

function render(data) {
  const t = controlCopy(data.design?.language || 'english', data);
  const frame = placed(data, 'photo-frame');
  const names = [data.partner1, data.partner2].filter(Boolean).map(e);
  document.title = `${t.photoboothTitle} · ${names.join(' & ')}`;
  const backHref = '/';

  // The invitation's own design, so a design can dress its booth to match
  // (a couple's skin also puts its class on the booth, e-garden say, so the
  // booth's buttons are the invitation's own).
  const variant = String(data.design?.variant || '').replace(/[^a-z-]/g, '');
  root.innerHTML = `<div class="booth-stage ${(data.design?.variant==='navy-baroque'&&data.design?.opening==='painted')||SKINS[data.design?.variant]?'e-house-controls':''}${SKINS[data.design?.variant]?' e-'+SKINS[data.design.variant]:''}" data-variant="${variant}" style="${paletteOf(data)}">
   <header class="booth-head">
    <a class="booth-back" href="${backHref}">${icon('back')}<span>${t.backToInvitation}</span></a>
    <p class="booth-couple">${names.join('<em>&</em>')}</p>
   </header>

   <div class="booth-heading">${placed(data, 'crest') ? `<img class="booth-crest" src="${e(placed(data, 'crest').src)}" alt="">` : ''}<h1 lang="km">ថតរូបជាមួយយើងខ្ញុំ</h1><span>${t.photoboothTitle}</span></div>

   <div class="booth-viewer" data-state="idle">
    <div class="booth-frame-box">
     <video class="booth-video" playsinline muted autoplay></video>
     <canvas class="booth-result" hidden></canvas>
     ${frame ? `<img class="booth-frame" src="${e(frame.src)}" alt="" aria-hidden="true">` : ''}
     <div class="booth-count" aria-hidden="true"></div>
     <div class="booth-flash" aria-hidden="true"></div>
    </div>
    <p class="booth-note">${frame ? t.cameraIntro : t.boothNoFrame}</p>
   </div>

   <div class="booth-start">
    <button class="e-ornate-button booth-allow">${icon('camera')}<span>${t.allowCamera}</span></button>
    <button class="booth-plain booth-pick">${icon('image')}<span>${t.chooseInstead}</span></button>
    <input class="booth-file" type="file" accept="image/*" hidden>
   </div>

   <div class="booth-controls" hidden>
    <button class="booth-round booth-flip" aria-label="${t.switchCamera}">${icon('flip')}</button>
    <button class="booth-shutter" aria-label="${t.takePhoto}"><span></span></button>
    <button class="booth-round booth-timer" aria-pressed="false" aria-label="${t.boothTimer}">3s</button>
   </div>

   <div class="booth-after" hidden>
    <button class="e-ornate-button booth-save">${icon('save')}<span>${t.savePhoto}</span></button>
    <button class="e-ornate-button booth-share" hidden>${icon('share')}<span>${t.sharePhoto}</span></button>
    <button class="e-ornate-button booth-post" hidden>${icon('image')}<span>${t.wallPost}</span></button>
    <form class="booth-post-form" hidden>
     <input name="name" maxlength="60" autocomplete="name" placeholder="${t.wishName}" aria-label="${t.wishName}">
     <textarea name="message" maxlength="400" rows="2" placeholder="${t.wallCaption}" aria-label="${t.wallCaption}"></textarea>
     <p class="booth-post-note">${t.wallNote}</p>
     <button class="e-ornate-button" type="submit"><span>${t.wallPost}</span></button>
    </form>
    <button class="booth-plain booth-retake">${t.retake}</button>
    <p class="booth-status" role="status"></p>
   </div>

   <section class="booth-roll" hidden>
    <h2>${t.yourPhotos}</h2>
    <div class="booth-roll-strip"></div>
   </section>
  </div>`;

  // The window takes the couple's frame's own shape (3:4 until it loads, or
  // without a frame), so a frame is never stretched; the saved photo follows.
  const art = root.querySelector('.booth-frame');
  const fit = () => { if (art.naturalWidth) root.querySelector('.booth-stage').style.setProperty('--fa', (art.naturalWidth / art.naturalHeight).toFixed(4)); };
  if (art) { if (art.complete) fit(); else art.addEventListener('load', fit, { once: true }); }
  wire(data, t, !!frame);
}

function wire(data, t, hasFrame) {
  const $ = s => root.querySelector(s);
  const viewer = $('.booth-viewer'), video = $('.booth-video'), canvas = $('.booth-result');
  const start = $('.booth-start'), controls = $('.booth-controls'), after = $('.booth-after');
  const status = $('.booth-status'), count = $('.booth-count'), flash = $('.booth-flash');
  const roll = $('.booth-roll'), strip = $('.booth-roll-strip');
  let stream = null, facing = 'user', timer = 0, shot = null, busy = false;

  const say = text => { status.textContent = text || ''; };
  const stop = () => { stream?.getTracks().forEach(track => track.stop()); stream = null; };

  async function openCamera() {
    stop();
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: facing, width: { ideal: 1440 }, height: { ideal: 1920 } }, audio: false,
      });
    } catch {
      // Refused, unavailable, or an insecure origin: the file picker still works.
      start.hidden = false;
      $('.booth-allow').hidden = true;
      $('.booth-note').textContent = t.cameraBlocked;
      return false;
    }
    video.srcObject = stream;
    // A front camera is mirrored so the guest sees themselves the right way round.
    video.classList.toggle('is-mirrored', facing === 'user');
    await video.play().catch(() => {});
    start.hidden = true; controls.hidden = false; viewer.dataset.state = 'live';
    return true;
  }

  // Composite: the photo is drawn to fill the frame's aspect, then the frame on top.
  function compose(source, sw, sh, mirror) {
    const box = $('.booth-frame-box').getBoundingClientRect();
    const ratio = box.width / box.height;
    const width = 1080, height = Math.round(width / ratio);
    canvas.width = width; canvas.height = height;
    const context = canvas.getContext('2d');
    const scale = Math.max(width / sw, height / sh);
    const dw = sw * scale, dh = sh * scale;
    context.save();
    if (mirror) { context.translate(width, 0); context.scale(-1, 1); }
    context.drawImage(source, (width - dw) / 2, (height - dh) / 2, dw, dh);
    context.restore();
    const frame = root.querySelector('.booth-frame');
    if (frame?.complete && frame.naturalWidth) context.drawImage(frame, 0, 0, width, height);
    return canvas;
  }

  function present() {
    canvas.hidden = false; video.hidden = true;
    controls.hidden = true; after.hidden = false; viewer.dataset.state = 'shot';
    $('.booth-post').hidden = !wallOpen; $('.booth-post').disabled = false; $('.booth-post-form').hidden = true;
    if (navigator.canShare) $('.booth-share').hidden = false;
  }

  async function capture() {
    if (busy || !stream) return;
    busy = true;
    try {
      if (timer) {
        for (let n = timer; n > 0; n--) { count.textContent = String(n); count.classList.add('is-on'); await wait(1000); }
        count.classList.remove('is-on'); count.textContent = '';
      }
      flash.classList.add('is-on'); setTimeout(() => flash.classList.remove('is-on'), 320);
      compose(video, video.videoWidth, video.videoHeight, facing === 'user');
      shot = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.92));
      present(); addToRoll(shot); say('');
    } finally { busy = false; }
  }

  const wait = ms => new Promise(r => setTimeout(r, ms));

  function addToRoll(blob) {
    const url = URL.createObjectURL(blob);
    const thumb = document.createElement('img');
    thumb.src = url; thumb.alt = '';
    strip.prepend(thumb); roll.hidden = false;
  }

  function fileName() {
    const who = [data.partner1, data.partner2].filter(Boolean).join(' and ').replace(/[^\w ]+/g, '').trim() || 'wedding';
    return `${who} photo booth ${Date.now()}.jpg`;
  }

  // The one place a copy would later also go to the couple's album. Today the
  // photo is handed only to the guest's own phone.
  async function keepPhoto(mode) {
    if (!shot) return;
    const file = new File([shot], fileName(), { type: 'image/jpeg' });
    if (mode === 'share' && navigator.canShare?.({ files: [file] })) {
      try { await navigator.share({ files: [file] }); return; } catch { /* dismissed */ }
    }
    const url = URL.createObjectURL(shot);
    const link = document.createElement('a');
    link.href = url; link.download = file.name;
    document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    // iOS Safari ignores `download` for blobs, so say what to do instead.
    say(/iphone|ipad|ipod/i.test(navigator.userAgent) ? t.holdToSave : t.savedToPhone);
  }

  $('.booth-allow').addEventListener('click', openCamera);
  $('.booth-pick').addEventListener('click', () => $('.booth-file').click());
  $('.booth-file').addEventListener('change', async event => {
    const file = event.target.files?.[0];
    if (!file) return;
    const image = new Image();
    image.src = URL.createObjectURL(file);
    await image.decode().catch(() => {});
    compose(image, image.naturalWidth, image.naturalHeight, false);
    URL.revokeObjectURL(image.src);
    shot = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.92));
    start.hidden = true; present(); addToRoll(shot);
  });
  $('.booth-shutter').addEventListener('click', capture);
  $('.booth-flip').addEventListener('click', () => { facing = facing === 'user' ? 'environment' : 'user'; openCamera(); });
  $('.booth-timer').addEventListener('click', event => {
    timer = timer === 0 ? 3 : timer === 3 ? 10 : 0;
    event.currentTarget.textContent = timer ? `${timer}s` : 'off';
    event.currentTarget.setAttribute('aria-pressed', String(!!timer));
  });
  $('.booth-save').addEventListener('click', () => keepPhoto('save'));
  $('.booth-share').addEventListener('click', () => keepPhoto('share'));
  // Posting to the couple's wall, where their invitation has one: the photo as
  // composed, re-encoded here (which drops any location the camera recorded),
  // with the guest's name and message.
  let wallOpen = false;
  const wallURL = '/api/wall/' + encodeURIComponent(id);
  fetch(wallURL, { cache: 'no-store' }).then(r => { wallOpen = r.ok; }).catch(() => {});
  $('.booth-post').addEventListener('click', () => {
    $('.booth-post').hidden = true; $('.booth-post-form').hidden = false; $('.booth-post-form').message.focus();
  });
  $('.booth-post-form').addEventListener('submit', async event => {
    event.preventDefault();
    const form = event.target, button = form.querySelector('button');
    button.disabled = true; say(t.wallPosting);
    try {
      const response = await fetch(wallURL, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'photo', name: form.name.value, message: form.message.value, photo: canvas.toDataURL('image/jpeg', 0.85),
          guest: (() => { try { return localStorage.getItem('invitation-guest:' + id) || ''; } catch { return ''; } })() }) });
      const out = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(out.error || t.wallFailed);
      form.hidden = true; form.message.value = ''; say(t.wallPosted);
    } catch (error) { say(error.message || t.wallFailed); }
    finally { button.disabled = false; }
  });

  $('.booth-retake').addEventListener('click', async () => {
    canvas.hidden = true; video.hidden = false; after.hidden = true; say('');
    shot = null;
    if (stream) { controls.hidden = false; viewer.dataset.state = 'live'; }
    else { start.hidden = false; viewer.dataset.state = 'idle'; }
  });
  addEventListener('pagehide', stop);
  if (!hasFrame) say('');
}

fetch('/invitation.json')
  .then(async response => {
    const data = await response.json();
    if (response.status === 401 && data.login) {
      return location.replace(data.login + '?next=' + encodeURIComponent(location.pathname));
    }
    if (!response.ok) throw new Error(data.error);
    render(data);
  })
  .catch(error => {
    root.innerHTML = `<div class="guest-error"><h1>Photo booth unavailable</h1><p>${e(error.message)}</p>
      <p>Please ask your hosts for their current invitation link.</p></div>`;
  });
