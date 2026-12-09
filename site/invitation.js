import { englishDisplay } from './invitation-language.js';
import { cleanDesign } from './design-schema.js';
import { googleCalendarURL, prefersAppleCalendar, appleCalendarHref } from './calendar.js';
import { guestFromLocation, khmerForGuest } from './guest-name.js';
export const escapeHTML=(text='')=>String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const e=escapeHTML, instances=new WeakMap();
// Every guest-facing string, in one place, so a design can be rendered wholly in
// English, wholly in Khmer, or bilingual. Khmer headings already carry lang="km"
// in the markup; these are the sentences and labels around them.
const KHMER_DIGITS='០១២៣៤៥៦៧៨៩';
const KHMER_MONTHS=['មករា','កុម្ភៈ','មីនា','មេសា','ឧសភា','មិថុនា','កក្កដា','សីហា','កញ្ញា','តុលា','វិច្ឆិកា','ធ្នូ'];
const khmerNumber=value=>String(value).replace(/\d/g,d=>KHMER_DIGITS[+d]);
const COPY={
 english:{
  weddingOf:'THE WEDDING OF',invitation:'WEDDING INVITATION',ourDay:'OUR WEDDING DAY',
  programme:'THE WEDDING PROGRAMME',venueLabel:'THE WEDDING VENUE',
  withFamilies:'Together with our families',warmlyInvited:'You are warmly invited',kindlyInvite:'We kindly invite',
  openSmall:'Open the invitation',groom:'GROOM',bride:'BRIDE',
  honour:'Together with our families,<br>we have the honour of inviting you<br>to celebrate our wedding.',
  heldOn:'WHICH WILL BE HELD ON',venueTBC:'Venue to be confirmed',scroll:'Scroll to explore',
  withLove:'With love, we invite you',
  defaultMessage:'We would be delighted to share this special day with you as we begin our life together.',
  presence:'Your presence will make<br>our celebration complete.',addCalendar:'Add to calendar',
  celebration:'A CELEBRATION OF LOVE & FAMILY',
  receptionTitle:'Wedding reception',receptionDetail:'Join our families to celebrate our marriage.',
  programmeNote:'Further ceremony details will be shared by our families.',
  viewLocation:'View the location',dressCode:'DRESS CODE',thankYou:'Thank you',
  openMap:'Open in Google Maps',getDirections:'Get directions',mapOf:'Map of',
  photobooth:'PHOTO BOOTH',photoboothTitle:'Our photo booth',
  photoboothBlurb:'Step into our wedding frame, take a photo and keep it. We would love to see you in it.',
  rsvpLabel:'RSVP',rsvpIntro:'Kindly let us know whether you will be able to join us.',rsvpYes:'Joyfully attending',rsvpNo:'Regretfully unable to attend',
  rsvpParty:'Number of guests',rsvpName:'Your name',rsvpNote:'A note for the couple (optional)',rsvpSend:'Send my reply',rsvpSending:'Sending…',
  rsvpPick:'Please choose an answer first.',rsvpThanksYes:'Thank you — we look forward to celebrating with you.',rsvpThanksNo:'Thank you for letting us know. You will be missed.',
  rsvpSaved:'We have your reply. You can change it here at any time.',rsvpFailed:'Could not send. Please try again.',
  wishesLabel:'Wishes for the couple',wishName:'Your name',wishMessage:'Your wishes for the couple',wishSend:'Send your wishes',
  wishSending:'Sending…',wishSent:'Thank you — your wishes are on the wall.',wishEmpty:'Be the first to leave your wishes.',
  wishMore:'Show more',wishFailed:'Could not send. Please try again.',wallTitle:'Photos from our guests',
  wallPost:'Post to our wall',wallPosting:'Posting…',wallPosted:'Your photo is on our wall. Thank you!',
  wallCaption:'Add a message (optional)',wallNote:'Photos you post can be seen by everyone who has this invitation.',
  wallFailed:'Could not post. Please try again.',wallClose:'Close',wallEmpty:'No photos yet — open the photo booth and be the first to post yours.',
  openBooth:'Open the photo booth',backToInvitation:'Back to the invitation',
  allowCamera:'Allow the camera',
  cameraIntro:'Your photo is taken on your own phone. Nothing is sent anywhere until you choose to keep it.',
  cameraBlocked:'Your browser would not open the camera. You can choose a photo from your phone instead.',
  chooseInstead:'Choose a photo instead',choosePhoto:'Choose a photo',
  takePhoto:'Take the photo',retake:'Take another',savePhoto:'Save to my phone',
  sharePhoto:'Share',switchCamera:'Flip camera',savedToPhone:'Saved.',
  holdToSave:'Press and hold the photo to save it.',yourPhotos:'Your photos',
  tapAgain:'Tap again',tapOnceMore:'Once more',
  boothTimer:'Timer',boothNoFrame:'This couple has not added a frame yet — your photo is kept as it is.',
  defaultClosing:'We look forward to celebrating this special day with you.',
  backCover:'Return to the invitation cover',
  units:['Days','Hours','Minutes','Seconds'],until:'Until we celebrate together',
  forever:'A date forever in our hearts',dateTBC:'Date to be confirmed',
  yourName:'Your name',yourPartner:'Your partner',
  dock:{invitation:'Invitation',date:'Date',programme:'Programme',venue:'Location',photos:'Photos'},
  coverAria:'Invitation cover',detailsAria:'Wedding details',stageAria:'Wedding invitation',
  openAria:'Open the invitation',coverControl:'Return to invitation cover',
  playMusic:'Play soft background music',muteMusic:'Mute background music',tapForMusic:'Tap for music',
  noAudio:'Background audio is unavailable',sectionsAria:'Invitation sections',
  countdownAria:'Wedding countdown',and:'and',
 },
 khmer:{
  weddingOf:'',invitation:'',ourDay:'',programme:'',venueLabel:'',
  withFamilies:'ដោយក្តីរីករាយជាមួយក្រុមគ្រួសារយើងខ្ញុំ',warmlyInvited:'សូមគោរពអញ្ជើញ',kindlyInvite:'សូមគោរពអញ្ជើញ',
  openSmall:'បើកធៀបអញ្ជើញ',groom:'កូនប្រុសនាម',bride:'កូនស្រីនាម',
  honour:'មានកិត្តិយសសូមគោរពអញ្ជើញ<br>ឯកឧត្តម លោកជំទាវ លោក លោកស្រី អ្នកនាង កញ្ញា<br>ចូលរួមជាភ្ញៀវកិត្តិយស ដើម្បីប្រសិទ្ធពរជ័យសិរីសួស្តី',
  heldOn:'ដែលនឹងប្រព្រឹត្តទៅនៅ',venueTBC:'ទីតាំងនឹងជូនដំណឹងជាក្រោយ',scroll:'អូសចុះក្រោមដើម្បីមើលបន្ត',
  withLove:'សេចក្តីអញ្ជើញដោយក្តីស្រឡាញ់',
  defaultMessage:'យើងខ្ញុំមានសេចក្តីរីករាយ សូមគោរពអញ្ជើញលោកអ្នកចូលរួមក្នុងថ្ងៃដ៏មានសិរីមង្គលនេះ។',
  presence:'វត្តមានរបស់លោកអ្នក<br>គឺជាកិត្តិយសដ៏ធំធេងសម្រាប់យើងខ្ញុំ។',addCalendar:'រក្សាទុកក្នុងប្រតិទិន',
  celebration:'ពិធីមង្គលការនៃក្តីស្រឡាញ់និងក្រុមគ្រួសារ',
  receptionTitle:'ពិធីជប់លៀងអាពាហ៍ពិពាហ៍',receptionDetail:'សូមអញ្ជើញចូលរួមជាមួយក្រុមគ្រួសាររបស់យើងខ្ញុំ។',
  programmeNote:'កម្មវិធីលម្អិតនឹងជូនដំណឹងដោយក្រុមគ្រួសារ។',
  viewLocation:'មើលទីតាំង',dressCode:'សម្លៀកបំពាក់',thankYou:'សូមអរគុណ',
  openMap:'បើកក្នុង Google Maps',getDirections:'ស្វែងរកផ្លូវ',mapOf:'ផែនទីនៃ',
  photobooth:'',photoboothTitle:'ថតរូបជាមួយយើងខ្ញុំ',
  photoboothBlurb:'សូមអញ្ជើញថតរូបក្នុងស៊ុមមង្គលការរបស់យើងខ្ញុំ ហើយរក្សាទុកជាអនុស្សាវរីយ៍។',
  rsvpLabel:'',rsvpIntro:'សូមប្រាប់យើងថាតើអ្នកអាចចូលរួមបានទេ',rsvpYes:'បាទ/ចាស ខ្ញុំនឹងមកចូលរួម',rsvpNo:'សូមទោស មិនអាចមកបានទេ',
  rsvpParty:'ចំនួនភ្ញៀវ',rsvpName:'ឈ្មោះរបស់អ្នក',rsvpNote:'សារទៅកាន់គូស្វាមីភរិយា (ស្រេចចិត្ត)',rsvpSend:'ផ្ញើការឆ្លើយតប',rsvpSending:'កំពុងផ្ញើ…',
  rsvpPick:'សូមជ្រើសរើសចម្លើយជាមុនសិន។',rsvpThanksYes:'សូមអរគុណ — យើងខ្ញុំទន្ទឹងរង់ចាំជួបលោកអ្នក។',rsvpThanksNo:'សូមអរគុណដែលបានប្រាប់យើងខ្ញុំ។',
  rsvpSaved:'យើងខ្ញុំបានទទួលការឆ្លើយតបរបស់អ្នកហើយ។ អ្នកអាចកែប្រែវាបាននៅទីនេះ។',rsvpFailed:'មិនអាចផ្ញើបានទេ។ សូមព្យាយាមម្តងទៀត។',
  wishesLabel:'',wishName:'ឈ្មោះរបស់អ្នក',wishMessage:'ពាក្យជូនពរដល់កូនកំលោះ និងកូនក្រមុំ',wishSend:'ផ្ញើពាក្យជូនពរ',
  wishSending:'កំពុងផ្ញើ…',wishSent:'សូមអរគុណ — ពាក្យជូនពររបស់អ្នកត្រូវបានបង្ហោះហើយ។',wishEmpty:'សូមក្លាយជាអ្នកដំបូងដែលផ្ញើពាក្យជូនពរ។',
  wishMore:'មើលបន្ថែម',wishFailed:'មិនអាចផ្ញើបានទេ។ សូមព្យាយាមម្តងទៀត។',wallTitle:'រូបថតពីភ្ញៀវកិត្តិយស',
  wallPost:'បង្ហោះលើជញ្ជាំងរូបថត',wallPosting:'កំពុងបង្ហោះ…',wallPosted:'រូបថតរបស់អ្នកត្រូវបានបង្ហោះហើយ។ សូមអរគុណ!',
  wallCaption:'បន្ថែមសារ (ស្រេចចិត្ត)',wallNote:'រូបថតដែលអ្នកបង្ហោះ អាចមើលឃើញដោយអ្នកដែលមានធៀបនេះ។',
  wallFailed:'មិនអាចបង្ហោះបានទេ។ សូមព្យាយាមម្តងទៀត។',wallClose:'បិទ',wallEmpty:'មិនទាន់មានរូបថតនៅឡើយទេ — សូមបើកកន្លែងថតរូប ហើយក្លាយជាអ្នកដំបូងដែលបង្ហោះ។',
  openBooth:'បើកកន្លែងថតរូប',backToInvitation:'ត្រឡប់ទៅធៀបអញ្ជើញ',
  allowCamera:'អនុញ្ញាតឱ្យប្រើកាមេរ៉ា',
  cameraIntro:'រូបថតត្រូវបានថតនៅលើទូរស័ព្ទរបស់អ្នក។ គ្មានអ្វីត្រូវបានផ្ញើទេ រហូតដល់អ្នកជ្រើសរើសរក្សាទុក។',
  cameraBlocked:'កម្មវិធីរុករកមិនអាចបើកកាមេរ៉ាបានទេ។ អ្នកអាចជ្រើសរើសរូបពីទូរស័ព្ទជំនួសវិញ។',
  chooseInstead:'ជ្រើសរើសរូបពីទូរស័ព្ទ',choosePhoto:'ជ្រើសរើសរូបថត',
  takePhoto:'ថតរូប',retake:'ថតម្ដងទៀត',savePhoto:'រក្សាទុកក្នុងទូរស័ព្ទ',
  sharePhoto:'ចែករំលែក',switchCamera:'ប្ដូរកាមេរ៉ា',savedToPhone:'បានរក្សាទុក។',
  holdToSave:'សូមចុចរូបភាពឱ្យយូរ ដើម្បីរក្សាទុក។',yourPhotos:'រូបថតរបស់អ្នក',
  tapAgain:'ចុចម្ដងទៀត',tapOnceMore:'មួយដងទៀត',
  boothTimer:'កំណត់ម៉ោង',boothNoFrame:'គូស្វាមីភរិយានេះមិនទាន់បានបន្ថែមស៊ុមនៅឡើយទេ។',
  defaultClosing:'យើងខ្ញុំសូមរង់ចាំទទួលស្វាគមន៍លោកអ្នក ក្នុងថ្ងៃដ៏មានសិរីមង្គលនេះ។',
  backCover:'ត្រឡប់ទៅក្រប',
  units:['ថ្ងៃ','ម៉ោង','នាទី','វិនាទី'],until:'រង់ចាំថ្ងៃដ៏មានសិរីមង្គល',
  forever:'ថ្ងៃដ៏មានតម្លៃក្នុងដួងចិត្ត',dateTBC:'កាលបរិច្ឆេទនឹងជូនដំណឹងជាក្រោយ',
  yourName:'នាមកូនប្រុស',yourPartner:'នាមកូនស្រី',
  dock:{invitation:'ធៀបអញ្ជើញ',date:'កាលបរិច្ឆេទ',programme:'កម្មវិធី',venue:'ទីតាំង',photos:'រូបថត'},
  coverAria:'ក្របធៀបអញ្ជើញ',detailsAria:'ព័ត៌មានពិធីមង្គលការ',stageAria:'ធៀបអញ្ជើញអាពាហ៍ពិពាហ៍',
  openAria:'បើកធៀបអញ្ជើញ',coverControl:'ត្រឡប់ទៅក្រប',
  playMusic:'បើកតន្ត្រី',muteMusic:'បិទតន្ត្រី',tapForMusic:'ចុចដើម្បីស្តាប់តន្ត្រី',
  noAudio:'តន្ត្រីមិនអាចប្រើបាន',sectionsAria:'ផ្នែកនៃធៀបអញ្ជើញ',
  countdownAria:'រាប់ថយក្រោយ',and:'និង',
 },
};
COPY['khmer-bilingual']=COPY.english;
export const copyFor=language=>COPY[language]||COPY.english;
// A couple's own set worn over the navy baroque v3 layout (the team's current
// format: letter card, the programme's moving timeline, countdown and venue
// cards, the language switch): variant → skin, a class on the stage (e-<skin>)
// whose rules place that couple's art. A new set gets a line here, not a
// variant check of its own.
export const SKINS={'burgundy-kbach':'kbach','navy-drape':'drape','blush-book':'book','ivory-garden':'garden'};
// The painted invitation keeps reading text bilingual, with English actions.
export function controlCopy(language, data){
 const text=copyFor(language);
 const skinned=!!SKINS[data?.design?.variant]||!!data?.design?.skin;
 if(!skinned&&(data?.design?.variant!=='navy-baroque'||data.design.opening!=='painted'))return text;
 const controls=['openSmall','openAria','addCalendar','viewLocation','openMap','getDirections','rsvpSend','wishSend','wishMore','wallPost','wallClose','openBooth','backToInvitation','allowCamera','chooseInstead','choosePhoto','takePhoto','retake','savePhoto','sharePhoto','switchCamera','boothTimer','backCover','coverControl','playMusic','muteMusic','dock'];
 return {...text,...Object.fromEntries(controls.map(key=>[key,COPY.english[key]]))};
}

// Puts a reply (saved, or carried across the language switch) back into the form.
function fillRsvp(form,v){
 if(v.attending)for(const r of form.querySelectorAll('input[name="attending"]'))r.checked=r.value===v.attending;
 if(v.party)form.party.value=String(v.party);
 if(typeof v.name==='string'&&v.name)form.name.value=v.name;
 if(typeof v.note==='string'&&v.note)form.note.value=v.note;
 form.querySelector('.e-rsvp-party').hidden=form.attending.value!=='yes';
}

const KHMER_WEEKDAYS=['អាទិត្យ','ចន្ទ','អង្គារ','ពុធ','ព្រហស្បតិ៍','សុក្រ','សៅរ៍'];
export function prettyDate(date,language='english'){
 if(!date)return copyFor(language).dateTBC;
 const value=new Date(date+'T12:00:00');
 if(language==='khmer')return `ថ្ងៃ${KHMER_WEEKDAYS[value.getDay()]} ទី${khmerNumber(value.getDate())} ខែ${KHMER_MONTHS[value.getMonth()]} ឆ្នាំ${khmerNumber(value.getFullYear())}`;
 return value.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
}
function prettyTime(time,language='english'){
 if(!time)return '';
 const[h,m]=time.split(':').map(Number);
 if(language==='khmer'){
  const period=h<12?'ព្រឹក':h<17?'រសៀល':'ល្ងាច';
  return `${khmerNumber(String(h%12||12).padStart(2,'0'))}:${khmerNumber(String(m).padStart(2,'0'))} ${period}`;
 }
 return `${h%12||12}:${String(m).padStart(2,'0')} ${h>=12?'PM':'AM'}`;
}
function initials(data){if(data.design?.variant==='olive-estate')return [data.partner1?.trim().split(/\s+/)[0],data.partner2?.trim().split(/\s+/).pop()].map(x=>e(x?.[0]||'')).join('<em>&</em>');return [data.partner1,data.partner2].map(x=>e((x||'').trim().split(/\s+/).pop()?.[0]||'')).join('<em>&</em>');}
// Drawn for this kind of invitation rather than taken from a UI set: a night
// garden wants a crescent moon and a scroll, not a calendar grid and a sheet of
// paper. All are one weight of line so they sit together.
const icons={
 invite:'<path d="M3.6 8.2c0-1.1.9-2 2-2h12.8c1.1 0 2 .9 2 2v8.4c0 1.1-.9 2-2 2H5.6c-1.1 0-2-.9-2-2Z"/>'
  +'<path d="M3.9 8.7c2.4 2.3 4.7 4 6.8 5.1.8.4 1.8.4 2.6 0 2.1-1.1 4.4-2.8 6.8-5.1"/>'
  +'<path d="M12 6.2c0-1 .7-1.9 1.8-2.2-.3 1.1-1 1.9-1.8 2.2Zm0 0c0-1-.7-1.9-1.8-2.2.3 1.1 1 1.9 1.8 2.2Z"/>',
 date:'<path d="M17.4 15.9A6.6 6.6 0 0 1 9.3 6.1a7.6 7.6 0 1 0 8.1 9.8Z"/>'
  +'<path d="m18.4 5.4.62 1.66 1.66.62-1.66.62-.62 1.66-.62-1.66-1.66-.62 1.66-.62Z"/>'
  +'<path d="M14.6 11.2h.01"/>',
 map:'<path d="M12 20.8c-.2 0-6.6-5.2-6.6-9.9a6.6 6.6 0 1 1 13.2 0c0 4.7-6.4 9.9-6.6 9.9Z"/>'
  +'<path d="M12 7.3c1.5 1.2 2.3 2.3 2.3 3.4A2.3 2.3 0 0 1 12 13a2.3 2.3 0 0 1-2.3-2.3c0-1.1.8-2.2 2.3-3.4Z"/>',
 agenda:'<path d="M8 6.4C8 5.1 8.9 4 10.1 4h7.3c-1 .4-1.6 1.3-1.6 2.4v11.2c0 1.3-.9 2.4-2.1 2.4H6.4c1-.4 1.6-1.3 1.6-2.4Z"/>'
  +'<path d="M10.6 8.6h3.8M10.6 11.6h3.8M10.6 14.6h2.3"/>',
 camera:'<path d="M4.4 9c0-1 .9-1.9 1.9-1.9h1.9l.9-1.7c.2-.4.6-.6 1-.6h3.8c.4 0 .8.2 1 .6l.9 1.7h1.9c1.1 0 1.9.9 1.9 1.9v7.7c0 1-.8 1.9-1.9 1.9H6.3c-1 0-1.9-.9-1.9-1.9Z"/>'
  +'<path d="M12 16.1a3.3 3.3 0 1 0 0-6.6 3.3 3.3 0 0 0 0 6.6Z"/>'
  +'<path d="M12 14.3a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"/>',
 sound:'<path d="M4 9.4h3L11 5v14l-4-4.4H4Z"/><path d="M14.4 9.2q2.2 2.8 0 5.6m2.8-8.4q4 5.6 0 11.2"/>',
 muted:'<path d="M4 9.4h3L11 5v14l-4-4.4H4Z"/><path d="m15.2 9.6 4.6 4.8m0-4.8-4.6 4.8"/>',
 telegram:'<path d="M20.6 4.4 3.8 10.9c-.8.3-.8 1.4 0 1.7l4.1 1.5 1.6 5c.2.7 1.1.9 1.6.4l2.3-2.2 4.2 3.1c.6.4 1.4.1 1.6-.6l2.9-14.2c.2-.9-.7-1.6-1.5-1.2Z"/><path d="m7.9 14.1 9.4-6.3-7.1 7.5"/>'};
