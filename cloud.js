import {initializeApp} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import {getAuth,GoogleAuthProvider,signInWithPopup,onAuthStateChanged,signOut} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import {initializeFirestore,persistentLocalCache,persistentMultipleTabManager,collection,doc,setDoc,onSnapshot,getDocsFromServer,writeBatch,runTransaction} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';
const app=initializeApp({apiKey:'AIzaSyC_VGuMRKdmY2VRgT8e-OJWMHcuN4xtVUw',authDomain:'mf-training-c406d.firebaseapp.com',projectId:'mf-training-c406d',storageBucket:'mf-training-c406d.firebasestorage.app',messagingSenderId:'471996808155',appId:'1:471996808155:web:fa96dc9208146b765805fe'});
const auth=getAuth(app), store=initializeFirestore(app,{localCache:persistentLocalCache({tabManager:persistentMultipleTabManager()})});
const status=document.getElementById('sync'), login=document.getElementById('login'), logout=document.getElementById('logout'), view=document.getElementById('view');
let unsub,uid,baseline={},pending=0, authorized=false, unlocked=false, generation=0;
const usageDocs20=new Map();let usageReady20=false;
window.cloudUsage20=()=>({bytes:[...usageDocs20.values()].reduce((a,b)=>a+b,0),ready:usageReady20,count:usageDocs20.size});
const gate=document.getElementById('gate'), privateApp=document.getElementById('privateApp'), gateStatus=document.getElementById('gateStatus'), form=document.getElementById('pinForm'), pin=document.getElementById('pin'), confirmPin=document.getElementById('pinConfirm'), confirmBox=document.getElementById('confirmBox'), submit=document.getElementById('pinSubmit'), gateLogout=document.getElementById('gateLogout');
window.freeSlot25=()=>uid&&authorized&&unlocked?'mf-free-v25:'+uid+':'+(testMode?'test':'normal'):'';
const pinKey=()=> 'mftraining-pin-v1:'+uid;
const hex=b=>Array.from(new Uint8Array(b),v=>v.toString(16).padStart(2,'0')).join('');
async function derive(value,salt){const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(value),'PBKDF2',false,['deriveBits']);return hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:Uint8Array.from(salt.match(/../g),v=>parseInt(v,16)),iterations:600000,hash:'SHA-256'},key,256));}
let resetting=false;
let changing=false,lastActivity=Date.now();
const retryKey=()=>pinKey()+':retry';
function record(){return JSON.parse(localStorage.getItem(pinKey())||'null')}
const slot27='mf-return-v27', delay27=600000;
function forget27(){try{sessionStorage.removeItem(slot27)}catch{}}
function active27(data){
 const now=Date.now(),ended=new Set(),list=[];
 for(const [key,e] of Object.entries(data)){
  const group=key.split('|',2).join('|');
  if(e.sessionEnd||e.finalizedAt)ended.add(group);
  if(Number.isFinite(e.sessionStart)&&now>=e.sessionStart&&now-e.sessionStart<14400000)list.push({group,start:e.sessionStart});
 }
 const a=list.filter(x=>!ended.has(x.group)).sort((a,b)=>b.start-a.start)[0];
 return a?a.group+'|'+a.start:''
}
function identity27(data,simulation){
 const workout=active27(data);if(workout)return 'session:'+workout;
 const d=JSON.parse(localStorage.getItem('mf-free-v25:'+uid+':'+(simulation?'test':'normal'))||'null');
 if(!d?.id||!Object.hasOwn(types24,d.k))return '';
 const running=['push','pull'].includes(d.k)?['set','rest'].includes(d.stage):
 ['plank','wall'].includes(d.k)?['ready','hold','rest'].includes(d.run?.phase):
 d.k==='walk'&&Number(d.fields?.minutes)>0;
 return running?'activity:'+d.k+':'+d.id:''
}
let hiddenAt27=0;
function remember27(){
 if(!unlocked||!authorized||!uid||changing)return;
 forget27();
 try{
  if(!hiddenAt27)hiddenAt27=Date.now();
  const id=identity27(db,testMode),r=record();
  if(id&&r?.length===8&&r.salt)sessionStorage.setItem(slot27,JSON.stringify({id,owner:uid,at:hiddenAt27,salt:r.salt,simulation:!!testMode}));
 }catch{}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)remember27();else if(unlocked){hiddenAt27=0;forget27()}});
