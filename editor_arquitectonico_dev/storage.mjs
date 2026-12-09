import {uid,copy} from './core.mjs';
let changeListener=()=>{},cloudOwner=null;
export function setCloudOwner(owner){cloudOwner=owner||null;}
export function onChange(listener){changeListener=listener;return ()=>{if(changeListener===listener)changeListener=()=>{};};}
function changed(id){try{changeListener(id);}catch{}}
export async function openDB(){return new Promise((resolve,reject)=>{const r=indexedDB.open('vivienda-editor-dev-local',1);r.onupgradeneeded=()=>{const db=r.result;db.createObjectStore('projects',{keyPath:'id'});db.createObjectStore('snapshots',{keyPath:'key'});db.createObjectStore('meta');};r.onsuccess=()=>{r.result.onversionchange=()=>r.result.close();resolve(r.result)};r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('Otra pestaña bloquea la base local. Ciérrala y vuelve a intentar.'));});}
export const request=r=>new Promise((resolve,reject)=>{r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
export const done=tx=>new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error||Error('Transacción cancelada'));tx.onerror=()=>{};});
export async function list(db,trash=false){return (await request(db.transaction('projects').objectStore('projects').getAll())).filter(r=>!!r.deleted===trash&&(!cloudOwner||!r.cloudOwner||r.cloudOwner===cloudOwner));}
export async function get(db,id){return request(db.transaction('projects').objectStore('projects').get(id));}
export async function last(db){return request(db.transaction('meta').objectStore('meta').get('last'));}
export async function markLast(db,id){const tx=db.transaction('meta','readwrite'),p=done(tx);tx.objectStore('meta').put(id,'last');await p;}
export async function create(db,data){const record={id:uid(),revision:0,updated:Date.now(),data:copy(data),...(cloudOwner?{cloudOwner}:{})};const tx=db.transaction(['projects','meta'],'readwrite'),p=done(tx);tx.objectStore('projects').add(record);tx.objectStore('meta').put(record.id,'last');await p;changed(record.id);return record;}
export async function save(db,id,data,revision){
 const tx=db.transaction(['projects','snapshots'],'readwrite'),completion=done(tx),s=tx.objectStore('projects');let failure;
 const r=s.get(id);r.onsuccess=()=>{const old=r.result;if(!old||old.deleted||old.revision!==revision){failure=Error('Este proyecto cambió en otra pestaña. Exporta tu JSON o guarda una copia para conservar ambos.');tx.abort();return;}
 const snap=tx.objectStore('snapshots');snap.put({key:id+':'+revision,project:id,...copy(old)});const all=snap.getAll();all.onsuccess=()=>{const mine=all.result.filter(x=>x.project===id).sort((a,b)=>b.revision-a.revision);mine.slice(12).forEach(x=>snap.delete(x.key));};s.put({...old,id,data:copy(data),revision:revision+1,updated:Date.now()});};
 try{await completion}catch(e){throw failure||e}changed(id);return revision+1;
}
// A trash transition is a revision, never a physical deletion.
export async function remove(db,id,deleted=true,expectedRevision=null){
 if(typeof deleted!=='boolean')throw Error('Estado de papelera inválido.');
 const result=await cloudRecord(db,id,(old,s,snap)=>{
  if(!old||cloudOwner&&old.cloudOwner&&old.cloudOwner!==cloudOwner)throw Error('Proyecto no disponible.');
  if(expectedRevision!==null&&old.revision!==expectedRevision)throw Error('El proyecto cambió. Actualiza la lista antes de continuar.');
  if(!!old.deleted===deleted)return {record:old,changed:false};
  snap.put({key:id+':'+old.revision,project:id,...copy(old)});
  const all=snap.getAll();all.onsuccess=()=>all.result.filter(x=>x.project===id).sort((a,b)=>b.revision-a.revision).slice(12).forEach(x=>snap.delete(x.key));
  const next={...old,deleted,revision:old.revision+1,updated:Date.now()};
  s.put(next);return {record:next,changed:true};
 });
 if(result.changed)changed(id);return result.record;
}
export async function snapshots(db,id){return (await request(db.transaction('snapshots').objectStore('snapshots').getAll())).filter(s=>s.project===id).sort((a,b)=>b.revision-a.revision);}

