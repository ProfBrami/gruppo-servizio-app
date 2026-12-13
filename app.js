'use strict';
/* =========================================================
   Gruppo di Servizio
   I dati sono salvati sul dispositivo (localStorage). Se attivi
   l'account, vengono cifrati qui e sincronizzati (vedi sync.js).
   ========================================================= */
const KEY = 'gruppoServizio.v1';
const META_KEY = KEY + '.meta';
const APP_VERSION = '2.3';
const DAYS = ['Domenica','Lunedì','Martedì','Mercoledì','Giovedì','Venerdì','Sabato'];
const MONTHS = ['gen','feb','mar','apr','mag','giu','lug','ago','set','ott','nov','dic'];
const MONTHS_L = ['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];

/* ---------- icone ---------- */
const ICONS = {
  home:'<path d="M3.5 10.5 12 3.5l8.5 7"/><path d="M5.5 9v11.5h13V9"/><path d="M10 20.5v-5.5h4v5.5"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8"/><path d="M18.5 14.8c1.6.8 2.7 2.6 3 5.2"/>',
  attend:'<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><path d="m8 12.2 2.8 2.8L16 9.5"/>',
  calendar:'<rect x="3.5" y="5" width="17" height="15.5" rx="4"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  report:'<path d="M14 3H7.5A2.5 2.5 0 0 0 5 5.5v13A2.5 2.5 0 0 0 7.5 21h9a2.5 2.5 0 0 0 2.5-2.5V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  chart:'<path d="M4 20.5h16"/><path d="M7 17V11M12 17V6M17 17v-4"/>',
  settings:'<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
  cloud:'<path d="M7 18.5a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 10a4.2 4.2 0 0 1-.5 8.5z"/>',
  cloudOk:'<path d="M7 18.5a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 10a4.2 4.2 0 0 1-.5 8.5z"/><path d="m9.5 13.8 2 2 3.5-4"/>',
  cloudOff:'<path d="M7 18.5a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 10a4.2 4.2 0 0 1-.5 8.5z"/><path d="M4 4l16 16"/>',
  cloudUp:'<path d="M7 18.5a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 10a4.2 4.2 0 0 1-.5 8.5z"/><path d="M12 16v-5M9.8 13l2.2-2.2 2.2 2.2"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  phone:'<path d="M6 3.5h2.5l2 5-2.3 1.4a11 11 0 0 0 5.9 5.9l1.4-2.3 5 2V18a2.5 2.5 0 0 1-2.5 2.5A16.5 16.5 0 0 1 3.5 6 2.5 2.5 0 0 1 6 3.5"/>',
  chat:'<path d="M20 11.5a8 8 0 0 1-11.7 7.1L4 20l1.4-4.1A8 8 0 1 1 20 11.5z"/>',
  visit:'<path d="M3.5 10.5 12 3.5l8.5 7"/><path d="M5.5 9v11.5h13V9"/><path d="M12 17.5s-3-1.8-3-3.8a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 2-3 3.8-3 3.8z"/>',
  book:'<path d="M3 5.5C5 4.5 8.5 4.5 12 6.5c3.5-2 7-2 9-1V19c-2-1-5.5-1-9 1-3.5-2-7-2-9-1z"/><path d="M12 6.5V20"/>',
  spark:'<path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"/><path d="M19 16v4M17 18h4"/>',
  pin:'<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  note:'<path d="M5 4.5h14v11l-5 5H5z"/><path d="M14 20.5v-5h5M8.5 9h7M8.5 12.5h4"/>',
  heart:'<path d="M12 20s-7.5-4.6-9-9.5a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3C19.5 15.4 12 20 12 20z"/>',
  bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  alert:'<path d="M10.3 4.2 2.8 17.5A2 2 0 0 0 4.5 20.5h15a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z"/><path d="M12 10v4M12 17.2v.1"/>',
  download:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  upload:'<path d="M12 15V4M7 9l5-5 5 5M5 20h14"/>',
  clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  tag:'<path d="M3.5 12V4.5a1 1 0 0 1 1-1H12l9 9-8.5 8.5z"/><circle cx="8" cy="8" r="1.5"/>',
  db:'<ellipse cx="12" cy="5.5" rx="7.5" ry="2.5"/><path d="M4.5 5.5v13c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-13M4.5 12c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5"/>',
  chev:'<path d="m9.5 6 6 6-6 6"/>', back:'<path d="m14.5 6-6 6 6 6"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>', check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  swap:'<path d="M7 4 3.5 7.5 7 11M3.5 7.5h13M17 13l3.5 3.5L17 20M20.5 16.5h-13"/>',
  trash:'<path d="M4 7h16M9.5 7V4.5h5V7M6 7l1 13h10l1-13"/>',
  edit:'<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/>',
  lock:'<rect x="5" y="10.5" width="14" height="10" rx="3"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  logout:'<path d="M14.5 4H18a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3.5M10 8l-4 4 4 4M6 12h10"/>',
  refresh:'<path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/>',
  mail:'<rect x="3.5" y="5.5" width="17" height="13" rx="3"/><path d="m4 7 8 6 8-6"/>',
  clip:'<rect x="6" y="4.5" width="12" height="16" rx="2.5"/><path d="M9 4.5V3.5h6v1"/>',
  list:'<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>'
};
const I = (n, cls) => `<svg class="i${cls?' '+cls:''}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]||''}</svg>`;
const TYPES = {
  visita:   {l:'Visita',             i:'visit', c:''},
  ministero:{l:'Ministero insieme',  i:'book',  c:'bi-ok'},
  attivita: {l:'Attività di gruppo', i:'spark', c:'bi-warn'},
  altro:    {l:'Altro',              i:'pin',   c:''}
};
const NOTE_KINDS = {nota:{l:'Appunto',i:'note',c:''}, necessita:{l:'Necessità',i:'heart',c:'bi-bad'}, promemoria:{l:'Promemoria',i:'bell',c:'bi-warn'}};
const ALARMS = [[10080,'1 settimana prima'],[2880,'2 giorni prima'],[1440,'1 giorno prima'],[180,'3 ore prima'],[60,'1 ora prima'],[30,'30 minuti prima']];

function defaults(){ return {
  settings:{ groupName:'Gruppo di Servizio', leader:'', assistant:'',
    schedule:[{day:4,time:'19:30',label:'Adunanza del giovedì'},{day:0,time:'17:00',label:'Adunanza della domenica'}],
    visitDays:90, ministryDays:60, alarms:[1440,60], autoIcs:true, duration:60,
    absentDays:14, lowAtt:70, reportDay:1, monthlyActivity:true, defTime:'17:00', noteTime:'09:00',
    repStudi:true, repOre:true, repOreAll:false, repNote:true },
  members:[], overrides:{}, meetings:{}, events:[], notes:[], reports:{}, lastBackup:null };
}
let S = load();
let M = loadMeta();
function load(){ try{ const d = JSON.parse(localStorage.getItem(KEY)); if(d) return normalize(d); }catch(e){} return defaults(); }
function normalize(d){ return Object.assign(defaults(), d, {settings:Object.assign(defaults().settings, d.settings||{})}); }
function loadMeta(){ try{ const m = JSON.parse(localStorage.getItem(META_KEY)); if (m && m.t && m.h) return m; }catch(e){} return {t:{}, h:{}}; }
function persist(){ localStorage.setItem(KEY, JSON.stringify(S)); localStorage.setItem(META_KEY, JSON.stringify(M)); }
function save(){ const changed = stamp(); persist(); if (changed && window.Sync && Sync.changed) Sync.changed(); }
if (navigator.storage && navigator.storage.persist) navigator.storage.persist();

/* ---------- sincronizzazione: ogni elemento ha la sua data di modifica ---------- */
function toRecords(s){
  const r = {s: s.settings};
  s.members.forEach(x => r['m:'+x.id] = x); s.events.forEach(x => r['e:'+x.id] = x); s.notes.forEach(x => r['n:'+x.id] = x);
  Object.entries(s.meetings).forEach(([k,v]) => r['a:'+k] = v);
  Object.entries(s.overrides).forEach(([k,v]) => r['o:'+k] = v);
  Object.entries(s.reports).forEach(([mk,o]) => Object.entries(o||{}).forEach(([id,v]) => r['r:'+mk+'|'+id] = v));
  return JSON.parse(JSON.stringify(r));
}
function fromRecords(r){
  const s = defaults(); s.lastBackup = S.lastBackup;
  Object.entries(r).forEach(([k,v]) => {
    if (k==='s') s.settings = Object.assign(defaults().settings, v);
    else { const p = k.slice(0,2), id = k.slice(2);
      if (p==='m:') s.members.push(v); else if (p==='e:') s.events.push(v); else if (p==='n:') s.notes.push(v);
      else if (p==='a:') s.meetings[id] = v; else if (p==='o:') s.overrides[id] = v;
      else if (p==='r:') { const [mk, mid] = id.split('|'); (s.reports[mk] = s.reports[mk]||{})[mid] = v; } }
  });
  return s;
}
function stamp(){
  const recs = toRecords(S), now = Date.now(); let ch = false;
  for (const k in recs) { const j = JSON.stringify(recs[k]); if (M.h[k] !== j) { M.h[k] = j; M.t[k] = [now,0]; ch = true; } }
  for (const k in M.h) if (!(k in recs)) { delete M.h[k]; M.t[k] = [now,1]; ch = true; }
  return ch;
}
window.App = {
  payload(){ stamp(); persist(); return {v:1, recs: toRecords(S), t: M.t}; },
  merge(p){ // unisce i dati arrivati dal cloud: vince la modifica più recente di ogni elemento
    stamp();
    const L = toRecords(S), out = {}, T = {}; let needPush = false, changedLocal = false;
    const keys = new Set([...Object.keys(M.t), ...Object.keys(p.t||{})]);
    keys.forEach(k => { const lt = M.t[k], rt = (p.t||{})[k];
      if (rt && (!lt || rt[0] > lt[0])) { T[k] = rt; if (!rt[1] && p.recs[k] !== undefined) out[k] = p.recs[k]; if (!lt || lt[0]!==rt[0] || lt[1]!==rt[1]) changedLocal = true; }
      else { T[k] = lt; if (!lt[1] && k in L) out[k] = L[k]; if (!rt || rt[0]!==lt[0] || rt[1]!==lt[1]) needPush = true; } });
    if (changedLocal) { S = fromRecords(out); M.t = T; M.h = {}; const rr = toRecords(S); for (const k in rr) M.h[k] = JSON.stringify(rr[k]); persist(); render(); }
    return needPush;
  },
  rerender(){ render(); }
};

/* ---------- utilità ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2,7);
const pad = n => String(n).padStart(2,'0');
const ymd = d => d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today = () => ymd(new Date());
const parse = s => { const [y,m,d] = s.split('-').map(Number); return new Date(y, m-1, d); };
const addDays = (s,n) => { const d = parse(s); d.setDate(d.getDate()+n); return ymd(d); };
const diffDays = (a,b) => Math.round((parse(b)-parse(a))/86400000);
const fmtDate = s => { const d = parse(s); return DAYS[d.getDay()].slice(0,3)+' '+d.getDate()+' '+MONTHS[d.getMonth()]+(d.getFullYear()!==new Date().getFullYear()?' '+d.getFullYear():''); };
const fmtLong = s => { const d = parse(s); return DAYS[d.getDay()]+' '+d.getDate()+' '+MONTHS_L[d.getMonth()]; };
const ym = s => s.slice(0,7);
const fmtMonth = k => { const [y,m] = k.split('-').map(Number); return MONTHS_L[m-1]+' '+y; };
const prevMonth = k => { const [y,m] = k.split('-').map(Number); const d = new Date(y, m-2, 1); return d.getFullYear()+'-'+pad(d.getMonth()+1); };
const nextMonth = k => { const [y,m] = k.split('-').map(Number); const d = new Date(y, m, 1); return d.getFullYear()+'-'+pad(d.getMonth()+1); };
const ago = n => n==null ? 'mai' : n===0 ? 'oggi' : n===1 ? 'ieri' : n+' giorni fa';
const initials = m => (((m.nome||'')[0]||'') + ((m.cognome||'')[0]||'')).toUpperCase();
const full = m => m ? (m.nome+' '+m.cognome).trim() : '(rimosso)';
const mById = id => S.members.find(m => m.id===id);
const active = () => S.members.filter(m => m.attivo!==false).sort((a,b) => a.cognome.localeCompare(b.cognome) || a.nome.localeCompare(b.nome));
const families = () => { const f = {}; active().forEach(m => (f[m.cognome] = f[m.cognome] || []).push(m)); return f; };
function hue(s){ let h = 0; for (const c of String(s).toLowerCase()) h = (h*31 + c.charCodeAt(0)) % 360; return h; }
function avatar(m, sq){ const h = hue(m ? m.cognome : '?'); return `<div class="av${sq?' sq':''}" style="background:hsl(${h} 70% 92%);color:hsl(${h} 45% 32%)">${esc(m?initials(m):'?')}</div>`; }
function famAvatar(f){ const h = hue(f); return `<div class="av sq" style="background:hsl(${h} 70% 92%);color:hsl(${h} 45% 32%)">${I('users')}</div>`; }
function toast(t){ document.querySelectorAll('.toast').forEach(x=>x.remove()); const el = document.createElement('div'); el.className='toast'; el.textContent=t; document.body.appendChild(el); setTimeout(()=>el.remove(), 2800); }
const sec = (icon, title, right, cls) => `<div class="sec"><span class="badge-ico ${cls||''}">${I(icon)}</span>${title}${right?'<span class="r">'+right+'</span>':''}</div>`;

/* ---------- adunanze ---------- */
function scheduledBetween(from, to){
  const out = [];
  for (let d = from; d <= to; d = addDays(d,1)) {
    const wd = parse(d).getDay();
    S.settings.schedule.forEach((s,i) => { if (s.day===wd) {
      const key = d+'#'+i; const o = S.overrides[key];
      out.push(Object.assign({key, date:d, time:s.time, label:s.label, special:false, cancelled:false}, o||{}));
    }});
  }
  Object.entries(S.overrides).forEach(([k,o]) => { if (k.startsWith('x:') && o.date>=from && o.date<=to) out.push(Object.assign({key:k, special:true}, o)); });
  return out.sort((a,b) => (a.date+a.time).localeCompare(b.date+b.time));
}
function nextMeetings(n){ const now = new Date().toTimeString().slice(0,5); return scheduledBetween(today(), addDays(today(), 35)).filter(m => !m.cancelled && !(m.date===today() && m.time < now)).slice(0,n); }
function pastMeetings(days){ return scheduledBetween(addDays(today(),-days), today()).filter(m => !m.cancelled); }

/* ---------- calcoli ---------- */
function lastEvent(memberId, type){ let best = null; S.events.forEach(e => { if (e.type===type && e.done && e.memberIds.includes(memberId) && (!best || e.date>best)) best = e.date; }); return best; }
function lastVisitFamily(fam){ let b=null; fam.forEach(m => { const d = lastEvent(m.id,'visita'); if (d && (!b||d>b)) b=d; }); return b; }
function attendance(memberId, days){
  let tot=0, pres=0;
  Object.values(S.meetings).forEach(r => { if (r.date >= addDays(today(),-days) && r.date<=today() && r.att && r.att[memberId]) { tot++; if (r.att[memberId]==='p') pres++; } });
  return {tot, pres, pct: tot ? Math.round(pres*100/tot) : null};
}
function openNotes(memberId){ return S.notes.filter(n => n.memberId===memberId && n.kind!=='nota' && !n.done); }

/* ---------- calendario (.ics + Google) ---------- */
function icsEsc(s){ return String(s||'').replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\r?\n/g,'\\n'); }
function icsDT(date,time){ return date.replace(/-/g,'')+'T'+(time||'09:00').replace(':','')+'00'; }
function endOf(e){ const [h,mi] = (e.time||'09:00').split(':').map(Number); const d = parse(e.date); d.setHours(h, mi + (e.duration||S.settings.duration)); return {date:ymd(d), time:pad(d.getHours())+':'+pad(d.getMinutes())}; }
function eventTitle(e){ const names = (e.memberIds||[]).map(id => full(mById(id))); return (TYPES[e.type]||TYPES.altro).l + (e.title ? ': '+e.title : '') + (names.length && e.type!=='attivita' ? ' – '+names.join(', ') : ''); }
function icsFor(list){
  const now = new Date(); const stamp = now.getUTCFullYear()+pad(now.getUTCMonth()+1)+pad(now.getUTCDate())+'T'+pad(now.getUTCHours())+pad(now.getUTCMinutes())+pad(now.getUTCSeconds())+'Z';
  const L = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Gruppo di Servizio//IT','CALSCALE:GREGORIAN','METHOD:PUBLISH'];
  list.forEach(e => { const en = endOf(e);
    L.push('BEGIN:VEVENT','UID:'+e.id+'@gruppo-servizio','DTSTAMP:'+stamp,'DTSTART:'+icsDT(e.date,e.time),'DTEND:'+icsDT(en.date,en.time),'SUMMARY:'+icsEsc(eventTitle(e)));
    if (e.place) L.push('LOCATION:'+icsEsc(e.place));
    if (e.text) L.push('DESCRIPTION:'+icsEsc(e.text));
    (e.alarms||S.settings.alarms).forEach(a => L.push('BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+icsEsc(eventTitle(e)),'TRIGGER:-PT'+a+'M','END:VALARM'));
    L.push('END:VEVENT'); });
  L.push('END:VCALENDAR'); return L.join('\r\n');
}
function downloadFile(name, content, type){ const blob = new Blob([content], {type}); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); }, 1500); }
function addToCalendar(e){ downloadFile('appuntamento-'+e.date+'.ics', icsFor([e]), 'text/calendar'); const x = S.events.find(y => y.id===e.id); if (x) { x.inCal = true; save(); } }
function gcalLink(e){ const en = endOf(e); return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(eventTitle(e))+'&dates='+icsDT(e.date,e.time)+'/'+icsDT(en.date,en.time)+'&details='+encodeURIComponent(e.text||'')+'&location='+encodeURIComponent(e.place||''); }