window.addEventListener('pagehide',remember27);
function take27(){
 try{
  const raw=sessionStorage.getItem(slot27);forget27();
  if(window.opener||!(document.wasDiscarded||performance.getEntriesByType('navigation')[0]?.type==='reload'))return null;
  return JSON.parse(raw)
 }catch{return null}
}
let candidate27=take27();
function unlock27(){
 hiddenAt27=0;changing=false;unlocked=true;lastActivity=Date.now();pin.value=confirmPin.value='';gate.hidden=true;privateApp.hidden=false;privateApp.inert=false;view.inert=false;openDefaultSession();if(read25()&&!mainWorkoutActive21())enter25();window.cloudFlushPlank21?.().catch(()=>{});
}
async function authorize27(){
 const t=candidate27,g=generation;candidate27=null;
 const valid=()=>t&&authorized&&uid===t.owner&&g===generation&&!unlocked&&!changing&&Number.isFinite(t.at)&&Date.now()>=t.at&&Date.now()-t.at<delay27&&t.salt&&record()?.salt===t.salt&&record()?.length===8&&!localStorage.getItem(retryKey());
 try{
  if(valid()){
   const sim=t.simulation===true?((await testIO(uid))||{db:{}}):null;
   const data=t.simulation?sim?.db:db;
   if(valid()&&data&&t.id&&identity27(data,t.simulation)===t.id){
    if(sim){
     real10={db,bodyDb,photoDb,customExercises20,plankHistory21};
     db=sim.db;bodyDb=sim.bodyDb||{};photoDb=sim.photoDb||{};customExercises20=Object.assign(Object.create(null),sim.customExercises20||{});plankHistory21=Object.assign(Object.create(null),sim.plankHistory21||{});testMode=true;photoYear='all';photoDate=photoLatest()
    }
    unlock27();return
   }
  }
 }catch{}
 if(g===generation)lock()
}
window.addEventListener('storage',e=>{if(uid&&(e.key===null||e.key===pinKey()))lock()});

