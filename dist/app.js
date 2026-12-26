const menu=document.querySelector('.menu');menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));document.querySelector('nav').classList.toggle('open',open);menu.setAttribute('aria-label',open?'Sluit menu':'Open menu')});document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');document.querySelector('nav').classList.remove('open')}));

const clubData={"checked":"2026-12-26","fixtures":[{"date":"2026-09-11","type":"beker","home":"Zenakalm","away":"De Zwaluw","score":{"home":11,"away":7},"url":"https://www.atc-tafelvoetbal.be/wedstrijden/2985","venue":"Cj's","address":"Alfons Schneiderlaan 237, 2100 Deurne"},{"date":"2026-09-18","type":"competitie","home":"NXT","away":"De Zwaluw","score":{"home":14,"away":4},"url":"https://www.atc-tafelvoetbal.be/wedstrijden/3008","venue":"Hanenberg","address":"Hodonk 63, 2470 Retie"},{"date":"2026-09-25","type":"competitie","home":"De Zwaluw","away":"BP Ratten","score":{"home":5,"away":13},"url":"https://www.atc-tafelvoetbal.be/wedstrijden/3009","venue":"Café De Zwaluw","address":"Molenstraat 47, 2550 Kontich"},{"date":"2026-10-02","type":"competitie","home":"De Zwaluw","away":"Halverwegen","score":{"home":7,"away":11},"url":"https://www.atc-tafelvoetbal.be/wedstrijden/3018","venue":"Café De Zwaluw","address":"Molenstraat 47, 2550 Kontich"},{"date":"2026-10-09","type":"beker","home":"De Zwaluw","away":"Zenakalm","score":{"home":5,"away":13},"url":"https://www.atc-tafelvoetbal.be/wedstrijden/3557","venue":"Café De Zwaluw","address":"Molenstraat 47, 2550 Kontich"},{"date":"2026-10-16","type":"competitie","home":"Y&O","away":"De Zwaluw","score":{"home":12,"away":6},"url":"https://www.atc-tafelvoetbal.be/wedstrijden/3020","venue":"'t Klaverke","address":"Dorp 2, 2861 Sint-Katelijne-Waver"},{"date":"2026-10-23","type":"competitie","home":"De Zwaluw","away":"Peeke Binne","score":{"home":2,"away":16},"url":"https://www.atc-tafelvoetbal.be/wedstrijden/3027","venue":"Café De Zwaluw","address":"Molenstraat 47, 2550 Kontich"},{"date":"2026-10-30","type":"beker","home":"De Zwaluw","away":"Peeke Binne","score":{"home":14,"away":4},"url":"https://www.atc-tafelvoetbal.be/wedstrijden/3592","venue":"Café De Zwaluw","address":"Molenstraat 47, 2550 Kontich"},{"date":"2026-11-13","type":"beker","home":"Peeke Binne","away":"De Zwaluw","score":{"home":7,"away":11},"url":"https://www.atc-tafelvoetbal.be/wedstrijden/3624","venue":"Jake's Place","address":"Boskant 10, 2260 Westerlo"},{"date":"2026-11-20","type":"competitie","home":"Paradijske ('t)","away":"De Zwaluw","score":{"home":10,"away":8},"url":"https://www.atc-tafelvoetbal.be/wedstrijden/3031","venue":"Paradijs","address":"Mechelbaan 725, 2580 Peulis (Putte)"},{"date":"2026-11-27","type":"competitie","home":"De Zwaluw","away":"Roadhouse","score":{"home":5,"away":13},"url":"https://www.atc-tafelvoetbal.be/wedstrijden/3036","venue":"Café De Zwaluw","address":"Molenstraat 47, 2550 Kontich"},{"date":"2026-12-04","type":"competitie","home":"Foosforce","away":"De Zwaluw","score":null,"url":"https://www.atc-tafelvoetbal.be/wedstrijden/3042","venue":"Ter Smisse","address":"Louis Van Regenmortellei 6, 2150 Borsbeek"},{"date":"2026-12-11","type":"beker","home":"Y&O","away":"De Zwaluw","score":{"home":8,"away":10},"url":"https://www.atc-tafelvoetbal.be/wedstrijden/3642","venue":"'t Klaverke","address":"Dorp 2, 2861 Sint-Katelijne-Waver"},{"date":"2026-12-18","type":"competitie","home":"De Zwaluw","away":"Zenakalm","score":{"home":5,"away":13},"url":"https://www.atc-tafelvoetbal.be/wedstrijden/3045","venue":"Café De Zwaluw","address":"Molenstraat 47, 2550 Kontich"},{"date":"2027-01-08","type":"beker","home":"De Zwaluw","away":"Y&O","score":null,"url":"https://www.atc-tafelvoetbal.be/wedstrijden/3644","venue":"Café De Zwaluw","address":"Molenstraat 47, 2550 Kontich"},{"date":"2027-01-15","type":"competitie","home":"De Zwaluw","away":"NXT","score":null,"url":"https://www.atc-tafelvoetbal.be/wedstrijden/3053","venue":"Café De Zwaluw","address":"Molenstraat 47, 2550 Kontich"},{"date":"2027-01-22","type":"competitie","home":"BP Ratten","away":"De Zwaluw","score":null,"url":"https://www.atc-tafelvoetbal.be/wedstrijden/3054","venue":"Café De Zwaluw","address":"Molenstraat 47, 2550 Kontich"},{"date":"2027-01-29","type":"competitie","home":"Halverwegen","away":"De Zwaluw","score":null,"url":"https://www.atc-tafelvoetbal.be/wedstrijden/3063","venue":"Wranglers Roadhouse","address":"Liersesteenweg 17, 2221 Booischot"},{"date":"2027-02-19","type":"competitie","home":"De Zwaluw","away":"Y&O","score":null,"url":"https://www.atc-tafelvoetbal.be/wedstrijden/3065","venue":"Café De Zwaluw","address":"Molenstraat 47, 2550 Kontich"},{"date":"2027-02-26","type":"competitie","home":"Peeke Binne","away":"De Zwaluw","score":null,"url":"https://www.atc-tafelvoetbal.be/wedstrijden/3072","venue":"Jake's Place","address":"Boskant 10, 2260 Westerlo"},{"date":"2027-03-19","type":"competitie","home":"De Zwaluw","away":"Paradijske ('t)","score":null,"url":"https://www.atc-tafelvoetbal.be/wedstrijden/3076","venue":"Café De Zwaluw","address":"Molenstraat 47, 2550 Kontich"},{"date":"2027-03-26","type":"competitie","home":"Roadhouse","away":"De Zwaluw","score":null,"url":"https://www.atc-tafelvoetbal.be/wedstrijden/3081","venue":"Wranglers Roadhouse","address":"Liersesteenweg 17, 2221 Booischot"},{"date":"2027-04-16","type":"competitie","home":"De Zwaluw","away":"Foosforce","score":null,"url":"https://www.atc-tafelvoetbal.be/wedstrijden/3087","venue":"Café De Zwaluw","address":"Molenstraat 47, 2550 Kontich"},{"date":"2027-04-23","type":"competitie","home":"Zenakalm","away":"De Zwaluw","score":null,"url":"https://www.atc-tafelvoetbal.be/wedstrijden/3090","venue":"Cj's","address":"Alfons Schneiderlaan 237, 2100 Deurne"}],"players":[{"name":"P. De Bie","member":"A7827","ranking":"2P","url":"https://www.atc-tafelvoetbal.be/players/201","display":"Peter De Bie","points":25,"photo":"assets/players/peter-de-bie.png","crown":"assets/players/peter-de-bie-kroon.png","played":true,"games":12},{"name":"T. Choi","member":"A4005","ranking":"2P","url":"https://www.atc-tafelvoetbal.be/players/139","display":"Tseng-sing Choi","points":29,"photo":"assets/players/tseng-sing-choi.png","crown":"assets/players/tseng-sing-choi-kroon.png","played":true,"games":12},{"name":"K. Lesaffre","member":"A5391","ranking":"2P","url":"https://www.atc-tafelvoetbal.be/players/554","display":"Kristof Lesaffre","points":35,"photo":"assets/players/kristof-lesaffre.png","crown":"assets/players/kristof-lesaffre-kroon.png","played":true,"games":11},{"name":"J. Peeters","member":"A4670","ranking":"2P","url":"https://www.atc-tafelvoetbal.be/players/759","display":"Jeroen Peeters","points":32,"photo":"assets/players/jeroen-peeters.png","crown":"assets/players/jeroen-peeters-kroon.png","played":true,"games":12},{"name":"G. Jacobs","member":"A5414","ranking":"1P","url":"https://www.atc-tafelvoetbal.be/players/483","display":"Gregory Jacobs","points":26,"photo":"assets/players/gregory-jacobs.png","crown":"assets/players/gregory-jacobs-kroon.png","played":true,"games":11},{"name":"P. Godefroy","member":"A8102","ranking":"2P","url":"https://www.atc-tafelvoetbal.be/players/403","display":"Paul Godefroy","points":5,"photo":"assets/players/paul-godefroy.png","crown":"assets/players/paul-godefroy-kroon.png","played":true,"games":4},{"name":"D. Loos","member":"A7958","ranking":"1P","url":"https://www.atc-tafelvoetbal.be/players/569","display":"David Loos","points":4,"photo":"assets/players/david-loos.png","crown":"assets/players/david-loos-kroon.png","played":true,"games":2},{"name":"D. De Bie","member":"A7826","ranking":"2P","url":"https://www.atc-tafelvoetbal.be/players/200","display":"D. De Bie","points":0,"photo":"","crown":"","played":false,"games":0},{"name":"E. Staepelaere","member":"A5390","ranking":"3P","url":"https://www.atc-tafelvoetbal.be/players/937","display":"Eric Staepelaere","points":0,"photo":"assets/players/eric-staepelaere.png","crown":"","played":false,"games":0},{"name":"F. Verhenne","member":"A5392","ranking":"2P","url":"https://www.atc-tafelvoetbal.be/players/1608","display":"Fabian Verhenne","points":0,"photo":"assets/players/fabian-verhenne.png","crown":"assets/players/fabian-verhenne-kroon.png","played":true,"games":1},{"name":"D. Van Mol","member":"A4948","ranking":"3P","url":"https://www.atc-tafelvoetbal.be/players/1352","display":"Dave Van Mol","points":22,"photo":"assets/players/dave-van-mol.png","crown":"assets/players/dave-van-mol-kroon.png","played":true,"games":10}],"standings":{"rows":[{"rank":1,"team":"Roadhouse","points":16,"played":9,"won":8,"drawn":0,"lost":1,"sets":66,"previous":"1A · 5e"},{"rank":2,"team":"NXT","points":16,"played":9,"won":8,"drawn":0,"lost":1,"sets":58,"previous":"Nieuw"},{"rank":3,"team":"Foosforce","points":14,"played":8,"won":7,"drawn":0,"lost":1,"sets":68,"previous":"1A · 1e"},{"rank":4,"team":"BP Ratten","points":10,"played":9,"won":5,"drawn":0,"lost":4,"sets":12,"previous":"1A · 4e"},{"rank":5,"team":"Zenakalm","points":10,"played":9,"won":5,"drawn":0,"lost":4,"sets":12,"previous":"2A · 1e"},{"rank":6,"team":"Halverwegen","points":7,"played":8,"won":3,"drawn":1,"lost":4,"sets":-6,"previous":"1A · 6e"},{"rank":7,"team":"Y&O","points":7,"played":9,"won":3,"drawn":1,"lost":5,"sets":-42,"previous":"1A · 7e"},{"rank":8,"team":"Peeke Binne","points":4,"played":8,"won":2,"drawn":0,"lost":6,"sets":-30,"previous":"2A · 4e"},{"rank":9,"team":"Paradijske ('t)","points":2,"played":9,"won":1,"drawn":0,"lost":8,"sets":-78,"previous":"2A · 2e"},{"rank":10,"team":"De Zwaluw","points":0,"played":8,"won":0,"drawn":0,"lost":8,"sets":-60,"previous":"1A · 8e"}]},"other":[{"date":"2026-09-04","type":"Andere"},{"date":"2026-11-06","type":"Inhaaldag"},{"date":"2026-12-25","type":"Inhaaldag"},{"date":"2027-01-01","type":"Inhaaldag"},{"date":"2027-02-05","type":"Inhaaldag"},{"date":"2027-02-12","type":"Inhaaldag"},{"date":"2027-02-27","type":"Kampioenschappen"},{"date":"2027-02-28","type":"Kampioenschappen"},{"date":"2027-03-05","type":"Beker"},{"date":"2027-03-06","type":"Kampioenschappen"},{"date":"2027-03-07","type":"Kampioenschappen"},{"date":"2027-03-12","type":"Beker"},{"date":"2027-03-13","type":"Kampioenschappen"},{"date":"2027-03-14","type":"Kampioenschappen"},{"date":"2027-04-02","type":"Inhaaldag"},{"date":"2027-04-09","type":"Inhaaldag"},{"date":"2027-04-30","type":"Beker"},{"date":"2027-05-07","type":"Beker"},{"date":"2027-05-14","type":"Beker"},{"date":"2027-05-21","type":"Beker"},{"date":"2027-05-28","type":"Beker"},{"date":"2027-06-04","type":"Beker","note":"Finales"}],"previousSeason":{"season":"2025–2026","source":"https://www.atc-tafelvoetbal.be/competition/22","teams":{"Foosforce":{"division":"1A","rank":1,"label":"1A · 1e","note":"Winnaar Playoff 1"},"Roadhouse":{"division":"1A","rank":5,"label":"1A · 5e","note":"Winnaar Playoff 2"},"Halverwegen":{"division":"1A","rank":6,"label":"1A · 6e","note":"2e in Playoff 2"},"Y&O":{"division":"1A","rank":7,"label":"1A · 7e","note":"3e in Playoff 2"},"De Zwaluw":{"division":"1A","rank":8,"label":"1A · 8e","note":"4e in Playoff 2"},"Zenakalm":{"division":"2A","rank":1,"label":"2A · 1e","note":"Kampioen 2A, gepromoveerd"},"Paradijske ('t)":{"division":"2A","rank":2,"label":"2A · 2e","note":"Gepromoveerd uit 2A"},"Peeke Binne":{"division":"2A","rank":4,"label":"2A · 4e","note":"Gepromoveerd uit 2A"},"NXT":{"division":null,"rank":null,"label":"Nieuw","note":"Geen ATC-clubarchief in 2025"},"BP Ratten":{"division":"1A","rank":4,"label":"1A · 4e","formerName":"BP Stars","note":"Als BP Stars · 4e in Playoff 1"}}}};
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cupIcon='<svg class="cup-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false"><path fill="currentColor" d="M7 3h10v1.8h2.2c.4 0 .8.4.8.8v1.7a4.3 4.3 0 0 1-3.2 4.1A4.8 4.8 0 0 1 13 14.1V16h2.5v2H8.5v-2H11v-1.9a4.8 4.8 0 0 1-3.8-2.7A4.3 4.3 0 0 1 4 7.3V5.6c0-.4.3-.8.8-.8H7V3zm1.8 1.8v2.6A3 3 0 0 0 12 10.3a3 3 0 0 0 3.2-2.9V4.8H8.8zM5.8 6.6v.7a2.5 2.5 0 0 0 1.5 2.2A4 4 0 0 1 5.8 6.6zm12.4 0a4 4 0 0 1-1.5 2.9 2.5 2.5 0 0 0 1.5-2.2v-.7zM6 20h12v1.8H6z"/></svg>';
const pinIcon='<svg class="pin-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';
function cupLabel(){return `${cupIcon}BEKER VAN ATC`}
function routeLabel(label){return `${pinIcon}${label}`}
const months=['jan','feb','mrt','apr','mei','jun','jul','aug','sep','okt','nov','dec'];
const monthNames=['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december'];
const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Brussels',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
function formatChecked(iso){const [year,month,day]=iso.split('-');return `${Number(day)} ${monthNames[Number(month)-1]} ${year}`}
function scoreOf(f){return f.score&&Number.isFinite(f.score.home)&&Number.isFinite(f.score.away)?f.score:null}
function scoreLabel(s){return `${s.home} – ${s.away}`}
function ourResult(f){const s=scoreOf(f);if(!s)return '';const ours=f.home==='De Zwaluw'?s.home:s.away;const theirs=f.home==='De Zwaluw'?s.away:s.home;return ours>theirs?'win':ours<theirs?'loss':'draw'}
function isHome(f){return f.home==='De Zwaluw'}
function isPast(f){return Boolean(scoreOf(f))||f.date<today}
function isNotice(f){return f.type==='inhaaldag'||f.type==='kampioenschappen'||f.type==='andere'}
function isMatch(f){return (f.type==='competitie'||f.type==='beker')&&f.home&&f.away}
function opponentOf(f){return f.home==='De Zwaluw'?f.away:f.home}
function previousSeasonInfo(team){const info=clubData.previousSeason&&clubData.previousSeason.teams&&clubData.previousSeason.teams[team];return info&&typeof info==='object'?info:null}
function previousSeasonLabel(team,{short=false}={}){const info=previousSeasonInfo(team);if(!info||!info.label)return '';if(short)return info.label;if(info.formerName)return `${info.label} · als ${info.formerName}`;return info.label}
function previousSeasonTitle(team){const info=previousSeasonInfo(team);if(!info)return 'Eindstand reguliere competitie seizoen 2025–2026';return info.note?`${info.note} (seizoen 2025–2026)`:`Eindstand seizoen 2025–2026: ${info.label}`}
function mapsUrl(f){return 'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(f.address)}
const driveTowns={'2100':'Deurne','2150':'Borsbeek','2221':'Booischot','2260':'Westerlo','2470':'Retie','2550':'Kontich','2580':'Putte','2861':'Sint-Katelijne-Waver'};
const driveMinutes={'2100':25,'2150':25,'2221':35,'2260':50,'2470':60,'2550':15,'2580':15,'2861':15};
function postalOf(f){const m=String(f.address||'').match(/\b(\d{4})\b/);return m?m[1]:''}
function townOf(f){const code=postalOf(f);if(driveTowns[code])return driveTowns[code];const rest=String(f.address||'').match(/\d{4}\s+(.+)$/);return rest?rest[1].replace(/\s*\([^)]*\)\s*/g,'').trim():''}
function driveHint(f){if(isHome(f))return '';const town=townOf(f);const mins=driveMinutes[postalOf(f)];return town&&mins?`${town} · ±${mins} min`:''}
function driveFromMechelen(f){if(isHome(f))return '';const mins=driveMinutes[postalOf(f)];return mins?`±${mins} min vanuit Mechelen`:''}
function routeLink(f,label){return `<a class="route-link" href="${mapsUrl(f)}" target="_blank" rel="noopener" aria-label="Route naar ${escapeHTML(f.venue)}">${routeLabel(label)}</a>`}
function dateStamp(f){const [year,month,day]=f.date.split('-');return `<time class="fixture-date" datetime="${f.date}">${day}/${month}<span>${year}</span></time>`}
function ourSets(f){const s=scoreOf(f);if(!s)return null;return isHome(f)?{ours:s.home,theirs:s.away}:{ours:s.away,theirs:s.home}}
function beadsHTML(f){const sets=ourSets(f);if(!sets)return '';return `<span class="beads" role="img" aria-label="${sets.ours} sets voor De Zwaluw, ${sets.theirs} voor ${escapeHTML(opponentOf(f))}">${'<i></i>'.repeat(sets.ours)}${'<i class="them"></i>'.repeat(sets.theirs)}</span>`}
function calendarType(value){const type=String(value||'').toLowerCase();if(type==='beker')return 'beker';if(type==='inhaaldag')return 'inhaaldag';if(type==='kampioenschappen')return 'kampioenschappen';if(type==='competitie')return 'competitie';return 'andere'}
function calendarItems(){
 const matches=clubData.fixtures||[];
 const extras=(clubData.other||[]).filter(item=>{
  const type=calendarType(item.type);
  if(type==='beker'||type==='competitie')return !matches.some(f=>f.date===item.date&&f.type===type);
  return true;
 }).map(item=>{
  const type=calendarType(item.type);
  if(type==='beker')return {date:item.date,type:'beker',placeholder:true,note:item.note||''};
  return {date:item.date,type,note:item.note||''};
 });
 return [...matches,...extras].sort((a,b)=>a.date.localeCompare(b.date)||Number(isNotice(a))-Number(isNotice(b)));
}
function fixtureHTML(f,extraClass=''){const home=isHome(f);const past=isPast(f);const maps=mapsUrl(f);const score=scoreOf(f);const result=ourResult(f);const opponent=opponentOf(f);const sets=ourSets(f);const prevShort=previousSeasonLabel(opponent,{short:true});const prevFull=previousSeasonLabel(opponent);const prevTitle=previousSeasonTitle(opponent);const status=score?`Volgens ATC-wedstrijdblad.`:`Nog geen uitslag bij controle op ${formatChecked(clubData.checked)}.`;const route=home||score?'':`<span>·</span>${routeLink(f,'Route')}`;const drive=driveFromMechelen(f);const prevMeta=prevShort?`<span>·</span><span class="fixture-prev" title="${escapeHTML(prevTitle)}">VJ ${escapeHTML(prevShort)}</span>`:'';const facts=`<dl class="fixture-facts">${score?`<div><dt>Uitslag</dt><dd>${escapeHTML(f.home)} – ${escapeHTML(f.away)}: ${scoreLabel(score)}</dd></div>`:''}${prevFull?`<div><dt>Vorig seizoen</dt><dd title="${escapeHTML(prevTitle)}">${escapeHTML(prevFull)}</dd></div>`:''}${drive?`<div><dt>Rit</dt><dd class="drive-note">${escapeHTML(drive)}</dd></div>`:''}</dl>`;const right=sets?`<span class="fixture-score score-${result}">${sets.ours}–${sets.theirs}</span>`:`<span class="fixture-when">22u<small>${escapeHTML(home?'Kontich':townOf(f))}</small></span>`;return `<details class="fixture${past?' past':''}${extraClass}"><summary>${dateStamp(f)}<div class="fixture-main"><p class="fixture-opp">${escapeHTML(opponent)}</p><div class="fixture-meta"><span class="${f.type==='beker'?'cup-tag':'competition'}">${f.type==='beker'?cupLabel():'COMPETITIE · 1A'}</span><span>·</span><span>${home?'THUIS':'UIT'}</span>${prevMeta}${route}</div></div>${beadsHTML(f)}${right}</summary><div class="fixture-detail"><div class="fixture-body"><div class="fixture-place"><p class="fixture-venue-name">${escapeHTML(f.venue)}</p><p class="fixture-address">${escapeHTML(f.address)}</p></div>${facts}<p class="fixture-status">${status}</p></div><div class="fixture-links">${home?'':`<a class="route-link" href="${maps}" target="_blank" rel="noopener" aria-label="Route naar ${escapeHTML(f.venue)}">${routeLabel('Route')}</a>`}<a href="${f.url}" target="_blank" rel="noopener">Wedstrijdblad ATC ↗</a></div></div></details>`}
function placeholderHTML(f){const past=isPast(f);const finales=String(f.note||'').toLowerCase().includes('finale');const title=finales?'Finale':'Beker';const copy=finales?'Finale volgens de ATC-kalender. Tegenstander volgt zodra ATC die bekendmaakt.':'Tegenstander volgt. ATC heeft deze bekerdag nog niet ingevuld.';return `<div class="calendar-note is-beker${past?' past':''}">${dateStamp(f)}<div><p class="note-title">${cupIcon}${title}</p><p class="note-copy">${copy}</p></div></div>`}
function noticeHTML(f){const past=isPast(f);const copy=f.type==='inhaaldag'?{title:'Inhaaldag',text:'Geen wedstrijd. ATC houdt deze dag vrij voor inhaalwedstrijden.'}:f.type==='kampioenschappen'?{title:'Kampioenschappen',text:'Geen ploegwedstrijd van De Zwaluw.'}:{title:'Andere',text:'Geen ploegwedstrijd van De Zwaluw.'};return `<div class="calendar-note is-${f.type}${past?' past':''}">${dateStamp(f)}<div><p class="note-title">${copy.title}</p><p class="note-copy">${copy.text}</p></div></div>`}
function rowHTML(f,extraClass=''){if(isNotice(f))return noticeHTML(f);if(!isMatch(f))return placeholderHTML(f);return fixtureHTML(f,extraClass)}
function bindRouteLinks(root){root.querySelectorAll('.route-link').forEach(link=>{['click','pointerdown'].forEach(type=>link.addEventListener(type,event=>event.stopPropagation()))})}
function bindFixtureAccordion(root){root.querySelectorAll('details.fixture').forEach(item=>item.addEventListener('toggle',()=>{if(!item.open)return;root.querySelectorAll('details.fixture[open]').forEach(other=>{if(other!==item)other.open=false})}))}
function panelHTML(list,empty,extra){return list.length?list.map(f=>rowHTML(f,extra&&extra(f)||'')).join(''):`<p class="empty">${empty}</p>`}
function resultCountLabel(tab,n){
 if(tab==='upcoming')return n===1?'wedstrijd nog te spelen':'wedstrijden nog te spelen';
 if(tab==='played')return n===1?'gespeelde wedstrijd':'gespeelde wedstrijden';
 if(tab==='aanwezigheid')return n===1?'speler in de aanwezigheid':'spelers in de aanwezigheid';
 return 'spelers in het klassement';
}
function klassementPin(p){return p.member==='A7826'?2:p.member==='A5390'?1:0}
function gamesPlayed(p){const n=Number(p.games);return Number.isFinite(n)&&n>=0?n:p.played?1:0}
function gamesLabel(n){return n===1?'1 wedstrijd gespeeld':`${n} wedstrijden gespeeld`}
function attendanceLabel(n){return n===1?'1 aanwezigheid':`${n} aanwezigheden`}
function byName(a,b){return String(a.display||a.name).localeCompare(b.display||b.name,'nl')}
function rankedPlayers(){
 return [...clubData.players].sort((a,b)=>{
  const pin=klassementPin(a)-klassementPin(b);
  if(pin)return pin;
  const points=(Number(b.points)||0)-(Number(a.points)||0);
  if(points)return points;
  const played=Number(Boolean(b.played))-Number(Boolean(a.played));
  if(played)return played;
  return byName(a,b);
 });
}
function rankedByAttendance(){
 return [...clubData.players].sort((a,b)=>{
  const pin=klassementPin(a)-klassementPin(b);
  if(pin)return pin;
  const games=gamesPlayed(b)-gamesPlayed(a);
  if(games)return games;
  return byName(a,b);
 });
}
function initialsOf(p){const words=String(p.display||p.name).split(/[\s.]+/).filter(Boolean);return (words[0][0]+(words.length>1?words[words.length-1][0]:'')).toUpperCase()}
function thumbOf(src){return src?String(src).replace('assets/players/','assets/players/thumbs/').replace(/\.png$/,'.webp'):''}
function playerRowHTML(p,{rank,lead,subtitle,score,unit}){
 const photo=thumbOf(lead&&p.crown?p.crown:p.photo);
 const name=escapeHTML(p.display||p.name);
 const image=photo?`<img class="klassement-photo" src="${photo}" width="240" height="240" alt="${name}"${lead?'':' loading="lazy"'}>`:`<span class="klassement-photo is-empty" aria-hidden="true">${escapeHTML(initialsOf(p))}</span>`;
 return `<li class="klassement-row${lead?' is-lead':''}"><span class="klassement-rank">${String(rank).padStart(2,'0')}</span>${image}<span class="klassement-player"><span class="klassement-name">${name}</span><span class="klassement-games">${subtitle}</span></span><span class="klassement-points">${score} <small>${unit}</small></span></li>`;
}
function klassementHTML(){
 const rows=rankedPlayers();
 const top=Math.max(0,...rows.map(p=>Number(p.points)||0));
 let lastKey=null,lastRank=0;
 return `<ol class="klassement">${rows.map((p,i)=>{
  const points=Number(p.points)||0;
  const key=klassementPin(p)+':'+points+':'+(p.played?1:0);
  const rank=key===lastKey?lastRank:i+1;
  lastKey=key;lastRank=rank;
  return playerRowHTML(p,{rank,lead:points===top&&top>0,subtitle:gamesLabel(gamesPlayed(p)),score:points,unit:'pt'});
 }).join('')}</ol>`;
}
function teamMatchesPlayed(){return (clubData.fixtures||[]).filter(scoreOf).length}
function attendanceBeads(games){const total=teamMatchesPlayed();if(!total)return '';return `<span class="attendance-beads" aria-hidden="true">${Array.from({length:total},(_,i)=>`<i${i<games?' class="on"':''}></i>`).join('')}</span>`}
function aanwezigheidHTML(){
 const rows=rankedByAttendance();
 const top=Math.max(0,...rows.map(gamesPlayed));
 let lastKey=null,lastRank=0;
 return `<ol class="klassement aanwezigheid">${rows.map((p,i)=>{
  const games=gamesPlayed(p);
  const key=klassementPin(p)+':'+games;
  const rank=key===lastKey?lastRank:i+1;
  lastKey=key;lastRank=rank;
  return playerRowHTML(p,{rank,lead:games===top&&top>0,subtitle:attendanceBeads(games)+attendanceLabel(games),score:games,unit:'aanw'});
 }).join('')}</ol>`;
}
function selectCalendarTab(root,name){
 const tabs=[...root.querySelectorAll('[role="tab"]')];
 if(!tabs.length)return;
 tabs.forEach(tab=>{
  const on=tab.dataset.tab===name;
  tab.setAttribute('aria-selected',String(on));
  tab.tabIndex=on?0:-1;
  const panel=root.querySelector('#'+tab.getAttribute('aria-controls'));
  if(panel)panel.hidden=!on;
 });
 const active=tabs.find(tab=>tab.dataset.tab===name)||tabs[0];
 const n=Number(active.dataset.count||0);
 const count=root===document.querySelector('#fixtures')?document.querySelector('#result-count'):null;
 if(count)count.textContent=`${n} ${resultCountLabel(active.dataset.tab,n)} · Seizoen 2026–2027`;
}
function bindCalendarTabs(root){
 const tabs=[...root.querySelectorAll('[role="tab"]')];
 tabs.forEach(tab=>{
  tab.addEventListener('click',()=>selectCalendarTab(root,tab.dataset.tab));
  tab.addEventListener('keydown',event=>{
   const keys={ArrowRight:1,ArrowLeft:-1,Home:'start',End:'end'};
   const move=keys[event.key];
   if(move==null)return;
   event.preventDefault();
   const next=move==='start'?tabs[0]:move==='end'?tabs[tabs.length-1]:tabs[(tabs.indexOf(tab)+move+tabs.length)%tabs.length];
   next.focus();
   selectCalendarTab(root,next.dataset.tab);
  });
 });
}
function renderFixtures(){
 const items=calendarItems();
 const past=items.filter(isPast);
 const upcoming=items.filter(f=>!isPast(f));
 const playableUpcoming=upcoming.filter(f=>!isNotice(f));
 const playablePast=past.filter(isMatch);
 const nextUp=playableUpcoming.find(isMatch);
 const root=document.querySelector('#fixtures');
 // «Nog te spelen» is het eerste en actieve tabblad; gespeeld staat nieuwste eerst.
 root.innerHTML=`<div class="calendar-tabs" role="tablist" aria-label="Wedstrijden"><button type="button" role="tab" id="tab-upcoming" data-tab="upcoming" data-count="${playableUpcoming.length}" aria-selected="true" aria-controls="panel-upcoming" tabindex="0">Nog te spelen · ${playableUpcoming.length}</button><button type="button" role="tab" id="tab-played" data-tab="played" data-count="${playablePast.length}" aria-selected="false" aria-controls="panel-played" tabindex="-1">Gespeeld · ${playablePast.length}</button></div><div id="panel-upcoming" class="calendar-panel" role="tabpanel" aria-labelledby="tab-upcoming">${panelHTML(upcoming,'Geen wedstrijden meer te spelen in deze kalender.',f=>f===nextUp?' next':'')}</div><div id="panel-played" class="calendar-panel" role="tabpanel" hidden aria-labelledby="tab-played">${panelHTML([...past].reverse(),'Nog geen gespeelde wedstrijden in deze kalender.')}</div>`;
 const count=document.querySelector('#result-count');
 if(count)count.textContent=`${playableUpcoming.length} ${resultCountLabel('upcoming',playableUpcoming.length)} · Seizoen 2026–2027`;
 selectCalendarTab(root,'upcoming');
 bindRouteLinks(root);
 bindFixtureAccordion(root);
 bindCalendarTabs(root);
}
renderFixtures();
function signed(n){n=Number(n)||0;return n>0?`+${n}`:String(n).replace('-','−')}
function teamTableHTML(){
 const rows=clubData.standings&&clubData.standings.rows||[];
 const date=formatChecked(clubData.checked);
 return `<table><caption class="sr-only">Stand ATC reeks 1A, ${date}</caption><thead><tr><th scope="col">#</th><th scope="col">Ploeg</th><th scope="col"><abbr title="Gespeeld">GS</abbr></th><th scope="col"><abbr title="Gewonnen">W</abbr></th><th scope="col"><abbr title="Gelijk">G</abbr></th><th scope="col"><abbr title="Verloren">V</abbr></th><th scope="col"><abbr title="Setsaldo">+/−</abbr></th><th scope="col"><abbr title="Punten">Pt</abbr></th></tr></thead><tbody>${rows.map(row=>{const ours=row.team==='De Zwaluw';return `<tr class="${ours?'our-team':''}"><td>${Number(row.rank)||''}</td><th scope="row">${ours?'De Zwaluw <span>WIJ</span>':escapeHTML(row.team)}</th><td>${Number(row.played)||0}</td><td>${Number(row.won)||0}</td><td>${Number(row.drawn)||0}</td><td>${Number(row.lost)||0}</td><td>${signed(row.sets)}</td><td class="pts">${Number(row.points)||0}</td></tr>`}).join('')}</tbody></table><p class="card-note">Reeks 1A. De beker telt niet mee.</p>`;
}
function renderStandings(){
 const card=document.querySelector('#standings-card');
 const rows=clubData.standings&&clubData.standings.rows;
 if(card){
  card.innerHTML=`<div class="standings-tabs" role="tablist" aria-label="Soort klassement"><button type="button" role="tab" id="tab-ploegen" data-tab="ploegen" aria-selected="true" aria-controls="panel-ploegen" tabindex="0">Ploegen</button><button type="button" role="tab" id="tab-klassement" data-tab="klassement" aria-selected="false" aria-controls="klassement" tabindex="-1">Individueel</button><button type="button" role="tab" id="tab-aanwezigheid" data-tab="aanwezigheid" aria-selected="false" aria-controls="aanwezigheid" tabindex="-1">Aanwezigheid</button></div><div id="panel-ploegen" class="calendar-panel" role="tabpanel" aria-labelledby="tab-ploegen">${teamTableHTML()}</div><div id="klassement" class="calendar-panel" role="tabpanel" hidden aria-labelledby="tab-klassement">${klassementHTML()}<p class="card-note">Punten volgens de ATC-wedstrijdbladen. De koploper krijgt de kroon.</p></div><div id="aanwezigheid" class="calendar-panel" role="tabpanel" hidden aria-labelledby="tab-aanwezigheid">${aanwezigheidHTML()}<p class="card-note">Elke gespeelde match telt als één. De koploper krijgt de kroon.</p></div>`;
  const hash=typeof location!=='undefined'?location.hash:'';
  selectCalendarTab(card,hash==='#klassement'?'klassement':hash==='#aanwezigheid'?'aanwezigheid':'ploegen');
  bindCalendarTabs(card);
 }
 const note=document.querySelector('.standings-section .source-note');
 if(!rows||!rows.length||!note)return;
 const played=rows.some(row=>Number(row.played)>0);
 note.innerHTML=`Stand op ${formatChecked(clubData.checked)}.${played?'':' Nog geen competitiewedstrijden gespeeld.'} De volgorde volgt ATC.`;
}
renderStandings();
// De stangen staan in index.html (zo werkt de fotoviewer ook zonder wachten); hier komen enkel de actuele punten in.
function renderRodStats(){
 document.querySelectorAll('[data-stats]').forEach(el=>{
  const p=clubData.players.find(player=>player.member===el.dataset.stats);
  if(!p)return;
  const games=gamesPlayed(p);
  el.textContent=`${Number(p.points)||0} punten · ${games} ${games===1?'match':'matchen'}`;
 });
}
renderRodStats();
window.addEventListener('hashchange',()=>{const card=document.querySelector('#standings-card');if(!card)return;if(location.hash==='#klassement')selectCalendarTab(card,'klassement');if(location.hash==='#aanwezigheid')selectCalendarTab(card,'aanwezigheid')});
const next=clubData.fixtures.find(f=>!scoreOf(f)&&f.date>=today)||clubData.fixtures.find(f=>f.date>=today);
const weekdays=['ZO','MA','DI','WO','DO','VR','ZA'];
function previousMeeting(f){const opponent=opponentOf(f);return [...clubData.fixtures].filter(g=>g!==f&&scoreOf(g)&&g.date<f.date&&opponentOf(g)===opponent).pop()||null}
if(next){const [year,month,day]=next.date.split('-');const away=!isHome(next);const opponent=opponentOf(next);const prevFull=previousSeasonLabel(opponent);const weekday=weekdays[new Date(`${next.date}T12:00:00Z`).getUTCDay()];document.querySelector('.match-label p').innerHTML=`VOLGENDE MATCH · ${next.type==='beker'?cupLabel():'COMPETITIE · 1A'} · ${away?'UIT':'THUIS'}`;document.querySelector('.next-teams').textContent=`${next.home} – ${next.away}`;const venue=document.querySelector('.next-venue');if(venue)venue.textContent=away?`${next.venue}, ${townOf(next)}`:`${next.venue}, Kontich · thuis`;const prevEl=document.querySelector('.next-prev-season');if(prevEl){if(prevFull){prevEl.hidden=false;prevEl.innerHTML=`Vorig seizoen: <strong>${escapeHTML(prevFull)}</strong>`;prevEl.title=previousSeasonTitle(opponent)}else{prevEl.hidden=true;prevEl.textContent='';prevEl.removeAttribute('title')}}document.querySelector('.next-date').innerHTML=`<strong>${Number(day)}</strong><span>${months[Number(month)-1].toUpperCase()} · ${weekday} 22U</span>`;const leg=document.querySelector('.next-leg');const meeting=previousMeeting(next);if(leg){if(meeting){const sets=ourSets(meeting);leg.hidden=false;leg.innerHTML=`<p>${meeting.type===next.type&&next.type==='beker'?'Heenmatch':'Vorige keer'}: ${sets.ours}–${sets.theirs}</p>${beadsHTML(meeting)}`}else{leg.hidden=true;leg.innerHTML=''}}const nextLink=document.querySelector('.next-match .round-link');if(away){const hint=driveHint(next);nextLink.href=mapsUrl(next);nextLink.classList.add('is-route');nextLink.innerHTML=`<span class="route-main">${routeLabel('Toon de route')}</span>${hint?`<span class="route-drive">${escapeHTML(hint)} vanuit Mechelen</span>`:''}`;nextLink.setAttribute('aria-label',hint?`Route naar ${next.venue}, ${hint} vanuit Mechelen`:`Route naar ${next.venue}`)}else{nextLink.href=next.url;nextLink.classList.remove('is-route');nextLink.textContent='Wedstrijdblad op ATC ↗';nextLink.setAttribute('aria-label',`${next.home} tegen ${next.away} op ATC`)}}else{document.querySelector('.next-match').innerHTML='<div class="next-empty"><p class="eyebrow">SEIZOEN 2026–2027</p><p>Geen latere bevestigde wedstrijd in deze kalender. <a class="text-link" href="https://www.atc-tafelvoetbal.be/clubs/186" target="_blank" rel="noopener">Bekijk ATC voor nieuwe data ↗</a></p></div>'}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');let motionEnabled=!reduced.matches;
const motionButton=document.createElement('button');motionButton.className='motion-control';document.querySelector('footer').append(motionButton);
function motionState(){document.documentElement.classList.toggle('no-motion',!motionEnabled);motionButton.textContent=motionEnabled?'Beweging aan':'Beweging uit';motionButton.setAttribute('aria-label',motionEnabled?'Animaties uitschakelen':'Animaties inschakelen');motionButton.setAttribute('aria-pressed',String(motionEnabled))}motionState();motionButton.addEventListener('click',()=>{motionEnabled=!motionEnabled;motionState()});reduced.addEventListener('change',e=>{motionEnabled=!e.matches;motionState()});
const hero=document.querySelector('.hero'),bird=document.querySelector('.hero-art img');
hero.addEventListener('pointermove',e=>{if(!motionEnabled||e.pointerType!=='mouse')return;const rect=hero.getBoundingClientRect();const x=(e.clientX-rect.left)/rect.width-.5,y=(e.clientY-rect.top)/rect.height-.5;bird.style.transform=`translate(${x*26}px,${y*22}px) rotate(${x*1.8}deg) scale(1.015)`});hero.addEventListener('pointerleave',()=>{bird.style.transform='none'});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('reveal');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.section-head,.standings-section,.team-section,.home-copy').forEach(el=>{if(motionEnabled)el.classList.add('reveal-ready');observer.observe(el)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.setAttribute('aria-expanded','false');document.querySelector('nav').classList.remove('open')}});
if(typeof history!=='undefined'&&'scrollRestoration' in history)history.scrollRestoration='manual';
function startAtTop(){if(typeof location!=='undefined'&&location.hash)return;const top=()=>{if(window.scrollTo)window.scrollTo(0,0);if(document.documentElement)document.documentElement.scrollTop=0;if(document.body)document.body.scrollTop=0};top();if(typeof requestAnimationFrame==='function')requestAnimationFrame(top)}
startAtTop();
window.addEventListener('pageshow',startAtTop);
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