/* ---------- fogli (finestre dal basso) ---------- */
function sheet(html, onReady){
  const bg = document.createElement('div'); bg.className='sheet-bg';
  bg.innerHTML = '<div class="sheet">'+html+'</div>';
  bg.addEventListener('click', ev => { if (ev.target===bg) close(); });
  function close(){ bg.remove(); }
  document.body.appendChild(bg);
  bg.querySelectorAll('[data-close]').forEach(b => b.onclick = close);
  onReady && onReady(bg.querySelector('.sheet'), close);
  return close;
}
function closeSheets(){ document.querySelectorAll('.sheet-bg').forEach(x => x.remove()); }
function chipsPicker(container, selected, multi){
  container.querySelectorAll('.chip').forEach(c => c.onclick = () => {
    const id = c.dataset.id;
    if (!multi) { container.querySelectorAll('.chip').forEach(x => x.classList.remove('on')); selected.clear(); }
    if (selected.has(id) && multi) { selected.delete(id); c.classList.remove('on'); } else { selected.add(id); c.classList.add('on'); }
  });
}
function memberChips(selected){ return '<div class="chips">'+active().map(m => '<span class="chip'+(selected.has(m.id)?' on':'')+'" data-id="'+m.id+'">'+esc(full(m))+'</span>').join('')+'</div>'; }
const btnsRow = inner => `<div class="btns" style="margin-top:20px">${inner}</div>`;