function lock(change=false,boot=false){if(!boot){candidate27=null;forget27()}if(unlocked)checkpoint25();clearPlank21();clearCatalogEditor20();$('weekPicker20')?.close();generation++;changing=change===true;unlocked=false;privateApp.hidden=true;privateApp.inert=true;view.inert=true;gate.hidden=false;pin.value=confirmPin.value='';if(authorized){try{const r=record();const migrate=!!r&&r.length!==8;const setup=!r||changing||migrate;confirmBox.hidden=!setup;confirmPin.required=setup;pin.maxLength=r&&(changing||migrate)?(r.length||6):8;pin.pattern='[0-9]{'+pin.maxLength+'}';document.querySelector('label[for="pin"]').textContent=r&&(changing||migrate)?'PIN actuel ('+pin.maxLength+' chiffres)':'Code PIN à 8 chiffres';document.querySelector('label[for="pinConfirm"]').textContent=r?'Nouveau PIN à 8 chiffres':'Confirmer le code PIN';submit.textContent=setup?'Enregistrer le PIN':'Déverrouiller';gateStatus.textContent=migrate?'Mise à jour : saisis ton ancien PIN à 6 chiffres puis ton nouveau PIN à 8 chiffres.':changing?'Saisis ton PIN actuel puis ton nouveau PIN.':r?'Saisis ton code PIN.':'Choisis un code PIN à 8 chiffres pour cet appareil.';form.hidden=false;pin.focus()}catch(e){gateStatus.textContent='Stockage local indisponible.'}}else form.hidden=true;}
form.onsubmit=async e=>{e.preventDefault();if(!authorized||!uid)return;const g=generation,k=pinKey(),value=pin.value,next=confirmPin.value;submit.disabled=true;try{let attempt=JSON.parse(localStorage.getItem(retryKey())||'{}');if(Date.now()<(attempt.until||0))throw Error('Patiente avant de réessayer.');let r=record();if(r){if(!new RegExp('^[0-9]{'+(r.length||6)+'}$').test(value))throw Error('PIN actuel invalide.');const hash=await derive(value,r.salt);if(g!==generation||!authorized)return;if(hash!==r.hash){let failures=(attempt.failures||0)+1;localStorage.setItem(retryKey(),JSON.stringify(failures>=5?{failures:0,until:Date.now()+30000}:{failures}));throw Error(failures>=5?'Trop de tentatives. Réessaie dans 30 secondes.':'Code PIN incorrect.')}}if(!r||changing||r.length!==8){const newPin=r?next:value;if(!/^[0-9]{8}$/.test(newPin))throw Error('Le nouveau PIN doit contenir exactement 8 chiffres.');if(!r&&value!==next)throw Error('Les codes PIN ne correspondent pas.');const salt=hex(crypto.getRandomValues(new Uint8Array(16)));const hash=await derive(newPin,salt);if(g!==generation||!authorized)return;localStorage.setItem(k,JSON.stringify({salt,hash,length:8}));}if(g!==generation||!authorized)return;localStorage.removeItem(retryKey());forget27();unlock27();}catch(e){gateStatus.textContent=e.message;pin.value='';pin.focus()}finally{submit.disabled=false}};
document.getElementById('lockApp').onclick=()=>lock();
document.getElementById('changePin').onclick=()=>lock(true);
for(const event of ['pointerdown','keydown','touchstart','input','scroll'])document.addEventListener(event,()=>{if(unlocked)lastActivity=Date.now()},{passive:true,capture:true});
function sessionActive(){if(restId24||freeBusy24||plankIsActive21()||plankSaveBusy21||document.getElementById('timerbox').classList.contains('active'))return true;return !!active27(db)}
setInterval(()=>{if(!unlocked)return;if(sessionActive()||((draft25?.stage==="set"||draft25?.stage==="rest")&&$("freeDlg24").open)){lastActivity=Date.now();return}if(Date.now()-lastActivity>=600000)lock()},1000);
gateLogout.onclick=()=>logout.click();
login.onclick=async()=>{try{await signInWithPopup(auth,new GoogleAuthProvider())}catch(e){gateStatus.textContent='Connexion impossible : '+e.code}};
logout.onclick=async()=>{if(pending||resetting||catalogBusy20||plankSaveBusy21||plankIsActive21()){gateStatus.textContent=status.textContent='Attends la synchronisation avant de te déconnecter.';return}if(testMode){try{await persistTest()}catch(e){alert(e.message);return}}lock();await signOut(auth)};
let first27=true;onAuthStateChanged(auth,u=>{const boot=first27&&u&&candidate27?.owner===u.uid;first27=false;generation++;testMode=false;real10=null;authorized=false;lock(false,boot);unsub?.();uid=null;usageDocs20.clear();usageReady20=false;customExercises20=Object.create(null);plankHistory21=Object.create(null);applyTheme("#3b82f6");db={};bodyDb={};photoDb={};baseline={};view.inert=true;render();login.hidden=!!u;logout.hidden=!u;gateLogout.hidden=!u;if(!u){gateStatus.textContent=status.textContent='Connecte-toi avec Google';return}uid=u.uid;const subscriptionOwner20=uid;gateStatus.textContent=status.textContent='Vérification de l’accès Firebase…';unsub=onSnapshot(collection(store,'users',uid,'exercises'),{includeMetadataChanges:true},snap=>{if(uid!==subscriptionOwner20)return;const liveCustom=testMode?real10.customExercises20:customExercises20,livePlanks=testMode?real10.plankHistory21:plankHistory21;const liveDb=testMode?real10.db:db,liveBody=testMode?real10.bodyDb:bodyDb,livePhoto=testMode?real10.photoDb:photoDb;for(const change of snap.docChanges()){const k=decodeURIComponent(change.doc.id);if(change.type==='removed')usageDocs20.delete(k);else usageDocs20.set(k,catalogBytes20(k,change.doc.data()));if(k.startsWith('plank:')){const id=k.slice(6),v=change.doc.data();if(change.type==='removed')delete livePlanks[id];else if(validPlankRecord21(v)&&v.id===id)livePlanks[id]=v;continue}if(k.startsWith('custom:')){const name=k.slice(7),v=change.doc.data();if(change.type==='removed')delete liveCustom[name];else if(validCustom20(v)&&nameKey20(v.name)===name)liveCustom[name]=v;continue}if(k==='settings:theme'){applyTheme(change.type==='removed'?'#3b82f6':change.doc.data().color);continue}if(k.startsWith('photo:')){const key=k.slice(6);if(change.type==='removed')delete livePhoto[key];else livePhoto[key]=change.doc.data();continue}if(k.startsWith('body:')){const w=k.slice(5);if(change.type==='removed')delete liveBody[w];else liveBody[w]=change.doc.data();continue}if(change.type==='removed'){delete liveDb[k];delete baseline[k]}else{const v=change.doc.data();liveDb[k]=v;baseline[k]=JSON.stringify(v)}}if(!snap.metadata.fromCache){usageReady20=true;if(!authorized){authorized=true;authorize27()}}view.inert=!unlocked;status.textContent=snap.metadata.hasPendingWrites||pending?'Enregistrement en attente…':snap.metadata.fromCache?'Hors ligne · données locales':'Synchronisé avec Firebase';if(!testMode&&!view.contains(document.activeElement))render();if(!testMode&&$('plankDialog21')?.open&&!plankIsActive21())plankHistoryPanel21()},e=>{if(uid!==subscriptionOwner20)return;usageReady20=false;authorized=false;lock();view.inert=true;gateStatus.textContent=status.textContent='Accès impossible : '+e.code})});
window.cloudSave=()=>{if(testMode){persistTest().catch(e=>{status.textContent='Erreur sauvegarde test : '+e.message});return;}if(!uid||!unlocked||resetting)return;for(const [k,v] of Object.entries(db)){if(!v.sets.some(s=>s.w!==''||s.r!==''||s.ok)&&!v.preparedAt&&!v.replacementAt&&!v.sessionStart&&!v.resetAt&&!v.timerResetAt&&!v.sessionEnd&&!v.note&&v.feel==='normal'&&!baseline[k])continue;const serialized=JSON.stringify(v);if(baseline[k]===serialized)continue;if(v.finalizedAt|| (baseline[k]&&JSON.parse(baseline[k]).finalizedAt))continue;baseline[k]=serialized;pending++;status.textContent='Enregistrement en attente…';setDoc(doc(store,'users',uid,'exercises',encodeURIComponent(k)),JSON.parse(serialized)).then(()=>{pending--;if(!pending)status.textContent='Synchronisé avec Firebase'}).catch(e=>{pending--;delete baseline[k];status.textContent='Erreur de sauvegarde : '+e.code})}};
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js?v=1100d', {updateViaCache:'none'}).catch(()=>{});

