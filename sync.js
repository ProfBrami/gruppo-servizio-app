// Sincronizzazione tra dispositivi.
// - Accesso con Google (o email e password) tramite Firebase.
// - I dati vengono cifrati QUI, sul dispositivo, con una "frase segreta" (AES-GCM 256,
//   chiave derivata con PBKDF2). Sul server arriva solo testo cifrato.
// - Ogni elemento ha la data dell'ultima modifica: in caso di modifiche su più dispositivi vince la più recente.
import * as F from './vendor/firebase.js';

const SK = 'gruppoServizio.v1.sync';
const st = { user:null, uid:null, status:'off', last:null, phase:'out', remoteSalt:null, busy:false, timer:null, unsub:null };
const local = () => { try { return JSON.parse(localStorage.getItem(SK)) || {}; } catch(e) { return {}; } };
const setLocal = o => localStorage.setItem(SK, JSON.stringify(o));
const notify = () => window.App && App.syncChanged && App.syncChanged();
const setStatus = s => { st.status = s; notify(); };

/* ---------- cifratura ---------- */
const enc = new TextEncoder(), dec = new TextDecoder();
function b64(buf){ const a = new Uint8Array(buf); let s = ''; for (let i = 0; i < a.length; i += 0x8000) s += String.fromCharCode.apply(null, a.subarray(i, i + 0x8000)); return btoa(s); }
function unb64(s){ const b = atob(s); const a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
async function derive(phrase, saltB64){
  const base = await crypto.subtle.importKey('raw', enc.encode(phrase.normalize('NFC')), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2', salt:unb64(saltB64), iterations:310000, hash:'SHA-256'}, base, {name:'AES-GCM', length:256}, true, ['encrypt','decrypt']);
}
const exportKey = async k => b64(await crypto.subtle.exportKey('raw', k));
const importKey = s => crypto.subtle.importKey('raw', unb64(s), 'AES-GCM', false, ['encrypt','decrypt']);
const gz = window.CompressionStream ? 1 : 0;
async function pipe(bytes, T){ return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new T('gzip'))).arrayBuffer()); }
async function seal(obj, key){
  let data = enc.encode(JSON.stringify(obj)); if (gz) data = await pipe(data, CompressionStream);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({name:'AES-GCM', iv}, key, data);
  return {iv:b64(iv), data:b64(ct), z:gz};
}
async function open(d, key){
  let pt = new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM', iv:unb64(d.iv)}, key, unb64(d.data)));
  if (d.z) pt = await pipe(pt, DecompressionStream);
  return JSON.parse(dec.decode(pt));
}
const newSalt = () => b64(crypto.getRandomValues(new Uint8Array(16)));

/* ---------- Firebase ---------- */
const cfg = window.FIREBASE_CONFIG;
let auth, db;
const ref = () => F.doc(db, 'utenti', st.uid);

async function push(){
  const L = local(); if (!st.uid || !L.key || L.uid !== st.uid) return;
  if (!navigator.onLine) { setStatus('offline'); return; }
  st.busy = true; setStatus('busy');
  try {
    const key = await importKey(L.key);
    const box = await seal(App.payload(), key);
    await F.setDoc(ref(), {v:1, salt:L.salt, iv:box.iv, data:box.data, z:box.z, at:F.serverTimestamp()});
    st.last = Date.now(); setStatus('ok');
  } catch(e) { console.warn('sync push', e); setStatus(navigator.onLine ? 'error' : 'offline'); setTimeout(() => schedule(0), 15000); }
  finally { st.busy = false; }
}
function schedule(ms){ clearTimeout(st.timer); st.timer = setTimeout(push, ms ?? 1500); }