/* ---------- appuntamenti ---------- */
function eventForm(ev, preset){
  const e = ev ? JSON.parse(JSON.stringify(ev)) : Object.assign({id:uid(), type:'visita', memberIds:[], date:today(), time:S.settings.defTime, duration:S.settings.duration, place:'', text:'', title:'', done:false, alarms:S.settings.alarms.slice()}, preset||{});
  const sel = new Set(e.memberIds); const al = new Set((e.alarms||[]).map(String));
  const isNew = !ev;
  sheet(`<h3>${isNew?(e.done?'Registra':'Nuovo appuntamento'):'Modifica'}</h3>
    <label class="f">Tipo</label><div class="chips" id="fType">${Object.entries(TYPES).map(([k,t])=>`<span class="chip${k===e.type?' on':''}" data-id="${k}">${I(t.i)} ${t.l}</span>`).join('')}</div>
    <label class="f">Con chi</label>
    <div class="chips" style="margin-bottom:8px">${Object.keys(families()).map(f=>`<span class="chip" data-fam="${esc(f)}">${I('users')} ${esc(f)}</span>`).join('')}</div>
    <div id="fMem">${memberChips(sel)}</div>
    <div class="grid2"><div><label class="f">Data</label><input type="date" id="fDate" value="${e.date}"></div><div><label class="f">Ora</label><input type="time" id="fTime" value="${e.time}"></div></div>
    <div class="grid2"><div><label class="f">Durata (min)</label><input type="number" id="fDur" value="${e.duration}" min="10" step="5"></div><div><label class="f">Luogo</label><input id="fPlace" value="${esc(e.place)}"></div></div>
    <label class="f">Titolo (facoltativo)</label><input id="fTitle" value="${esc(e.title)}" placeholder="es. Uscita di gruppo e merenda">
    <label class="f">Appunti e necessità emerse</label><textarea id="fText">${esc(e.text)}</textarea>
    <label class="f">Promemoria sul calendario</label><div class="chips" id="fAl">${ALARMS.map(([v,l])=>`<span class="chip${al.has(String(v))?' on':''}" data-id="${v}">${l}</span>`).join('')}</div>
    <label class="check"><input type="checkbox" id="fDone" ${e.done?'checked':''}> Già svolto (registra senza appuntamento)</label>
    ${btnsRow(`<button class="btn pri" id="fSave">${I('check')} Salva</button><button class="btn ghost" data-close>Annulla</button>${isNew?'':`<button class="btn danger" id="fDel">${I('trash')} Elimina</button>`}`)}`,
  (el, close) => {
    const type = new Set([e.type]); chipsPicker(el.querySelector('#fType'), type, false);
    chipsPicker(el.querySelector('#fMem'), sel, true); chipsPicker(el.querySelector('#fAl'), al, true);
    el.querySelectorAll('[data-fam]').forEach(c => c.onclick = () => { families()[c.dataset.fam].forEach(m => sel.add(m.id)); el.querySelector('#fMem').innerHTML = memberChips(sel); chipsPicker(el.querySelector('#fMem'), sel, true); });
    const dd = el.querySelector('#fDate'), done = el.querySelector('#fDone');
    dd.onchange = () => { if (dd.value < today()) done.checked = true; };
    el.querySelector('#fSave').onclick = () => {
      Object.assign(e, { type:[...type][0]||'altro', memberIds:[...sel], date:dd.value||today(), time:el.querySelector('#fTime').value||'09:00',
        duration:+el.querySelector('#fDur').value||60, place:el.querySelector('#fPlace').value.trim(), text:el.querySelector('#fText').value.trim(),
        title:el.querySelector('#fTitle').value.trim(), done:done.checked, alarms:[...al].map(Number).sort((a,b)=>b-a) });
      if (!e.memberIds.length && e.type!=='attivita' && e.type!=='altro') { toast('Scegli almeno una persona'); return; }
      const i = S.events.findIndex(x => x.id===e.id); if (i>=0) S.events[i]=e; else S.events.push(e);
      const future = (e.date+' '+e.time) >= (today()+' '+new Date().toTimeString().slice(0,5));
      save(); close();
      if (!e.done && future && S.settings.autoIcs && (isNew || ev.date!==e.date || ev.time!==e.time)) { addToCalendar(e); toast('Salvato. Apri il file per metterlo nel calendario.'); }
      else toast('Salvato');
      render();
    };
    const del = el.querySelector('#fDel'); if (del) del.onclick = () => { if (confirm('Eliminare questo appuntamento?')) { S.events = S.events.filter(x => x.id!==e.id); save(); close(); render(); } };
  });
}
function eventSheet(id){
  const e = S.events.find(x => x.id===id); if (!e) return; const ty = TYPES[e.type]||TYPES.altro;
  sheet(`<div class="sec" style="margin-top:4px"><span class="badge-ico ${ty.c}">${I(ty.i)}</span><span class="small muted" style="font-weight:600">${ty.l}</span></div>
    <h3>${esc(eventTitle(e))}</h3>
    <p class="muted" style="margin:4px 0 12px">${fmtLong(e.date)} · ${e.time}${e.place?' · '+esc(e.place):''}</p>
    ${e.text?'<div class="note" style="white-space:pre-wrap;margin-bottom:12px">'+esc(e.text)+'</div>':''}
    <div class="btns">${e.done?'<span class="pill p-ok">'+I('check')+' Svolto</span>':'<span class="pill p-pri">In programma</span>'} ${e.inCal?'<span class="pill p-gray">'+I('calendar')+' Nel calendario</span>':''}</div>
    ${btnsRow(`${e.done?'':`<button class="btn pri" id="eDone">${I('check')} Fatto</button>`}
      <button class="btn" id="eIcs">${I('calendar')} Calendario</button>
      <a class="btn" target="_blank" rel="noopener" href="${gcalLink(e)}">Google Calendar</a>
      <button class="btn ghost" id="eEdit">${I('edit')} Modifica</button>`)}`,
  (el, close) => {
    const d = el.querySelector('#eDone'); if (d) d.onclick = () => { const note = prompt('Com\'è andata? Necessità emerse (facoltativo):', e.text||''); if (note!==null) e.text = note.trim(); e.done = true; save(); close(); render(); toast('Registrato'); };
    el.querySelector('#eIcs').onclick = () => { addToCalendar(e); toast('Apri il file scaricato per aggiungerlo'); };
    el.querySelector('#eEdit').onclick = () => { close(); eventForm(e); };
  });
}
function noteForm(memberId, noteId){
  const n = noteId ? S.notes.find(x => x.id===noteId) : null;
  const x = n ? Object.assign({}, n) : {id:uid(), memberId, date:today(), kind:'nota', text:'', due:'', done:false};
  sheet(`<h3>${n?'Modifica nota':'Nuova nota'}</h3><p class="muted" style="margin:0">${esc(full(mById(memberId)))}</p>
    <label class="f">Tipo</label><div class="chips" id="nKind">${Object.entries(NOTE_KINDS).map(([k,v])=>`<span class="chip${x.kind===k?' on':''}" data-id="${k}">${I(v.i)} ${v.l}</span>`).join('')}</div>
    <label class="f">Testo</label><textarea id="nText">${esc(x.text)}</textarea>
    <label class="f">Scadenza (facoltativa)</label><input type="date" id="nDue" value="${x.due||''}">
    ${btnsRow(`<button class="btn pri" id="nSave">${I('check')} Salva</button><button class="btn ghost" data-close>Annulla</button>${n?`<button class="btn danger" id="nDel">${I('trash')}</button>`:''}`)}`,
  (el, close) => {
    const k = new Set([x.kind]); chipsPicker(el.querySelector('#nKind'), k, false);
    el.querySelector('#nSave').onclick = () => {
      x.kind = [...k][0]||'nota'; x.text = el.querySelector('#nText').value.trim(); x.due = el.querySelector('#nDue').value;
      if (!x.text) { toast('Scrivi qualcosa'); return; }
      const i = S.notes.findIndex(y => y.id===x.id); if (i>=0) S.notes[i]=x; else S.notes.push(x);
      save(); close(); render();
      if (x.due && x.due>=today() && S.settings.autoIcs && (!n || n.due!==x.due)) {
        addToCalendar({id:x.id, type:'altro', title:'Promemoria '+full(mById(memberId))+': '+x.text.slice(0,60), memberIds:[], date:x.due, time:S.settings.noteTime, duration:15, text:x.text, alarms:[0]});
        toast('Apri il file per salvare il promemoria nel calendario');
      }
    };
    const d = el.querySelector('#nDel'); if (d) d.onclick = () => { S.notes = S.notes.filter(y => y.id!==x.id); save(); close(); render(); };
  });
}
function memberForm(id){
  const m = id ? mById(id) : null;
  const x = m ? Object.assign({}, m) : {id:uid(), nome:'', cognome:'', ruolo:'', telefono:'', indirizzo:'', pioniere:'', attivo:true};
  sheet(`<h3>${m?'Modifica persona':'Nuova persona'}</h3>
    <div class="grid2"><div><label class="f">Nome</label><input id="mN" value="${esc(x.nome)}"></div><div><label class="f">Cognome</label><input id="mC" value="${esc(x.cognome)}"></div></div>
    <p class="small muted" style="margin:6px 0 0">Lo stesso cognome forma la famiglia.</p>
    <div class="grid2"><div><label class="f">Telefono</label><input id="mT" type="tel" value="${esc(x.telefono)}"></div><div><label class="f">Ruolo</label><input id="mR" value="${esc(x.ruolo)}" placeholder="es. assistente"></div></div>
    <label class="f">Indirizzo</label><input id="mI" value="${esc(x.indirizzo)}">
    <label class="f">Servizio a tempo pieno</label><select id="mP">${[['','Nessuno'],['ausiliario','Pioniere ausiliario'],['regolare','Pioniere regolare']].map(([v,l])=>`<option value="${v}"${x.pioniere===v?' selected':''}>${l}</option>`).join('')}</select>
    <label class="check"><input type="checkbox" id="mA" ${x.attivo!==false?'checked':''}> Fa parte del gruppo</label>
    <p class="small muted" style="margin:2px 0 0">Se si trasferisce togli la spunta: lo storico resta.</p>
    ${btnsRow(`<button class="btn pri" id="mS">${I('check')} Salva</button><button class="btn ghost" data-close>Annulla</button>`)}`,
  (el, close) => el.querySelector('#mS').onclick = () => {
    Object.assign(x, {nome:el.querySelector('#mN').value.trim(), cognome:el.querySelector('#mC').value.trim(), telefono:el.querySelector('#mT').value.trim(), ruolo:el.querySelector('#mR').value.trim(), indirizzo:el.querySelector('#mI').value.trim(), pioniere:el.querySelector('#mP').value, attivo:el.querySelector('#mA').checked});
    if (!x.nome && !x.cognome) { toast('Inserisci nome e cognome'); return; }
    const i = S.members.findIndex(y => y.id===x.id); if (i>=0) S.members[i]=x; else S.members.push(x);
    save(); close(); render();
  });
}

/* =================== SCHERMATE =================== */
const V = {}; const TITLES = {oggi:'Oggi', gruppo:'Gruppo', adunanze:'Adunanze', agenda:'Agenda', rapporti:'Rapporti', statistiche:'Statistiche', impostazioni:'Impostazioni'};

function evRow(e, first){ const ty = TYPES[e.type]||TYPES.altro;
  return `<div class="row click${first?' first':''}" onclick="eventSheet('${e.id}')"><span class="badge-ico ${ty.c}" style="width:38px;height:38px;border-radius:12px">${I(ty.i)}</span><div class="grow"><div class="name">${esc(eventTitle(e))}</div><div class="sub">${fmtDate(e.date)} · ${e.time}${e.place?' · '+esc(e.place):''}</div></div>${e.done?'<span class="pill p-ok">svolto</span>':e.inCal?'<span class="pill p-gray">'+I('calendar')+'</span>':''}</div>`; }
function noteRow(n){ const m = mById(n.memberId); const k = NOTE_KINDS[n.kind]||NOTE_KINDS.nota; const late = n.due && n.due<today() && !n.done;
  return `<div class="row"><span class="badge-ico ${k.c}" style="width:38px;height:38px;border-radius:12px">${I(k.i)}</span><div class="grow click" style="cursor:pointer" onclick="noteForm('${n.memberId}','${n.id}')"><div class="name">${esc(full(m))}</div><div class="small" style="white-space:pre-wrap;color:var(--ink2)">${esc(n.text)}</div><div class="sub">${fmtDate(n.date)}${n.due?' · entro '+fmtDate(n.due):''}</div></div>${late?'<span class="pill p-bad">scaduto</span>':''}${n.kind!=='nota'?`<button class="btn sm${n.done?' ghost':''}" onclick="toggleNote('${n.id}')">${n.done?'Riapri':I('check')+' Fatto'}</button>`:''}</div>`; }
function toggleNote(id){ const n = S.notes.find(x=>x.id===id); n.done = !n.done; save(); render(); }
function followUp(key, id){ const r = S.meetings[key]; const note = prompt('Come sta? (facoltativo)'); if (note===null) return; r.follow = r.follow||{}; r.follow[id] = {date:today(), note:note.trim()}; if (note.trim()) S.notes.push({id:uid(), memberId:id, date:today(), kind:'nota', text:'Assente il '+fmtDate(r.date)+': '+note.trim()}); save(); render(); }
function greeting(){ const h = new Date().getHours(); return h<13?'Buongiorno':h<18?'Buon pomeriggio':'Buonasera'; }