window.cloudSaveBody=async w=>{if(testMode)return;if(!bodyAllowed(w))return;if(!uid||!unlocked||resetting)return;pending++;status.textContent='Enregistrement du bilan…';try{await setDoc(doc(store,'users',uid,'exercises',encodeURIComponent('body:'+w)),bodyDb[w]);pending--;if(!pending)status.textContent='Synchronisé avec Firebase'}catch(e){pending--;status.textContent='Erreur de sauvegarde du bilan : '+e.code}};

window.resetTraining=async()=>{if(testMode)throw Error("Réinitialisation Firebase interdite en mode test");
 if(!uid||!authorized||!unlocked||resetting){alert("Réinitialisation indisponible : vérifie la connexion Google, le PIN et la synchronisation.");return;}
 if(pending||!navigator.onLine){alert('Connecte-toi à Internet et attends la fin de la synchronisation.');return;}
 if(sessionActive()){alert('Termine la séance active avant de réinitialiser.');return;}
 if(!confirm('Supprimer définitivement toutes les données sportives sur Firebase et les appareils synchronisés ? Ferme MF Training sur tes autres appareils et vérifie que leurs données sont synchronisées.'))return;
 if(confirm('Exporter une sauvegarde JSON avant la suppression ?'))exportAll();
 if(prompt('Pour confirmer la suppression, saisis RESET')!=='RESET')return;
 const value=prompt('Saisis ton PIN à 8 chiffres pour autoriser la suppression.');if(value===null)return;
 const owner=uid,g=generation;resetting=true;
 try{
  const r=record(),attempt=JSON.parse(localStorage.getItem(retryKey())||'{}');
  if(Date.now()<(attempt.until||0))throw Error('Patiente 30 secondes avant de réessayer.');
  if(!r||!/^\d{8}$/.test(value)||await derive(value,r.salt)!==r.hash){const failures=(attempt.failures||0)+1;localStorage.setItem(retryKey(),JSON.stringify(failures>=5?{failures:0,until:Date.now()+30000}:{failures}));throw Error('PIN incorrect.');}
  if(uid!==owner||generation!==g||!unlocked||pending)throw Error('Session modifiée : recommence.');
  localStorage.removeItem(retryKey());
  privateApp.inert=true;status.textContent='Réinitialisation en cours…';
  const ref=collection(store,'users',owner,'exercises');
  const snap=await getDocsFromServer(ref);
  const trainingDocs=snap.docs.filter(d=>decodeURIComponent(d.id)!=='settings:theme'&&!decodeURIComponent(d.id).startsWith('photo:')&&!decodeURIComponent(d.id).startsWith('custom:'));
  for(let i=0;i<trainingDocs.length;i+=400){if(uid!==owner)throw Error('Compte modifié.');const batch=writeBatch(store);for(const d of trainingDocs.slice(i,i+400))batch.delete(d.ref);await batch.commit();}
  const remaining=await getDocsFromServer(ref);if(remaining.docs.some(d=>decodeURIComponent(d.id)!=='settings:theme'&&!decodeURIComponent(d.id).startsWith('photo:')&&!decodeURIComponent(d.id).startsWith('custom:')))throw Error('Des données subsistent : ferme les autres appareils et relance la réinitialisation.');
  db={};bodyDb={};plankHistory21=Object.create(null);localStorage.removeItem(plankOutboxKey21(owner));discard25();clearPlank21();baseline={};localStorage.removeItem('mftraining1');localStorage.removeItem('mftraining2');
  for(const k of Object.keys(prefs))if(k.includes('|'))delete prefs[k];localStorage.setItem('mf6prefs',JSON.stringify(prefs));
  render();status.textContent='Données réinitialisées et synchronisées';alert('Réinitialisation terminée. Recharge MF Training sur tes autres appareils.');
 }catch(e){alert('Réinitialisation non confirmée (une suppression partielle est possible). '+e.message);}
 finally{resetting=false;privateApp.inert=!unlocked;}
};