// The studio's own credit, closing the invitations that carry it (`credit: true`).
const STUDIO={name:'Marriage Store',logo:'/assets/marriage-store-logo.png',telegram:'marriagestorerith',phone:'+85512408877',phoneLabel:'+855 12 408 877'};
const VARIANT_CLASS={'olive-estate':'e-olive-estate','navy-heirloom':'e-navy-heirloom','rosewood-khmer':'e-rosewood-khmer','olive-damask':'e-olive-damask','maroon-botanical':'e-maroon-botanical','maroon-envelope':'e-maroon-botanical e-maroon-envelope','maroon-theatre':'e-maroon-botanical e-maroon-theatre','navy-baroque':'e-maroon-botanical e-navy-baroque'};
// Navy baroque v3's painted scene, the top of the scroll and the opening film's
// last frame (navy-reel-opening.js PAINTED lists the same pieces): the ivory
// wash and the couple's quatrefoil over the rotunda, paper grain, the two
// magnolia reliefs with their gold, stems and hydrangeas at the edges. A piece
// that sways or is mirrored does so inside its box (<b>): the film moves the box.
const PAINTED_SCENE=['wash','pattern','grain']
 .map(k=>`<i class="nv-scene-art nv-scene-${k}">${/^(stem|pattern|hyd)/.test(k)?'<b></b>':''}</i>`).join('');
const icon=name=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const defaultOrnament='<div class="e-flourish" aria-hidden="true"><span></span>❦<span></span></div>';
// The romduol — Cambodia's national flower and this invitation's motif. Three
// outer petals with three smaller inner petals closing over the centre, which
// is how the flower is actually built and how it opens: outer first, then the
// heart. Traced from the couple's own border band, drawn as separate paths
// because a flat picture cannot bloom.
const ROMDUOL_OUTER='M100 103C83 97 69 78 71 58C73 38 87 22 100 9C113 22 127 38 129 58C131 78 117 97 100 103Z';
const ROMDUOL_INNER='M100 101C92 98 85 89 86 79C87 69 94 61 100 55C106 61 113 69 114 79C115 89 108 98 100 101Z';
function romduol(){
 const petal=(cls,d,angle,i)=>`<g class="${cls}" style="--a:${angle}deg;--i:${i}"><path d="${d}"/></g>`;
 return `<svg class="rd" viewBox="0 0 200 200" aria-hidden="true">
  <defs><radialGradient id="romduol-ivory" cx="40%" cy="22%" r="85%"><stop stop-color="#fffcec"/><stop offset=".58" stop-color="#f4dfa1"/><stop offset="1" stop-color="#bd923e"/></radialGradient></defs><g class="rd-glow"><circle cx="100" cy="100" r="46"/></g>
  <g class="rd-flower">
   ${[0,120,240].map((a,i)=>petal('rd-outer',ROMDUOL_OUTER,a,i)).join('')}
   ${[60,180,300].map((a,i)=>petal('rd-inner',ROMDUOL_INNER,a,i)).join('')}
   <circle class="rd-heart" cx="100" cy="100" r="7"/>
  </g>
 </svg>`;
}
// Elements lifted from the designer's own invitation, placed by role.
const placed=(data,role)=>(data.elements||[]).find(x=>x.role===role&&x.src);

// A tweak is one adjustment the couple made by hand in the studio: a part of
// the invitation made larger or smaller, or nudged off where the layout put
// it. They are stored as numbers against a selector, never as CSS text, and
// applied here so the preview and the guest page always agree.
//
// Sizes are multipliers rather than pixel values, so a tweak survives a design
// change: whatever the stylesheet decides a heading should be, "a fifth bigger"
// still means a fifth bigger. The base is read before anything is set, so
// re-rendering does not compound.
export const TWEAK_LIMITS={size:[0.4,3],move:[-300,300],count:60,selector:120};
export function applyTweaks(root,tweaks){
 for(const tweak of (tweaks||[]).slice(0,TWEAK_LIMITS.count)){
  let targets=[];
  // A selector stored against an older design may no longer match anything, and
  // a malformed one throws rather than returning nothing. Neither is fatal.
  try{ targets=[...root.querySelectorAll(tweak.sel)]; }catch{ continue; }
  for(const target of targets){
   const size=Number(tweak.size)||1;
   if(size!==1){
    const base=getComputedStyle(target);
    target.style.fontSize=(parseFloat(base.fontSize)*size).toFixed(2)+'px';
    // Artwork is sized by its box, not its type, so a logo or a programme
    // symbol has to be scaled by width or nothing visible happens.
    const art=target.tagName==='IMG'?target:target.querySelector('img');
    if(art){
     const wide=parseFloat(getComputedStyle(art).width);
     if(wide>0){art.style.width=(wide*size).toFixed(2)+'px';art.style.height='auto';art.style.maxWidth='none';}
    }
   }
   const dx=Number(tweak.dx)||0, dy=Number(tweak.dy)||0;
   if(dx||dy){
    // Offsets go through left/top, not transform: the scroll recede owns
    // transform on these same elements and would be overwritten by it.
    if(getComputedStyle(target).position==='static')target.style.position='relative';
    if(dx)target.style.left=dx+'px';
    if(dy)target.style.top=dy+'px';
   }
  }
 }
}
// The map is a still plate in the invitation's own colours, not a live widget.
// A pannable map inside a scrolling page steals the scroll on a phone, and
// Google's palette fights every design here. So the embed is greyed and then
// recoloured through the invitation's own accent, and the whole plate is the
// link — one obvious action instead of a map, a button and a text link.
const inAppBrowser=(ua=navigator.userAgent||'')=>/FBAN|FBAV|FB_IAB|Messenger|Instagram|Line\/|; wv\)/.test(ua);
function enhanceLocation(root,data,t){
 const panel=root.querySelector('.e-location-panel .e-reveal');
 if(!panel||(!data.venue&&!data.address))return;
 const destination=encodeURIComponent([data.venue,data.address].filter(Boolean).join(', '));
 // The venue as the couple pinned it, where given: their own map link opens the
 // place, and its point is where Get directions takes the guest (a search by
 // name can land on the wrong building of a big venue).
 const point=Array.isArray(data.mapPoint)&&data.mapPoint.length===2?data.mapPoint.map(Number).join(','):'';
 const place=data.venue||data.address;
 const map=document.createElement('a');
 map.className='e-map-preview';
 map.href=data.mapUrl||(point?`https://www.google.com/maps/search/?api=1&query=${point}`:`https://www.google.com/maps/search/?api=1&query=${destination}`);
 map.target='_blank';map.rel='noopener noreferrer';
 map.setAttribute('aria-label',`${t.openMap} — ${place}`);
 const plate=placed(data,'map');
 if(plate){
  // A plate drawn by scripts/map_plate.py: already in this invitation's
  // colours, with its own marker and its OpenStreetMap credit drawn in.
  map.classList.add('e-map-plate');
  map.innerHTML=`<img src="${e(plate.src)}" alt="${t.mapOf} ${e(place)}" loading="lazy">`
   +`<span class="e-map-caption">${t.openMap}</span>`;
 } else if(inAppBrowser()){
  // Messenger, Facebook, Instagram and other apps' own browsers (an Android
  // WebView) refuse Google's embed and draw their own "Web page not available"
  // box in its place. There the venue card and Get directions stand alone.
  map.hidden=true;
 } else {
  // Fallback while a venue has no plate yet: the live embed, desaturated and
  // re-tinted. Google's own controls and credit stay visible, as they must,
  // so no caption of ours is added beside them.
  map.innerHTML=`<iframe src="https://www.google.com/maps?q=${destination}&output=embed" title="${t.mapOf} ${e(place)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" tabindex="-1"></iframe>`
   +'<span class="e-map-wash" aria-hidden="true"></span><span class="e-map-tint" aria-hidden="true"></span>'
   +'<span class="e-map-glass" aria-hidden="true"></span>';
 }
 const button=panel.querySelector('.e-ornate-button');
 if(button){
  button.href=`https://www.google.com/maps/dir/?api=1&destination=${point||destination}`;
  button.querySelector('span').textContent=t.getDirections;
 }
 const actions=document.createElement('div');actions.className='e-map-actions';
 if(button){button.replaceWith(actions);actions.append(button);}
 if(!map.hidden)panel.insertBefore(map,actions);
}
function crest(data,small=false){
 const art=placed(data,'crest');
 if(art)return `<div class="e-crest e-crest-art ${small?'small':''}"><img src="${e(art.src)}" alt=""></div>`;
 return ''; // No supplied logo means no logo, never a counterfeit crest or initials.
}
// Khmer and English together (bilingual: true): the English page is built
// alongside, off screen and never wired up, and each Khmer section takes its
// English counterpart — the heading beneath the Khmer heading, the English letter
// after the Khmer card, each programme entry's English under its Khmer, the venue's
// English lines, the RSVP's question and labels. The English text is the couple's
// own (letter.english, englishDisplay), shown, never saved.
function bilingualise(root,sourceData,options){
 const en=document.createElement('div');
 renderInvitation(en,sourceData,{...options,language:'english',markupOnly:true,keepOpen:false});
 const add=(target,where,html)=>{if(target)target.insertAdjacentHTML(where,html);};
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const enHeading=id=>{const s=en.querySelector('#'+id+' .e-reveal');if(!s)return '';const h=s.querySelector(':scope>.e-overline,:scope>h2:not([lang="km"])');return h?h.textContent.trim():'';};
 for(const id of ['programme','venue','rsvp']){
  const h2=root.querySelector('#'+id+' .e-reveal>h2.e-khmer');const text=enHeading(id)||(id==='rsvp'?'RSVP':'');
  if(h2&&text&&!h2.nextElementSibling?.classList.contains('e-overline'))add(h2,'afterend',`<span class="e-overline kb-bi-heading" lang="en">${esc(id==='rsvp'?'RSVP':text.toLowerCase().replace(/\b[a-z]/g,c=>c.toUpperCase()).replace(/\bOf\b/g,'of'))}</span>`);
 }
 // The programme: each entry's English title beneath its Khmer one.
 const kmEvents=[...root.querySelectorAll('#programme .e-event')],enEvents=[...en.querySelectorAll('#programme .e-event')];
 kmEvents.forEach((ev,i)=>{const t=enEvents[i]?.querySelector('h3')?.textContent.trim();if(t)add(ev.querySelector('h3'),'afterend',`<p class="kb-bi-line" lang="en">${esc(t)}</p>`);});
 // The venue: its English name and building under the Khmer.
 const enVenue=[...en.querySelectorAll('#venue .e-venue-name,#venue .e-address')].map(n=>n.textContent.trim()).filter(Boolean);
 const kmAddr=root.querySelector('#venue .e-address')||root.querySelector('#venue .e-venue-name');
 if(kmAddr&&enVenue.length)add(kmAddr,'afterend',`<p class="kb-bi-venue" lang="en">${enVenue.map(esc).join('<br>')}</p>`);
 // The RSVP: the question and each label in English beneath the Khmer.
 const pair=(sel,enSel=sel)=>{const k=root.querySelector('#rsvp '+sel),t=en.querySelector('#rsvp '+enSel);if(k&&t&&!k.querySelector('.kb-bi-sub'))k.insertAdjacentHTML('beforeend',`<span class="kb-bi-sub" lang="en">${esc(t.textContent.replace(/\s*\*$/,'').trim())}</span>`);};
 pair('.e-rsvp-intro');pair('.kb-field-label');
 root.querySelectorAll('#rsvp .kb-field>span').forEach((k,i)=>{const t=en.querySelectorAll('#rsvp .kb-field>span')[i];if(t)k.insertAdjacentHTML('beforeend',`<span class="kb-bi-sub" lang="en">${esc(t.textContent.replace(/\s*\*$/,'').trim())}</span>`);});
 root.querySelectorAll('#rsvp .e-rsvp-choice label>span').forEach((k,i)=>{const t=en.querySelectorAll('#rsvp .e-rsvp-choice label>span')[i];if(t)k.insertAdjacentHTML('beforeend',`<span class="kb-bi-sub" lang="en">${esc(t.textContent.trim())}</span>`);});
 const party=root.querySelector('#rsvp .e-rsvp-party>span'),enParty=en.querySelector('#rsvp .e-rsvp-party>span');if(party&&enParty)party.insertAdjacentHTML('beforeend',`<span class="kb-bi-sub" lang="en">${esc(enParty.textContent.trim())}</span>`);
 root.querySelector('.e-stage')?.classList.add('e-bilingual');
}