V.oggi = () => {
  if (!S.members.length) return `<div class="welcome"><div class="logo">${I('users')}</div><h2>Benvenuto</h2><p class="muted" style="max-width:420px;margin:0 auto 22px">Tieni sotto mano il tuo gruppo: visite, presenze, ministero, rapporti e promemoria.</p>
    <div style="max-width:360px;margin:0 auto;display:grid;gap:10px">
      <button class="btn pri block" onclick="importSheet()">${I('clip')} Incolla l'elenco delle persone</button>
      ${window.Sync && Sync.available ? `<button class="btn block" onclick="location.hash='#impostazioni'">${I('cloud')} Accedi con Google e sincronizza</button>` : ''}
      <button class="btn ghost block" onclick="memberForm()">${I('plus')} Aggiungi una persona</button>
      <button class="btn ghost block" onclick="restoreBackup()">${I('upload')} Ripristina un backup</button>
      <button class="btn ghost block" onclick="loadDemo()">Prova con dati di esempio</button></div></div>`;
  const t = today(); const now = new Date().toTimeString().slice(0,5);
  const nm = nextMeetings(1)[0];
  const upcoming = S.events.filter(e => !e.done && (e.date>t || (e.date===t && e.time>=now))).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
  const toConfirm = S.events.filter(e => !e.done && (e.date<t || (e.date===t && e.time<now)));
  const absent = [];
  const lastR = lastRegistered(); if (lastR) Object.entries(lastR.att||{}).forEach(([id,v]) => { if (v==='a' && !(lastR.follow||{})[id] && mById(id) && mById(id).attivo!==false) absent.push({r:lastR, m:mById(id)}); });
  const fams = families(); const visitDue = Object.entries(fams).map(([f,ms]) => ({f, ms, d:lastVisitFamily(ms)})).filter(x => !x.d || diffDays(x.d,t) >= S.settings.visitDays).sort((a,b)=>(a.d||'').localeCompare(b.d||''));
  const minDue = active().map(m => ({m, d:lastEvent(m.id,'ministero')})).filter(x => !x.d || diffDays(x.d,t) >= S.settings.ministryDays).sort((a,b)=>(a.d||'').localeCompare(b.d||''));
  const month = ym(t); const actThisMonth = S.events.some(e => e.type==='attivita' && ym(e.date)===month);
  const lastM = prevMonth(month); const rep = S.reports[lastM]||{}; const missing = active().filter(m => !rep[m.id] || rep[m.id].p==null);
  const reminders = S.notes.filter(n => n.kind==='promemoria' && !n.done && (!n.due || n.due<=addDays(t,7))).sort((a,b)=>(a.due||'9').localeCompare(b.due||'9'));
  const needs = S.notes.filter(n => n.kind==='necessita' && !n.done);
  const first = (S.settings.leader||'').split(' ')[0];
  let h = `<p class="muted" style="margin:0 4px 14px">${greeting()}${first?', '+esc(first):''} · ${fmtLong(t)}</p>`;
  h += `<div class="hero"><small>Prossima adunanza</small>${nm ? `<h2>${esc(nm.label)}</h2><p>${fmtLong(nm.date)} alle ${nm.time}${nm.note?' · '+esc(nm.note):''}</p>` : '<h2>Nessuna in programma</h2>'}
    <a class="btn sm" href="#adunanze">${I('attend')} Segna presenze</a></div>`;
  h += `<div class="quick">
    <button onclick="eventForm()"><span class="badge-ico">${I('calendar')}</span>Appuntamento</button>
    <button onclick="eventForm(null,{type:'visita',done:true})"><span class="badge-ico">${I('visit')}</span>Visita fatta</button>
    <button onclick="eventForm(null,{type:'ministero',done:true})"><span class="badge-ico bi-ok">${I('book')}</span>Uscita fatta</button></div>`;
  if (toConfirm.length) h += `<div class="card">${sec('alert','Sono stati svolti?','', 'bi-warn')}${toConfirm.map(e=>evRow(e)).join('')}</div>`;
  h += `<div class="card">${sec('calendar','In programma',`<a class="btn sm ghost" href="#agenda">Tutti</a>`)}${upcoming.length ? upcoming.slice(0,5).map(e=>evRow(e)).join('') : '<div class="empty">Nessun appuntamento in programma</div>'}</div>`;
  if (absent.length) h += `<div class="card">${sec('phone','Assenti all\'ultima adunanza','<span class="pill p-bad">'+absent.length+'</span>','bi-bad')}${absent.map(({r,m}) => `<div class="row">${avatar(m)}<div class="grow"><div class="name">${esc(full(m))}</div><div class="sub">assente ${fmtDate(r.date)}</div></div>${m.telefono?`<a class="btn sm ghost" href="tel:${esc(m.telefono)}">${I('phone')}</a>`:''}<button class="btn sm" onclick="followUp('${r.key}','${m.id}')">${I('check')} Sentito</button></div>`).join('')}</div>`;
  if (reminders.length || needs.length) h += `<div class="card">${sec('bell','Promemoria e necessità','','bi-warn')}${reminders.concat(needs).map(noteRow).join('')}</div>`;
  if (!actThisMonth && S.settings.monthlyActivity) h += `<div class="card">${sec('spark','Attività di gruppo di '+MONTHS_L[new Date().getMonth()],'','bi-warn')}<p class="muted small" style="margin:4px 0 12px">Non l'hai ancora programmata.</p><button class="btn sm pri" onclick="eventForm(null,{type:'attivita',memberIds:active().map(m=>m.id)})">${I('plus')} Programmala</button></div>`;
  if (missing.length && new Date().getDate() >= S.settings.reportDay) h += `<div class="card">${sec('report','Rapporti di '+fmtMonth(lastM))}<p class="small" style="margin:6px 0 10px">Mancano <b>${missing.length}</b> rapporti su ${active().length}.</p><div class="meter" style="margin-bottom:12px"><i style="width:${(active().length-missing.length)*100/Math.max(1,active().length)}%"></i></div><a class="btn sm pri" href="#rapporti/${lastM}">Raccogli i rapporti</a></div>`;
  h += `<div class="card">${sec('visit','Famiglie da visitare','<span class="pill p-warn">'+visitDue.length+'</span>')}${visitDue.length ? visitDue.slice(0,6).map(x => `<div class="row click" onclick='eventForm(null,{type:"visita",memberIds:${esc(JSON.stringify(x.ms.map(m=>m.id)))}})'>${famAvatar(x.f)}<div class="grow"><div class="name">${esc(x.f)}</div><div class="sub">${x.ms.map(m=>esc(m.nome)).join(', ')}</div></div><span class="pill ${x.d?'p-warn':'p-bad'}">${x.d?ago(diffDays(x.d,t)):'mai'}</span></div>`).join('') : '<div class="empty">Tutte visitate negli ultimi '+S.settings.visitDays+' giorni</div>'}</div>`;
  h += `<div class="card">${sec('book','Da invitare nel ministero','<span class="pill p-warn">'+minDue.length+'</span>','bi-ok')}${minDue.length ? minDue.slice(0,6).map(x => `<div class="row click" onclick="eventForm(null,{type:'ministero',memberIds:['${x.m.id}']})">${avatar(x.m)}<div class="grow name">${esc(full(x.m))}</div><span class="pill ${x.d?'p-warn':'p-bad'}">${x.d?ago(diffDays(x.d,t)):'mai'}</span></div>`).join('') : '<div class="empty">Sei uscito con tutti negli ultimi '+S.settings.ministryDays+' giorni</div>'}</div>`;
  const synced = window.Sync && Sync.state && Sync.state().user;
  if (!synced && (!S.lastBackup || diffDays(S.lastBackup.slice(0,10), t) > 14)) h += `<div class="card">${sec('db','Proteggi i tuoi dati','','bi-warn')}<p class="small muted" style="margin:4px 0 12px">Ora i dati sono solo su questo dispositivo. ${S.lastBackup?'Ultimo backup '+ago(diffDays(S.lastBackup.slice(0,10),t))+'.':''}</p><div class="btns">${window.Sync&&Sync.available?`<a class="btn sm pri" href="#impostazioni">${I('cloud')} Attiva la sincronizzazione</a>`:''}<button class="btn sm" onclick="doBackup()">${I('download')} Scarica backup</button></div></div>`;
  return h;
};