window.cloudFinalize=async(keys,finalizedPlan)=>{if(testMode){for(const k of keys){db[k].finalizedAt=Date.now();db[k].finalizedPlanJson=JSON.stringify(finalizedPlan)}await persistTest();return}
 if(!uid||!authorized||!unlocked||resetting||!navigator.onLine)throw Error('Connexion Firebase requise.');
 if(pending)throw Error('Attends la fin de la synchronisation puis réessaie.');
 if(![3,4,5].includes(keys.length)||new Set(keys).size!==keys.length||keys.length!==finalizedPlan.length||keys.some((k,i)=>k.split('|')[2]!==exerciseKey(finalizedPlan[i])))throw Error('Vérifie les exercices de la séance.');
 const owner=uid,stamp=Date.now(),refs=keys.map(k=>doc(store,'users',owner,'exercises',encodeURIComponent(k)));
 const values=await runTransaction(store,async tx=>{const snaps=await Promise.all(refs.map(ref=>tx.get(ref)));const vals=snaps.map(s=>s.data());if(vals.some((v,i)=>!v||v.finalizedAt||v.sets.length!==(finalizedPlan[i][4]||5)||!v.sets.every(s=>s.ok&&s.w!==''&&Number.isFinite(+s.w)&&+s.w>=0&&Number.isInteger(+s.r)&&+s.r>0)))throw Error('Séance déjà verrouillée ou séries non synchronisées.');if(uid!==owner)throw Error('Compte modifié.');return vals.map((v,i)=>{const next={...v,...(i===0?{sessionEnd:Number.isFinite(v.sessionEnd)?v.sessionEnd:Math.max(...vals.flatMap(x=>x.sets.map(s=>s.completedAt).filter(Number.isFinite)),0)||stamp}:{}),finalizedAt:stamp,finalizedPlanJson:JSON.stringify(finalizedPlan)};tx.set(refs[i],next);return next;});});
 if(uid!==owner)throw Error('Compte modifié.');keys.forEach((k,i)=>{db[k]=values[i];baseline[k]=JSON.stringify(values[i]);});status.textContent='Séance validée et synchronisée';
};

window.cloudFinalizeBody=async(w,v)=>{if(testMode){if(testSwitching||testBodyPending||!bodyAllowed(w)||bodyDb[w]?.validated)throw Error("Bilan interdit");testBodyPending=true;const old=bodyDb[w];bodyDb[w]=v;try{await persistTest();status.textContent="Mensurations test enregistrées localement";}catch(e){if(old)bodyDb[w]=old;else delete bodyDb[w];throw e}finally{testBodyPending=false}return}if(!bodyAllowed(w))throw Error("Date de bilan non autorisée.");if(!uid||!authorized||!unlocked||resetting||!navigator.onLine)throw Error('Connexion Firebase requise.');const owner=uid,ref=doc(store,'users',owner,'exercises',encodeURIComponent('body:'+w));await runTransaction(store,async tx=>{const snap=await tx.get(ref);if(snap.data()?.validated)throw Error('Mensurations déjà validées.');if(uid!==owner)throw Error('Compte modifié.');tx.set(ref,v)});if(uid===owner)bodyDb[w]=v;status.textContent='Mensurations validées et synchronisées';};