// Cloud metadata extends records without changing IndexedDB schema or keys.
// Every write checks the record inside the transaction, not a stale UI snapshot.
async function cloudRecord(db,id,fn){
 const tx=db.transaction(['projects','snapshots'],'readwrite'),p=done(tx),store=tx.objectStore('projects');
 let value=null,failure;const request=store.get(id);
 request.onsuccess=()=>{try{const old=request.result;value=fn(old,store,tx.objectStore('snapshots'));}catch(e){failure=e;tx.abort();}};
 try{await p;}catch(e){throw failure||e;}return value;
}
export function claimCloud(db,id,owner){
 return cloudRecord(db,id,(old,s)=>{if(!old||old.cloudOwner&&old.cloudOwner!==owner)return null;
 if(!old.cloudOwner){old={...old,cloudOwner:owner};s.put(old);}return old;});
}
export function acknowledgeCloud(db,id,owner,localRevision,remoteRevision){
 return cloudRecord(db,id,(old,s)=>{if(!old||old.cloudOwner!==owner||old.revision<localRevision||old.cloudRevision>remoteRevision||old.cloudLocalRevision>localRevision)return null;
 const next={...old,cloudRevision:remoteRevision,cloudLocalRevision:localRevision};s.put(next);return next;});
}
export function applyRemote(db,remote,owner,expected=null){
 return cloudRecord(db,remote.id,(old,s,snap)=>{
 if(remote.owner_id!==owner)return null;
 if(old&&(!expected||old.cloudOwner!==owner||old.revision!==expected.revision||old.cloudRevision!==expected.cloudRevision||old.cloudLocalRevision!==old.revision))return null;
 if(!old&&expected)return null;
 const revision=old?old.revision+1:0;
 if(old){snap.put({key:old.id+':'+old.revision,project:old.id,...copy(old)});const all=snap.getAll();all.onsuccess=()=>all.result.filter(x=>x.project===old.id).sort((a,b)=>b.revision-a.revision).slice(12).forEach(x=>snap.delete(x.key));}
 const next={...old,id:remote.id,data:copy(remote.data),revision,deleted:!!remote.deleted,updated:Date.parse(remote.updated_at)||Date.now(),cloudOwner:owner,cloudRevision:remote.revision,cloudLocalRevision:revision};s.put(next);return next;
 });
}

// Resolve a divergent project atomically: retain the exact local payload as a new
// project, archive the original locally, then install the verified remote revision.
// Never write to the original remote row as part of conflict resolution.
export async function preserveConflict(db,remote,owner,expected){
 if(!expected||remote.id!==expected.id||remote.owner_id!==owner||expected.cloudOwner!==owner||!Number.isSafeInteger(remote.revision)||remote.revision<1)return null;
 const result=await cloudRecord(db,remote.id,(old,s,snap)=>{
  if(!old||old.cloudOwner!==owner||old.revision!==expected.revision||old.cloudRevision!==expected.cloudRevision||old.cloudLocalRevision!==expected.cloudLocalRevision)return null;
  const revision=old.revision+1;
  const fork={id:uid(),revision:0,updated:Date.now(),data:copy(old.data),cloudOwner:owner,conflictOrigin:{id:old.id,localRevision:old.revision,remoteRevision:remote.revision,wasDeleted:!!old.deleted}};
  fork.data.name=(String(old.data.name).slice(0,126)+' · conflicto local').trim();
  // add, not put: an ID collision aborts the whole transaction.
  s.add(fork);
  snap.put({key:old.id+':'+old.revision,project:old.id,...copy(old)});
  const all=snap.getAll();all.onsuccess=()=>all.result.filter(x=>x.project===old.id).sort((a,b)=>b.revision-a.revision).slice(12).forEach(x=>snap.delete(x.key));
  const original={...old,data:copy(remote.data),revision,deleted:!!remote.deleted,updated:Date.parse(remote.updated_at)||Date.now(),cloudOwner:owner,cloudRevision:remote.revision,cloudLocalRevision:revision};
  s.put(original);return {fork,original};
 });
 if(result)changed(result.fork.id);
 return result;
}