export function renderInvitation(root,data,options={}){
 const previous=instances.get(root),wasOpen=options.keepOpen&&root.querySelector('.e-stage')?.classList.contains('is-open'),scrollTop=root.querySelector('.e-scroll')?.scrollTop||0;
 previous?.cleanup();
 // Ratana & Meyhao's burgundy kbach set ('burgundy-kbach') is formatted as navy
 // baroque v3: the letter card, the programme's moving timeline, the countdown
 // and venue cards, the language switch. It wears its own skin (e-kbach): the
 // couple's burgundy, their gold frame, lattice and lettering, never Kenly &
 // Borasy's art. The navy path itself is untouched.
 const skin=data?.design?.skin||SKINS[data?.design?.variant]||'';
 if(skin&&data.design.skin!==skin)data={...data,design:{...data.design,variant:'navy-baroque',opening:'painted',skin}};
 // Ly Sokleng & Rath Panhroat's navy drape set ('navy-drape'): their navy
 // cover with its drawn stage curtains, their flower-band frame and cream
 // damask, their crest and the programme card's own drawings.
 const kbach=skin==='kbach',drape=skin==='drape';
 // Lim Alan & Dy Nariyanne's blush book ('blush-book'): their printed booklet —
 // the damask-striped cover opens like a book onto its first page (the guest's
 // card, the scroll's top), then the letters, programme and pocket note.
 const book=skin==='book';
 // Vun Phanith & Puth Monika's ivory garden ('ivory-garden'): Kenly & Borasy's
 // layout in their own set — the cover is their envelope, closed (scalloped flap
 // with their names, the gold seal at its tip); the flap lifts, the envelope
 // slides away and the letter comes up out of it.
 const garden=skin==='garden';
 const design=cleanDesign(data.design);
 const languageSwitch=design?.variant==='navy-baroque'&&design?.opening==='painted';
 // Both languages on one page (Ratana & Meyhao's client, 24 Nov: "the English and
 // Khmer together, no translation button"): the page is built in Khmer and each
 // section gets its English beside it (bilingualise, below); no switch.
 const bilingual=languageSwitch&&data.bilingual===true&&!options.markupOnly;
 if(bilingual)design.language='khmer';
 else if(languageSwitch){
   let saved;try{saved=sessionStorage.getItem('invitation-language:'+data.id+':'+(data.guestName||''));}catch{}
   // A personal link opens in its guest's language: a Khmer name (or one the couple
   // filed in Khmer) the Khmer letter, an English name the English. The guest's own
   // switch, once used, wins.
   const byGuest=data.guestName?(/[\u1780-\u17ff]/.test(data.guestName)?'khmer':'english'):'';
   design.language=options.language||saved||byGuest||(design.language==='english'?'english':'khmer');
 }
 const lang=design?.language||'english',t=controlCopy(lang,data);
 const sourceData=data;
 if(languageSwitch&&lang==='english')data=englishDisplay(data);
 const names=[languageSwitch&&lang==='english'?data.letter?.english?.groom||data.partner1:data.partner1||t.yourName,languageSwitch&&lang==='english'?data.letter?.english?.bride||data.partner2:data.partner2||t.yourPartner].map(e),date=data.date?new Date(data.date+'T12:00:00'):null;
 const designClasses=design?`e-designed ${VARIANT_CLASS[design.variant]||''} `+['typography','layout','border','motif','spacing','language'].map(k=>`design-${k}-${design[k]}`).join(' '):'';
 const theme=['navy','ivory','plum'].includes(data.theme)?data.theme:'navy';
 const colours=data.style||design?.palette;
 const palette=colours&&['background','ink','accent'].every(k=>/^#[a-f0-9]{6}$/i.test(colours[k]||''))?`--e-paper:${colours.background};--e-ink:${colours.ink};--e-gold:${colours.accent}`:'';
 const family=(value)=>e(value||'Our family').replace(/\n/g,'<br>');
 // Song & Phaveeda's print carries an English letter card — parents in two
 // columns, one name to a line, the names in script under GROOM and BRIDE.
 // Their invitation opens on one section that sets the Khmer heading, the
 // date row and the venue with the card's parents and names, in place of a
 // welcome and a letter that said the same thing twice.
 // The navy-baroque set shares that layout, wholly in Khmer: its letter is the
 // Khmer card alone, with no English half.
 const letterCard=(/^maroon-/.test(design?.variant||'')&&lang!=='khmer')||design?.variant==='navy-baroque';
 const weekday=d=>lang==='khmer'?'':d.toLocaleDateString('en-GB',{weekday:'long'});
 const familyLines=(value)=>e(value||'Our family').split(/\s+and\s+|\n/i).join('<br>');
 // The couple's Khmer card, set as printed: the title, the parents as
 // title-and-name rows in two columns, the request, then the couple's names
 // either side of their monogram, and the date and place.
 const K=data.letter?.khmer;
 const TH=letterCard?data.letter?.thanks:null;
 const wallBlock=`<div class="e-wall" hidden><h3 class="e-wall-title">${t.wallTitle}</h3><div class="e-wall-grid"></div><p class="e-wall-empty" hidden>${t.wallEmpty}</p><button class="e-wish-more e-wall-more" type="button" hidden>${t.wishMore}</button></div><dialog class="e-wall-view"><button class="e-wall-close" type="button" aria-label="${t.wallClose}">×</button><img alt=""><p class="e-wall-view-message"></p><p class="e-wall-view-name"></p></dialog>`;
 // Khmer has no word spaces of its own; the card's spaces mark the breaks, and a
 // browser would otherwise break a line inside a word.
 const kWords=l=>String(l).split(/[ \t\r\n]+/).map(w=>`<span class="e-km-w">${e(w)}</span>`).join(' ');
 // A note the couple wrote in lines (a line break in the text): each line its
 // own, an empty line a small gap between sentences.
 const kLines=t=>String(t).includes('\n')?String(t).split('\n').map(l=>l.trim()?`<span class="e-km-line">${kWords(l.trim())}</span>`:'<span class="e-km-line is-gap"></span>').join(''):kWords(t);
 const EN=data.letter?.english;
 const enRows=rows=>`<div class="e-en-family">${(rows||[]).map(([title,name])=>`<span>${e(title)}</span><b>${e(name)}</b>`).join('')}</div>`;
 // Navy baroque v2's English letter, after the Khmer: the same parts in the same
 // order — title, both families, the request, the couple (their given names in
 // script, full names beneath), the date and the place — divided from the Khmer
 // by the couple's own gold motif.
 const nvEnglish=()=>{const given=n=>String(n||'').trim().split(/\s+/).pop();return `<div class="nv-en" lang="en"><div class="nv-en-rule" aria-hidden="true"><i></i><img src="/assets/nb-motif.png" alt=""><i></i></div>${EN.title?`<h2 class="nv-en-title">${e(EN.title)}</h2>`:''}<div class="nv-en-parents">${enRows(EN.family1)}${enRows(EN.family2)}</div>${EN.request?`<p class="nv-en-request">${e(EN.request)}</p>`:''}${EN.groom&&EN.bride?`<div class="nv-en-couple"><p class="nv-en-script"><span>${e(given(EN.groom))}</span><em>&amp;</em><span>${e(given(EN.bride))}</span></p><div class="nv-en-full"><p><small>${e(EN.groomLabel||'Son')}</small>${e(EN.groom)}</p><p><small>${e(EN.brideLabel||'Daughter')}</small>${e(EN.bride)}</p></div></div>`:''}${(EN.when||[]).map((l,i)=>`<p class="nv-en-when${i===0?' is-date':''}">${e(l)}</p>`).join('')}${(EN.place||[]).map(l=>`<p class="nv-en-place">${e(l)}</p>`).join('')}</div>`;};
 const kRows=rows=>`<div class="e-km-family">${(rows||[]).map(([title,name])=>`<span>${e(title)}</span><b>${e(name)}</b>`).join('')}</div>`;
 const khmerLetter=letterCard&&K?`<div class="e-km-letter" lang="km"><h2 class="e-khmer">${e(K.title||'សិរីមង្គលអាពាហ៍ពិពាហ៍')}</h2><div class="e-km-parents">${kRows(K.family1)}${kRows(K.family2)}</div>${K.honour?`<p class="e-km-honour">${e(K.honour)}</p>`:''}${K.request?`<p class="e-km-request">${kWords(K.request)}</p>`:''}<div class="e-km-couple"><div><span>${e(K.groomLabel)}</span><b>${e(K.groom)}</b></div>${crest(data,true)}<div><span>${e(K.brideLabel)}</span><b>${e(K.bride)}</b></div></div>${(K.when||[]).map((l,i)=>`<p class="e-km-when${i===1?' is-date':''}">${kWords(l)}</p>`).join('')}${(K.place||[]).map(l=>`<p class="e-km-place">${kWords(l)}</p>`).join('')}</div>`:'';
 // The same names on one line each, for the signature at the close.
 const signRow=(who,fallback)=>{const parts=data.letter?.names?.[who]||[];return parts.length?`<span class="e-sign-row" role="img" aria-label="${fallback}">${parts.map(src=>`<img src="${e(src)}" alt="">`).join('')}</span>`:`<span>${fallback}</span>`;};
 // Their script names as artwork, two lines a name, where the couple has them.
 const scriptName=(who,fallback)=>{const parts=data.letter?.names?.[who]||[];return parts.length?`<h3 class="e-script-name" aria-label="${fallback}">${parts.map(src=>`<img src="${e(src)}" alt="">`).join('')}</h3>`:`<h3>${fallback}</h3>`;};
 const ornamentArt=placed(data,'ornament'),cornerArt=placed(data,'corner');
 const frameArt=placed(data,'frame'),letteringArt=placed(data,'lettering');
 const backgroundArt=placed(data,'background');
 const forestOpening=design?.variant==='olive-estate'&&!!backgroundArt;
 // The crest and lettering are also published as custom properties so CSS can
 // mask a moving highlight to their exact shapes.
 const crestArt=placed(data,'crest');
 const stageStyle=[palette,backgroundArt?`--e-scene:url('${e(backgroundArt.src)}')`:'',frameArt?`--e-frame:url('${e(frameArt.src)}')`:'',letteringArt?`--e-lettering:url('${e(letteringArt.src)}')`:'',crestArt?`--e-crest:url('${e(crestArt.src)}')`:'',cornerArt?`--e-corner:url('${e(cornerArt.src)}')`:''].filter(Boolean).join(';');
 const coverNames=letteringArt
  ?`<h1 class="e-cover-names e-cover-lettering"><img src="${e(letteringArt.src)}" alt="${e([data.partner1,data.partner2].filter(Boolean).join(` ${t.and} `))}"></h1>`
  :`<h1 class="e-cover-names">${names[0]}<em>&</em>${names[1]}</h1>`;
 const ornament=ornamentArt?`<div class="e-flourish e-flourish-art" aria-hidden="true"><img src="${e(ornamentArt.src)}" alt=""></div>`:design?`<div class="e-flourish" aria-hidden="true"><span></span>${/^(maroon-|navy-baroque)/.test(design.variant)?'<i class="e-fleuron"></i>':({none:'',botanical:'❧',geometric:'◇',classic:'❦'})[design.motif]}<span></span></div>`:defaultOrnament;
 const corners=cornerArt?`<div class="e-corners" aria-hidden="true">${[0,1,2,3].map(()=>`<img src="${e(cornerArt.src)}" alt="">`).join('')}</div>`:'';
 // A font program extracted from the reference PDF, used for the display lettering.
 const referenceFont=(data.fonts||[]).find(f=>f.src&&f.src===data.font);
 const fontFace=referenceFont?`<style>@font-face{font-family:'e-reference-font';src:url('${e(referenceFont.src)}') format('truetype');font-display:swap}</style>`:'';
 const monthName=date?(lang==='khmer'?'ខែ'+KHMER_MONTHS[date.getMonth()]:date.toLocaleDateString('en-GB',{month:'long'})):(lang==='khmer'?'ខែ':'MONTH');
 const dayNumber=date?(lang==='khmer'?khmerNumber(date.getDate()):date.getDate()):'—';
 const yearNumber=date?(lang==='khmer'?khmerNumber(date.getFullYear()):date.getFullYear()):'';
 // The wedding month as a calendar page, Sunday first, the day ringed in gold
 // as if by hand — the ring draws itself when the section comes into view.
 const monthPage=date?(()=>{
  const y=date.getFullYear(),m=date.getMonth(),lead=new Date(y,m,1).getDay(),count=new Date(y,m+1,0).getDate();
  // (Kbach's calendar is English in both views, as Song & Phaveeda's.)
  const km=lang==='khmer'&&!kbach,num=n=>km?khmerNumber(n):n;
  const cells=[...Array(lead)].map(()=>'<i></i>').concat([...Array(count)].map((_,k)=>k+1===date.getDate()
   ?`<i class="is-day">${num(k+1)}<svg viewBox="0 0 60 50" aria-hidden="true"><path d="M33 6C18 4 6 12 6 25s12 21 26 20 23-9 22-21S41 4 24 7"/></svg></i>`:`<i>${num(k+1)}</i>`));
  return `<div class="e-month" role="img"${kbach?' lang="en"':''} aria-label="${e(prettyDate(data.date,kbach?'english':lang))}"><p class="e-month-name"${km?' lang="km"':''}>${e(km?'ខែ'+KHMER_MONTHS[m]:date.toLocaleDateString('en-GB',{month:'long'}))}<span>${num(y)}</span></p><div class="e-month-grid" aria-hidden="true"${km?' lang="km"':''}>${(km?['អា','ច','អ','ពុ','ព្រ','សុ','ស']:['S','M','T','W','T','F','S']).map(d=>`<b>${d}</b>`).join('')}${cells.join('')}</div></div>`;
 })():'';
 // The couple's pre-wedding album, where they have one: the film's last frame —
 // the willow lake and their monogram — is the top of the page, and the guest
 // scrolls down through the photographs over the lake, which then dissolves
 // into the cream of the letter. A frame without its photo yet waits empty.
 const album=Array.isArray(data.album)&&data.album.length?data.album.slice(0,12):null;
 // Navy baroque walks through its palace into a gallery (navy-palace-opening.js):
 // the film's last frame is this prologue — the hall drawn in on its arch, the
 // gathered flowers, the crest, title and names — at the top of the scroll.
 const palace=design?.variant==='navy-baroque';
 // Version 2 (design.opening 'simple', navy-reel-opening.js) ends, as the team's
 // reference reels do, on one painted world with a softened centre: the magnolia
 // garden, drawn in, its branches overhead and flower banks below.
 const reel=palace&&['simple','painted'].includes(design?.opening);
 // Version 3 (design.opening 'painted'): the same cover and reel, on the team's
 // painted invitation — a watercolour rotunda, magnolia reliefs, the couple's
 // quatrefoil showing through an ivory wash.
 const painted=reel&&design.opening==='painted';
 // straightIn (the record's flag; Alex & Borasy, 3 Nov): no opening film and
 // no landing screen — the cover fades straight into the letter, and the
 // pre-wedding photographs follow the letter instead of leading the scroll.
 const straight=data.straightIn===true&&painted&&!skin;
 const albumScene=straight||kbach||book||garden?'':drape?'/assets/dr-stage-end.webp':painted?'/assets/nv-p-wash.webp':reel?'/assets/nv-r-rotunda.webp':palace?'/assets/np-hall.webp':album&&design?.variant==='maroon-theatre'?'/assets/theatre-forest.webp':'';
 const albumCrest=albumScene&&!palace?placed(data,'crest'):null;
 const palaceCrest=palace?placed(data,'crest'):null;
 const prologue=palace&&!straight&&!kbach&&!book&&!garden?`<div class="np-prologue">${palaceCrest?`<img class="np-pro-crest" src="${e(palaceCrest.src)}" alt="">`:''}${reel?`<h1 class="np-pro-title nv-pro-title" lang="en">The Wedding of</h1><div class="np-pro-names nv-cal" lang="en" role="img" aria-label="${e(painted?[data.letter?.english?.groom,data.letter?.english?.bride].filter(Boolean).join(' & '):[data.letter?.english?.groom,data.letter?.english?.bride].map(n=>String(n||'').trim().split(/\s+/).pop()).filter(Boolean).join(' & ')||'')}"></div>`:`<h1 class="np-pro-title" lang="km">${e(data.letter?.khmer?.title||'សិរីមង្គលអាពាហ៍ពិពាហ៍')}</h1><p class="np-pro-names" lang="km"><span>${names[0]}</span><em>&amp;</em><span>${names[1]}</span></p>`}<p class="np-pro-cue" aria-hidden="true"><span lang="km">អូសចុះក្រោម</span><b></b></p></div>`:'';
 const albumSection=album||(palace&&!straight&&!book&&!garden)?`<section class="e-album${albumScene?' has-scene':''}${palace&&!straight&&!kbach?' np-album':''}${straight||kbach?' e-album-after':''}${kbach?' kb-album-end':''}" id="album" aria-label="${lang==='khmer'?'រូបថតមុនអាពាហ៍ពិពាហ៍':'Our pre-wedding album'}">${prologue}${albumCrest?`<div class="th-names th-crest e-album-crest" style="--crest:url('${e(albumCrest.src)}')" aria-hidden="true"><i></i></div>`:''}${albumScene&&!palace?`<p class="e-album-cue" aria-hidden="true"><span>${lang==='khmer'?'រឿងរ៉ាវរបស់យើង':'Our story'}</span><b></b></p>`:''}${album&&kbach?'<h2 class="kb-album-title" lang="km">វិចិត្រសាល</h2>':''}${album?`<ol class="e-album-list">${album.map((x,i)=>`<li class="e-album-item" style="--i:${i}"><figure class="e-album-frame">${x.src?`<img src="${e(x.src)}" alt="${e(x.alt||'')}" decoding="async">`:`<span class="e-album-empty">${icon('camera')}<small>${lang==='khmer'?'រូបថត':'Pre-wedding photo'} ${i+1}</small></span>`}</figure></li>`).join('')}</ol><div class="e-album-outro" aria-hidden="true"></div>`:''}</section>`:'';
 // Book: the first page of their booklet is its cover (the user, 29 Nov: "make
 // this one the cover") — the title, their crest, "សូមគោរពអញ្ជើញ" over the name
 // box (the guest's name on a personal link), the date and the place, in their
 // card's frame and sage flowers. It turns like a book's page onto the letter.
 const firstCard=book?(()=>{const who=data.guestName||'',kh=/[\u1780-\u17ff]/.test(who);
  // An English link opens on an English cover (the user, 8 Dec: "design an english cover", then
  // "maybe add calligraphy or a play of formatting and fonts"): the same book and page, their
  // crest small at its head, THE WEDDING OF over their names in the team's calligraphy, the
  // name box, the date as their card prints it (one line), the place, the button, set in the
  // inside letter's face and sizes. Artwork by scripts/book_cover_en.py; the rest is live text.
  const E=sourceData.letter?.english;
  if(lang==='english'&&!bilingual&&E){
   const place=String(E.place?.[0]||'').replace(/^At\s+/i,''),hall=String(E.place?.[1]||'').replace(/^\(\s*|\s*\)$/g,'');
   const couple=`${E.groom||sourceData.partner1||''} and ${E.bride||sourceData.partner2||''}`;
   const when=String(E.when?.[0]||'');
   return `<div class="an-card is-first is-en" lang="en"><p class="an-en-kicker"><span>The Wedding of</span></p><h2 class="an-en-names" role="img" aria-label="${e(couple)}"></h2>${crest(data)}<p class="an-first-invite">You are cordially invited</p><p class="an-namebox">${who?`<strong lang="${kh?'km':'en'}">${e(who)}</strong>`:''}</p>${when?`<p class="an-en-when">${e(when)}</p>`:''}${place?`<p class="an-en-venue">${e(place)}</p>`:''}${hall?`<p class="an-en-hall">${e(hall)}</p>`:''}</div>`;}
  return `<div class="an-card is-first" lang="km"><h2 class="an-first-title">${e(K?.title||'សិរីមង្គលអាពាហ៍ពិពាហ៍')}</h2>${crest(data)}<p class="an-first-invite">សូមគោរពអញ្ជើញ</p><p class="an-namebox">${who?`<strong lang="${kh?'km':'en'}">${e(who)}</strong>`:''}</p>${(K?.cover||[]).map((l,i)=>`<p class="an-first-line${i===0?' is-date':''}">${kWords(l)}</p>`).join('')}</div>`;})():'';
 const dateRow=`<div class="e-date-row"><span>${monthName}</span><strong>${dayNumber}<small>${yearNumber}</small></strong><span>${e(prettyTime(data.time,lang)||(lang==='khmer'?'ម៉ោងនឹងជូនដំណឹង':'TIME TBC'))}</span></div>`;
 root.innerHTML=`${fontFace}<article class="e-stage e-continuous ${designClasses} e-${theme} ${wasOpen?'is-open':''} ${referenceFont?'e-has-font':''} ${frameArt?'e-has-frame':''} ${backgroundArt?'e-has-scene':''} ${forestOpening?'e-forest-opening':''} ${albumScene?'e-has-album-scene':''} ${reel?'e-nv-reel':''}${painted?' e-nv-painted':''}${straight?' e-straight':''}${skin?' e-'+skin:''}" style="${stageStyle}" aria-label="${t.stageAria}">
 ${backgroundArt?'<div class="e-forest-scene" aria-hidden="true"></div><div class="e-forest-mist" aria-hidden="true"></div>':''}
 ${corners}
 <div class="e-sparkles" aria-hidden="true">${Array.from({length:10},(_,i)=>`<i style="--x:${8+(i*17)%85}%;--delay:${-i*1.9}s;--speed:${12+i%4*3}s"></i>`).join('')}</div>
 <section class="e-gate" aria-label="${t.coverAria}" ${wasOpen?'hidden':''}>${forestOpening?'<div class="e-forest-doors" aria-hidden="true"><i></i><i></i></div>':''}<div class="e-envelope-flap" aria-hidden="true"></div><div class="e-gate-content"><p class="e-khmer" lang="km">សិរីមង្គលអាពាហ៍ពិពាហ៍</p>${t.weddingOf?`<span class="e-overline">${t.weddingOf}</span>`:''}${crest(data)}${coverNames}<p class="e-dear">${t.withFamilies}</p><div class="e-guest-name">${t.warmlyInvited}</div>${ornament}<button class="e-open"><span lang="km">សូមចូលទស្សនា</span><small>${t.openSmall}</small></button><p class="e-cover-date">${e(prettyDate(data.date,lang))}</p>${data.guestName?`<p class="e-cover-guest"><span>${t.kindlyInvite}</span><strong lang="${/[\u1780-\u17ff]/.test(data.guestName)?'km':'en'}">${e(data.guestName)}</strong></p>`:''}</div></section>
 ${albumScene?`<div class="e-album-scene" aria-hidden="true"><img src="${albumScene}" alt="">${kbach?'<i class="kb-scene-light"></i>':drape?'<i class="dr-scene-light"></i><i class="dr-motes">'+Array.from({length:26},(_,i)=>{const r=n=>((Math.sin((i+1)*n)*43758.5453)%1+1)%1;return `<i style="left:${(18+r(12.9898)*64).toFixed(1)}%;top:${(14+r(78.233)*54).toFixed(1)}%;--d:${(r(39.425)*4).toFixed(2)}s;--p:${(2.6+r(11.13)*2.4).toFixed(2)}s;--s:${(.6+r(5.71)*.9).toFixed(2)}"></i>`;}).join('')+'</i>':painted?PAINTED_SCENE:reel?['rays','light','columns'].map(k=>`<i class="nv-scene-art nv-scene-${k}"></i>`).join(''):palace?['bank-l','bank-r','iris-l','iris-r','swag-l','swag-r'].map(k=>`<i class="np-scene-art np-scene-${k}"></i>`).join(''):''}</div>`:''}
 <div class="e-scroll" tabindex="-1" aria-label="${t.detailsAria}" ${wasOpen?'':'hidden'}>
 ${straight?'':albumSection}
 ${letterCard?`<section class="e-panel e-welcome e-letter" id="invitation"><div class="e-reveal">${languageSwitch&&lang==='english'?'':khmerLetter}${reel&&K&&EN&&(!languageSwitch||lang==='english'||bilingual)?nvEnglish():''}${(lang==='khmer'||reel)&&K?'':`<div class="e-letter-en">${data.letter?.khmer?'':`${crest(data,true)}<h2 class="e-khmer" lang="km">សិរីមង្គលអាពាហ៍ពិពាហ៍</h2>${t.invitation?`<span class="e-overline">${t.invitation}</span>`:''}`}${K&&EN?`<div class="e-en-letter">${EN.title?`<h2 class="e-en-title">${e(EN.title)}</h2>`:''}<div class="e-en-parents">${enRows(EN.family1)}${enRows(EN.family2)}</div>${EN.request?`<p class="e-en-request">${e(EN.request)}</p>`:''}</div>`:''}${K?'':`<div class="e-letter-parents"><p>${familyLines(data.family1)}</p><p>${familyLines(data.family2)}</p></div><p class="e-letter-request">${e(data.message||t.honour)}</p>`}<div class="e-letter-couple"><div><span>${t.groom}</span>${scriptName('groom',names[0])}</div><em>&amp;</em><div><span>${t.bride}</span>${scriptName('bride',names[1])}</div></div>${ornament}<p class="e-small">${t.heldOn}</p>${dateRow}<p class="e-location-line">${e(data.venue||t.venueTBC)}<br>${e(data.address)}</p></div>`}<span class="e-swipe">${t.scroll} <b>⌄</b></span></div></section>`:`<section class="e-panel e-welcome" id="invitation"><div class="e-reveal">${crest(data,true)}<h2 class="e-khmer" lang="km">សិរីមង្គលអាពាហ៍ពិពាហ៍</h2>${t.invitation?`<span class="e-overline">${t.invitation}</span>`:''}<div class="e-parents"><div>${family(data.family1)}</div><div>${family(data.family2)}</div></div><p class="e-honour">${t.honour}</p><div class="e-pair"><div><span>${t.groom}</span><h3>${names[0]}</h3></div><em>&</em><div><span>${t.bride}</span><h3>${names[1]}</h3></div></div>${ornament}<p class="e-small">${t.heldOn}</p>${dateRow}<p class="e-location-line">${e(data.venue||t.venueTBC)}<br>${e(data.address)}</p><span class="e-swipe">${t.scroll} <b>⌄</b></span></div></section>`}
 ${straight?albumSection:''}
 ${letterCard?'':`<section class="e-panel e-personal" id="our-invitation"><div class="e-reveal"><h2 class="e-script">${t.withLove}</h2>${ornament}<p class="e-message">${e(data.message||t.defaultMessage)}</p><div class="e-name-stack"><h3>${names[0]}</h3><span>&</span><h3>${names[1]}</h3></div><p class="e-join">${t.presence}</p>${dateRow}<button class="e-ornate-button calendar-button">${icon('date')}<span>${t.addCalendar}</span></button></div></section>`}
 ${letterCard?`<section class="e-panel e-date-panel e-date-calendar" id="date"><div class="e-reveal"><h2 class="e-khmer" lang="km">ថ្ងៃរាប់ថយក្រោយ</h2>${kbach?`<span class="e-overline" lang="en">${COPY.english.ourDay}</span>`:t.ourDay?`<span class="e-overline">${t.ourDay}</span>`:''}${ornament}${monthPage}${date&&(kbach||weekday(date))?`<p class="e-script e-date-weekday" lang="en">${e(kbach?date.toLocaleDateString('en-GB',{weekday:'long'}):weekday(date))}</p>`:''}<p class="e-small e-date-when"${kbach?' lang="en"':''}><span class="e-nobr">${e(prettyDate(data.date,kbach?'english':lang))}</span>${data.time?` · <span class="e-nobr">${e(prettyTime(data.time,kbach?'english':lang))}</span>`:''}</p><div class="e-countdown" aria-label="${t.countdownAria}"></div><p class="e-countdown-caption"></p><button class="e-ornate-button calendar-button">${icon('date')}<span>${t.addCalendar}</span></button></div></section>`:`<section class="e-panel e-date-panel" id="date"><div class="e-reveal"><h2 class="e-khmer" lang="km">ថ្ងៃរាប់ថយក្រោយ</h2>${t.ourDay?`<span class="e-overline">${t.ourDay}</span>`:''}${ornament}<p class="e-script e-date-script">${e(prettyDate(data.date,lang))}</p><div class="e-countdown" aria-label="${t.countdownAria}"></div><p class="e-countdown-caption"></p><div class="e-date-medallion">${crest(data,true)}</div><p class="e-small">${t.celebration}</p></div></section>`}
 <section class="e-panel e-agenda-panel" id="programme"><div class="e-reveal"><h2 class="e-khmer" lang="km">កម្មវិធីអាពាហ៍ពិពាហ៍</h2>${t.programme?`<span class="e-overline">${t.programme}</span>`:''}${ornament}<p class="e-agenda-date">${e(prettyDate(data.date,lang))}</p><div class="e-agenda">${(data.agenda?.length?data.agenda:[{time:prettyTime(data.time,lang),title:t.receptionTitle,detail:t.receptionDetail}]).map(x=>`${x.day?`<h3 class="e-agenda-day" lang="km">${e(x.day)}</h3>`:''}<div class="e-event">${x.icon?`<div class="e-event-dot e-event-symbol" aria-hidden="true"><img src="${e(x.icon)}" alt=""></div>`:`<div class="e-event-dot" aria-hidden="true">❧</div>`}<time>${e(x.time)}</time><h3>${e(x.title)}</h3>${x.detail?`<p>${e(x.detail)}</p>`:''}</div>`).join('')}</div>${!data.agenda?.length?`<p class="e-programme-note">${t.programmeNote}</p>`:''}</div></section>
 ${letterCard?`<section class="e-panel e-location-panel e-venue-panel" id="venue"><div class="e-reveal"><h2 class="e-khmer" lang="km">ទីតាំងកម្មវិធី</h2>${t.venueLabel?`<span class="e-overline">${t.venueLabel}</span>`:''}${ornament}<div class="e-venue-card"><span class="e-venue-pin" aria-hidden="true">${icon('map')}</span><h3 class="e-venue-name">${/[\u1780-\u17ff]/.test(data.venue||'')?kWords(data.venue):e(data.venue||t.venueTBC)}</h3>${data.address?`<p class="e-address">${e(data.address)}</p>`:''}<p class="e-venue-when">${date&&weekday(date)?`<span>${e(weekday(date))}</span>`:''}${e(prettyDate(data.date,lang))}${data.time?` · ${e(prettyTime(data.time,lang))}`:''}</p></div>${data.venue||data.address?`<a class="e-ornate-button" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([data.venue,data.address].filter(Boolean).join(', '))}" target="_blank" rel="noopener noreferrer">${icon('map')}<span>${t.viewLocation}</span></a>`:''}${data.dressCode?`<p class="e-dress"><span>${t.dressCode}</span>${e(data.dressCode)}</p>`:''}</div></section>`:`<section class="e-panel e-location-panel" id="venue"><div class="e-reveal"><h2 class="e-khmer" lang="km">ទីតាំងកម្មវិធី</h2>${t.venueLabel?`<span class="e-overline">${t.venueLabel}</span>`:''}${ornament}<div class="e-location-symbol">${icon('map')}</div><h3 class="e-venue-name">${e(data.venue||t.venueTBC)}</h3><p class="e-address">${e(data.address)}</p><p class="e-small">${e(prettyDate(data.date,lang))}<br>${e(prettyTime(data.time,lang))}</p>${data.venue||data.address?`<a class="e-ornate-button" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([data.venue,data.address].filter(Boolean).join(', '))}" target="_blank" rel="noopener noreferrer">${icon('map')}<span>${t.viewLocation}</span></a>`:''}${data.dressCode?`<p class="e-dress"><span>${t.dressCode}</span>${e(data.dressCode)}</p>`:''}</div></section>`}
 ${letterCard?`<section class="e-panel e-thanks e-thanks-panel" id="thank-you"><div class="e-reveal">${crest(data,true)}${TH?(TH.apology
 // Two notes (the thanks, then the apology), each on a card of its own with
 // its English beside its Khmer — their print sets them apart by the ornament.
 // Both sit on .e-thanks-page, the page their pocket is glued to.
 ?`<div class="e-thanks-page"><div class="e-thanks-note"><h2 class="e-khmer" lang="km">${e(TH.khmerTitle||'សូមអរគុណ')}</h2>${TH.khmer?`<p class="e-km-thanks" lang="km">${kLines(TH.khmer)}</p>`:''}${TH.englishTitle?`<span class="e-overline e-thanks-en-title">${e(TH.englishTitle)}</span>`:''}${TH.english?`<p class="e-thanks-en">${e(TH.english)}</p>`:''}</div>${ornament}<div class="e-thanks-note is-apology"><h2 class="e-khmer e-apology-title" lang="km">${e(TH.apologyTitle||'')}</h2><p class="e-km-thanks e-km-apology" lang="km">${kLines(TH.apology)}</p>${TH.englishApology?`<span class="e-overline e-thanks-en-title e-apology-en-title">${e(TH.englishApologyTitle||'')}</span><p class="e-thanks-en e-apology-en">${e(TH.englishApology)}</p>`:''}</div></div>`
 :`<h2 class="e-khmer" lang="km">${e(TH.khmerTitle||'សូមអរគុណ')}</h2>${TH.khmer?`<p class="e-km-thanks" lang="km">${kWords(TH.khmer)}</p>`:''}${ornament}${TH.englishTitle?`<span class="e-overline e-thanks-en-title">${e(TH.englishTitle)}</span>`:''}${TH.english?`<p class="e-thanks-en">${e(TH.english)}</p>`:''}`):`<h2 class="e-khmer" lang="km">សូមអរគុណ</h2><span class="e-overline">${t.thankYou}</span>${ornament}<p class="e-thanks-message">${e(data.closing||t.defaultClosing)}</p>`}<div class="e-thanks-sign">${signRow('groom',names[0])}<em>&amp;</em>${signRow('bride',names[1])}</div><button class="e-back-cover">${t.backCover}</button></div></section>`:`<section class="e-panel e-thanks" id="thank-you"><div class="e-reveal">${crest(data)}<h2 class="e-script">${t.thankYou}</h2>${ornament}<p class="e-message">${e(data.closing||t.defaultClosing)}</p><div class="e-closing-names">${names[0]}<em>&</em>${names[1]}</div><button class="e-back-cover">${t.backCover}</button></div></section>`}
 ${data.rsvp&&kbach?`<section class="e-panel e-rsvp-panel kb-rsvp" id="rsvp" hidden><div class="e-reveal"><h2 class="e-khmer" lang="km">បញ្ជាក់ការចូលរួម</h2><div class="kb-rsvp-card">${crest(data)}<p class="e-rsvp-intro">${t.rsvpIntro}</p><form class="e-rsvp-form" novalidate><label class="kb-field"><span>${t.rsvpName} *</span><input class="e-rsvp-name" name="name" maxlength="60" autocomplete="name" placeholder="${t.rsvpName}"></label><fieldset class="e-rsvp-choice"><legend class="kb-field-label">${lang==='khmer'?'តើអ្នកនឹងចូលរួមទេ?':'Will you be attending?'} *</legend><label><input type="radio" name="attending" value="yes"><span>${t.rsvpYes}</span></label><label><input type="radio" name="attending" value="no"><span>${t.rsvpNo}</span></label></fieldset><label class="e-rsvp-party" hidden><span>${t.rsvpParty}</span><select name="party">${Array.from({length:10},(_,i)=>`<option value="${i+1}">${i+1}</option>`).join('')}</select></label><label class="kb-field"><span>${t.rsvpNote}</span><textarea class="e-rsvp-note" name="note" maxlength="400" rows="3" placeholder="${lang==='khmer'?'ចែករំលែកពាក្យអបអរសាទរ…':'Share your wishes…'}"></textarea></label><button class="e-ornate-button kb-rsvp-send" type="submit"><span>${t.rsvpSend}</span></button><p class="e-rsvp-status" role="status"></p></form></div></div></section>`:''}${data.rsvp&&!kbach?`<section class="e-panel e-rsvp-panel" id="rsvp" hidden><div class="e-reveal"><h2 class="e-khmer" lang="km">បញ្ជាក់ការចូលរួម</h2>${t.rsvpLabel?`<span class="e-overline">${t.rsvpLabel}</span>`:''}${ornament}<p class="e-rsvp-intro">${t.rsvpIntro}</p><form class="e-rsvp-form" novalidate><fieldset class="e-rsvp-choice"><legend class="e-visually-hidden">${t.rsvpIntro}</legend><label><input type="radio" name="attending" value="yes"><span>${t.rsvpYes}</span></label><label><input type="radio" name="attending" value="no"><span>${t.rsvpNo}</span></label></fieldset><label class="e-rsvp-party" hidden><span>${t.rsvpParty}</span><select name="party">${Array.from({length:10},(_,i)=>`<option value="${i+1}">${i+1}</option>`).join('')}</select></label><input class="e-rsvp-name" name="name" maxlength="60" autocomplete="name" placeholder="${t.rsvpName}" aria-label="${t.rsvpName}"><textarea class="e-rsvp-note" name="note" maxlength="400" rows="2" placeholder="${t.rsvpNote}" aria-label="${t.rsvpNote}"></textarea><button class="e-ornate-button" type="submit"><span>${t.rsvpSend}</span></button><p class="e-rsvp-status" role="status"></p></form></div></section>`:''}
 <section class="e-panel e-wishes-panel" id="wishes" hidden><div class="e-reveal"><h2 class="e-khmer" lang="km">សារជូនពរ</h2>${t.wishesLabel?`<span class="e-overline">${t.wishesLabel}</span>`:''}${ornament}<form class="e-wish-form" novalidate><input class="e-wish-name" name="name" maxlength="60" autocomplete="name" placeholder="${t.wishName}" aria-label="${t.wishName}"><textarea class="e-wish-text" name="message" maxlength="400" rows="3" placeholder="${t.wishMessage}" aria-label="${t.wishMessage}"></textarea><button class="e-ornate-button" type="submit"><span>${t.wishSend}</span></button><p class="e-wish-status" role="status"></p></form><ol class="e-wish-list"></ol><p class="e-wish-empty" hidden>${t.wishEmpty}</p><button class="e-wish-more" type="button" hidden>${t.wishMore}</button></div></section>
 ${letterCard?`<section class="e-panel e-booth-panel e-booth-card" id="photos"><div class="e-reveal"><h2 class="e-khmer" lang="km">ថតរូបជាមួយយើងខ្ញុំ</h2><span class="e-overline">${t.photobooth||t.photoboothTitle}</span>${ornament}<div class="e-polaroid" aria-hidden="true"><div class="e-polaroid-shot">${crest(data,true)}<span class="e-polaroid-lens">${icon('camera')}</span></div><span class="e-polaroid-caption"${languageSwitch?' lang="en"':''}>${e(prettyDate(data.date,languageSwitch?'english':lang))}</span></div><p class="e-booth-blurb">${t.photoboothBlurb}</p><a class="e-ornate-button e-booth-open" href="/photobooth/">${icon('camera')}<span>${t.openBooth}</span></a>${wallBlock}${data.music?.credit?`<p class="e-music-credit">${e(data.music.credit)}</p>`:''}</div></section>`:`<section class="e-panel e-booth-panel" id="photos"><div class="e-reveal"><h2 class="e-script">${t.photoboothTitle}</h2>${t.photobooth?`<span class="e-overline">${t.photobooth}</span>`:''}${ornament}<div class="e-booth-symbol">${icon('camera')}</div><p class="e-message">${t.photoboothBlurb}</p><a class="e-ornate-button e-booth-open" href="/photobooth/">${icon('camera')}<span>${t.openBooth}</span></a>${wallBlock}${data.music?.credit?`<p class="e-music-credit">${e(data.music.credit)}</p>`:''}</div></section>`}
 ${data.credit?`<footer class="e-studio-credit"><img class="e-studio-logo" src="${STUDIO.logo}" alt="${STUDIO.name}" width="630" height="383" decoding="async"><a class="e-ornate-button e-studio-contact" href="https://t.me/${STUDIO.telegram}" target="_blank" rel="noopener">${icon('telegram')}<span>Contact us now</span></a><p class="e-studio-handles">Telegram <a href="https://t.me/${STUDIO.telegram}" target="_blank" rel="noopener">@${STUDIO.telegram}</a><span aria-hidden="true">·</span><a href="https://t.me/${STUDIO.phone}" target="_blank" rel="noopener">${STUDIO.phoneLabel}</a></p></footer>`:''}
 </div><div class="e-colonnade" aria-hidden="true"><i></i><i></i><i></i><i></i></div>${design?.variant==='navy-baroque'?'<div class="e-nb-glint" aria-hidden="true"></div>':''}${backgroundArt?'<div class="e-thicket" aria-hidden="true"></div><div class="e-underbrush" aria-hidden="true"></div>':''}${backgroundArt?'<div class="e-canopy" aria-hidden="true"></div>':''}<div class="e-top-controls" ${wasOpen?'':'hidden'}><button class="e-cover-control" aria-label="${t.coverControl}">${icon('invite')}</button>${data.music?.always?'':`<button class="e-music" aria-label="${t.playMusic}" aria-pressed="false">${icon('muted')}</button>`}</div>
 <nav class="e-dock" aria-label="${t.sectionsAria}" ${wasOpen?'':'hidden'}>${[['invite','invitation',t.dock.invitation],['date','date',t.dock.date],['agenda','programme',t.dock.programme],['map','venue',t.dock.venue],['camera','photos',t.dock.photos]].map(([symbol,id,label],i)=>`<button data-section="${id}" aria-label="${label}" ${i===0?'aria-current="true"':''}>${icon(symbol)}<span>${label}</span></button>`).join('')}</nav>
 </article>`;
 if(design){
   const scroll=root.querySelector('.e-scroll');
   for(const id of design.sectionOrder){const section=scroll.querySelector('#'+id);if(section)scroll.append(section);}
   // Any section the stored order predates is appended after the listed ones,
   // rather than being left behind at the front as everything else moves past it.
   for(const section of [...scroll.querySelectorAll('.e-panel')])
    if(!design.sectionOrder.includes(section.id))scroll.append(section);
   // RSVP is newer than most stored orders: it goes just before the wishes.
   // (straightIn: the album, which the order does not list, goes back after the letter.)
   if(straight){const al=scroll.querySelector('#album'),inv=scroll.querySelector('#invitation');if(al&&inv)inv.after(al);}
   if(!design.sectionOrder.includes('rsvp')){const rsvp=scroll.querySelector('#rsvp'),wishes=scroll.querySelector('#wishes');if(rsvp&&wishes)wishes.before(rsvp);}
   // Kbach (the user, 17 Nov): the photos come at the end, just before the RSVP, as on their site.
   if(kbach){const al=scroll.querySelector('#album'),r=scroll.querySelector('#rsvp'),ty=scroll.querySelector('#thank-you');if(al){if(r)r.before(al);else if(ty)ty.after(al);}}
   // The book (the user, 2 Dec: "move the pictures to beneath the map"): the album follows the venue.
   if(book){const al=scroll.querySelector('#album'),v=scroll.querySelector('#venue');if(al&&v)v.after(al);}
   // The photo booth closes every invitation, whatever came after it in an older order.
   const booth=scroll.querySelector('#photos');if(booth)scroll.append(booth);
   // The studio's credit sits below even that.
   const credit=scroll.querySelector('.e-studio-credit');if(credit)scroll.append(credit);
   if(design.language==='english'){
     // (The book's cover, their first page, is Khmer in both views.)
     root.querySelectorAll('[lang="km"]').forEach(x=>{if(languageSwitch&&x.classList.contains('e-agenda-day'))x.lang='en';else if(!x.closest('.an-card.is-first'))x.remove();});
     root.querySelectorAll('.e-pair>div>span').forEach(x=>x.remove());
   }
   if(design.layout==='editorial'){
     const cover=root.querySelector('.e-gate-content');
     const names=cover.querySelector('.e-cover-names');
     cover.prepend(names);
   }
 }
 if(design?.variant==='olive-damask'){
   // The cover opens by the flower, not by a lock: this design's own motif.
   const button=root.querySelector('.e-open');
   button.innerHTML=`${romduol()}<span class="forest-open-label">${t.openSmall}</span>`;
   button.setAttribute('aria-label',t.openAria);
   // The printed flap sets its date in English caps under the calligraphy, so
   // the cover follows it even though the invitation inside is Khmer.
   const when=root.querySelector('.e-cover-date');
   if(when&&data.date){
    const d=new Date(data.date+'T12:00:00');
    when.textContent=d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).toUpperCase();
   }
 }
 if(design?.variant==='olive-estate'){
   const button=root.querySelector('.e-open');
   button.innerHTML=backgroundArt?`<span class="garden-lock" aria-hidden="true"><span class="garden-hanging-ring"></span><span class="garden-real-lock"><img class="real-lock-shackle" src="/assets/garden-lock-real.png" alt=""><img class="real-lock-body" src="/assets/garden-lock-real.png" alt=""></span><svg class="garden-padlock garden-fallback-lock" viewBox="0 0 100 124"><defs><linearGradient id="lock-brass" x1="0" y1="0" x2="1" y2=".4"><stop stop-color="#5c4124"/><stop offset=".18" stop-color="#ba9860"/><stop offset=".36" stop-color="#f2deb0"/><stop offset=".5" stop-color="#c6a36a"/><stop offset=".78" stop-color="#8d693c"/><stop offset="1" stop-color="#ddbd81"/></linearGradient><radialGradient id="lock-face" cx=".35" cy=".25" r=".85"><stop stop-color="#d6b983"/><stop offset=".6" stop-color="#a47e49"/><stop offset="1" stop-color="#614225"/></radialGradient></defs><g class="lock-shackle"><path d="M28 51V28a22 22 0 0 1 44 0v23" fill="none" stroke="#392b1b" stroke-width="11"/><path d="M28 51V28a22 22 0 0 1 44 0v23" fill="none" stroke="url(#lock-brass)" stroke-width="8"/><path d="M25 45V28a25 25 0 0 1 45-15" fill="none" stroke="#f2dfb2" stroke-width="1" opacity=".6"/></g><path d="M21 46Q14 52 17 65L21 98Q24 110 50 117Q76 110 79 98L83 65Q86 52 79 46Q65 50 50 43Q35 50 21 46Z" fill="url(#lock-brass)" stroke="#5c4124" stroke-width="2"/><path d="M26 53Q38 56 50 49Q62 56 74 53L73 94Q70 104 50 110Q30 104 27 94Z" fill="url(#lock-face)" stroke="#e0c38b" stroke-width="1"/><g fill="none" stroke="#624426" stroke-width=".9"><path d="M28 64Q36 56 40 63T31 72Q25 76 33 82M72 64Q64 56 60 63T69 72Q75 76 67 82M31 92Q40 94 40 101M69 92Q60 94 60 101M42 104l8 3 8-3"/><ellipse cx="50" cy="78" rx="15" ry="23"/></g><ellipse cx="50" cy="78" rx="13" ry="21" fill="none" stroke="#e2c48e" stroke-width=".65"/><path d="M44 75a6 6 0 1 1 12 0q0 4-4 6l3 12H45l3-12q-4-2-4-6Z" fill="#211b13" stroke="#edcf96" stroke-width="1"/><g fill="#ebd09e" stroke="#72502c" stroke-width=".6"><circle cx="25" cy="58" r="1.8"/><circle cx="75" cy="58" r="1.8"/><circle cx="32" cy="99" r="1.5"/><circle cx="68" cy="99" r="1.5"/></g></svg><img class="garden-key" src="/assets/garden-key-real.png" alt=""></span><span class="forest-open-label">Unlock the garden</span><span class="e-open-hint" aria-live="polite"></span>`:`<span class="estate-seal">${initials(data)}</span><small>Touch the seal to open</small>`;
   button.setAttribute('aria-label',t.openAria);
   root.querySelector('.e-cover-date').insertAdjacentHTML('beforeend','<span class="estate-place">A celebration of love & family</span>');
 }
 enhanceLocation(root,data,t);
 if(options.markupOnly)return;
 // Sections this couple asked to leave out, with their place in the menu.
 for(const id of data.omit||[])root.querySelectorAll(`#${id}.e-panel,.e-dock [data-section="${id}"]`).forEach(n=>n.remove());
 applyTweaks(root,data.tweaks);
 const stage=root.querySelector('.e-stage'),scroller=root.querySelector('.e-scroll'),gate=root.querySelector('.e-gate'),dock=root.querySelector('.e-dock'),top=root.querySelector('.e-top-controls');
 // Garden: the inside reads as their card's face — the damask scroll across the
 // top of the screen and their watercolour gardens in its foot corners, held
 // behind the page (each sways on its own inner <b>), as printed behind their words.
 if(garden&&!stage.querySelector('.pm-scene'))stage.insertAdjacentHTML('afterbegin','<div class="pm-scene" aria-hidden="true"><i class="pm-scene-scroll"><b></b></i><i class="pm-scene-garden is-l"><b></b></i><i class="pm-scene-garden is-r"><b></b></i></div>');
 if(languageSwitch){
   stage.classList.add('e-house-controls');
   root.querySelectorAll('.e-panel .e-overline,.nv-en-title').forEach(heading=>{
     const text=heading.textContent.trim();
     if(/[A-Z]/.test(text)&&text===text.toUpperCase()&&text.length>4)heading.textContent=text.toLowerCase().replace(/\b[a-z]/g,c=>c.toUpperCase());
   });
   const signature=root.querySelector('.e-thanks-sign');
   // Every skin signs with its own couple's names; only Kenly & Borasy's own
   // design (no skin) has the calligraphy art below. (A new skin once fell
   // through to it and signed with their names.)
   if(signature&&skin){const en=data.letter?.english||{};signature.classList.add(kbach?'kb-script-sign':drape?'dr-script-sign':garden?'pm-script-sign':'an-script-sign');signature.lang='en';signature.innerHTML=garden?`<img src="/assets/pm-names-script.png" alt="${e(en.groom||'')} &amp; ${e(en.bride||'')}" width="1474" height="594">`:`<span>${e(en.groom||'')}</span><em>&amp;</em><span>${e(en.bride||'')}</span>`;if(book){signature.setAttribute('role','img');signature.setAttribute('aria-label',`${en.groom||''} and ${en.bride||''}`);}}
   else if(signature){signature.classList.add('nv-calligraphy-sign');signature.innerHTML='<img src="/assets/nv-name-refined.png" alt="Eung Alex Kenly &amp; Lim Borasy" width="1774" height="887">';}
   stage.lang=lang==='english'?'en':'km';
   // Kbach's names at the top of the scroll: their English names in the
   // script their own site set them in, under their Khmer lettering.
   const proNames=(kbach||drape)&&root.querySelector('.np-pro-names.nv-cal');
   if(proNames&&drape){
     // Drape: the names written in at the end of the opening, as a hand writes
     // them (the team, 3 Nov): left to right, one letter after another, a
     // spark of light at the pen's tip. Each letter is its own span, timed by
     // --t (seconds after the hand-over); the line itself is the page's text.
     // (2 Dec, "use this for the calligraphy art work at the end, make bright
     // coloured so it's easier to read": the team's calligraphy of the names,
     // brightened by scripts/drape_names_art.py, written in left to right as one
     // stroke with the spark at the pen's edge, instead of letters in a font.)
     const en=data.letter?.english||{};
     proNames.outerHTML=`<p class="np-pro-names dr-pro-names dr-pro-art" role="img" aria-label="${e([en.groom,en.bride].filter(Boolean).join(' & '))}"><img class="dr-names-img" src="/assets/dr-names-art.webp" alt="" width="2000" height="1054" decoding="async"><b class="dr-pen" aria-hidden="true"></b>${Array.from({length:9},(_,i)=>`<b class="dr-mote" aria-hidden="true" style="--x:${8+i*10.5}%;--y:${18+(i*37)%64}%;--d:${(i*.23).toFixed(2)}s"></b>`).join('')}</p>`;
   }
   else if(proNames){const en=data.letter?.english||{};proNames.outerHTML=`<p class="np-pro-names ${kbach?'kb':'dr'}-pro-names" lang="en"><span>${e(en.groom||'')}</span><em>&amp;</em><span>${e(en.bride||'')}</span></p>`;}
   const proTitle=root.querySelector('.nv-pro-title');
   if(proTitle){proTitle.textContent=lang==='khmer'?'សិរីមង្គលអាពាហ៍ពិពាហ៍':'The Wedding of';proTitle.lang=stage.lang;}
   const cue=root.querySelector('.np-pro-cue');if(cue)cue.innerHTML='<span>'+t.scroll+'</span><b></b>';
   if(lang==='khmer'&&!bilingual)root.querySelectorAll('.e-thanks-en-title,.e-thanks-en').forEach(n=>n.remove());
   if(lang==='english')root.querySelectorAll('.e-agenda-day').forEach(n=>n.lang='en');
   if(bilingual)bilingualise(root,sourceData,options);
   const switcher=bilingual?null:document.createElement('button');if(switcher){switcher.type='button';switcher.className='e-language-switch e-ornate-button';switcher.hidden=true;
   switcher.textContent=lang==='khmer'?'English':'Khmer';switcher.lang='en';
   switcher.setAttribute('aria-label',lang==='khmer'?'Switch to English':'Switch to Khmer');stage.append(switcher);
   switcher.onclick=()=>{
     const next=lang==='khmer'?'english':'khmer';
     const section=[...scroller.querySelectorAll('.e-panel')].find(n=>n.offsetTop+n.offsetHeight>scroller.scrollTop+50);
     const offset=section?scroller.scrollTop-section.offsetTop:0;
     const fields=[...root.querySelectorAll('.e-wish-form input,.e-wish-form textarea')].map(n=>[n.name,n.value]);
     const rsvpForm=root.querySelector('.e-rsvp-form'),rsvpFields=rsvpForm?{attending:rsvpForm.attending.value,party:rsvpForm.party.value,name:rsvpForm.name.value,note:rsvpForm.note.value}:null;
     try{sessionStorage.setItem('invitation-language:'+data.id+':'+(data.guestName||''),next);}catch{}   // per guest: another personal link opened in this tab opens in its own guest's language
     renderInvitation(root,sourceData,{...options,keepOpen:true,language:next});
     for(const [name,value]of fields){const input=root.querySelector('.e-wish-form [name="'+name+'"]');if(input)input.value=value;}
     const nextRsvp=root.querySelector('.e-rsvp-form');if(nextRsvp&&rsvpFields)fillRsvp(nextRsvp,rsvpFields);
     requestAnimationFrame(()=>{const scroll=root.querySelector('.e-scroll'),target=section&&root.querySelector('#'+section.id);if(target)scroll.scrollTop=target.offsetTop+offset;root.querySelector('.e-language-switch')?.focus({preventScroll:true});});
   };}
 }

 let observer,timer,music=null,openingTimer,key3d=null,journey=null,disposed=false,bookLight=null,bookFilm=null;
 // The book: light pours out as the cover turns, floods the screen and fades
 // onto the letter (book-light.js). Loaded with the cover, so it is ready at the tap.
 // Off 29 Nov ("remove the effect for now"); back on 2 Dec, white ("like white blur effect like
 // when opening a magical book"), with the letter written in only as the light clears.
 const BOOK_LIGHT=true;
 if(BOOK_LIGHT&&book&&!matchMedia('(prefers-reduced-motion: reduce)').matches)import('./book-light.js').then(({createBookLight})=>{if(!disposed)bookLight=createBookLight(stage);}).catch(()=>{});
 if(forestOpening&&!matchMedia('(prefers-reduced-motion: reduce)').matches){import('./garden-key-3d.js').then(({createKey})=>{if(disposed)return;try{key3d=createKey(root.querySelector('.garden-lock'));stage.classList.add('has-key-3d');}catch{/* image fallback when WebGL is unavailable */}}).catch(()=>{});}
 if(design?.variant==='olive-damask'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   import('./romduol-journey.js').then(async({createJourney})=>{
     if(disposed)return;
     const candidate=await createJourney(stage,{onFinish:finishOpening,skipLabel:lang==='khmer'?'រំលង →':'Skip intro →'});
     if(disposed){candidate.dispose();return;}
     journey=candidate;stage.classList.add('has-romduol-journey');
   }).catch(()=>{/* Existing flower opening remains available without WebGL. */});
 }
 // The envelope test design: the cover is the couple's envelope, already
 // alive, and opening it is the journey. Loaded under reduced motion too —
 // the envelope is the cover either way; it simply opens at once.
 // Navy baroque: the cover is a gatefold that opens down the middle, like the
 // couple's own — two leaves meeting at a seam their cartouche seals. Each leaf
 // is the palace door's carving around the gatefold's white quatrefoil ground
 // (scripts/navy_cream_doors.py); a taller cut serves tall phones so the carving
 // is never stretched. On it: the title, the invitation line, the guest's name
 // in their own name box, and the date and place as the card words them. The
 // open button is kept, not rebuilt.
 let nbLeafFit=null;
 if(design?.variant==='navy-baroque'){
   const gate=root.querySelector('.e-gate'),content=gate?.querySelector('.e-gate-content'),button=content?.querySelector('.e-open');
   if(content&&button){
    const who=data.guestName||'',kh=/[\u1780-\u17ff]/.test(who);
    const lines=K?.cover?.length?K.cover:[`${prettyDate(data.date,'khmer')}${data.time?` វេលាម៉ោង ${prettyTime(data.time,'khmer')}`:''}`,data.venue||'',data.address?`( ${data.address} )`:''].filter(Boolean);
    gate.insertAdjacentHTML('afterbegin',`<div class="nb-leaves" aria-hidden="true"><div class="nb-leaf is-l"><img alt=""></div><div class="nb-leaf is-r"><img alt=""></div></div>`);
    // The leaf is cut at seven heights (navy_cream_doors.py); the one nearest
    // this screen's shape is shown whole, so no edge of the carving is cropped.
    const cuts=[[0,2083],[160,2255],[320,2383],[480,2550],[640,2714],[800,2902],[960,3040]];
    nbLeafFit=()=>{const w=stage.clientWidth/2,h=stage.clientHeight;if(!w||!h)return;const want=616*h/w;
     const[extra]=cuts.reduce((a,b)=>Math.abs(b[1]-want)<Math.abs(a[1]-want)?b:a);
     gate.querySelectorAll('.nb-leaf img').forEach(img=>{const src=`/assets/${painted?'nv-g-door':'nb-door'}-${extra}-${img.parentNode.classList.contains('is-l')?'l':'r'}.webp`;if(img.getAttribute('src')!==src)img.src=src;});};
    // Kbach: each leaf is half of the couple's own cover, the lattice and the
    // gold flourish bands, drawn in CSS, so the doors are the cover.
    if(kbach||book){gate.addEventListener('click',ev=>{if(!ev.target.closest('.e-open'))button.click();});nbLeafFit=null;gate.querySelector('.nb-leaves')?.remove();}
    // Drape: each leaf is half of the couple's navy cover — their frame and
    // drawn curtains — so drawing the halves apart opens the cover itself.
    else if(drape){gate.addEventListener('click',ev=>{if(!ev.target.closest('.e-open'))button.click();});nbLeafFit=null;gate.querySelectorAll('.nb-leaf').forEach(l=>{l.classList.add('dr-leaf');l.innerHTML='<i class="dr-leaf-art"></i>';});}
    // Garden: their envelope is the cover (4 Dec), drawn in the gate's content;
    // no doors (the doors version: output/versions/phanith-monika-v1-doors/).
    else if(garden){gate.addEventListener('click',ev=>{if(!ev.target.closest('.e-open'))button.click();});nbLeafFit=null;gate.querySelector('.nb-leaves')?.remove();}
    else{nbLeafFit();addEventListener('resize',nbLeafFit,{passive:true});
     // (straightIn has no film to listen for the tap: a tap anywhere on the cover opens it.)
     if(straight){gate.querySelectorAll('.nb-leaf').forEach(l=>l.insertAdjacentHTML('beforeend','<i class="nb-edge"></i><i class="nb-shade"></i>'));
      gate.addEventListener('click',ev=>{if(!ev.target.closest('.e-open'))button.click();});
      // (The emblem rides the right-hand door in the film itself.)
     }}
    gate.lang='km';
    content.classList.add('nb-cover');if(kbach)content.classList.add('kb-cv');if(book)content.classList.add('an-cv');if(garden)content.classList.add('pm-cv');
    content.innerHTML=painted&&!skin
     ?`${crest(data)}<div class="nb-cover-words"><div class="nb-name-box">${who?`<strong lang="${kh?'km':'en'}">${e(who)}</strong>`:''}</div></div>`
     // Kbach (the user, 15 Nov): one whole cover, no doors and no seam: their
     // gold frame round their lattice, and a single centred stack.
     // Kbach: their Canva cover as their own site shows it (cktech.site, the
     // user 17 Nov: "make it the same but just redesign the open button").
     // Book: the cover is their first page (the sage card), on the blush margin
     // of the book; its back is the inside of the page, seen as it turns.
     // Garden: their envelope, closed — the face (the pocket) with their title
     // and សូមគោរពអញ្ជើញ (their Krasar lettering, drawn), the name box, the date
     // and the hall, on the envelope's paper (one ivory with the flap, textured,
     // no folds — 8 Dec); over it the flap — their flap made tall and lifted to the light,
     // as Panharoat's envelope fills the screen — the gold seal at its tip (the
     // team's, 4 Dec), and its still shadow on the body. On the flap only their
     // title and សូមគោរពអញ្ជើញ (the user, 7 Dec: "you can have the letters on top"),
     // as Panharoat's envelope carries its lettering; they lift away with it.
     :garden?`<i class="pm-env-inside" aria-hidden="true"></i><div class="pm-env-pocket"><i class="pm-env-garden" aria-hidden="true"></i><svg class="pm-env-crease" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline class="is-shade" points="0,100 50,0 100,100"/><polyline class="is-line" points="0,100 50,0 100,100"/></svg><svg class="pm-env-crease is-light" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="0,100 50,0 100,100"/></svg><svg class="pm-env-lip" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="0,0 50,100 100,0"/></svg><i class="pm-env-shade" aria-hidden="true"></i><i class="pm-env-seal-shade" aria-hidden="true"></i><div class="pm-env-words"><div class="nb-name-box pm-namebox">${who?`<strong lang="${kh?'km':'en'}">${e(who)}</strong>`:''}</div>${lines.map((l,i)=>`<p class="nb-cover-line${i===0?' is-date':''}" lang="km">${kWords(l)}</p>`).join('')}</div></div><div class="pm-env-flap"><i class="pm-env-damask" aria-hidden="true"></i><div class="pm-env-head" lang="km"><img class="pm-cv-title" src="/assets/pm-title.png" alt="${e(K?.title||'សិរីមង្គលអាពាហ៍ពិពាហ៍')}" width="1146" height="192"><img class="pm-cv-invite" src="/assets/pm-invite.png" alt="សូមគោរពអញ្ជើញ" width="752" height="153"></div><img class="pm-env-seal" src="/assets/pm-seal-gold.webp" alt="" width="707" height="720"></div>`
     :book?`<i class="an-cvm is-top" aria-hidden="true"></i><i class="an-cvm is-mid" aria-hidden="true"></i><i class="an-cvm is-bot" aria-hidden="true"></i><i class="an-cv-back" aria-hidden="true"></i><div class="an-cv-page">${firstCard}</div>`
     :kbach?`<i class="kb-cv-band is-top" aria-hidden="true"></i><i class="kb-cv-band is-bottom" aria-hidden="true"></i><p class="kb-cv-title" lang="km">${e(K?.title||'សិរីមង្គលអាពាហ៍ពិពាហ៍')}</p><p class="kb-cv-en" lang="en">The Wedding of</p>${crest(data)}<p class="kb-cv-invite" lang="km">សូមគោរពអញ្ជើញ</p>${who?`<p class="kb-cv-name"><strong lang="${kh?'km':'en'}">${e(who)}</strong></p>`:''}`
     :`${crest(data)}<div class="nb-cover-words"><p class="e-khmer" lang="km">${drape?`<img class="dr-lettering" src="/assets/dr-cover-title.png" alt="${e(K?.title||'សិរីមង្គលអាពាហ៍ពិពាហ៍')}" width="1169" height="202">`:e(K?.title||'សិរីមង្គលអាពាហ៍ពិពាហ៍')}</p>${kbach?'<p class="kb-cover-en" lang="en">The Wedding of</p>':''}<p class="nb-invite" lang="km">${drape?'<img class="dr-lettering" src="/assets/dr-cover-invite.png" alt="សូមគោរពអញ្ជើញ" width="745" height="156">':kbach?'សូមគោរពអញ្ជើញ':'សូមយាង និងគោរពអញ្ជើញ'}</p><div class="nb-name-box">${who?`<strong lang="${kh?'km':'en'}">${e(who)}</strong>`:''}</div>${lines.map((l,i)=>`<p class="nb-cover-line${i===0?' is-date':''}" lang="km">${kWords(l)}</p>`).join('')}</div>`;
    // The book's opening (2 Dec): the cover's shadow on the page and two leaves that lift behind it.
    if(book&&!gate.querySelector('.an-leaf'))content.insertAdjacentHTML('beforebegin','<i class="an-cast" aria-hidden="true"></i><i class="an-leaf is-2" aria-hidden="true"></i><i class="an-leaf" aria-hidden="true"></i>');
    // The book has one shape (9 Dec): laid out at 390 × 844 and scaled whole to fit the screen
    // (--bk-s, centred by --bk-x), so its band never re-proportions and the opening film's first
    // frame lies exactly on it on any phone. A shorter screen shows the book whole, blush beside it.
    if(book&&typeof ResizeObserver!=='undefined'){const fit=()=>{const w=gate.clientWidth,h=gate.clientHeight;if(!w||!h)return;const s=Math.min(w/390,h/844);gate.style.setProperty('--bk-s',s.toFixed(5));gate.style.setProperty('--bk-x',((w-390*s)/2).toFixed(2)+'px');};new ResizeObserver(fit).observe(gate);fit();}
    // The opening film (the user, 9 Dec: "use runway to improve the book opening animation"): a
    // Runway keyframe film from this cover (its name box empty) to the opening's own white light,
    // one per cover language. Fetched whole behind the cover, never holding the loading screen; at
    // the tap it plays exactly over the book (same box, --bk-s/--bk-x) and fades into the page's
    // white bloom. Not loaded under reduced motion; not ready at the tap, the CSS turn plays.
    if(book&&!gate.querySelector('.an-film')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
     gate.insertAdjacentHTML('beforeend','<div class="an-film" aria-hidden="true"><video muted playsinline webkit-playsinline disablepictureinpicture tabindex="-1" preload="auto"></video></div>');
     const v=gate.querySelector('.an-film video');v.muted=true;bookFilm=v;
     const src=lang==='english'&&!bilingual&&sourceData.letter?.english?'/assets/an-open-en.mp4':'/assets/an-open-km.mp4';
     fetch(src).then(r=>r.ok?r.blob():Promise.reject(new Error('film'))).then(b=>{if(disposed||bookFilm!==v)return;v.src=URL.createObjectURL(b);v.load();}).catch(()=>{});
    }
    button.innerHTML=book?'<span lang="en">Open the invitation</span>':straight||garden?'<span lang="en">Tap to open</span>':languageSwitch?'<span lang="en">Open the invitation</span>':`<span lang="km">សូមចូលទស្សនា</span>`;
    content.append(button);
    // (The book's open button closes its card, under the date and place.)
    if(book)content.querySelector('.an-card')?.append(button);
    // The guest's name is never cut short: a long one is set smaller until it
    // fits the name box (down to 11px), again once the fonts have loaded and
    // whenever the box takes a new width (it measures nothing until opened).
    if(book||garden){const nm=root.querySelector(garden?'.e-gate .pm-namebox strong':'.e-gate .an-namebox strong');if(nm){const fitName=()=>{nm.style.fontSize='';let px=parseFloat(getComputedStyle(nm).fontSize)||16;while(nm.scrollWidth>nm.clientWidth+1&&px>11){px-=.5;nm.style.fontSize=px+'px';}};requestAnimationFrame(fitName);document.fonts?.ready.then(fitName);if(typeof ResizeObserver!=='undefined'){let w=0;new ResizeObserver(()=>{if(nm.clientWidth&&nm.clientWidth!==w){w=nm.clientWidth;fitName();}}).observe(nm);}else addEventListener('resize',fitName,{passive:true});}}
    // (Their small gold divider sits under the button, as on their cover.)
    if(kbach)content.insertAdjacentHTML('beforeend','<svg class="kb-cv-divider" viewBox="0 0 280 12" aria-hidden="true" focusable="false"><path d="M0 6H118M162 6H280" stroke="#e8b866" stroke-width=".9"/><path d="M84 6Q110 2.4 136 6Q110 9.6 84 6ZM196 6Q170 2.4 144 6Q170 9.6 196 6Z" fill="#f0c574"/><circle cx="140" cy="6" r="2.3" fill="#f0c574"/></svg>');
    // The simple version (design.opening): the title above the emblem, and the
    // emblem held at the centre of the screen, the rest beneath it.
    // (Garden: Tap to open closes the envelope's words.)
    if(garden)content.querySelector('.pm-env-words')?.append(button);
    if(['simple','painted'].includes(design.opening)&&!drape&&!kbach&&!book&&!garden){
     const title=content.querySelector('.nb-cover-words>.e-khmer'),below=document.createElement('div');
     content.classList.add('nb-cover-centred');below.className='nb-cover-below';
     title?.classList.add('nb-cover-title');
     if(title)content.prepend(title);
     below.append(...content.querySelectorAll(':scope>.nb-cover-words'));
     content.append(below,button);
    }
   }
 }
 // Sokleng & Panhroat and Alex & Borasy (painted navy baroque): until the
 // film, the page's pictures, the stage's images and the fonts have all loaded,
 // the guest sees only a loading screen, then the whole cover at once (never
 // the page arriving piece by piece); a slow network gives up waiting after
 // 15s and shows what it has.
 let loader=null;
 // The loading screen stays at least 2s from the page's start (the team, 3 Nov),
 // so it reads as a moment of its own rather than a flicker.
 const LOADER_MIN=2000;
 const loaded=()=>{if(!loader)return;const wait=LOADER_MIN-performance.now();if(wait>0){clearTimeout(loaderGiveUp);loaderGiveUp=setTimeout(loaded,wait);return;}const l=loader;loader=null;clearTimeout(loaderGiveUp);l.classList.add('is-done');setTimeout(()=>l.remove(),700);};
 let loaderGiveUp=0;
 if((drape||kbach||book||garden||(painted&&!skin))&&!stage.classList.contains('is-open')){
   loader=document.createElement('div');loader.className='dr-loader'+(kbach?' is-kbach':book?' is-book':garden?' is-garden':'');loader.setAttribute('role','status');
   loader.innerHTML='<p lang="en">Loading your invitation</p><span aria-hidden="true"><i></i></span>';
   stage.append(loader);loaderGiveUp=setTimeout(loaded,15000);
 }
 // straightIn has no film: the loading screen waits for the cover's own
 // pictures and the fonts instead.
 if(straight&&loader){
   const bar=loader.querySelector('i');
   const imgs=[...stage.querySelectorAll('.e-gate img')];let n=0;const tick=()=>{if(bar)bar.style.transform=`scaleX(${Math.min(1,++n/(imgs.length+1)).toFixed(3)})`;};
   requestAnimationFrame(()=>Promise.all([...[...stage.querySelectorAll('.e-gate img')].map(i=>(i.decode?i.decode():Promise.resolve()).catch(()=>{}).finally(tick)),(document.fonts?.ready||Promise.resolve()).finally(tick)]).then(loaded));
 }
 // Kbach (the user, 17 Nov: "the loading invite page … like Alex & Borasy's, red
 // and gold"): it waits the same way, for the cover's lettering, its lattice and
 // gold bands (CSS pictures, fetched here) and the fonts, then shows the whole
 // cover at once.
 // (Alan & Nariyanne's book the same way: the cover's paper, the first page's
 // frame, flowers and crest, so the page under the cover is whole when it opens.)
 // (Phanith & Monika's garden: the envelope's gardens and flap's shadow, and the page's frame and scroll band.)
 // Phanith & Monika's opening light (the user, 8 Dec: "use Runway to create an illuminating
 // effect like … opening a magical book, shining out of the envelope as it opens, then the
 // whole screen lit up, then the letter inside appears as the light fades"). A Runway film
 // of light alone on black (pm-light.mp4: the V seam glows, rays fan out, sparkles rise,
 // the frame floods warm white), laid over the live envelope with a screen blend, so the
 // couple's artwork stays sharp and only light is added. Fetched whole before the cover
 // shows (a blob, so an iPhone plays it at the touch); reduced motion never loads it.
 let gardenLight=null;
 if(garden&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   if(!stage.querySelector('.pm-light'))stage.insertAdjacentHTML('beforeend','<div class="pm-light" aria-hidden="true"><video muted playsinline webkit-playsinline disablepictureinpicture tabindex="-1"></video><i class="pm-core"></i><i class="pm-wash"></i></div>');
   const v=stage.querySelector('.pm-light video');v.muted=true;
   // The flap rides above the light (the user, 8 Dec: "don't reduce the opacity of the top cover,
   // just make it look like the light is peeking through"): a copy of it over the light layer,
   // on the same animations and clock, so the light shows only in the gap opening beneath it.
   stage.querySelector('.pm-flap-over')?.remove();
   const flap=stage.querySelector('.e-gate .pm-env-flap');
   if(flap){const over=document.createElement('div');over.className='pm-flap-over';over.setAttribute('aria-hidden','true');over.append(flap.cloneNode(true));stage.append(over);}
   gardenLight=v.src?Promise.resolve(v):fetch('/assets/pm-light.mp4').then(r=>r.ok?r.blob():Promise.reject(new Error('light'))).then(b=>{v.src=URL.createObjectURL(b);v.load();return v;}).catch(()=>null);
 }
 if((kbach||book||garden)&&loader){
   const bar=loader.querySelector('i');
   const pics=(garden?['/assets/pm-flap-tall.png','/assets/pm-paper-tex.webp','/assets/pm-garden-bl-ink.webp','/assets/pm-garden-br-ink.webp','/assets/nv-p-grain.webp','/assets/pm-garden-bl.webp','/assets/pm-garden-br.webp','/assets/pm-scroll.webp','/assets/pm-frame.png']:book?['/assets/an-cvm-top.webp','/assets/an-cvm-mid.webp','/assets/an-cvm-bot.webp',...(lang==='english'&&!bilingual&&data.letter?.english?['/assets/an-cvm-words-en.webp','/assets/an-names-cover.webp']:['/assets/an-cvm-words.webp']),'/assets/an-florals.png','/assets/an-crest.png']:['/assets/kb-lattice-cover.webp','/assets/kb-cover-band.webp']).map(src=>{const im=new Image();im.src=src;return im;});
   const all=[...stage.querySelectorAll('.e-gate img'),...(garden?stage.querySelectorAll('#album .e-album-item img'):[]),...pics];let n=0;const tick=()=>{if(bar)bar.style.transform=`scaleX(${Math.min(1,++n/(all.length+1)).toFixed(3)})`;};
   requestAnimationFrame(()=>Promise.all([...all.map(i=>(i.decode?i.decode():Promise.resolve()).catch(()=>{}).finally(tick)),(document.fonts?.ready||Promise.resolve()).finally(tick),...(gardenLight?[gardenLight]:[])]).then(loaded));
 }
 // Then the palace film (navy-palace-opening.js): it opens the gatefold
 // outward from the middle and carries on into the palace. (Kbach has no film
 // yet: its doors part in CSS while the opening timer runs.)
 if(design?.variant==='navy-baroque'&&!skin){   // (straightIn too: the client wants the earlier push-in back, 3 Nov; it ends on the letter)
   // Version 2 (design.opening 'simple') has its own, shorter film, after the
   // team's reference reels; version 1 keeps the gallery walk.
   import(['simple','painted'].includes(design?.opening)?'./navy-reel-opening.js':'./navy-palace-opening.js').then(async({createJourney})=>{
     if(disposed)return;
     const bar=loader?.querySelector('i');
     const candidate=await createJourney(stage,{endAt:straight?4.6:0,autoOpen:straight?0:undefined,onFinish:finishOpening,skipLabel:painted?'Skip':lang==='khmer'?'រំលង':'Skip',onProgress:f=>{if(bar)bar.style.transform=`scaleX(${Math.min(1,f).toFixed(3)})`;}});
     if(disposed){candidate.dispose();return;}
     journey=candidate;stage.journey=candidate;stage.classList.add('has-envelope-opening');
     // Language changes rebuild the open invitation; never cover it with a new film.
     if(stage.classList.contains('is-open')&&!stage.classList.contains('is-opening'))candidate.stop();
     loaded();
   }).catch(()=>{loaded();/* Without it the gatefold simply opens. */});
 }
 if(drape){
   import('./drape-opening.js').then(async({createJourney})=>{
     if(disposed)return;
     const bar=loader?.querySelector('i');
     const candidate=await createJourney(stage,{onFinish:finishOpening,skipLabel:'Skip',onProgress:f=>{if(bar)bar.style.transform=`scaleX(${Math.min(1,f).toFixed(3)})`;}});
     if(disposed){candidate.dispose();return;}
     journey=candidate;stage.journey=candidate;stage.classList.add('has-envelope-opening');
     if(stage.classList.contains('is-open')&&!stage.classList.contains('is-opening'))candidate.stop();
     loaded();
   }).catch(()=>{stage.classList.add('dr-no-film');loaded();/* Without it the old cover shows, and its halves simply slide apart. */});
 }
 if(design?.variant==='maroon-envelope'){
   import('./envelope-opening.js').then(async({createJourney})=>{
     if(disposed)return;
     const candidate=await createJourney(stage,{onFinish:finishOpening,skipLabel:lang==='khmer'?'រំលង':'Skip',tapLabel:lang==='khmer'?'ចុចត្រាដើម្បីបើក':'Tap the seal to open'});
     if(disposed){candidate.dispose();return;}
     journey=candidate;stage.journey=candidate;stage.classList.add('has-envelope-opening');
   }).catch(()=>{/* Without it the stock cover is still there underneath. */});
 }
 // Version 2: the stage's curtains part, then through the arch to the lake.
 if(design?.variant==='maroon-theatre'){
   import('./theatre-opening.js').then(async({createJourney})=>{
     if(disposed)return;
     const candidate=await createJourney(stage,{onFinish:finishOpening,skipLabel:lang==='khmer'?'រំលង':'Skip'});
     if(disposed){candidate.dispose();return;}
     journey=candidate;stage.journey=candidate;stage.classList.add('has-envelope-opening');
   }).catch(()=>{});
 }
 // Song & Phaveeda: the names unwind into a garden. Same interface as the
 // romduol journey, so open() and finishOpening() drive it the same way.
 if(design?.variant==='maroon-botanical'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   import('./vine-opening.js').then(async({createJourney})=>{
     if(disposed)return;
     const candidate=await createJourney(stage,{onFinish:finishOpening,skipLabel:lang==='khmer'?'រំលង':'Skip'});
     if(disposed){candidate.dispose();return;}
     journey=candidate;stage.classList.add('has-vine-opening');
   }).catch(()=>{/* Without it the cover simply opens. */});
 }
 // Soft scroll edges: a side only fades while there is content beyond it, so
 // text dissolves into the frame rather than being cut off by it.
 const fades=[];
 function edgeFade(element){const update=()=>{const slack=element.scrollHeight-element.clientHeight;element.classList.toggle('e-fade-top',element.scrollTop>6);element.classList.toggle('e-fade-bottom',slack>6&&element.scrollTop<slack-6);};element.addEventListener('scroll',update,{passive:true});fades.push(update);update();}
 const refreshFades=()=>fades.forEach(update=>update());
 // How far each line has travelled into the canopy: 0 while it is being read,
 // 1 once it has reached the leaves.
 //
 // What counts as "a line". A block taller than half the view — the programme
 // list, say — must not take one value from its top edge, or the whole list
 // disappears while most of it is still on screen; such a block is split into
 // its own children instead. Collected lazily, because the scroller has no
 // height until the invitation opens.
 let lines=null;
 function collectLines(view){
  // A fresh count starts clean: marks left by an earlier count (dropped on a
  // resize, or before a hidden section showed) would otherwise keep a whole
  // form faded out with nothing left to update it.
  for(const el of scroller.querySelectorAll('.e-line')){el.classList.remove('e-line');el.style.removeProperty('--away');}
  const out=[];
  const consider=el=>{
   if(el.hasAttribute('data-hold'))return;   // decoration that must never fade or blur (a programme's line)
   // (a wrapper with a single child — a card around a letter — is looked into too)
   if(el.getBoundingClientRect().height>view*0.42&&el.children.length>0){
    for(const kid of el.children)consider(kid);
   } else {el.classList.add('e-line');out.push(el);}
  };
  for(const reveal of scroller.querySelectorAll('.e-panel .e-reveal'))
   for(const kid of reveal.children)consider(kid);
  return out;
 }
 // Lines are counted again when one has grown past the limit since they were
 // counted: a section that was still hidden then (RSVP and wishes wait for the
 // guest wall) measured nothing, so its whole form became one line, and on a
 // short phone that line's foot reached the menu and faded the whole form out.
 const recountLines=()=>{lines=null;};
 let awayFrame=0,awayZone=null;
 function depth(){
  awayFrame=0;
  const view=scroller.clientHeight, top=scroller.getBoundingClientRect().top;
  // While the invitation is still closed the scroller is hidden and measures
  // zero. Dividing by that span gave --away the value NaN, and a NaN opacity is
  // clamped to 0 — every line went invisible until the first scroll.
  if(view<2)return;
  if(!lines)lines=collectLines(view);
  // The fade must begin above where a panel's first line rests, or every
  // heading arrives already half gone — which is what dimmed the crest. A
  // line only softens once it is genuinely inside whatever frames the page,
  // so each design says how deep that is: the forest's canopy is shallow, an
  // engraved border reaches much further down. Read once, not per frame.
  if(awayZone===null){
   const raw=getComputedStyle(scroller).getPropertyValue('--e-away-zone').trim();
   // A fraction of the view scales with the screen, but a line comes to rest a
   // fixed number of pixels down the card — so on a tall screen the ramp slid
   // past the resting line and the first thing on a card opened softened. A
   // design that cares states the depth in px and it holds on any screen.
   awayZone=raw.endsWith('px')?{px:parseFloat(raw)}:{frac:parseFloat(raw)||0.10};
   // The same at the foot, where a design asks for it: a line nearing the
   // menu gives itself up before it reaches the icons, rather than sliding
   // under them still legible.
   const foot=parseFloat(getComputedStyle(scroller).getPropertyValue('--e-away-bottom-zone'));
   awayZone.foot=foot>0?foot:0;
  }
  const enter=top+(awayZone.px??view*awayZone.frac), finish=top+view*0.005;
  const span=enter-finish;
  // The menu's top edge, or the screen's foot when there is no menu showing.
  const floor=dock&&!dock.hidden?dock.getBoundingClientRect().top:top+view;
  const footFrom=floor-awayZone.foot, footSpan=awayZone.foot-4;
  for(const line of lines){
   const box=line.getBoundingClientRect();
   if(box.height>view*0.42&&line.children.length&&!line.hasAttribute('data-hold')){recountLines();queueDepth();return;}
   if(box.bottom<top-120||box.top>top+view+120){
    if(line.style.getPropertyValue('--away')!=='0')line.style.setProperty('--away','0');
    continue;
   }
   const rising=span>0?Math.max(0,Math.min(1,(enter-box.top)/span)):0;
   const sinking=awayZone.foot?Math.max(0,Math.min(1,(box.bottom-footFrom)/footSpan)):0;
   const away=Math.max(rising,sinking);
   line.style.setProperty('--away',away.toFixed(3));
  }
 }
 const queueDepth=()=>{if(!awayFrame)awayFrame=requestAnimationFrame(depth);};
 scroller.addEventListener('scroll',queueDepth,{passive:true});
 addEventListener('resize',()=>{lines=null;awayZone=null;queueDepth();},{passive:true});
 depth();
 edgeFade(scroller);edgeFade(gate);
 addEventListener('resize',refreshFades,{passive:true});
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function observe(){observer?.disconnect();if(!('IntersectionObserver'in window))return;observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.querySelector('.e-reveal')?.classList.add('visible');const id=entry.target.id;const matching=root.querySelector(`[data-section="${id}"]`);if(matching){dock.querySelectorAll('button').forEach(b=>b.removeAttribute('aria-current'));matching.setAttribute('aria-current','true');}}}),{root:scroller,threshold:.28});scroller.querySelectorAll('.e-panel').forEach(p=>observer.observe(p));}
 function finishOpening(){clearTimeout(openingTimer);journey?.stop();gate.hidden=true;
  // Drape: the crest, then the names writing themselves, as the film hands over.
  if(drape&&!matchMedia('(prefers-reduced-motion: reduce)').matches){stage.classList.remove('dr-reveal');void stage.offsetWidth;stage.classList.add('dr-reveal');}
  stage.classList.remove('is-opening');scroller.inert=false;dock.inert=false;top.inert=false;scroller.focus({preventScroll:true});stage.dispatchEvent(new Event('e-opened'));}
 // The garden's opening runs on one clock, the light film's (the user, 8 Dec: "make sure the
 // sequence and the animation match, right now it's not in sync"). Every pm-* animation of
 // the opening is paused and set, frame by frame, to the film's own time (its currentTime at
 // 1.4×), so the flap, the dimming, the flood, the envelope going and the letter coming
 // follow the light exactly, even if the phone starts or decodes the film late. Before the
 // film has moved the scene holds its first frame; after its last frame the clock runs on
 // from there. A film that has not started within 0.7s is dropped and the CSS runs alone.
 const LIGHT_RATE=1.4,LIGHT_END=5.0;
 function gardenOpen(){
   const v=stage.querySelector('.pm-light video');if(!v?.src){stage.classList.remove('pm-lit');return false;}
   stage.classList.add('pm-lit');v.pause();try{v.currentTime=0;}catch{}v.playbackRate=LIGHT_RATE;
   const tap=performance.now();let mode='wait',lastT=0,lastNow=tap,anims=[],albumIn=false;
   const drop=()=>{mode='off';v.pause();stage.classList.remove('pm-lit');anims.forEach(a=>{try{a.play();}catch{}});clearTimeout(openingTimer);openingTimer=setTimeout(finishOpening,Math.max(0,LIGHT_END*1000-(performance.now()-tap)));};
   requestAnimationFrame(()=>{anims=stage.getAnimations?stage.getAnimations({subtree:true}).filter(a=>/^pm-/.test(a.animationName||'')&&a.effect?.getTiming?.().iterations!==Infinity):[];   // the opening's own; the garden's slow sway keeps its own time
   anims.forEach(a=>{a.pause();a.currentTime=0;});});
   v.play()?.catch(drop);
   const tick=now=>{
     if(mode==='off'||!stage.classList.contains('is-opening'))return;
     let T;
     if(!v.ended&&!v.paused&&v.currentTime>0){mode='film';T=v.currentTime/LIGHT_RATE;lastT=T;lastNow=now;}
     else if(mode==='film'||mode==='tail'){mode='tail';T=lastT+(now-lastNow)/1000;}
     else{if(now-tap>700)return drop();T=0;}
     for(const a of anims)a.currentTime=T*1000;
     // The photos at the top rise into place inside the bloom, so the light fades onto them (8 Dec).
     if(T>=2.95&&!albumIn){albumIn=true;const h=stage.clientHeight;stage.querySelectorAll('#album .e-album-item:not(.is-in)').forEach(li=>{if(li.getBoundingClientRect().top<h){li.classList.add('is-in');albumIO?.unobserve(li);}});}
     if(T>=LIGHT_END)return finishOpening();
     requestAnimationFrame(tick);
   };
   requestAnimationFrame(tick);
   return true;
 }
 // The book's film: from 0.3s (the guest's name fades first) to the light at 2.6s, its own speed
 // fitted to that; the cover hides at 0.4s, the film fades into the page's wash from 2.6s (CSS).
 function bookFilmPlay(){
  const v=bookFilm;if(!v?.src||v.readyState<3||!isFinite(v.duration))return false;
  stage.classList.add('an-filmed');
  try{v.pause();v.currentTime=0;}catch{}
  v.defaultPlaybackRate=v.playbackRate=Math.min(3,Math.max(.5,v.duration/2.3));
  setTimeout(()=>{if(!stage.classList.contains('an-filmed'))return;const p=v.play();if(p)p.catch(()=>stage.classList.remove('an-filmed'));},300);
  return true;
 }
 function open(){if(stage.classList.contains('is-opening'))return;startMusic();scroller.hidden=false;top.hidden=false;dock.hidden=false;stage.classList.add('is-open','is-opening');gate.inert=true;if(!reduced)key3d?.play();if(!reduced)bookLight?.play();if(book&&!reduced)bookFilmPlay();const lit=garden&&!reduced&&gardenOpen();scroller.scrollTop=0;observe();refreshFades();queueDepth();
  if(journey&&!reduced){scroller.inert=true;dock.inert=true;top.inert=true;journey.play();openingTimer=setTimeout(finishOpening,(journey.duration||1700)+400);}
  else openingTimer=setTimeout(finishOpening,reduced?0:kbach?1050:book?(bookLight?5000:3800):garden?(lit?9000:5000):drape?2300:straight?5400:forestOpening?7400:design?.variant==='olive-damask'?3600:1000);
 }
 function close(){stage.classList.remove('an-filmed');try{bookFilm?.pause();}catch{}stage.querySelectorAll('.np-straight-crest').forEach(k=>k.remove());root.querySelectorAll('.e-gate .e-crest-art img').forEach(c=>c.style.visibility='');stage.classList.remove('dr-reveal');journey?.stop();scroller.inert=false;dock.inert=false;top.inert=false;key3d?.stop();bookLight?.stop();stage.querySelector('.pm-light video')?.pause();stage.classList.remove('pm-lit');clearTimeout(openingTimer);gate.hidden=false;gate.inert=false;stage.classList.remove('is-open','is-opening');scroller.hidden=true;top.hidden=true;dock.hidden=true;stopMusic();journey?.reset?.();root.querySelector('.e-open').focus({preventScroll:true});}
 // The couple's own music, where they have it: it starts with the opening
 // (with the page itself where it is always on — see below)
 // (opening the invitation is the touch a phone needs before it plays sound)
 // and plays on through the letter. A guest who turns it off is remembered.
 const MUSIC_OFF='invite-music-off';
 // A couple may ask for their music always on: no mute button, and an earlier
 // "off" on this phone no longer holds it back.
 const alwaysMusic=!!data.music?.always;
 const musicOff=()=>{if(alwaysMusic)return false;try{return localStorage.getItem(MUSIC_OFF)==='1'}catch{return false}};
 // A small note, when the browser is holding the music back until a touch.
 function showSoundHint(){
  if(root.querySelector('.e-sound-hint'))return;
  const b=document.createElement('button');b.type='button';b.className='e-sound-hint';
  b.innerHTML=`${icon('sound')}<span>${t.tapForMusic}</span>`;stage.append(b);
 }
 function hideSoundHint(){root.querySelector('.e-sound-hint')?.remove();}
 function startMusic(){
  if(music||!data.music?.src||musicOff())return;
  // Always-on music gets no "Tap for music" note — it simply starts with the
  // guest's first touch — and plays as media, so an iPhone's silent switch
  // does not hold it back (Safari 17+; elsewhere the line does nothing).
  if(alwaysMusic)try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch{}
  try{music=playTrack(data.music.src,{needTouch:alwaysMusic?null:showSoundHint,started:hideSoundHint});const b=root.querySelector('.e-music');if(b){b.innerHTML=icon('sound');b.setAttribute('aria-pressed','true');b.setAttribute('aria-label',t.muteMusic);}}catch{}
 }
 function stopMusic(){if(alwaysMusic)return;music?.stop();music=null;const b=root.querySelector('.e-music');if(!b)return;b.setAttribute('aria-pressed','false');b.setAttribute('aria-label',t.playMusic);b.innerHTML=icon('muted');}
 // Three tugs to open. The first two rattle the padlock and say so: a lock
 // that does nothing twice reads as a button that does not work.
 const opener=root.querySelector('.e-open');
 const hint=opener.querySelector('.e-open-hint');
 let tugs=0,tugTimer;
 function resetTugs(){tugs=0;if(hint)hint.textContent='';opener.classList.remove('is-tugged');clearTimeout(tugTimer);}
 opener.onclick=()=>{
  if(!forestOpening)return open();           // No lock to tug: open at once.
  if(stage.classList.contains('is-opening'))return;
  if(++tugs>=3){resetTugs();return open();}
  if(hint)hint.textContent=tugs===1?t.tapAgain:t.tapOnceMore;
  opener.classList.remove('is-tugged');void opener.offsetWidth;  // restart it mid-rattle
  opener.classList.add('is-tugged');
  clearTimeout(tugTimer);
  tugTimer=setTimeout(resetTugs,6000);       // Walk away, and the lock forgets.
 };const backToCover=()=>{resetTugs();close();};
 {const b=root.querySelector('.e-back-cover');if(b)b.onclick=backToCover;}{const c=root.querySelector('.e-cover-control');if(c)c.onclick=backToCover;}   // (the back button lives in the thank-you, which a couple may omit)
 dock.querySelectorAll('button').forEach(b=>b.onclick=()=>{const target=scroller.querySelector('#'+b.dataset.section);
  // Where a section has its own divider of artwork above it (navy v2), land on that: it introduces the
  // section — but only when the art and the whole section fit the screen together; otherwise land on
  // the section itself, so the guest sees all of it at once.
  const prev=target.previousElementSibling,div=prev?.classList.contains('nv-div')?prev:null;
  // (The art loads lazily and may not have its height yet: allow for at least 130px of it.)
  const top=div&&target.offsetHeight+Math.max(130,target.offsetTop-div.offsetTop)<=scroller.clientHeight-70?div.offsetTop:Math.max(0,target.offsetTop-(div?28:(root.querySelector(".e-nv-painted")?24:0)));
  scroller.scrollTo({top,behavior:reduced?'instant':'smooth'});});
 root.querySelector('.calendar-button').onclick=e=>addToCalendar(data,e.currentTarget);
 // Music the couple want always on starts with the page, on the cover, not with
 // the opening. Where the browser allows sound before a touch it plays at once;
 // a phone holds it until the guest's first touch anywhere, and says so.
 if(alwaysMusic&&options.guest)startMusic();
 if(!alwaysMusic)root.querySelector('.e-music').onclick=async()=>{if(music){stopMusic();try{localStorage.setItem(MUSIC_OFF,'1')}catch{}return;}try{localStorage.removeItem(MUSIC_OFF)}catch{}try{music=data.music?.src?playTrack(data.music.src):await makeMusic();const b=root.querySelector('.e-music');b.innerHTML=icon('sound');b.setAttribute('aria-pressed','true');b.setAttribute('aria-label',t.muteMusic);}catch{root.querySelector('.e-music').setAttribute('aria-label',t.noAudio);}};
 // The countdown reads as four brass dials rather than four boxes: each unit
 // carries a gold arc that drains as the wedding approaches. The structure is
 // built once and only the numbers and arc lengths change, so the rings can
 // ease between values instead of being thrown away every second.
 const DIAL_R=34, DIAL_C=2*Math.PI*DIAL_R;
 function buildDials(box){
  box.dataset.dials='1';
  box.innerHTML=(painted?COPY.english.units:t.units).map((label,i)=>`<div class="e-dial-unit">
   <span class="e-dial">
    <svg viewBox="0 0 80 80" aria-hidden="true">
     <circle class="e-dial-track" cx="40" cy="40" r="${DIAL_R}"/>
     <circle class="e-dial-arc${i===3?' is-seconds':''}" cx="40" cy="40" r="${DIAL_R}"
       stroke-dasharray="${DIAL_C.toFixed(1)}" stroke-dashoffset="0"/>
    </svg>
    <strong>--</strong>
   </span>
   <span class="e-dial-label">${label}</span>
  </div>`).join('');
 }
 function countdown(){
  const box=root.querySelector('.e-countdown'),caption=root.querySelector('.e-countdown-caption');
  if(!date){box.dataset.dials='';box.innerHTML=`<span>${t.dateTBC}</span>`;return;}
  const target=new Date(`${data.date}T${data.time||'00:00'}:00`),diff=target-Date.now();
  const digits=value=>lang==='khmer'&&!painted?khmerNumber(value):String(value);
  if(diff<=0){
   const month=lang==='khmer'&&!painted?`ខែ${KHMER_MONTHS[date.getMonth()]} ឆ្នាំ${khmerNumber(date.getFullYear())}`:date.toLocaleDateString('en-GB',{month:'long',year:'numeric'});
   box.dataset.dials='';
   box.innerHTML=`<div class="e-date-keepsake"><strong>${digits(date.getDate())}</strong><span>${month}</span></div>`;
   caption.textContent=kbach?COPY.english.forever:t.forever;return;
  }
  const values=[Math.floor(diff/86400000),Math.floor(diff/3600000)%24,Math.floor(diff/60000)%60,Math.floor(diff/1000)%60];
  // How full each ring sits. Days run against a year, so the largest ring
  // empties slowly over the whole engagement.
  const fractions=[Math.min(values[0],365)/365,values[1]/24,values[2]/60,values[3]/60];
  if(box.dataset.dials!=='1')buildDials(box);
  const units=box.querySelectorAll('.e-dial-unit');
  values.forEach((n,i)=>{
   const unit=units[i]; if(!unit)return;
   const text=digits(i===0?String(n):String(n).padStart(2,'0'));
   const strong=unit.querySelector('strong');
   if(strong.textContent!==text)strong.textContent=text;
   unit.querySelector('.e-dial-arc').setAttribute('stroke-dashoffset',
    (DIAL_C*(1-fractions[i])).toFixed(1));
  });
  caption.textContent=kbach?COPY.english.until:t.until;
  if(kbach)caption.lang='en';
 }
 wireWall(root,data,t);
 countdown();timer=setInterval(countdown,1000);if(wasOpen){observe();scroller.scrollTop=scrollTop;refreshFades();}
 // The album: the lake keeps easing forward as the guest scrolls down the
 // photographs, then dissolves into the page as the letter comes up. The lake
 // starts exactly where the film leaves it (scale 1.26 about the same point),
 // so the hand-over from the film cannot be seen.
 // A full-width panel in the scroll (kbach's gallery band, drape's countdown) is
 // clipped by the scroll's inset, so the stage's cream showed in a strip at each
 // side, and through the foot's fade. A band of the panel's colour, behind the
 // scroll, follows it while it passes. (A real element: WebKit does not repaint
 // a background gradient whose stops move by custom property.)
 const sideBand=(el,color,inTop=0,inBot=0)=>{let sb=stage.querySelector(':scope>.kb-side-band');if(!sb){sb=document.createElement('i');sb.className='kb-side-band';sb.setAttribute('aria-hidden','true');scroller.before(sb);}   // above the stage's scene layer, beneath the scroll
  if(color)sb.style.background=color;
  const sr=stage.getBoundingClientRect(),r=el.getBoundingClientRect(),sc=scroller.getBoundingClientRect(),ar={top:r.top+inTop,bottom:r.bottom-inBot};
  const t=ar.top<=sc.top+1?0:Math.max(0,ar.top-sr.top),b=ar.bottom>=sc.bottom-1?sr.height:Math.min(sr.height,ar.bottom-sr.top);
  sb.style.transform=`translateY(${Math.round(t)}px)`;sb.style.height=Math.max(0,Math.round(b-t))+'px';
  /* the strips beside the scroll, where a design wants only those (drape) */sb.style.setProperty('--sl',Math.max(0,Math.round(sc.left-sr.left))+'px');sb.style.setProperty('--sr',Math.max(0,Math.round(sr.right-sc.right))+'px');
  /* and where the scroll fades out at its top (16px) and foot (84 to 54px up), measured in the band: */const y0=sc.top-sr.top-t,y1=sc.bottom-sr.top-t;sb.style.setProperty('--ta',Math.round(y0+16)+'px');sb.style.setProperty('--tb',Math.round(y0+76)+'px');sb.style.setProperty('--ba',Math.round(y1-160)+'px');sb.style.setProperty('--bb',Math.round(y1-84)+'px');};   /* solid before the fade begins, a long soft ramp above it: a ramp matching the fade let cream through mid-way */
 const albumEl=root.querySelector('.e-album'),albumImg=root.querySelector('.e-album-scene img');
 let albumFrame=0,albumIO=null,albumRO=null;
 // The language switch shows from the letter onward. (Its own update: it used to
 // run only inside the album's, so a design with no album never showed it.)
 const languageUpdate=()=>{const languageButton=root.querySelector('.e-language-switch'),letterStart=root.querySelector('#invitation');
  if(languageButton)languageButton.hidden=!stage.classList.contains('is-open')||stage.classList.contains('is-opening')||!letterStart||scroller.scrollTop<letterStart.offsetTop-64;};
 const albumUpdate=()=>{albumFrame=0;languageUpdate();if(!albumEl)return;
  const H=scroller.clientHeight,y=scroller.scrollTop,end=albumEl.offsetTop+albumEl.offsetHeight;
  // (No scene to dissolve when the album follows the letter: the page and its border are there from the top.)
  // Kbach: the strip of stage between the border's rule and the scroll turns
  // burgundy alongside the gallery's band, so no cream shows beside it.
  // (A real element, not a background gradient: WebKit does not repaint a
  // gradient whose stops move by custom property.)
  if(kbach)sideBand(albumEl);
  // (Book: no scene either — its still frame stands from the cover's turn, over the album too.)
  if(straight||kbach||book||garden){stage.style.setProperty('--album-out','1');return;}
  if(H<2){stage.style.setProperty('--album-out','0');return;}   // hidden until the invitation opens
  // The lake dissolves while the last photograph is still in view, and is
  // gone by the time the letter's top edge reaches the bottom of the screen.
  const out=Math.min(1,Math.max(0,(y-Math.max(0,end-H*1.75))/(H*.75)));
  stage.style.setProperty('--album-out',out.toFixed(3));
  // Navy baroque's hall is drawn in on its arch (HALL in navy-palace-opening.js),
  // where its film ends.
  if(albumImg){const p=reduced?0:Math.min(1,y/Math.max(1,end-H));albumImg.style.transform=`scale(${((reel?1.12:palace?2.1:1.26)+(palace?.12:.2)*p).toFixed(4)})`;albumImg.style.visibility=out>=1?'hidden':'';}
 };
 const albumPlace=()=>{if(!albumEl)return;const r=stage.getBoundingClientRect();stage.style.setProperty('--stage-h',r.height+'px');
  if(albumImg&&reel)albumImg.style.transformOrigin='50% 55%';   // GARDEN in navy-reel-opening.js
  else if(albumImg&&palace){const k=Math.max(r.width/2009,r.height/3600);albumImg.style.transformOrigin=`${(r.width/2).toFixed(2)}px ${((r.height-3600*k)/2+.548*3600*k).toFixed(2)}px`;}
  else if(albumImg){const k=Math.max(r.width/941,r.height/1672);albumImg.style.transformOrigin=`${(r.width/2).toFixed(2)}px ${((r.height-1672*k)/2+.62*1672*k).toFixed(2)}px`;}
  albumUpdate();};
 const albumScroll=()=>{if(!albumFrame)albumFrame=requestAnimationFrame(albumUpdate);};
 // Drape: only the countdown panel's solid part — below the swag's open top, down to
 // the rail (dr-cd-top is opaque from 178/461, dr-cd-foot down to 295/522).
 if(drape){let bandFrame=0;const bandUpdate=()=>{bandFrame=0;const cd=root.querySelector('#date .dr-cd');if(cd&&!scroller.hidden){const w=cd.offsetWidth;/* from below the swag's fringe: higher, it showed through the fringe's gaps as a hard line (the team, 1 Dec) */sideBand(cd,null,w*330/1024,w*227/1024);}};
  scroller.addEventListener('scroll',()=>{if(!bandFrame)bandFrame=requestAnimationFrame(bandUpdate);},{passive:true});addEventListener('resize',bandUpdate,{passive:true});stage.addEventListener('e-opened',bandUpdate);}
 if(!albumEl){let langFrame=0;scroller.addEventListener('scroll',()=>{if(!langFrame)langFrame=requestAnimationFrame(()=>{langFrame=0;languageUpdate();});},{passive:true});stage.addEventListener('e-opened',languageUpdate);}
 if(albumEl){
  scroller.addEventListener('scroll',albumScroll,{passive:true});addEventListener('resize',albumPlace);albumPlace();
  // The scroller has no height until the invitation opens; place it then.
  if(typeof ResizeObserver!=='undefined'){albumRO=new ResizeObserver(()=>albumPlace());albumRO.observe(scroller);}
  // Each photograph flies slowly up into its place as it comes into view (the
  // couple's team asked for a slow arrival). None arrives behind the film: the
  // first ones wait for it to finish, so the guest sees them come in.
  // The photos load with the page (no lazy loading): the album is the first
  // thing after the film, and the film covers the download.
  if(typeof IntersectionObserver!=='undefined'&&!reduced){albumIO=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting&&!stage.classList.contains('is-opening')){x.target.classList.add('is-in');albumIO.unobserve(x.target);}}),{root:scroller,rootMargin:'0px 0px -6% 0px'});albumEl.querySelectorAll('.e-album-item').forEach(li=>albumIO.observe(li));
   // The hand-over itself is busy (the film tears down): begin a beat after it,
   // or the first part of the flight plays unseen and the photo seems to pop.
   stage.addEventListener('e-opened',()=>setTimeout(()=>{if(disposed)return;albumEl.querySelectorAll('.e-album-item:not(.is-in)').forEach(li=>{albumIO.unobserve(li);albumIO.observe(li);});},450));}
  else albumEl.querySelectorAll('.e-album-item').forEach(li=>li.classList.add('is-in'));
  // Decoded during the film, so no photo has to be decoded as it starts to move.
  // A landscape photo is marked is-wide once its size is known, so a design can give it a wide
  // frame (the garden: the user, 9 Dec, a landscape second in their order). The garden's loader
  // waits for these photos, so the class is on before the cover goes.
  albumEl.querySelectorAll('.e-album-item img').forEach(i=>{const wide=()=>{if(i.naturalWidth>i.naturalHeight)i.closest('.e-album-item')?.classList.add('is-wide');};if(i.complete&&i.naturalWidth)wide();else i.addEventListener('load',wide,{once:true});i.decode?.().then(wide,()=>{});});
 }
 // The letter is a living page, not a printed one: its engraved borders sway
 // from their corners, and a swallow crosses over them every few seconds.
 let letterScene=null,letterSize=null;
 const letterResize=()=>{if(!letterSize)return;const r=stage.getBoundingClientRect();for(const o of letterSize){o.w=r.width;o.h=r.height;}};
 const halves=[...root.querySelectorAll('.e-colonnade i')];
 if(stage.classList.contains('e-maroon-botanical')&&!stage.classList.contains('e-navy-baroque')&&halves.length===4&&!reduced){
  import('./living.js').then(({createScene})=>{
   if(disposed)return;
   const sky=document.createElement('div');sky.className='e-letter-sky';sky.setAttribute('aria-hidden','true');
   root.querySelector('.e-colonnade').after(sky);
   const scene=letterScene=createScene(sky);
   const [fl,fr,bl,br]=halves;
   scene.add(fl,'sway',{amp:1.6,period:6.8}).add(fr,'sway',{amp:1.6,period:7.9,phase:1.7})
    .add(bl,'sway',{amp:1.1,period:8.6,phase:.6}).add(br,'sway',{amp:1.1,period:9.4,phase:2.3});
   // The four birds perched in the bottom border, lifted out of the engraving
   // (song-bird-*.webp; the border underneath has them cleared) so each can
   // live on its own branch: one looks about, one pecks, the pair on the right
   // glance and now and then hop. They sway with their half of the border.
   root.querySelector('.e-colonnade').classList.add('has-perched');
   const perched={l1:[bl,{amp:2.6,period:5.3},[{every:6.5,duration:.45,rot:-8,seed:1}]],
    l2:[bl,{amp:2,period:6.1,phase:1},[{every:4.3,duration:.55,rot:10,seed:2}]],
    r1:[br,{amp:2.2,period:5.7,phase:2},[{every:7.7,duration:.5,y:-8,seed:3},{every:5.2,duration:.45,rot:-6,seed:6}]],
    r2:[br,{amp:2.4,period:6.6,phase:.4},[{every:5.9,duration:.5,rot:-7,seed:4},{every:11.3,duration:.45,y:-7,seed:5}]]};
   for(const [k,[half,sway,acts]] of Object.entries(perched)){
    const bird=document.createElement('b');bird.className='e-perched e-perched-'+k;half.append(bird);
    scene.add(bird,'sway',sway);for(const a of acts)scene.add(bird,'pulse',a);
   }
   const r=stage.getBoundingClientRect();
   letterSize=[{band:[-.01,.035],seed:0,start:3},{band:[.8,.87],seed:1,start:9}].map(o=>({...o,every:12,duration:5.5,size:56,opacity:.85,w:r.width,h:r.height}));
   for(const o of letterSize){
    const bird=document.createElement('div');bird.className='e-swallow';
    bird.innerHTML='<img data-strip src="/assets/living-swallow-sage.webp" alt="">';sky.append(bird);
    scene.add(bird,'cross',o).add(bird,'frames',{count:18,fps:24});
   }
   addEventListener('resize',letterResize);
   scene.start();
  }).catch(()=>{});
 }
 // Version 2's letter: each section its own moving illustration, no border.
 let nvSections=null;
 if(reel)import('./nv-sections.js').then(m=>{if(!disposed)nvSections=m.decorate(root,{scroller,reduced,painted,info:{language:lang,date:data.date,time:data.time,kmDate:data.letter?.khmer?.cover?.[0]||'',couple:{en:[data.letter?.english?.groom,data.letter?.english?.bride],km:[data.letter?.khmer?.groom||data.partner1,data.letter?.khmer?.bride||data.partner2]}}});}).catch(()=>{});
 instances.set(root,{cleanup(){disposed=true;nvSections?.dispose();if(nbLeafFit)removeEventListener('resize',nbLeafFit);letterScene?.dispose();removeEventListener('resize',letterResize);cancelAnimationFrame(albumFrame);albumIO?.disconnect();albumRO?.disconnect();removeEventListener('resize',albumPlace);journey?.dispose();cancelAnimationFrame(awayFrame);key3d?.dispose();clearInterval(timer);clearTimeout(openingTimer);observer?.disconnect();music?.stop();removeEventListener('resize',refreshFades);}});
}
// A recorded track: looped, faded in over three seconds where the browser
// allows it (iPhones ignore an audio element's volume, so the fade goes
// through Web Audio), and faded out when stopped.
function playTrack(src,{needTouch,started}={}){
 // A plain audio element (27 Nov: the Web Audio route could stay silent on
 // phones — an audio context made before the first touch, and a touch that
 // phones do not count, left the track playing into a channel that was off).
 const audio=new Audio(src);audio.loop=true;audio.preload='auto';audio.playsInline=true;audio.setAttribute('playsinline','');
 // It starts audible: iPhone Safari lets silent audio start by itself and then
 // pauses it the moment it is turned up, which left the music stopped.
 try{audio.volume=.8;}catch{}
 let fader=0,stopped=false;
 const fade=(to,ms,done)=>{clearInterval(fader);const from=audio.volume,t0=performance.now();
  fader=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/ms);try{audio.volume=from+(to-from)*k;}catch{}if(k>=1){clearInterval(fader);done?.();}},50);};
 // Browsers refuse sound until the guest touches the page, and on a phone only
 // some parts of a touch count (the finger lifting, the tap — not the finger
 // landing). So it tries on each of them, and listens until the track is
 // really playing; anything that pauses it later (the browser, a phone call)
 // has it start again at the next touch.
 const evs=['touchend','click','pointerup','keydown','mouseup'];
 let armed=false;
 const arm=()=>{if(armed||stopped)return;armed=true;needTouch?.();for(const ev of evs)addEventListener(ev,kick,{capture:true,passive:true});};
 const disarm=()=>{armed=false;for(const ev of evs)removeEventListener(ev,kick,true);};
 const kick=()=>{if(stopped)return;const p=audio.play();if(p)p.catch(()=>{});};
 audio.addEventListener('playing',()=>{if(stopped)return;disarm();started?.();});
 audio.addEventListener('pause',()=>{if(!stopped)arm();});
 const p=audio.play();
 if(p)p.catch(arm);
 // (Where play() is refused without an error, the touch listeners still catch it.)
 setTimeout(()=>{if(audio.paused)arm();},1500);
 return{stop(){stopped=true;disarm();fade(0,600,()=>audio.pause());}};
}
async function makeMusic(){const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)throw new Error('Audio not available');const context=new Audio();await context.resume();const master=context.createGain();master.gain.value=.035;master.connect(context.destination);let step=0;const chords=[[261.63,329.63,392,523.25],[220,261.63,329.63,440],[174.61,220,261.63,349.23],[196,246.94,293.66,392]];function play(){const chord=chords[step++%chords.length];chord.forEach((frequency,i)=>{const oscillator=context.createOscillator(),gain=context.createGain(),start=context.currentTime+i*.3;oscillator.type='sine';oscillator.frequency.value=frequency;gain.gain.setValueAtTime(0,start);gain.gain.linearRampToValueAtTime(.5,start+.08);gain.gain.exponentialRampToValueAtTime(.001,start+3.8);oscillator.connect(gain);gain.connect(master);oscillator.start(start);oscillator.stop(start+4);});}play();const interval=setInterval(play,4300);return{stop(){clearInterval(interval);context.close();}};}
// Add to calendar: the guest chooses. Apple Calendar opens the Calendar app
// (an .ics address in iPhone Safari, webcal:// everywhere else — see
// appleCalendarHref); Google opens its new-event page. The likelier one for the device is offered first.
function addToCalendar(data,button){
 if(!data.date)return;
 const open=button.nextElementSibling?.classList.contains('e-cal-choice')?button.nextElementSibling:null;
 if(open){open.remove();button.setAttribute('aria-expanded','false');return;}
 const ics=data.id?'/api/guest/'+encodeURIComponent(data.id)+'/wedding.ics':'',google=googleCalendarURL(data);
 const apple=ics&&`<a class="e-cal-option" href="${e(appleCalendarHref(ics))}">Apple Calendar</a>`,goo=google&&`<a class="e-cal-option" href="${e(google)}" target="_blank" rel="noopener">Google Calendar</a>`;
 const links=(prefersAppleCalendar()?[apple,goo]:[goo,apple]).filter(Boolean);
 if(!links.length)return;
 const menu=document.createElement('div');menu.className='e-cal-choice';menu.setAttribute('role','group');menu.setAttribute('aria-label',button.textContent.trim());
 menu.innerHTML=links.join('');button.after(menu);button.setAttribute('aria-expanded','true');
 const close=()=>{menu.remove();button.setAttribute('aria-expanded','false');document.removeEventListener('pointerdown',outside,true);document.removeEventListener('keydown',esc);};
 const outside=ev=>{if(!menu.contains(ev.target)&&!button.contains(ev.target))close();};
 const esc=ev=>{if(ev.key==='Escape'){close();button.focus();}};
 menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setTimeout(close,0)));
 document.addEventListener('pointerdown',outside,true);document.addEventListener('keydown',esc);
 menu.querySelector('a').focus({preventScroll:true});
}
if(document.body.classList.contains('guest')){
 const root=document.querySelector('#guest-invitation');
 // A public /s/<token> link carries the invitation's id instead of showing it.
 const preview=location.pathname.startsWith('/preview/');
 const id=root.dataset.invitation||location.pathname.split('/').pop();
 // A short link names the guest in English only: ask, alongside the invitation, for the Khmer name the couple filed for it.
 const guest=guestFromLocation(),khmer=guest&&!/[\u1780-\u17ff]/.test(guest)?khmerForGuest(id,guest):Promise.resolve('');
 // Kept for the photo booth (another page), so a photo posted there is the guest's too.
 if(guest)try{localStorage.setItem('invitation-guest:'+id,guest);}catch{}
 // The couple's guest list marks a personal link as opened (the team, 3 Nov):
 // once per visit, with a random id this phone keeps (no address is sent). Not
 // from the studio's preview, and not from the couple's own phone — any phone
 // that has opened their /manage/ page is theirs.
 if(guest&&!preview)try{
  const couple=localStorage.getItem('manage-device:'+id),once='invitation-opened:'+id;
  if(!couple&&!sessionStorage.getItem(once)){
   let device=localStorage.getItem('invitation-device');
   if(!device){device=Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b.toString(16).padStart(2,'0')).join('');localStorage.setItem('invitation-device',device);}
   fetch('/api/wall/'+id+'/opens',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({guest,device}),keepalive:true}).then(r=>{if(r.ok)sessionStorage.setItem(once,'1');}).catch(()=>{});
  }
 }catch{}
 fetch('/invitation.json').then(async r=>{const data=await r.json();if(r.status===401&&data.login)return location.replace(data.login+'?next='+encodeURIComponent(location.pathname+location.search));if(!r.ok)throw new Error(data.error);document.title=`${data.partner1} & ${data.partner2} · Wedding celebration`;// The published snapshot carries no id; the booth link needs one.
  renderInvitation(root,{...data,id,guestName:(await khmer)||guest},{guest:true});}).catch(error=>root.innerHTML=`<div class="guest-error"><h1>Invitation unavailable</h1><p>${e(error.message)}</p><p>Please ask your hosts for their current invitation link.</p></div>`);
}

