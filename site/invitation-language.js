// Guest-local display translations. Never rewrite the couple's saved record.
const titles = {
 "ពិធីហែផ្កាស្លាចូលរោងជ័យ": "Areca-flower procession into the wedding pavilion",
 "ពិធីសូត្រមន្តចម្រើនព្រះបរិត្ត": "Buddhist chanting and blessings",
 "ពិធីព្រេនជីដូន ជីតា និងកួចចំណងដៃតូច ពិធីជុំពេលា និងជាវខាន់ស្លា": "Honouring the ancestors, preliminary wrist-tying and traditional wedding rites",
 "ពិធីលើកទឹកតែ": "Tea ceremony",
 "អ្នកមហាទាំងបី និយាយជើងការ ទទួលទានស្លាកំណត់": "Formal wedding discussions and betel offering led by the three ceremonial masters",
 "ពិធីសំពះពេលា": "Auspicious-time prayers",
 "ពិធីក្រាបសំពះផ្ទឹម និង ព្រះថោងតោងស្បៃនាងនាគ": "Wedding bows and Preah Thong holding Neang Neak’s scarf",
 'ពិធីអ្នកមហាទាំងបីនិយាយជើងការ និងរៀង ឬរាប់ផ្លែឈើ':'Formal wedding discussions and ceremonial fruit arrangement',
 'ពិធីកួច ឬភ្ជាប់ព្រលឹងទាំង១៩':'Blessing of the nineteen spirits',
 'ពិធីសំពះផ្ទឹម សែនចងដៃ និងព្រះថោងតោងស្បៃនាងនាគ':'Wedding blessings, wrist-tying and Preah Thong holding Neang Neak’s scarf',
 'ទទួលបដិសណ្ឋារកិច្ចភ្ញៀវកិត្តិយស ពិសាភោជនាហារពេលល្ងាច':'Welcome of honoured guests and dinner reception',
 'ជួបជុំភ្ញៀវកិត្តិយសទាំងអស់':'Arrival of honoured guests',
 'ពិធីហែផ្កាស្លាចូលរោងជ័យ និងបើករបងរមាស របងដំរី':'Areca-flower procession and ceremonial opening of the gates',
 'ពិធីក្រុងពាលី':'Krong Pali blessing ceremony',
 'ពិធីចម្រើនព្រះបរិត្ត':'Buddhist blessing and chanting',
 'ពិធីព្រេនជីដូន ជីតា និងកួចចំណងដៃតូចពិធីជុំពេលា និងជាវខាន់ស្លា':'Honouring the ancestors, preliminary wrist-tying and traditional wedding rites',
 'អញ្ជើញភ្ញៀវកិត្តិយសទទួលទានអាហារពេលល្ងាច':'Dinner reception',
 'ពិធីហែជំនូន (កំណត់)':'Wedding gift procession',
 'អញ្ជើញភ្ញៀវកិត្តិយសទទួលទានអាហារពេលព្រឹក':'Breakfast',
 'ពិធីកាត់សក់បង្កក់សិរី':'Traditional hair-cutting blessing ceremony',
 'ពិធីសំពះពេលា ពិធីបើកវាំងនន ពិធីរាំដកដាវ បើកបាយព្រះស្រី ពិធីព្រេនជីដូនជីតា':'Auspicious-time prayers, curtain opening, sword dance, sacred rice offering and ancestral blessings',
 'អញ្ជើញភ្ញៀវកិត្តិយសទទួលទានអាហារពេលថ្ងៃត្រង់':'Lunch'
};
const details = {
 '(បំពាក់វត្ថុអនុស្សាវរីយ៍)':'Presentation of keepsakes',
 'ចប់កម្មវិធីប្រពៃណី':'Conclusion of the traditional ceremonies',
 'ពិធីលើកទឹកតែ':'Tea ceremony',
 'អ្នកមហាទាំងបី និយាយជើងការ ទទួលទានស្លាកំណត់ ពិធីរៀង ឬរៀបផ្លែឈើ កួច ឬភ្ជាប់ព្រលឹងទាំង១៩ (បំពាក់វត្ថុអនុស្សាវរីយ៍) ព្រេន ឬ សែនជំនូន':'The three ceremonial masters lead the formal wedding discussions, betel offering, fruit arrangement, blessing of the nineteen spirits, presentation of keepsakes and gift offerings.',
 'ពិធីកែផ្កាស្លា ពិធីបង្វិលពពិល ពិធីក្រាបសំពះផ្ទឹម និងកួចចំណងដៃធំ ពិធីបាចផ្កាស្លាប្រសិទ្ធពរជ័យ ព្រះថោងតោងស្បៃនាងនាគ ពិធីចុះសំបុត្រអាពាហ៍ពិពាហ៍':'Areca-flower ceremony, candle-circling blessings, paired bows and wrist-tying, scattering of blessing flowers, Preah Thong holding Neang Neak’s scarf, and signing the marriage certificate.'
};
// A Khmer programme day heading in English: "កម្មវិធីថ្ងៃទី១ ថ្ងៃសុក្រ ទី៨ ខែមករា
// ឆ្នាំ២០២៧" → "Day one · Friday, 8 January 2027" (the shape nv-sections.js
// splits into the day and its date). Anything it cannot read is left as it is.
const KM_DIGITS = s => String(s).replace(/[០-៩]/g, n => '០១២៣៤៥៦៧៨៩'.indexOf(n));
const KM_WEEKDAYS = { 'អាទិត្យ': 'Sunday', 'ច័ន្ទ': 'Monday', 'អង្គារ': 'Tuesday', 'ពុធ': 'Wednesday', 'ព្រហស្បតិ៍': 'Thursday', 'សុក្រ': 'Friday', 'សៅរ៍': 'Saturday' };
const KM_MONTHS = { 'មករា': 'January', 'កុម្ភៈ': 'February', 'មីនា': 'March', 'មេសា': 'April', 'ឧសភា': 'May', 'មិថុនា': 'June', 'កក្កដា': 'July', 'សីហា': 'August', 'កញ្ញា': 'September', 'តុលា': 'October', 'វិច្ឆិកា': 'November', 'ធ្នូ': 'December' };
const DAY_WORDS = ['', 'one', 'two', 'three', 'four', 'five'];
export function englishDay(day) {
 // (A lunar date may come first, "… ៩កើត ខែបុស្ស … ត្រូវនឹងថ្ងៃទី១៦ ខែមករា ឆ្នាំ២០២៧": the
 // solar date after ត្រូវនឹង is read.)
 const m = /^កម្មវិធីថ្ងៃទី([០-៩\d]+)\s*:?\s*ថ្ងៃ(\S+)\s+(?:.*?ត្រូវនឹង\s*ថ្ងៃ\s*)?ទី\s*([០-៩\d]+)\s+ខែ\s*(\S+)\s+ឆ្នាំ\s*([០-៩\d]+)/.exec(String(day || ''));
 if (!m || !KM_WEEKDAYS[m[2]] || !KM_MONTHS[m[4]]) return day;
 const n = +KM_DIGITS(m[1]);
 return `Day ${DAY_WORDS[n] || n} · ${KM_WEEKDAYS[m[2]]}, ${+KM_DIGITS(m[3])} ${KM_MONTHS[m[4]]} ${KM_DIGITS(m[5])}`;
}
export function englishDisplay(data){
 const en=data.letter?.english;
 if(!en)return data;
 return {...data,venue:en.venue||String(en.place?.[0]||'').replace(/^at\s+/i,'')||data.venue,address:en.address||en.place?.[1]||data.address,
  // A couple's own English programme, where they gave one, line for line.
  agenda:en.programme?.length?data.agenda?.map((item,i)=>({...item,...(item.day?{day:englishDay(item.day)}:{}),time:en.programme[i]?.[0]||item.time,title:en.programme[i]?.[1]||item.title,detail:en.programme[i]?.[2]||''})):data.agenda?.map(item=>({...item,
   day:item.day?.includes('ថ្ងៃទី១')?'Day one · Sunday, 20 December 2026':item.day?.includes('ថ្ងៃទី២')?'Day two · Monday, 21 December 2026':item.day,
   time:(item.time||'').replace(/[០-៩]/g,n=>'០១២៣៤៥៦៧៨៩'.indexOf(n)).replace(/\s*(ព្រឹក|រសៀល|ល្ងាច)/g,''),
   title:titles[item.title]||item.title,detail:details[item.detail]||item.detail}))};
}
