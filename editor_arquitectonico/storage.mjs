import {uid,copy} from './core.mjs';
export async function openDB(){return new Promise((resolve,reject)=>{const r=indexedDB.open('vivienda-editor-local',1);r.onupgradeneeded=()=>{const db=r.result;db.createObjectStore('projects',{keyPath:'id'});db.createObjectStore('snapshots',{keyPath:'key'});db.createObjectStore('meta');};r.onsuccess=()=>{r.result.onversionchange=()=>r.result.close();resolve(r.result)};r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('Otra pestaña bloquea la base local. Ciérrala y vuelve a intentar.'));});}
export const request=r=>new Promise((resolve,reject)=>{r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
export const done=tx=>new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error||Error('Transacción cancelada'));tx.onerror=()=>{};});
export async function list(db,trash=false){return (await request(db.transaction('projects').objectStore('projects').getAll())).filter(r=>!!r.deleted===trash);}
export async function get(db,id){return request(db.transaction('projects').objectStore('projects').get(id));}
export async function last(db){return request(db.transaction('meta').objectStore('meta').get('last'));}
export async function markLast(db,id){const tx=db.transaction('meta','readwrite'),p=done(tx);tx.objectStore('meta').put(id,'last');await p;}
export async function create(db,data){const record={id:uid(),revision:0,updated:Date.now(),data:copy(data)};const tx=db.transaction(['projects','meta'],'readwrite'),p=done(tx);tx.objectStore('projects').add(record);tx.objectStore('meta').put(record.id,'last');await p;return record;}
export async function save(db,id,data,revision){
 const tx=db.transaction(['projects','snapshots'],'readwrite'),completion=done(tx),s=tx.objectStore('projects');let failure;
 const r=s.get(id);r.onsuccess=()=>{const old=r.result;if(!old||old.deleted||old.revision!==revision){failure=Error('Este proyecto cambió en otra pestaña. Exporta tu JSON o guarda una copia para conservar ambos.');tx.abort();return;}
 const snap=tx.objectStore('snapshots');snap.put({key:id+':'+revision,project:id,...copy(old)});const all=snap.getAll();all.onsuccess=()=>{const mine=all.result.filter(x=>x.project===id).sort((a,b)=>b.revision-a.revision);mine.slice(12).forEach(x=>snap.delete(x.key));};s.put({id,data:copy(data),revision:revision+1,updated:Date.now()});};
 try{await completion}catch(e){throw failure||e}return revision+1;
}
export async function remove(db,id,deleted=true){const tx=db.transaction('projects','readwrite'),p=done(tx),s=tx.objectStore('projects'),r=s.get(id);r.onsuccess=()=>{if(r.result)s.put({...r.result,deleted,revision:r.result.revision+1});};await p;}
export async function snapshots(db,id){return (await request(db.transaction('snapshots').objectStore('snapshots').getAll())).filter(s=>s.project===id).sort((a,b)=>b.revision-a.revision);}