window.cloudSaveTheme=async color=>{if(testMode)return;if(!uid||!authorized||!unlocked||resetting||!validTheme(color))return;const owner=uid;pending++;const report=t=>{const el=document.getElementById('themeStatus');if(el)el.textContent=t;};report('Synchronisation de la couleur…');try{await setDoc(doc(store,'users',owner,'exercises',encodeURIComponent('settings:theme')),{color});if(uid===owner)report('Couleur synchronisée avec Firebase.');}catch(e){if(uid===owner)report('Couleur non synchronisée : '+e.code);}finally{pending--;}};

function photoRef(owner,d,p){return doc(store,'users',owner,'exercises',encodeURIComponent('photo:'+d+':'+p))}
function photoAccess(d){if(!uid||!authorized||!unlocked||resetting||!navigator.onLine)throw Error('Connexion Firebase et PIN requis.');if(!/^\d{4}-\d{2}-\d{2}$/.test(d))throw Error('Date incorrecte');return uid}
window.cloudPhotoSave=async(d,p,image)=>{if(testMode){if(!bilanAllowed(d))throw Error("Date interdite");photoDb[d+":"+p]={image,date:d,pose:p};await persistTest();return}if(!bilanAllowed(d)&&!photoImg(d,p))throw Error("Date de bilan non autorisée.");const owner=photoAccess(d);if(!poses.includes(p)||image.length>650000)throw Error('Photo incorrecte');pending++;try{const value={image,date:d,pose:p,savedAt:Date.now()};await runTransaction(store,async tx=>{const lock=await tx.get(photoRef(owner,d,'valid'));tx.set(photoRef(owner,d,p),value)});if(uid===owner)photoDb[d+':'+p]=value;}finally{pending--}};
window.cloudPhotoValidate=async d=>{if(testMode){if(!bilanAllowed(d)||!poses.every(p=>photoImg(d,p)))throw Error("Trois photos requises");photoDb[d+":valid"]={validated:true,date:d};await persistTest();return}if(!bilanAllowed(d))throw Error("Date de bilan non autorisée.");const owner=photoAccess(d);pending++;try{const value={validated:true,date:d,savedAt:Date.now()};await runTransaction(store,async tx=>{const refs=[...poses,'valid'].map(p=>photoRef(owner,d,p));const snaps=await Promise.all(refs.map(r=>tx.get(r)));if(snaps[3].data()?.validated)throw Error('Déjà validé');if(!snaps.slice(0,3).every(s=>s.data()?.image))throw Error('Trois photos enregistrées requises');tx.set(refs[3],value)});if(uid===owner)photoDb[d+':valid']=value;}finally{pending--}};

window.cloudPhotoRemove=async(d,p)=>{if(testMode){delete photoDb[d+":"+p];delete photoDb[d+":valid"];await persistTest();return}if(!bilanAllowed(d))throw Error("Date de bilan non autorisée.");const owner=photoAccess(d);if(!poses.includes(p))throw Error('Position incorrecte');pending++;try{await runTransaction(store,async tx=>{const lock=photoRef(owner,d,'valid');await tx.get(lock);tx.delete(photoRef(owner,d,p));tx.delete(lock)});if(uid===owner){delete photoDb[d+':'+p];delete photoDb[d+':valid'];}}finally{pending--}};