async function onRemote(snap){
  if (snap.metadata.hasPendingWrites) return;
  const L = local();
  if (!snap.exists()) { if (L.key) schedule(0); return; }
  const d = snap.data();
  if (d.salt !== L.salt) { st.remoteSalt = d.salt; st.phase = 'locked'; setStatus('locked'); return; }
  try {
    const p = await open(d, await importKey(L.key));
    const needPush = App.merge(p);
    st.last = Date.now(); setStatus('ok');
    if (needPush) schedule(300);
  } catch(e) { console.warn('sync open', e); st.remoteSalt = d.salt; st.phase = 'locked'; setStatus('locked'); }
}
function subscribe(){
  if (st.unsub) st.unsub();
  st.phase = 'ready'; setStatus('busy');
  st.unsub = F.onSnapshot(ref(), snap => onRemote(snap), err => { console.warn(err); setStatus('error'); });
}
async function afterLogin(user){
  st.user = user.email || user.displayName || 'Account'; st.uid = user.uid;
  const L = local();
  if (L.uid === user.uid && L.key) { subscribe(); return; }
  // nuovo dispositivo: c'è già qualcosa online?
  setStatus('busy');
  try { const snap = await F.getDoc(ref()); st.remoteSalt = snap.exists() ? snap.data().salt : null; }
  catch(e) { console.warn(e); st.remoteSalt = null; }
  st.phase = st.remoteSalt ? 'unlock' : 'create'; setStatus('locked');
}

window.Sync = {
  available: !!(cfg && cfg.apiKey), loading: false,
  state(){ return {user:st.user, status:st.status, last:st.last, phase:st.phase, locked: st.user && st.phase!=='ready'}; },
  changed(){ if (st.uid && st.phase==='ready') schedule(); },
  async google(){
    const p = new F.GoogleAuthProvider(); p.setCustomParameters({prompt:'select_account'});
    try { await F.signInWithPopup(auth, p); }
    catch(e) { if (['auth/popup-blocked','auth/operation-not-supported-in-this-environment','auth/cancelled-popup-request'].includes(e.code)) await F.signInWithRedirect(auth, p); else throw e; }
  },
  async login(email, pw){ await F.signInWithEmailAndPassword(auth, email, pw); },
  async register(email, pw){ await F.createUserWithEmailAndPassword(auth, email, pw); },
  resetPassword(email){ return F.sendPasswordResetEmail(auth, email); },
  // prima volta: crea la frase segreta e carica i dati di questo dispositivo
  async createPhrase(phrase){
    const salt = newSalt(); const key = await derive(phrase, salt);
    setLocal({uid:st.uid, salt, key: await exportKey(key)}); st.remoteSalt = salt;
    subscribe(); await push();
  },
  // nuovo dispositivo o frase cambiata altrove: sblocca i dati online
  async unlock(phrase){
    const snap = await F.getDoc(ref()); if (!snap.exists()) return this.createPhrase(phrase);
    const d = snap.data(); const key = await derive(phrase, d.salt);
    try { await open(d, key); } catch(e) { const err = new Error('Frase segreta non corretta'); err.code = 'sync/wrong-phrase'; throw err; }
    setLocal({uid:st.uid, salt:d.salt, key: await exportKey(key)});
    subscribe();
  },
  // frase dimenticata o cambio frase: i dati online vengono sostituiti/ricifrati con quelli di questo dispositivo
  async overwrite(phrase){ return this.createPhrase(phrase); },
  async changePhrase(phrase){ return this.createPhrase(phrase); },
  pushNow(){ return push(); },
  async logout(){ if (st.unsub) st.unsub(); st.unsub = null; clearTimeout(st.timer); localStorage.removeItem(SK); await F.signOut(auth); }
};

if (window.Sync.available) {
  const app = F.initializeApp(cfg);
  auth = F.getAuth(app); db = F.getFirestore(app);
  F.getRedirectResult(auth).catch(e => console.warn('redirect', e));
  F.onAuthStateChanged(auth, user => {
    if (user) afterLogin(user);
    else { st.user = st.uid = null; st.phase = 'out'; if (st.unsub) st.unsub(); st.unsub = null; setStatus('off'); }
  });
  addEventListener('online', () => { if (st.phase==='ready') schedule(0); });
  addEventListener('offline', () => { if (st.phase==='ready') setStatus('offline'); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState==='hidden' && st.phase==='ready' && st.timer) push(); });
}
notify();