V.gruppo = (arg) => {
  if (arg) return memberView(arg);
  const t = today(); const fams = families();
  let h = `<div class="btns" style="margin-bottom:14px"><button class="btn pri" onclick="memberForm()">${I('plus')} Persona</button><button class="btn" onclick="importSheet()">${I('clip')} Incolla elenco</button></div>
    <p class="muted small" style="margin:0 4px 6px">${active().length} persone · ${Object.keys(fams).length} famiglie</p>`;
  Object.entries(fams).forEach(([f, ms]) => {
    const lv = lastVisitFamily(ms);
    h += `<div class="label" style="display:flex;justify-content:space-between"><span>${esc(f)}</span><span style="text-transform:none;letter-spacing:0;font-weight:500">visita ${lv?ago(diffDays(lv,t)):'mai'}</span></div><div class="card" style="padding:4px 16px">`;
    ms.forEach((m,i) => { const lm = lastEvent(m.id,'ministero'); const a = attendance(m.id, 90); const on = openNotes(m.id).length;
      h += `<div class="row click${i?'':' first'}" onclick="location.hash='#gruppo/${m.id}'">${avatar(m)}<div class="grow"><div class="name">${esc(full(m))} ${m.ruolo?'<span class="pill p-pri">'+esc(m.ruolo)+'</span>':''}${m.pioniere?' <span class="pill p-ok">pioniere</span>':''}</div><div class="sub">ministero ${lm?ago(diffDays(lm,t)):'mai'} · presenze ${a.pct==null?'—':a.pct+'%'}</div></div>${on?'<span class="pill p-warn">'+on+'</span>':''}<span class="chev">${I('chev')}</span></div>`; });
    h += '</div>';
  });
  const ex = S.members.filter(m => m.attivo===false);
  if (ex.length) h += `<div class="label">Non più nel gruppo</div><div class="card" style="padding:4px 16px">`+ex.map((m,i) => `<div class="row click${i?'':' first'}" onclick="location.hash='#gruppo/${m.id}'"><div class="grow muted">${esc(full(m))}</div></div>`).join('')+'</div>';
  return h;
};
function memberView(id){
  const m = mById(id); if (!m) return '<div class="empty">Persona non trovata</div>';
  const t = today(); const lv = lastEvent(id,'visita'), lm = lastEvent(id,'ministero'); const a = attendance(id, 90);
  const evs = S.events.filter(e => e.memberIds.includes(id)).sort((a,b)=>(b.date+b.time).localeCompare(a.date+a.time));
  const notes = S.notes.filter(n => n.memberId===id).sort((a,b)=>b.date.localeCompare(a.date));
  let months = []; let k = prevMonth(ym(t)); for (let i=0;i<12;i++){ months.push(k); k = prevMonth(k); }
  const absences = Object.values(S.meetings).filter(r => r.att && r.att[id]==='a').sort((a,b)=>b.date.localeCompare(a.date)).slice(0,6);
  const wa = m.telefono ? m.telefono.replace(/[^0-9]/g,'').replace(/^(?!39)(3\d{8,9})$/,'39$1') : '';
  return `<a href="#gruppo" class="btn sm ghost" style="margin-bottom:12px">${I('back')} Gruppo</a>
  <div class="card" style="text-align:center;padding:22px 16px">
    <div style="display:flex;justify-content:center;margin-bottom:10px">${avatar(m).replace('class="av"','class="av" style="width:64px;height:64px;font-size:20px;'+'"').replace('style="width:64px;height:64px;font-size:20px;" style="','style="width:64px;height:64px;font-size:20px;')}</div>
    <div style="font-size:21px;font-weight:700;letter-spacing:-.02em">${esc(full(m))}</div>
    <div class="sub">${[m.ruolo, m.pioniere?'pioniere '+m.pioniere:'', m.indirizzo].filter(Boolean).map(esc).join(' · ')||'Famiglia '+esc(m.cognome)}</div>
    <div class="btns" style="justify-content:center;margin-top:14px">${m.telefono?`<a class="btn sm" href="tel:${esc(m.telefono)}">${I('phone')} Chiama</a><a class="btn sm" href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener">${I('chat')} WhatsApp</a>`:''}<button class="btn sm ghost" onclick="memberForm('${id}')">${I('edit')} Modifica</button></div></div>
  <div class="stats" style="grid-template-columns:repeat(3,1fr)">
    <div class="stat"><b>${lv?diffDays(lv,t):'—'}</b><span>giorni dall'ultima visita</span></div>
    <div class="stat"><b>${lm?diffDays(lm,t):'—'}</b><span>giorni dall'ultima uscita insieme</span></div>
    <div class="stat"><b>${a.pct==null?'—':a.pct+'%'}</b><span>presenze in 3 mesi (${a.pres}/${a.tot})</span></div></div>
  <div class="quick">
    <button onclick="eventForm(null,{type:'visita',memberIds:['${id}']})"><span class="badge-ico">${I('visit')}</span>Visita</button>
    <button onclick="eventForm(null,{type:'ministero',memberIds:['${id}']})"><span class="badge-ico bi-ok">${I('book')}</span>Ministero</button>
    <button onclick="noteForm('${id}')"><span class="badge-ico bi-warn">${I('note')}</span>Nota</button></div>
  <div class="card">${sec('note','Appunti, necessità, promemoria')}${notes.length?notes.map(noteRow).join(''):'<div class="empty">Nessun appunto</div>'}</div>
  <div class="card">${sec('clock','Storico incontri')}${evs.length?evs.slice(0,15).map(e=>evRow(e)).join(''):'<div class="empty">Ancora nulla</div>'}</div>
  ${absences.length?`<div class="card">${sec('x','Ultime assenze','','bi-bad')}${absences.map(r=>`<div class="row"><div class="grow">${fmtDate(r.date)} <span class="muted">· ${esc(r.label)}</span></div>${(r.follow||{})[id]?'<span class="pill p-ok">sentito</span>':'<span class="pill p-bad">da sentire</span>'}</div>`).join('')}</div>`:''}
  <div class="card">${sec('report','Rapporti degli ultimi 12 mesi')}<table><tr><th>Mese</th><th>Partecipato</th><th>Studi</th><th>Ore</th></tr>${months.map(k => { const r = (S.reports[k]||{})[id]; return `<tr><td style="text-transform:capitalize">${fmtMonth(k)}</td><td>${!r||r.p==null?'<span class="muted">—</span>':r.p?'<span class="pill p-ok">Sì</span>':'<span class="pill p-bad">No</span>'}</td><td>${r&&r.s?r.s:''}</td><td>${r&&r.h?r.h:''}</td></tr>`; }).join('')}</table></div>`;
}

/* ---------- adunanze: calendario ---------- */
let calMonth = null;
const isRegistered = r => r && Object.keys(r.att||{}).length > 0;
function meetingsAround(from, to){ // adunanze in programma + quelle registrate (anche se l'orario è cambiato dopo)
  const list = scheduledBetween(from, to); const keys = new Set(list.map(m => m.key));
  Object.values(S.meetings).forEach(r => { if (r.date>=from && r.date<=to && !keys.has(r.key)) list.push(Object.assign({special:false, cancelled:false}, r)); });
  return list.sort((a,b) => (a.date+a.time).localeCompare(b.date+b.time));
}
function meetingByKey(key){
  if (S.meetings[key]) return Object.assign({}, meetingsAround(S.meetings[key].date, S.meetings[key].date).find(m => m.key===key) || {}, S.meetings[key]);
  if (key.startsWith('x:')) return S.overrides[key] ? Object.assign({key, special:true}, S.overrides[key]) : null;
  const d = key.split('#')[0]; return scheduledBetween(addDays(d,-40), addDays(d,40)).find(m => m.key===key) || null;
}
function lastRegistered(){ return Object.values(S.meetings).filter(r => isRegistered(r) && r.date<=today()).sort((a,b)=>(b.date+(b.time||'')).localeCompare(a.date+(a.time||'')))[0]; }
V.adunanze = (arg) => {
  const t = today(), now = new Date().toTimeString().slice(0,5);
  let key = arg ? decodeURIComponent(arg) : null;
  if (!key) { const past = pastMeetings(21).filter(m => !(m.date===t && m.time>now)).reverse(); key = (past[0] || nextMeetings(1)[0] || {}).key; }
  const sel = key ? meetingByKey(key) : null;
  if (!calMonth || arg !== V.adunanze.lastArg) calMonth = ym(sel ? sel.date : t);
  V.adunanze.lastArg = arg;
  const first = parse(calMonth+'-01'), lead = (first.getDay()+6)%7, dim = new Date(first.getFullYear(), first.getMonth()+1, 0).getDate();
  const list = meetingsAround(calMonth+'-01', calMonth+'-'+pad(dim)); const byDay = {};
  list.forEach(m => (byDay[m.date] = byDay[m.date] || []).push(m));
  let cells = ''; for (let i=0;i<lead;i++) cells += '<span></span>';
  for (let d=1; d<=dim; d++) { const ds = calMonth+'-'+pad(d); const ms = (byDay[ds]||[]).filter(m => !m.cancelled);
    const reg = ms.some(m => isRegistered(S.meetings[m.key])); const isSel = sel && sel.date===ds; const fut = ds>t;
    const cls = ['cd', ms.length?'has':'', reg?'reg':'', fut?'fut':'', ds===t?'today':'', isSel?'sel':''].filter(Boolean).join(' ');
    cells += ms.length ? `<button class="${cls}" onclick="location.hash='#adunanze/'+encodeURIComponent('${ms[0].key}')">${d}${reg?'<i class="bm"></i>':'<i class="dot"></i>'}</button>` : `<span class="${cls}">${d}</span>`; }
  const regCount = list.filter(m => isRegistered(S.meetings[m.key])).length;
  let h = `<div class="card cal"><div style="display:flex;align-items:center;gap:6px;margin-bottom:8px">
      <button class="iconbtn" aria-label="Mese precedente" onclick="calMonth=prevMonth(calMonth);render()">${I('back')}</button>
      <div style="flex:1;text-align:center"><div style="font-weight:700;font-size:16px;text-transform:capitalize">${fmtMonth(calMonth)} <span class="small muted" style="font-weight:500;text-transform:none">· ${regCount} registrate</span></div></div>
      <button class="iconbtn" aria-label="Mese successivo" onclick="calMonth=nextMonth(calMonth);render()">${I('chev')}</button></div>
    <div class="cgrid">${['Lun','Mar','Mer','Gio','Ven','Sab','Dom'].map((x,i)=>`<b class="${i>4?'we':''}">${x}</b>`).join('')}${cells}</div>
    <div class="legend small muted"><span><i class="bm"></i> registrata</span><span><i class="dot"></i> da segnare</span><button class="btn sm ghost" style="margin-left:auto" onclick="specialMeeting()">${I('plus')} Evento</button></div></div>`;
  if (!sel) return h + '<div class="empty">Tocca un giorno con un\'adunanza</div>';
  const sameDay = (byDay[sel.date]||meetingsAround(sel.date, sel.date)).filter(m => !m.cancelled);
  if (sameDay.length > 1) h += `<div class="seg">${sameDay.map(m => `<a href="#adunanze/${encodeURIComponent(m.key)}" class="${m.key===sel.key?'on':''}">${esc(m.label)} · ${m.time}</a>`).join('')}</div>`;
  const future = sel.date>t || (sel.date===t && sel.time>now);
  h += `<div class="card" style="padding-bottom:10px"><div style="display:flex;align-items:flex-start;gap:10px"><div class="grow" style="flex:1"><div style="font-size:18px;font-weight:700;letter-spacing:-.01em">${esc(sel.label)}</div><div class="sub">${fmtLong(sel.date)} · ${sel.time}${sel.note?' · '+esc(sel.note):''}</div></div>${sel.special?'<span class="pill p-warn">variata</span>':''}${S.meetings[sel.key]&&isRegistered(S.meetings[sel.key])?'<span class="pill p-ok">registrata</span>':''}<button class="btn sm ghost" onclick="editMeeting('${sel.key}')">${I('edit')}</button></div>`;
  if (sel.cancelled) return h + '<p class="muted">Annullata.</p></div>';
  if (future && !isRegistered(S.meetings[sel.key])) return h + `<p class="small muted" style="margin:10px 0 2px">In programma. Potrai segnare le presenze dal giorno dell'adunanza.</p></div>`;
  if (!active().length) return h + '<div class="empty">Aggiungi prima le persone del gruppo.</div></div>';
  const r = S.meetings[sel.key] || {att:{}, follow:{}};
  const pres = Object.values(r.att).filter(v=>v==='p').length, abs = Object.values(r.att).filter(v=>v==='a').length;
  h += `<div style="display:flex;gap:8px;margin:12px 0 4px;flex-wrap:wrap"><span class="pill p-ok">${pres} presenti</span><span class="pill p-bad">${abs} assenti</span><span class="pill p-gray">${active().length-pres-abs} da segnare</span><button class="btn sm" style="margin-left:auto" onclick="allPresent('${sel.key}')">${I('check')} Altri presenti</button></div></div>`;
  h += '<div class="card" style="padding:4px 16px 12px">';
  Object.entries(families()).forEach(([f, ms]) => { h += `<div class="fam">${esc(f)}</div>`; ms.forEach((m,i) => { const v = r.att[m.id];
    h += `<div class="row${i?'':' first'}">${avatar(m)}<div class="grow name">${esc(full(m))}${v==='a'?((r.follow||{})[m.id]?' <span class="pill p-ok">sentito</span>':''):''}</div><div class="att"><button class="yes${v==='p'?' on':''}" aria-label="presente" onclick="mark('${sel.key}','${m.id}','p')">${I('check')}</button><button class="no${v==='a'?' on':''}" aria-label="assente" onclick="mark('${sel.key}','${m.id}','a')">${I('x')}</button></div></div>`; }); });
  return h + '</div>';
};
function ensureMeeting(key){ if (!S.meetings[key]) { const m = meetingByKey(key); S.meetings[key] = {key, date:m.date, time:m.time, label:m.label, att:{}, follow:{}}; } return S.meetings[key]; }
function mark(key, id, v){ const r = ensureMeeting(key); if (r.att[id]===v) delete r.att[id]; else r.att[id] = v; save(); render(); }
function allPresent(key){ const r = ensureMeeting(key); active().forEach(m => { if (!r.att[m.id]) r.att[m.id]='p'; }); save(); render(); }
function editMeeting(key){
  const m = meetingByKey(key); if (!m) return;
  sheet(`<h3>Modifica adunanza</h3><p class="muted" style="margin:0">Per eventi speciali: assemblee, visite, commemorazione…</p>
    <label class="f">Titolo</label><input id="oL" value="${esc(m.label)}">
    <div class="grid2"><div><label class="f">Data</label><input type="date" id="oD" value="${m.date}"></div><div><label class="f">Ora</label><input type="time" id="oT" value="${m.time}"></div></div>
    <label class="f">Nota</label><input id="oN" value="${esc(m.note||'')}" placeholder="es. assemblea di circoscrizione">
    <label class="check"><input type="checkbox" id="oC" ${m.cancelled?'checked':''}> Annullata questa settimana</label>
    ${btnsRow(`<button class="btn pri" id="oS">${I('check')} Salva</button><button class="btn ghost" id="oR">Orario normale</button>`)}`,
  (el, close) => {
    el.querySelector('#oS').onclick = () => { S.overrides[key] = Object.assign(S.overrides[key]||{}, {label:el.querySelector('#oL').value, date:el.querySelector('#oD').value, time:el.querySelector('#oT').value, note:el.querySelector('#oN').value, cancelled:el.querySelector('#oC').checked, special:true}); save(); close(); render(); };
    el.querySelector('#oR').onclick = () => { delete S.overrides[key]; save(); close(); render(); };
  });
}
function specialMeeting(){
  sheet(`<h3>Evento speciale</h3><label class="f">Titolo</label><input id="xL" placeholder="es. Assemblea">
    <div class="grid2"><div><label class="f">Data</label><input type="date" id="xD" value="${today()}"></div><div><label class="f">Ora</label><input type="time" id="xT" value="10:00"></div></div>
    <label class="f">Nota</label><input id="xN">${btnsRow(`<button class="btn pri" id="xS">${I('check')} Salva</button><button class="btn ghost" data-close>Annulla</button>`)}`,
  (el, close) => el.querySelector('#xS').onclick = () => { S.overrides['x:'+uid()] = {label:el.querySelector('#xL').value||'Evento speciale', date:el.querySelector('#xD').value, time:el.querySelector('#xT').value, note:el.querySelector('#xN').value, cancelled:false}; save(); close(); render(); });
}

V.agenda = (arg) => {
  const tab = arg || 'prossimi'; const t = today();
  const list = tab==='prossimi' ? S.events.filter(e => !e.done && e.date>=t).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time))
           : S.events.filter(e => e.done || e.date<t).sort((a,b)=>(b.date+b.time).localeCompare(a.date+a.time));
  let h = `<div class="seg"><a href="#agenda/prossimi" class="${tab==='prossimi'?'on':''}">In programma</a><a href="#agenda/storico" class="${tab==='storico'?'on':''}">Storico</a></div>`;
  if (tab==='prossimi' && list.length) h += `<div class="btns" style="margin-bottom:12px"><button class="btn sm" onclick="exportAllIcs()">${I('calendar')} Metti tutti nel calendario</button></div>`;
  if (!list.length) return h + '<div class="empty" style="padding:40px 10px">Niente qui</div>';
  let cur = '', open = false;
  list.slice(0,200).forEach(e => { const mk = ym(e.date); if (mk!==cur) { if (open) h += '</div>'; cur = mk; h += `<div class="label" style="text-transform:none;letter-spacing:0;font-size:13px">${fmtMonth(mk)}</div><div class="card" style="padding:4px 16px">`; open = true; h += evRow(e, true); } else h += evRow(e); });
  return h + (open?'</div>':'');
};
function exportAllIcs(){ const l = S.events.filter(e => !e.done && e.date>=today()); downloadFile('appuntamenti-gruppo.ics', icsFor(l), 'text/calendar'); l.forEach(e => e.inCal = true); save(); render(); }

V.rapporti = (arg) => {
  const st = S.settings; const k = arg || prevMonth(ym(today())); const rep = S.reports[k] || {};
  const ms = active(); const done = ms.filter(m => rep[m.id] && rep[m.id].p!=null).length; const yes = ms.filter(m => rep[m.id] && rep[m.id].p).length;
  let h = `<div class="card"><div style="display:flex;align-items:center;gap:8px"><button class="iconbtn" onclick="location.hash='#rapporti/${prevMonth(k)}'">${I('back')}</button><div style="flex:1;text-align:center;font-weight:700;font-size:18px;text-transform:capitalize">${fmtMonth(k)}</div><button class="iconbtn" onclick="location.hash='#rapporti/${nextMonth(k)}'">${I('chev')}</button></div>
    <div class="meter" style="margin:12px 0 8px"><i style="width:${ms.length?done*100/ms.length:0}%"></i></div><div style="display:flex;justify-content:space-between" class="small muted"><span>${done} di ${ms.length} raccolti</span><span>${yes} hanno partecipato</span></div>
    <div class="btns" style="margin-top:12px"><button class="btn sm ghost" onclick="exportCsv('${k}')">${I('download')} Esporta CSV</button></div></div>`;
  Object.entries(families()).forEach(([f, fm]) => { h += `<div class="label">${esc(f)}</div><div class="card" style="padding:4px 16px">`; fm.forEach((m,i) => { const r = rep[m.id]||{};
    const fields = (st.repStudi?`<input type="number" min="0" placeholder="Studi biblici" value="${r.s??''}" onchange="setRep('${k}','${m.id}','s',this.value)">`:'')+(st.repOre&&(m.pioniere||st.repOreAll)?`<input type="number" min="0" step="0.5" placeholder="Ore" value="${r.h??''}" onchange="setRep('${k}','${m.id}','h',this.value)">`:'')+(st.repNote?`<input placeholder="Note" value="${esc(r.n||'')}" onchange="setRep('${k}','${m.id}','n',this.value)">`:'');
    h += `<div class="row${i?'':' first'}" style="flex-wrap:wrap">${avatar(m)}<div class="grow name">${esc(full(m))}${m.pioniere?' <span class="pill p-ok">pioniere</span>':''}</div>
      <div class="att"><button class="yes wide${r.p===true?' on':''}" onclick="setRep('${k}','${m.id}','p',true)">Sì</button><button class="no wide${r.p===false?' on':''}" onclick="setRep('${k}','${m.id}','p',false)">No</button></div>
      ${fields?`<div style="display:flex;gap:6px;width:100%">${fields}</div>`:''}</div>`; }); h += '</div>'; });
  return h;
};
function setRep(k, id, f, v){ const rep = S.reports[k] = S.reports[k]||{}; const r = rep[id] = rep[id]||{};
  if (f==='p') r.p = r.p===v ? null : v; else if (f==='n') r.n = v; else r[f] = v==='' ? null : +v;
  save(); if (f==='p') render(); }