let real10=null;
let testQueue=Promise.resolve(), testSwitching=false, testBodyPending=false;
function testStore(){return new Promise((resolve,reject)=>{const r=indexedDB.open('mf-training-test-v1',1);r.onupgradeneeded=()=>r.result.createObjectStore('simulations');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
async function testIO(owner,value,remove=false){const store=await testStore();try{return await new Promise((resolve,reject)=>{const tx=store.transaction('simulations',value===undefined&&!remove?'readonly':'readwrite'),os=tx.objectStore('simulations');const r=remove?os.delete(owner):value===undefined?os.get(owner):os.put(value,owner);tx.oncomplete=()=>resolve(r.result);tx.onerror=tx.onabort=()=>reject(tx.error||Error('Stockage test indisponible'))})}finally{store.close()}}
function persistTest(){if(!testMode||!uid)return Promise.resolve();const owner=uid,data=JSON.parse(JSON.stringify({db,bodyDb,photoDb,customExercises20,plankHistory21}));const task=testQueue.catch(()=>{}).then(()=>testIO(owner,data));testQueue=task;return task}
window.resetTestData=async()=>{if(!testMode||!uid||testSwitching||testBodyPending||photoBusy||catalogBusy20||plankIsActive21()||plankSaveBusy21||activeRest||finalizing||!confirm('Effacer uniquement les simulations de cet appareil ?'))return;testSwitching=true;try{await testQueue.catch(()=>{});await testIO(uid,undefined,true);discard25();db={};bodyDb={};photoDb={};customExercises20=Object.create(null);plankHistory21=Object.create(null);clearPlank21();clearCatalogEditor20();photoDate='';render()}catch(e){alert(e.message)}finally{testSwitching=false}};
window.switchTest10=async on=>{if(testSwitching||testBodyPending||pending||resetting||!unlocked||photoBusy||catalogBusy20||plankIsActive21()||plankSaveBusy21||finalizing){alert('Attends la synchronisation.');return}const owner=uid,g=generation;testSwitching=true;try{if(on&&!testMode){await testQueue.catch(()=>{});const data=await testIO(owner);if(uid!==owner||generation!==g)return;real10={db,bodyDb,photoDb,customExercises20,plankHistory21};({db,bodyDb,photoDb}=data||{db:{},bodyDb:{},photoDb:{}});customExercises20=Object.assign(Object.create(null),data?.customExercises20||{});plankHistory21=Object.assign(Object.create(null),data?.plankHistory21||{});clearPlank21();clearCatalogEditor20();testMode=true;photoYear='all';photoDate=photoLatest()}else if(!on&&testMode){await persistTest();if(uid!==owner||generation!==g)return;({db,bodyDb,photoDb,customExercises20,plankHistory21}=real10);clearPlank21();clearCatalogEditor20();real10=null;testMode=false;photoDate=photoLatest();photoYear='all'}}catch(e){alert('Stockage test : '+e.message)}finally{testSwitching=false}render();if(!testMode)window.cloudFlushPlank21?.().catch(()=>{})};

window.cloudConfirmPreparation=async(k,e)=>{if(testMode){await persistTest();return;}if(!uid||!unlocked||resetting)throw Error("Connexion Firebase requise");const serialized=JSON.stringify(e);await setDoc(doc(store,"users",uid,"exercises",encodeURIComponent(k)),JSON.parse(serialized));baseline[k]=serialized;};

// V10.20 : mêmes règles Firebase que les documents de séance (collection privée existante).
// Le tableau sets vide protège les anciens lecteurs; n'effectuer aucune réinitialisation depuis une ancienne version.
window.cloudCustomSave20=async(k,c,expected)=>{
 if(!validCustom20(c)||nameKey20(c.name)!==k||c.revision!==expected+1)throw Error('Exercice invalide.');
 if(!uid||!authorized||!unlocked||resetting||testSwitching)throw Error('Connexion Google et PIN requis.');
 const owner=uid,g=generation;
 if(testMode){
  const old=customExercises20[k];if((old?.revision||0)!==expected)throw Error('Exercice modifié ailleurs.');
  customExercises20[k]=c;try{await persistTest()}catch(e){if(old)customExercises20[k]=old;else delete customExercises20[k];throw e}return;
 }
 if(!navigator.onLine||!usageReady20)throw Error('Synchronisation Firebase requise.');
 const ref=doc(store,'users',owner,'exercises',encodeURIComponent('custom:'+k));pending++;status.textContent='Enregistrement de l’exercice…';
 try{
  // Document borné à deux JPEG compressés, nettement sous la limite Firestore d'un Mio.
  const value={...c,sets:[],feel:'normal',savedAt:Date.now()};
  await runTransaction(store,async tx=>{
   const snap=await tx.get(ref),old=snap.data();
   if(owner!==uid||g!==generation||!unlocked||testMode)throw Error('Compte ou mode modifié.');
   if((old?.revision||0)!==expected||(!expected&&snap.exists()))throw Error('Exercice déjà créé ou modifié sur un autre appareil. Rouvre sa fiche.');
   if(old&&(old.name!==c.name||old.muscle!==c.muscle||old.zone!==c.zone||old.movement!==c.movement||old.equipment!==c.equipment||old.unit!==c.unit))throw Error('Classification protégée.');
   tx.set(ref,value);
  });
  if(uid===owner&&g===generation&&!testMode){customExercises20[k]=value;usageDocs20.set('custom:'+k,catalogBytes20('custom:'+k,value));status.textContent='Exercice synchronisé avec Firebase';}
 }catch(e){status.textContent='Erreur de sauvegarde : '+(e.code||e.message);throw e}finally{pending--}
};

// V10.21 : historique du gainage indépendant, dans la collection privée existante.
// sets:[] évite que les anciennes versions ne rencontrent un document de forme inconnue.
// Brouillon de synchronisation limité au compte Google, conservé sur l'appareil hors ligne.
let plankFlushing21=false;
const plankOutboxKey21=owner=>'mf-training-plank-outbox-v1:'+owner;
function readPlankOutbox21(owner){
 try{const data=JSON.parse(localStorage.getItem(plankOutboxKey21(owner))||'{}');
  return Object.fromEntries(Object.entries(data).filter(([id,r])=>id===r?.id&&validPlankRecord21(r)));
 }catch{return {}}
}
function writePlankOutbox21(owner,records){if(Object.keys(records).length)localStorage.setItem(plankOutboxKey21(owner),JSON.stringify(records));else localStorage.removeItem(plankOutboxKey21(owner))}
window.cloudPlankPending21=()=>uid&&authorized&&unlocked&&!testMode?readPlankOutbox21(uid):{};
window.cloudPlankSave21=async r=>{
 if(!validPlankRecord21(r))throw Error('Activité invalide.');
 if(!uid||!authorized||!unlocked||resetting||testSwitching)throw Error('Connexion Google et PIN requis.');
 const owner=uid,g=generation;
 // Le format est fixe, aucun état de séance principale ou photo n'est modifié.
 const safe=safe24(r);
 if(testMode){
  if(plankHistory21[r.id])return 'saved';plankHistory21[r.id]=safe;
  try{await persistTest();return 'saved'}catch(e){if(uid===owner&&generation===g&&testMode)delete plankHistory21[r.id];throw e}
 }
 if(plankHistory21[r.id])return 'saved';
 const box=readPlankOutbox21(owner);box[safe.id]=safe;writePlankOutbox21(owner,box); // conservation durable avant le réseau
 window.cloudFlushPlank21().catch(()=>{});
 return 'queued';
};
window.cloudFlushPlank21=async()=>{
 if(plankFlushing21||!uid||!authorized||!unlocked||testMode||resetting||testSwitching||!navigator.onLine||!usageReady20)return;
 const owner=uid,g=generation,box=readPlankOutbox21(owner);if(!Object.keys(box).length)return;
 plankFlushing21=true;pending++;status.textContent='Synchronisation des activités…';let drain=false;
 try{
  for(const [id,r] of Object.entries(box)){
   if(uid!==owner||generation!==g||!unlocked||testMode)break;
   const k='plank:'+id,ref=doc(store,'users',owner,'exercises',encodeURIComponent(k));
   const saved=await runTransaction(store,async tx=>{
    const snap=await tx.get(ref);
    if(uid!==owner||generation!==g||!unlocked||testMode||resetting)throw Error('Compte ou mode modifié.');
    if(snap.exists()){const v=snap.data();if(!validPlankRecord21(v)||v.id!==id)throw Error('Résultat incompatible.');return v}
    const value={...r,sets:[],feel:'normal',savedAt:Date.now()};tx.set(ref,value);return value
   });
   if(uid!==owner||generation!==g||testMode)break;
   plankHistory21[id]=saved;usageDocs20.set(k,catalogBytes20(k,saved));const remaining=readPlankOutbox21(owner);delete remaining[id];writePlankOutbox21(owner,remaining);
  }
  if(uid===owner&&generation===g&&!testMode){
   const remaining=readPlankOutbox21(owner);drain=Object.keys(remaining).some(id=>!Object.hasOwn(box,id));status.textContent=Object.keys(remaining).length?'Activités en attente de synchronisation':'Activités synchronisées avec Firebase';
   if($('plankDialog21')?.open&&!plankIsActive21()){plankHistoryPanel21();if(plankRun21&&plankHistory21[plankRun21.id]&&!$('plankFinish21').hidden)$('plankSaveStatus21').textContent='Enregistré et synchronisé.'}
  }
 }catch(e){if(uid===owner&&generation===g){status.textContent='Activités locales · synchronisation en attente';if($('plankDialog21')?.open&&!plankIsActive21())plankHistoryPanel21()}}
 finally{plankFlushing21=false;pending--;if(drain&&uid===owner&&generation===g&&!testMode)queueMicrotask(()=>window.cloudFlushPlank21().catch(()=>{}))}
};
window.addEventListener('online',()=>window.cloudFlushPlank21().catch(()=>{}));