// ── The guest wall ────────────────────────────────────────────────────────
// Photos guests post from the booth, with their messages, and wishes on their
// own. Where the host has no wall (a page with no server behind it) the
// request fails and nothing of it is shown.
async function wireWall(root,data,t){
 if(!data.id)return;
 const base='/api/wall/'+encodeURIComponent(data.id);
 const wishes=root.querySelector('#wishes'),wall=root.querySelector('.e-wall');
 const text=v=>e(v||'').replace(/\n/g,'<br>');
 const when=at=>{const d=new Date(at);return isNaN(d)?'':d.toLocaleDateString('en-GB',{day:'numeric',month:'short'});};
 let shownWishes=6,shownPhotos=6,latest={photos:[],wishes:[]};
 async function load(){
  try{const r=await fetch(base,{cache:'no-store'});if(!r.ok)throw 0;latest=await r.json();}catch{return false;}
  draw();return true;
 }
 function draw(){
  if(wishes){
   const list=wishes.querySelector('.e-wish-list');
   list.innerHTML=latest.wishes.slice(0,shownWishes).map(w=>`<li class="e-wish"><p>${text(w.message)}</p><span>${e(w.name||'')}${w.name?' · ':''}${when(w.at)}</span></li>`).join('');
   wishes.querySelector('.e-wish-empty').hidden=latest.wishes.length>0;
   wishes.querySelector('.e-wish-more').hidden=latest.wishes.length<=shownWishes;
  }
  if(wall){
   const grid=wall.querySelector('.e-wall-grid');
   grid.innerHTML=latest.photos.slice(0,shownPhotos).map((p,i)=>`<button class="e-wall-photo" type="button" data-i="${i}"><img src="${e(p.photo)}" alt="${e(p.message||p.name||'')}" loading="lazy">${p.message||p.name?`<span>${e(p.message||p.name)}</span>`:''}</button>`).join('');
   // Shown wherever the wall works, empty or not, so guests know it is there.
   wall.hidden=false;wall.querySelector('.e-wall-empty').hidden=latest.photos.length>0;
   wall.querySelector('.e-wall-more').hidden=latest.photos.length<=shownPhotos;
  }
 }
 if(!(await load()))return;
 const rsvp=root.querySelector('#rsvp');
 if(rsvp){
  // RSVP: one reply per personal link, sent to the couple's guest list. The
  // guest's own answer is kept on the phone, so it is there when they return.
  rsvp.hidden=false;
  const form=rsvp.querySelector('.e-rsvp-form'),status=form.querySelector('.e-rsvp-status'),send=form.querySelector('button[type="submit"]');
  const KEY='rsvp:'+data.id,mine=(()=>{try{return JSON.parse(localStorage.getItem(KEY))||null;}catch{return null;}})();
  if(mine){fillRsvp(form,mine);status.textContent=t.rsvpSaved;}
  else if(data.guestName&&!form.name.value)form.name.value=data.guestName;
  form.addEventListener('change',ev=>{if(ev.target.name==='attending')fillRsvp(form,{attending:form.attending.value});});
  form.addEventListener('submit',async ev=>{
   ev.preventDefault();
   const attending=form.attending.value;
   if(!attending){status.textContent=t.rsvpPick;form.querySelector('input[name="attending"]').focus();return;}
   if(!form.name.value.trim()&&!guestFromLocation()){form.name.focus();return;}
   const reply={attending,party:attending==='yes'?+form.party.value:0,name:form.name.value.trim(),note:form.note.value.trim()};
   send.disabled=true;status.textContent=t.rsvpSending;
   try{
    const r=await fetch(base+'/rsvp',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...reply,guest:guestFromLocation()})});
    const out=await r.json().catch(()=>({}));
    if(!r.ok)throw new Error(out.error||t.rsvpFailed);
    try{localStorage.setItem(KEY,JSON.stringify(reply));}catch{}
    status.textContent=attending==='yes'?t.rsvpThanksYes:t.rsvpThanksNo;
   }catch(err){status.textContent=err.message||t.rsvpFailed;}
   finally{send.disabled=false;}
  });
 }
 if(wishes){
  wishes.hidden=false;
  // Its lines join the scroll dissolve now it is on the page.
  dispatchEvent(new Event('resize'));
  const form=wishes.querySelector('.e-wish-form'),status=form.querySelector('.e-wish-status'),send=form.querySelector('button');
  if(data.guestName&&!form.name.value)form.name.value=data.guestName;
  form.addEventListener('submit',async ev=>{
   ev.preventDefault();
   const message=form.message.value.trim();
   if(!message){form.message.focus();return;}
   send.disabled=true;status.textContent=t.wishSending;
   try{
    const r=await fetch(base,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind:'wish',name:form.name.value,message,guest:guestFromLocation()})});
    const out=await r.json().catch(()=>({}));
    if(!r.ok)throw new Error(out.error||t.wishFailed);
    form.message.value='';status.textContent=t.wishSent;await load();
   }catch(err){status.textContent=err.message||t.wishFailed;}
   finally{send.disabled=false;}
  });
  wishes.querySelector('.e-wish-more').onclick=()=>{shownWishes+=10;draw();};
 }
 if(wall){
  const view=root.querySelector('.e-wall-view');
  wall.querySelector('.e-wall-more').onclick=()=>{shownPhotos+=9;draw();};
  wall.querySelector('.e-wall-grid').addEventListener('click',ev=>{
   const b=ev.target.closest('.e-wall-photo');if(!b||!view?.showModal)return;
   const p=latest.photos[+b.dataset.i];
   view.querySelector('img').src=p.photo;
   view.querySelector('.e-wall-view-message').innerHTML=text(p.message);
   view.querySelector('.e-wall-view-name').textContent=[p.name,when(p.at)].filter(Boolean).join(' · ');
   view.showModal();
  });
  view?.querySelector('.e-wall-close').addEventListener('click',()=>view.close());
  view?.addEventListener('click',ev=>{if(ev.target===view)view.close();});
 }
}
