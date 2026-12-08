// The wedding as a calendar event, in the two forms guests' phones take:
// an .ics file (Apple Calendar, and Outlook) and a Google Calendar link. Both
// are built from the same fields, so they always agree. Times are the local
// time stated on the invitation ("floating"), as the invitation states them.
// Used by the invitation, the studio's server and the static export alike.

const HOURS = 4;   // how long the event is shown as lasting, where no end is given

const pad = n => String(n).padStart(2, '0');
const stamp = d => `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00`;
const day = d => `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}`;

export function calendarEvent(data) {
  if (!data?.date || !/^\d{4}-\d{2}-\d{2}$/.test(data.date)) return null;
  const timed = /^\d{2}:\d{2}$/.test(data.time || '');
  // Built in UTC arithmetic only to step the clock; the result is written
  // without a zone, so it reads as the invitation's own local time.
  const start = new Date(`${data.date}T${timed ? data.time : '00:00'}:00Z`);
  const end = new Date(start.getTime() + (timed ? HOURS * 3600000 : 86400000));
  return {
    timed,
    start: timed ? stamp(start) : day(start),
    end: timed ? stamp(end) : day(end),
    title: `${[data.partner1, data.partner2].filter(Boolean).join(' & ')} — Wedding`,
    location: [data.venue, data.address].filter(Boolean).join(', '),
    details: data.message || '',
  };
}

export function icsText(data, uid = 'wedding') {
  const ev = calendarEvent(data);
  if (!ev) return '';
  const esc = s => String(s || '').replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
  const kind = ev.timed ? '' : ';VALUE=DATE';
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Marriage Store//Invitation//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    // The name Calendar gives it when a guest subscribes through webcal://.
    `X-WR-CALNAME:${esc(ev.title)}`,
    'BEGIN:VEVENT', `UID:${uid}@marriagestore.invite`, `DTSTAMP:${stamp(new Date())}Z`,
    `DTSTART${kind}:${ev.start}`, `DTEND${kind}:${ev.end}`, `SUMMARY:${esc(ev.title)}`,
    `LOCATION:${esc(ev.location)}`, `DESCRIPTION:${esc(ev.details)}`,
    // A reminder the day before.
    'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(ev.title)}`, 'TRIGGER:-P1D', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
}

export function googleCalendarURL(data) {
  const ev = calendarEvent(data);
  if (!ev) return '';
  const q = new URLSearchParams({ action: 'TEMPLATE', text: ev.title, dates: `${ev.start}/${ev.end}`, location: ev.location, details: ev.details });
  return 'https://calendar.google.com/calendar/render?' + q.toString();
}

// Apple's own devices take the .ics into Calendar; everything else (Android,
// Windows) gets Google Calendar. iPads report themselves as Macs, so touch
// tells them apart from a desktop, which is also an Apple device.
export function prefersAppleCalendar(nav = globalThis.navigator) {
  const ua = String(nav?.userAgent || '');
  if (/android/i.test(ua)) return false;
  return /iphone|ipad|ipod|macintosh|mac os x/i.test(ua);
}

// Where the Apple Calendar choice points. Only Safari on an iPhone or iPad turns
// an .ics address into Calendar's own "Add" sheet; every other browser there,
// and every browser on a Mac, just downloads it. A webcal:// address is handed
// to the Calendar app itself by the system, whatever the browser — as a
// subscription to this one event — so that is what everything else gets.
export function appleCalendarHref(path, loc = globalThis.location, nav = globalThis.navigator) {
  const ua = String(nav?.userAgent || '');
  const ios = /iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && (nav?.maxTouchPoints || 0) > 1);
  const safari = /Safari\//.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS|GSA\/|FBAN|FBAV|Instagram|Line\//.test(ua);
  if ((ios && safari) || loc?.protocol !== 'https:') return path;
  return 'webcal://' + loc.host + path;
}