function exportCsv(k){ const rep = S.reports[k]||{}; const rows = [['Cognome','Nome','Partecipato','Studi','Ore','Note']].concat(active().map(m => { const r = rep[m.id]||{}; return [m.cognome, m.nome, r.p==null?'':r.p?'Sì':'No', r.s??'', r.h??'', r.n||'']; }));
  downloadFile('rapporti-'+k+'.csv', '\ufeff'+rows.map(r => r.map(c => '"'+String(c).replace(/"/g,'""')+'"').join(';')).join('\r\n'), 'text/csv'); }

V.statistiche = () => {
  const t = today(); const ms = active(); if (!ms.length) return '<div class="empty" style="padding:40px">Nessun dato ancora</div>';
  const recs = Object.values(S.meetings).filter(r => Object.keys(r.att||{}).length).sort((a,b)=>a.date.localeCompare(b.date)).slice(-12);
  const avg = recs.length ? Math.round(recs.reduce((s,r)=>s+Object.values(r.att).filter(v=>v==='p').length,0)/recs.length*10)/10 : null;
  let months = []; let k = ym(t); for (let i=0;i<6;i++){ months.unshift(k); k = prevMonth(k); }
  const cnt = (type,mk) => S.events.filter(e => e.type===type && e.done && ym(e.date)===mk).length;
  const repPct = mk => { const r = S.reports[mk]||{}; const d = ms.filter(m => r[m.id] && r[m.id].p!=null); return d.length ? Math.round(d.filter(m=>r[m.id].p).length*100/d.length) : null; };
  const lastRep = months.slice(0,-1).reverse().find(mk => repPct(mk)!=null);
  const visited = Object.values(families()).filter(f => { const d = lastVisitFamily(f); return d && diffDays(d,t) < S.settings.visitDays; }).length;
  const withMin = ms.filter(m => { const d = lastEvent(m.id,'ministero'); return d && diffDays(d,t) < S.settings.ministryDays; }).length;
  const bars = (data, unit) => { const max = Math.max(1, ...data.map(d=>d.v||0)); return '<div class="bars">'+data.map(d => `<div class="b"><small>${d.v==null?'':d.v+(unit||'')}</small><i class="${d.v?'':'z'}" style="height:${Math.max(3,(d.v||0)*100/max)}%"></i><em>${d.l}</em></div>`).join('')+'</div>'; };
  const low = ms.map(m => ({m, a:attendance(m.id,90)})).filter(x => x.a.pct!=null && x.a.pct<S.settings.lowAtt).sort((a,b)=>a.a.pct-b.a.pct);
  const needs = S.notes.filter(n => n.kind==='necessita' && !n.done).length;
  const ml = mk => MONTHS[+mk.slice(5)-1];
  return `<div class="stats">
    <div class="stat"><b>${avg??'—'}</b><span>presenti in media su ${ms.length}</span></div>
    <div class="stat"><b>${lastRep?repPct(lastRep)+'%':'—'}</b><span>nel ministero${lastRep?' a '+MONTHS_L[+lastRep.slice(5)-1]:''}</span></div>
    <div class="stat"><b>${visited}<small style="font-size:16px;color:var(--muted)">/${Object.keys(families()).length}</small></b><span>famiglie visitate (${S.settings.visitDays} gg)</span></div>
    <div class="stat"><b>${withMin}<small style="font-size:16px;color:var(--muted)">/${ms.length}</small></b><span>con cui sei uscito (${S.settings.ministryDays} gg)</span></div>
    <div class="stat"><b>${needs}</b><span>necessità aperte</span></div>
    <div class="stat"><b>${low.length}</b><span>con presenze sotto il ${S.settings.lowAtt}%</span></div></div>
  <div class="card">${sec('attend','Presenti alle ultime adunanze')}${recs.length?bars(recs.map(r=>({v:Object.values(r.att).filter(v=>v==='p').length, l:parse(r.date).getDate()+'/'+(parse(r.date).getMonth()+1)}))):'<div class="empty">Segna le presenze per vedere l\'andamento</div>'}</div>
  <div class="card">${sec('report','Partecipazione al ministero')}${bars(months.map(mk=>({v:repPct(mk), l:ml(mk)})),'%')}</div>
  <div class="card">${sec('visit','Visite al mese')}${bars(months.map(mk=>({v:cnt('visita',mk), l:ml(mk)})))}</div>
  <div class="card">${sec('book','Uscite insieme nel ministero','','bi-ok')}${bars(months.map(mk=>({v:cnt('ministero',mk), l:ml(mk)})))}</div>
  <div class="card">${sec('alert','Presenze sotto il '+S.settings.lowAtt+'% (3 mesi)','','bi-bad')}${low.length?low.map(x=>`<div class="row click" onclick="location.hash='#gruppo/${x.m.id}'">${avatar(x.m)}<div class="grow name">${esc(full(x.m))}</div><div style="width:80px" class="meter"><i style="width:${x.a.pct}%"></i></div><span class="small" style="width:36px;text-align:right">${x.a.pct}%</span></div>`).join(''):'<div class="empty">Nessuno</div>'}</div>`;
};

/* ---------- impostazioni ---------- */
V.impostazioni = (arg) => {
  const st = S.settings; const sc = arg || '';
  const card = (id, icon, title, body, cls) => `<div class="card"><div class="sec click" style="cursor:pointer;margin:0" onclick="location.hash='#impostazioni/${sc===id?'':id}'"><span class="badge-ico ${cls||''}">${I(icon)}</span>${title}<span class="r muted" style="transform:rotate(${sc===id?90:0}deg);transition:transform .2s;display:flex">${I('chev')}</span></div>${sc===id?'<div style="margin-top:6px">'+body+'</div>':''}</div>`;
  const num = (id, v, l, hint) => `<label class="f">${l}</label><input type="number" min="0" value="${v}" onchange="setSet('${id}', +this.value)">${hint?'<div class="small muted" style="margin-top:4px">'+hint+'</div>':''}`;
  const chk = (id, v, l) => `<label class="check"><input type="checkbox" ${v?'checked':''} onchange="setSet('${id}', this.checked)"> ${l}</label>`;
  let h = accountCard();
  h += card('gruppo','tag','Gruppo', `<label class="f">Nome del gruppo</label><input value="${esc(st.groupName)}" onchange="setSet('groupName', this.value.trim()||'Gruppo di Servizio')">
    <label class="f">Sorvegliante del gruppo</label><input value="${esc(st.leader)}" onchange="setSet('leader', this.value.trim())">
    <label class="f">Assistente</label><input value="${esc(st.assistant)}" onchange="setSet('assistant', this.value.trim())">`);
  h += card('persone','users',`Persone <span class="muted" style="font-weight:500">&nbsp;${active().length}</span>`, `<div class="btns" style="margin:8px 0"><button class="btn sm pri" onclick="memberForm()">${I('plus')} Aggiungi</button><button class="btn sm" onclick="importSheet()">${I('clip')} Incolla elenco</button></div>
    ${S.members.slice().sort((a,b)=>a.cognome.localeCompare(b.cognome)||a.nome.localeCompare(b.nome)).map(m => `<div class="row">${avatar(m)}<div class="grow"><div class="name${m.attivo===false?' muted':''}">${esc(m.cognome)} <span style="font-weight:400">${esc(m.nome)}</span></div><div class="sub">${[m.ruolo, m.attivo===false?'non più nel gruppo':''].filter(Boolean).map(esc).join(' · ')}</div></div><button class="btn sm ghost" title="Scambia nome e cognome" onclick="swapName('${m.id}')">${I('swap')}</button><button class="btn sm ghost" onclick="memberForm('${m.id}')">${I('edit')}</button><button class="btn sm danger" onclick="delMember('${m.id}')">${I('trash')}</button></div>`).join('') || '<div class="empty">Nessuna persona</div>'}
    <p class="small muted">Il cognome è in grassetto e decide la famiglia. Se è al contrario usa ${I('swap')}.</p>`);
  h += card('adunanze','attend','Orari delle adunanze', `<p class="small muted" style="margin:4px 0">Orari di ogni settimana. Per cambiare una sola adunanza usa la matita nella schermata Adunanze.</p>
    ${st.schedule.map((s,i) => `<div class="row" style="flex-wrap:wrap;gap:8px"><input style="flex:2 1 160px" value="${esc(s.label)}" onchange="setSched(${i},'label',this.value)"><select style="flex:1 1 110px" onchange="setSched(${i},'day',+this.value)">${DAYS.map((d,j)=>`<option value="${j}"${s.day===j?' selected':''}>${d}</option>`).join('')}</select><input type="time" style="flex:1 1 90px" value="${s.time}" onchange="setSched(${i},'time',this.value)"><button class="btn sm danger" onclick="delSched(${i})">${I('trash')}</button></div>`).join('')}
    <button class="btn sm" style="margin-top:8px" onclick="addSched()">${I('plus')} Aggiungi adunanza settimanale</button>`);
  h += card('scadenze','clock','Scadenze e soglie', num('visitDays', st.visitDays, 'Visita a ogni famiglia almeno ogni (giorni)')
    + num('ministryDays', st.ministryDays, 'Uscire nel ministero con ciascuno almeno ogni (giorni)')
    + num('lowAtt', st.lowAtt, 'Segnala chi ha presenze sotto il (%)', 'Calcolato sugli ultimi 3 mesi.')
    + num('reportDay', st.reportDay, 'Ricorda i rapporti dal giorno del mese', '1 = dal primo del mese successivo.')
    + chk('monthlyActivity', st.monthlyActivity, 'Ricordami ogni mese l\'attività di gruppo'), 'bi-warn');
  h += card('calendario','calendar','Calendario e promemoria', chk('autoIcs', st.autoIcs, 'Quando salvo un appuntamento, aggiungilo subito al calendario')
    + `<label class="f">Promemoria predefiniti</label><div class="chips">${ALARMS.map(([v,l])=>`<span class="chip${st.alarms.includes(v)?' on':''}" onclick="toggleAlarm(${v})">${l}</span>`).join('')}</div>`
    + `<div class="grid2"><div><label class="f">Ora predefinita</label><input type="time" value="${st.defTime}" onchange="setSet('defTime', this.value)"></div><div><label class="f">Durata (minuti)</label><input type="number" value="${st.duration}" onchange="setSet('duration', +this.value||60)"></div></div>`
    + `<label class="f">Ora dei promemoria delle note</label><input type="time" value="${st.noteTime}" onchange="setSet('noteTime', this.value)">`);
  h += card('rapporti','report','Rapporto mensile', `<p class="small muted" style="margin:4px 0">Campi da raccogliere oltre a "Ha partecipato".</p>`
    + chk('repStudi', st.repStudi, 'Studi biblici') + chk('repOre', st.repOre, 'Ore (pionieri)') + chk('repOreAll', st.repOreAll, 'Ore anche per chi non è pioniere') + chk('repNote', st.repNote, 'Note'));
  h += card('dati','db','Backup e dati', `<p class="small muted" style="margin:4px 0 12px">Il backup è un file da conservare: serve anche senza account.${S.lastBackup?' Ultimo: '+fmtDate(S.lastBackup.slice(0,10))+'.':''}</p>
    <div class="btns"><button class="btn" onclick="doBackup()">${I('download')} Scarica backup</button><button class="btn" onclick="restoreBackup()">${I('upload')} Ripristina</button><button class="btn ghost" onclick="loadDemo()">Dati di esempio</button><button class="btn danger" onclick="wipe()">${I('trash')} Cancella tutto</button></div>`);
  h += `<p class="small muted center" style="margin-top:20px">Gruppo di Servizio · versione ${APP_VERSION}</p>`;
  return h;
};
function accountCard(){
  const Y = window.Sync;
  if (!Y || !Y.available) return `<div class="card">${sec('cloudOff','Sincronizzazione')}<p class="small muted" style="margin:6px 0 0">Caricamento…</p></div>`;
  const s = Y.state();
  if (!s.user) return `<div class="card">${sec('cloud','Account e sincronizzazione')}
    <p class="small muted" style="margin:6px 0 14px">Accedi una volta e ritrovi gli stessi dati su telefono, tablet e computer. È gratuito, e i dati vengono cifrati sul dispositivo prima di essere inviati.</p>
    <button class="btn pri block" onclick="googleLogin()"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#fff" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z"/><path fill="#fff" opacity=".85" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22z"/><path fill="#fff" opacity=".7" d="M6.4 14a6 6 0 0 1 0-3.9V7.4H3.1a10 10 0 0 0 0 9.1z"/><path fill="#fff" opacity=".55" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.4l3.3 2.6C7.2 7.8 9.4 6 12 6z"/></svg> Accedi con Google</button>
    <details style="margin-top:14px"><summary class="small muted" style="cursor:pointer">Oppure usa email e password</summary>
      <input type="email" id="aE" placeholder="Email" autocomplete="email" style="margin:12px 0 8px">
      <input type="password" id="aP" placeholder="Password (almeno 8 caratteri)" autocomplete="current-password">
      <div class="btns" style="margin-top:10px"><button class="btn sm" id="aIn">Accedi</button><button class="btn sm ghost" id="aReg">Crea account</button><button class="btn sm ghost" id="aForgot">Password dimenticata?</button></div>
    </details></div>`;
  if (s.phase==='create') return `<div class="card">${sec('lock','Scegli la frase segreta','','bi-warn')}
    <p class="small" style="margin:6px 0 4px">Hai effettuato l'accesso come <b>${esc(s.user)}</b>. Ora scegli una frase segreta: protegge i tuoi dati, e nemmeno Google può leggerli.</p>
    <p class="small muted" style="margin:0 0 12px">La scriverai una sola volta su ogni nuovo dispositivo. Usa qualcosa di facile da ricordare per te, per esempio tre o quattro parole. Se la dimentichi, i dati online non si possono recuperare, ma restano quelli sui tuoi dispositivi.</p>
    <input type="password" id="ph1" placeholder="Frase segreta (almeno 8 caratteri)" autocomplete="new-password" style="margin-bottom:8px"><input type="password" id="ph2" placeholder="Ripeti la frase segreta" autocomplete="new-password">
    <div class="btns" style="margin-top:12px"><button class="btn pri" id="phGo">${I('check')} Attiva la sincronizzazione</button><button class="btn ghost" onclick="logoutSheet()">Esci</button></div></div>`;
  if (s.phase==='unlock' || s.phase==='locked') return `<div class="card">${sec('lock', s.phase==='unlock'?'Sblocca i tuoi dati':'Frase segreta cambiata','','bi-warn')}
    <p class="small" style="margin:6px 0 12px">${s.phase==='unlock'?'Su questo account ci sono già dei dati. Scrivi la frase segreta che hai scelto per ritrovarli qui.':'La frase segreta è stata cambiata su un altro dispositivo. Scrivi quella nuova per continuare a sincronizzare.'} I dati di questo dispositivo verranno uniti a quelli online.</p>
    <input type="password" id="phU" placeholder="Frase segreta" autocomplete="current-password">
    <div class="btns" style="margin-top:12px"><button class="btn pri" id="phUnlock">${I('lock')} Sblocca</button><button class="btn ghost" onclick="logoutSheet()">Esci</button></div>
    <details style="margin-top:14px"><summary class="small muted" style="cursor:pointer">Ho dimenticato la frase segreta</summary><p class="small muted">Puoi sostituire i dati online con quelli di questo dispositivo e scegliere una nuova frase. I dati che erano solo online andranno persi.</p><button class="btn sm danger" onclick="overwriteCloud()">Sostituisci con questo dispositivo</button></details></div>`;
  const lbl = {ok:'Sincronizzato', busy:'Sincronizzazione…', offline:'Offline: sincronizzo appena torni online', error:'Errore: riprovo a breve'}[s.status]||'';
  return `<div class="card">${sec(s.status==='ok'?'cloudOk':s.status==='error'?'cloudOff':'cloud','Account e sincronizzazione','','bi-ok')}
    <div class="row first"><div class="grow"><div class="name">${esc(s.user)}</div><div class="sub">${lbl}${s.last?' · '+new Date(s.last).toLocaleString('it-IT',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):''}</div></div></div>
    <p class="small muted" style="margin:2px 0 12px">I dati sono cifrati con la tua frase segreta prima di lasciare il dispositivo. Sugli altri dispositivi accedi con lo stesso account.</p>
    <div class="btns"><button class="btn sm" onclick="Sync.pushNow()">${I('refresh')} Sincronizza ora</button><button class="btn sm ghost" onclick="changePhraseSheet()">${I('lock')} Cambia frase segreta</button><button class="btn sm ghost" onclick="logoutSheet()">${I('logout')} Esci</button></div></div>`;
}
async function googleLogin(){ try { await Sync.google(); } catch(err) { if (err.code !== 'auth/popup-closed-by-user') toast(authMsg(err)); } }
function wireAccount(){
  const busy = async (btn, fn) => { if (!btn) return; btn.disabled = true; try { await fn(); } catch(err) { toast(authMsg(err)); } finally { if (document.body.contains(btn)) btn.disabled = false; render(); } };
  const cred = () => { const e = $('#aE').value.trim(), p = $('#aP').value; if (!e || p.length < 8) { toast('Inserisci email e una password di almeno 8 caratteri'); return null; } return [e,p]; };
  if ($('#aIn')) $('#aIn').onclick = () => { const c = cred(); if (c) busy($('#aIn'), () => Sync.login(...c)); };
  if ($('#aReg')) $('#aReg').onclick = () => { const c = cred(); if (c) busy($('#aReg'), () => Sync.register(...c)); };
  if ($('#aForgot')) $('#aForgot').onclick = async () => { const e = $('#aE').value.trim(); if (!e) { toast('Scrivi prima la tua email'); return; } try { await Sync.resetPassword(e); toast('Ti ho inviato un\'email per reimpostare la password'); } catch(err) { toast(authMsg(err)); } };
  if ($('#phGo')) $('#phGo').onclick = () => { const a = $('#ph1').value, b = $('#ph2').value; if (a.length < 8) { toast('Almeno 8 caratteri'); return; } if (a !== b) { toast('Le due frasi non coincidono'); return; } busy($('#phGo'), async () => { await Sync.createPhrase(a); toast('Sincronizzazione attiva'); }); };
  if ($('#phUnlock')) $('#phUnlock').onclick = () => { const a = $('#phU').value; if (!a) return; busy($('#phUnlock'), async () => { await Sync.unlock(a); toast('Dati sbloccati'); }); };
}
function authMsg(err){ const c = (err && err.code) || ''; return ({
  'sync/wrong-phrase':'Frase segreta non corretta',
  'auth/invalid-credential':'Email o password non corrette', 'auth/wrong-password':'Password non corretta', 'auth/user-not-found':'Nessun account con questa email',
  'auth/email-already-in-use':'Esiste già un account con questa email: usa Accedi', 'auth/invalid-email':'Email non valida', 'auth/weak-password':'Password troppo debole',
  'auth/network-request-failed':'Nessuna connessione a internet', 'auth/too-many-requests':'Troppi tentativi: riprova tra qualche minuto',
  'auth/unauthorized-domain':'Questo indirizzo non è autorizzato per l\'accesso'})[c] || ('Errore: '+(err && err.message || err)); }
function phraseSheet(title, text, onOk){
  sheet(`<h3>${title}</h3><p class="small muted" style="margin:0">${text}</p>
    <label class="f">Nuova frase segreta</label><input type="password" id="pN" autocomplete="new-password">
    <label class="f">Ripetila</label><input type="password" id="pN2" autocomplete="new-password">
    ${btnsRow(`<button class="btn pri" id="pS">${I('check')} Conferma</button><button class="btn ghost" data-close>Annulla</button>`)}`,
  (el, close) => el.querySelector('#pS').onclick = async () => {
    const n = el.querySelector('#pN').value; if (n.length < 8) { toast('Almeno 8 caratteri'); return; } if (n !== el.querySelector('#pN2').value) { toast('Le due frasi non coincidono'); return; }
    try { await onOk(n); close(); render(); } catch(err) { toast(authMsg(err)); } });
}
function changePhraseSheet(){ phraseSheet('Cambia frase segreta', 'I dati online verranno cifrati di nuovo. Sugli altri dispositivi ti verrà chiesta la nuova frase.', async n => { await Sync.changePhrase(n); toast('Frase segreta cambiata'); }); }
function overwriteCloud(){ phraseSheet('Ricomincia con questo dispositivo', 'I dati online saranno sostituiti da quelli di questo dispositivo e protetti con la nuova frase.', async n => { await Sync.overwrite(n); toast('Dati online sostituiti'); }); }
function logoutSheet(){
  sheet(`<h3>Esci dall'account</h3><p class="muted" style="margin:0 0 6px">I dati online restano al sicuro. Cosa faccio con quelli su questo dispositivo?</p>
    <div style="display:grid;gap:10px;margin-top:16px"><button class="btn block" id="lK">Esci e tienili qui</button><button class="btn danger block" id="lW">Esci e cancellali da questo dispositivo</button><button class="btn ghost block" data-close>Annulla</button></div>`,
  (el, close) => { el.querySelector('#lK').onclick = async () => { await Sync.logout(); close(); render(); };
    el.querySelector('#lW').onclick = async () => { await Sync.logout(); localStorage.removeItem(KEY); localStorage.removeItem(META_KEY); S = defaults(); M = {t:{},h:{}}; close(); render(); toast('Dati rimossi da questo dispositivo'); }; });
}

function setSet(k, v){ S.settings[k] = v; save(); if (k==='groupName' || typeof v==='boolean') render(); }
function setSched(i, k, v){ S.settings.schedule[i][k] = v; save(); }
function addSched(){ S.settings.schedule.push({day:6, time:'10:00', label:'Nuova adunanza'}); save(); render(); }
function delSched(i){ if (confirm('Togliere questa adunanza settimanale? Le presenze già segnate restano.')) { S.settings.schedule.splice(i,1); save(); render(); } }
function toggleAlarm(v){ const a = S.settings.alarms; const i = a.indexOf(v); if (i>=0) a.splice(i,1); else a.push(v); a.sort((x,y)=>y-x); save(); render(); }
function swapName(id){ const m = mById(id); [m.nome, m.cognome] = [m.cognome, m.nome]; save(); render(); }
function delMember(id){ const m = mById(id);
  if (confirm('Eliminare '+full(m)+' e tutto il suo storico?\n(Se si è solo trasferito, meglio Modifica e togliere "Fa parte del gruppo".)')) {
    S.members = S.members.filter(x => x.id!==id); S.notes = S.notes.filter(n => n.memberId!==id);
    S.events.forEach(e => e.memberIds = e.memberIds.filter(x => x!==id)); save(); render(); } }

/* ---------- incolla elenco ---------- */
function parseList(txt){
  const out = {leader:'', rows:[], skipped:[]};
  const lines = txt.split(/\r?\n|;/).map(l => l.replace(/^[\s\-•*\d.)]+/, '').trim()).filter(Boolean);
  lines.forEach(l => {
    const g = l.match(/\bgruppo\s*(?:di|:)?\s*([A-ZÀ-Ý][\wÀ-ÿ']+(?:\s+[A-ZÀ-Ý][\wÀ-ÿ']+){0,3})\s*$/i);
    if (g && /gruppo/i.test(l)) { out.leader = g[1].trim(); if (l.length > g[0].length + 2) out.skipped.push(l.slice(0, l.length-g[0].length).trim()); return; }
    let ruolo = ''; const r = l.match(/^(assistente|sorvegliante)\s*:?\s*(.+)$/i);
    if (r) { ruolo = r[1].toLowerCase(); l = r[2].trim(); }
    l = l.replace(/\s*,\s*/, ' ').replace(/\s+/g,' ');
    const words = l.split(' ');
    if (words.length < 2 || words.length > 4 || /[.!?:0-9@]/.test(l)) { out.skipped.push(l); return; }
    out.rows.push({words, ruolo, on:true});
  });
  const firsts = new Set(out.rows.map(x => x.words[0].toLowerCase()).concat(S.members.map(m => m.cognome.toLowerCase())));
  out.rows.forEach(x => { const last = x.words[x.words.length-1].toLowerCase(); const count = out.rows.filter(y => y.words[0].toLowerCase()===x.words[0].toLowerCase()).length;
    x.swap = x.words.length===2 && firsts.has(last) && count===1 && !S.members.some(m => m.cognome.toLowerCase()===x.words[0].toLowerCase()); });
  return out;
}
function rowName(x){ const w = x.words; return x.swap ? {cognome:w[w.length-1], nome:w.slice(0,-1).join(' ')} : {cognome:w[0], nome:w.slice(1).join(' ')}; }
const exists = n => S.members.some(m => m.cognome.toLowerCase()===n.cognome.toLowerCase() && m.nome.toLowerCase()===n.nome.toLowerCase());
function importSheet(){
  sheet(`<h3>Incolla l'elenco</h3><p class="small muted" style="margin:0">Incolla il testo così com'è, una persona per riga. Riconosco "Gruppo …" e "Assistente: …". Prima di salvare vedi un'anteprima.</p>
    <textarea id="iT" style="min-height:180px;margin-top:14px" placeholder="Gruppo Mario Rossi&#10;Assistente: Luca Bianchi&#10;Bianchi Anna&#10;Verdi Paolo"></textarea>
    <div class="btns" style="margin-top:12px"><button class="btn pri" id="iP">Anteprima</button><button class="btn" id="iClip">${I('clip')} Incolla</button><button class="btn ghost" data-close>Annulla</button></div><div id="iPrev"></div>`,
  (el, close) => {
    const ta = el.querySelector('#iT'); let parsed = null;
    el.querySelector('#iClip').onclick = async () => { try { ta.value = await navigator.clipboard.readText(); show(); } catch(e) { toast('Tieni premuto nel riquadro e scegli Incolla'); ta.focus(); } };
    ta.addEventListener('paste', () => setTimeout(show, 50));
    el.querySelector('#iP').onclick = show;
    function show(){ parsed = parseList(ta.value); parsed.rows.forEach(x => { if (exists(rowName(x))) x.on = false; }); draw(); }
    function draw(){
      const box = el.querySelector('#iPrev');
      if (!parsed.rows.length) { box.innerHTML = '<div class="empty">Nessun nome riconosciuto</div>'; return; }
      const fam = {}; parsed.rows.forEach(x => { if (x.on) fam[rowName(x).cognome] = 1; });
      const n = parsed.rows.filter(x=>x.on).length;
      box.innerHTML = `<div class="label">Anteprima · ${n} persone, ${Object.keys(fam).length} famiglie</div>
        ${parsed.leader?`<p class="small" style="margin:0 4px 8px">Sorvegliante: <b>${esc(parsed.leader)}</b></p>`:''}
        <p class="small muted" style="margin:0 4px">Cognome in <b>grassetto</b>. Se è al contrario tocca ${I('swap')}.</p>
        ${parsed.rows.map((x,i) => { const nm = rowName(x); const dup = exists(nm);
          return `<div class="row"><input type="checkbox" data-on="${i}" ${x.on?'checked':''}><div class="grow${x.on?'':' muted'}"><b>${esc(nm.cognome)}</b> ${esc(nm.nome)} ${x.ruolo?'<span class="pill p-pri">'+esc(x.ruolo)+'</span>':''}${dup?' <span class="pill p-warn">già presente</span>':''}</div><button class="btn sm ghost" data-sw="${i}">${I('swap')}</button></div>`; }).join('')}
        ${parsed.skipped.length?`<p class="small muted">Righe ignorate: ${parsed.skipped.map(esc).join(' · ')}</p>`:''}
        ${btnsRow(`<button class="btn pri block" id="iS">${I('check')} Salva ${n} persone</button>`)}`;
      box.querySelectorAll('[data-sw]').forEach(b => b.onclick = () => { const x = parsed.rows[+b.dataset.sw]; x.swap = !x.swap; draw(); });
      box.querySelectorAll('[data-on]').forEach(c => c.onchange = () => { parsed.rows[+c.dataset.on].on = c.checked; draw(); });
      box.querySelector('#iS').onclick = () => {
        let c = 0;
        parsed.rows.filter(x => x.on).forEach(x => { const nm = rowName(x); if (exists(nm)) return;
          S.members.push({id:uid(), nome:nm.nome, cognome:nm.cognome, ruolo:x.ruolo, telefono:'', indirizzo:'', pioniere:'', attivo:true}); c++;
          if (x.ruolo==='assistente') S.settings.assistant = nm.nome+' '+nm.cognome; });
        if (parsed.leader) { S.settings.leader = parsed.leader; if (S.settings.groupName==='Gruppo di Servizio') S.settings.groupName = 'Gruppo '+parsed.leader.split(' ').slice(-1)[0]; }
        save(); close(); render(); toast(c+' persone aggiunte');
      };
    }
  });
}

/* ---------- backup ---------- */
function doBackup(){ S.lastBackup = new Date().toISOString(); persist(); downloadFile('backup-gruppo-'+today()+'.json', JSON.stringify(S), 'application/json'); toast('Backup scaricato: conservalo in un posto sicuro'); render(); }
function restoreBackup(){ const i = document.createElement('input'); i.type='file'; i.accept='.json,application/json';
  i.onchange = () => { const f = i.files[0]; if (!f) return; f.text().then(txt => { try { const d = JSON.parse(txt); if (!d.members) throw 0; if (!confirm('Sostituire i dati di questo dispositivo con quelli del backup?')) return; S = normalize(d); save(); closeSheets(); render(); toast('Backup ripristinato'); } catch(e) { alert('File non valido'); } }); };
  i.click(); }
function wipe(){ if (confirm('Cancellare TUTTI i dati da questo dispositivo?' + (window.Sync && Sync.state().user ? ' Verranno cancellati anche online.' : ' Fai prima un backup.')) && confirm('Sei sicuro?')) { S = defaults(); save(); closeSheets(); render(); } }
function loadDemo(){
  const names = ['Rossi Mario','Rossi Anna','Rossi Luca','Bianchi Paola','Bianchi Franco','Verdi Giulia','Neri Carlo','Neri Sara','Galli Teresa','Fontana Marco','Fontana Elisa','Moretti Rita'];
  S.members = names.map(l => { const [c,...n] = l.split(' '); return {id:uid(), cognome:c, nome:n.join(' '), ruolo:'', telefono:'', indirizzo:'', pioniere:'', attivo:true}; });
  S.members[3].ruolo = 'assistente'; S.members[5].pioniere = 'regolare';
  const t = today(); const ids = S.members.map(m=>m.id);
  pastMeetings(56).forEach(m => { const att = {}; ids.forEach((id,i) => att[id] = (i*7 + parse(m.date).getDate()) % 9 === 0 ? 'a' : 'p'); S.meetings[m.key] = {key:m.key, date:m.date, time:m.time, label:m.label, att, follow:{}}; });
  S.events = [
    {id:uid(), type:'visita', memberIds:ids.slice(0,3), date:addDays(t,-20), time:'18:00', duration:60, place:'', text:'Tutto bene, chiedono aiuto per i trasporti la domenica', done:true},
    {id:uid(), type:'ministero', memberIds:[ids[6]], date:addDays(t,-12), time:'10:00', duration:120, place:'', text:'', done:true},
    {id:uid(), type:'ministero', memberIds:[ids[9]], date:addDays(t,3), time:'09:30', duration:120, place:'', text:'', done:false},
    {id:uid(), type:'visita', memberIds:[ids[8]], date:addDays(t,5), time:'17:00', duration:60, place:'', text:'', done:false}];
  S.notes = [{id:uid(), memberId:ids[8], date:t, kind:'necessita', text:'Ha bisogno di un passaggio per le adunanze', due:'', done:false},
             {id:uid(), memberId:ids[1], date:t, kind:'promemoria', text:'Portare le pubblicazioni richieste', due:addDays(t,2), done:false}];
  const lm = prevMonth(ym(t)); S.reports[lm] = {}; ids.slice(0,8).forEach((id,i) => S.reports[lm][id] = {p: i!==4, s: i%3===0?1:null, h: i===5?52:null});
  save(); location.hash = '#oggi'; render(); toast('Dati di esempio caricati');
}

/* ---------- navigazione ---------- */
const TABS = [['oggi','home','Oggi'],['gruppo','users','Gruppo'],['adunanze','attend','Adunanze'],['agenda','calendar','Agenda'],['rapporti','report','Rapporti'],['statistiche','chart','Statistiche']];
$('#tabs').innerHTML = TABS.map(([k,i,l]) => `<a href="#${k}" data-t="${k}">${I(i)}<span>${l}</span></a>`).join('');
$('#btnSettings').innerHTML = I('settings');
function syncIcon(){
  const b = $('#btnSync'); const Y = window.Sync;
  if (!Y || !Y.available) { b.style.display = 'none'; return; }
  b.style.display = ''; const s = Y.state();
  const [ic, cl, tt] = s.locked ? ['lock','sync-err','Dati online da sbloccare'] : !s.user ? ['cloudOff','sync-off','Sincronizzazione non attiva'] : s.status==='busy' ? ['cloudUp','sync-busy','Sincronizzazione…'] : s.status==='ok' ? ['cloudOk','sync-ok','Sincronizzato'] : ['cloudOff','sync-err', s.status==='offline'?'Offline':'Errore di sincronizzazione'];
  b.innerHTML = I(ic); b.className = 'iconbtn '+cl; b.title = tt; b.setAttribute('aria-label', tt);
}
window.App.syncChanged = () => { syncIcon(); if ((location.hash||'').startsWith('#impostazioni') && !document.activeElement?.closest?.('#app input')) render(); };
function render(){
  const [tab, arg] = (location.hash.slice(1) || 'oggi').split('/');
  const view = V[tab] ? tab : 'oggi';
  document.querySelectorAll('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.t===view));
  $('#title').textContent = view==='gruppo' && arg ? 'Persona' : TITLES[view];
  $('#grp').textContent = S.settings.groupName;
  const y = window.scrollY; let html; try { html = V[view](arg); } catch(e) { console.error(e); html = `<div class="card"><b>Errore in questa schermata</b><p class="small muted">${esc(e.message)}</p><button class="btn sm" onclick="__resetApp()">Ricarica l'app</button></div>`; } $('#app').innerHTML = html;
  document.querySelector('.fab')?.remove();
  if ((view==='oggi' && S.members.length) || view==='agenda') { const f = document.createElement('button'); f.className='fab'; f.setAttribute('aria-label','Nuovo appuntamento'); f.innerHTML = I('plus'); f.onclick = () => eventForm(); document.body.appendChild(f); }
  if (view==='impostazioni') wireAccount();
  syncIcon();
  if (render.last === location.hash) window.scrollTo(0, y); else window.scrollTo(0,0);
  render.last = location.hash;
}
window.addEventListener('hashchange', render);
$('#btnSettings').onclick = () => location.hash = '#impostazioni';
$('#btnSync').onclick = () => location.hash = '#impostazioni';
try { if (!localStorage.getItem(META_KEY)) { stamp(); persist(); } } catch(e) { console.error(e); window.__errs && __errs.push('stamp: '+e.message); }
render();
window.__booted = true;
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js');
