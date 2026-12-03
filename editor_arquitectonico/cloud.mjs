// Account-scoped sync; local commits remain the first durable write.
import {validate,copy} from './core.mjs';
const URL='https://ytdrvkofxshnnpliawlv.supabase.co';
const PUBLISHABLE_KEY="sb_publishable_dp3FXPH76TOms4g2VkvyrA_7iA6sBh_";
const SDK='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.2/+esm';
function canonical(value){if(Array.isArray(value))return value.map(canonical);if(value&&typeof value==="object")return Object.fromEntries(Object.keys(value).sort().map(k=>[k,canonical(value[k])]));return value;}
function sameJSON(a,b){return JSON.stringify(canonical(a))===JSON.stringify(canonical(b));}
async function verifiedBackup(client,owner,id,payload){
 let result;try{result=await client.from('arch_projects').insert({id,owner_id:owner,data:payload});}catch{result={error:true};}
 const read=await client.from('arch_projects').select('id,owner_id,revision,data,deleted').eq('id',id).eq('owner_id',owner).single();
 if(read.error||!read.data||read.data.id!==id||read.data.owner_id!==owner||read.data.revision!==1||read.data.deleted||!sameJSON(read.data.data,payload))throw Error(result.error?'No se confirmó el envío. Actualiza la lista antes de reintentar; el plano local permanece intacto.':'El envío no pudo verificarse. Revisa la lista de respaldos; no se modificó tu plano local.');
 return read.data;
}
export {sameJSON,verifiedBackup};
// SDK manages and refreshes tokens; passwords are never persisted by the editor.
// Separate memory-only and remembered namespaces prevent mixing auth modes.
const AUTH_KEY='vivienda-editor-auth-v1';
export function hasRememberedSession(storage){try{return !!storage?.getItem(AUTH_KEY);}catch{return false;}}
function browserStorage(){try{return window.localStorage;}catch{return null;}}
export function authOptions(remember){return {persistSession:!!remember,storageKey:remember?AUTH_KEY:AUTH_KEY+'-memory',autoRefreshToken:true,detectSessionInUrl:false};}
export async function verifiedSession(client,expected=null){
 const r=await client.auth.getUser(),u=r.data?.user;
 if(r.error||!u?.id||u.is_anonymous!==false||expected&&expected!==u.id)throw Error('Sesión no verificada · guardado local activo.');
 return u;
}
async function newClient(remember){
 try{const {createClient}=await import(SDK);return createClient(URL,PUBLISHABLE_KEY,{auth:authOptions(remember)});}
 catch{throw Error('No se pudo conectar con el servicio de nube. Puedes seguir usando el editor local.');}
}

export function canPreserveConflict(local,remote,owner){
 return !!(local&&remote&&local.id===remote.id&&local.cloudOwner===owner&&remote.owner_id===owner&&Number.isSafeInteger(remote.revision)&&remote.revision>=1&&syncDecision(local,remote)==='conflict');
}
export function syncDecision(local,remote){
 if(!local)return 'pull';
 if(!remote)return local.cloudRevision!=null?'conflict':local.deleted?'skip':'insert';
 if(sameJSON(local.data,remote.data)&&!!local.deleted===!!remote.deleted)return 'ack';
 if(local.cloudRevision==null)return 'conflict';
 if(local.cloudRevision===remote.revision)return 'push';
 if(local.cloudRevision<remote.revision&&local.cloudLocalRevision===local.revision)return 'pull';
 return 'conflict';
}
async function readRemote(client,owner,id){
 const r=await client.from('arch_projects').select('*').eq('id',id).eq('owner_id',owner).maybeSingle();
 if(r.error)throw Error('No se pudo verificar la revisión remota.');
 return r.data;
}
export async function verifiedUpdate(client,owner,local,remote){
 try{await client.from('arch_projects').update({data:local.data,deleted:!!local.deleted}).eq('id',local.id).eq('owner_id',owner).eq('revision',remote.revision);}catch{}
 const current=await readRemote(client,owner,local.id);
 if(!current||current.owner_id!==owner||current.revision<remote.revision||!!current.deleted!==!!local.deleted||!sameJSON(current.data,local.data))throw Error('Conflicto o conexión interrumpida; se conserva la versión local.');
 return current;
}
async function listRemote(client,owner){
 const rows=[];
 for(let from=0;;from+=100){
  const r=await client.from('arch_projects').select('*').eq('owner_id',owner).order('id',{ascending:true}).range(from,from+99);
  if(r.error)throw Error('No se pudo consultar la nube.');
  rows.push(...r.data);if(r.data.length<100)return rows;
 }
}
export function mountCloud({local,prepareOwner,activeId,applyActive,refreshProjects,flushLocal,openFork}){
 const $=id=>document.getElementById(id),dialog=$('cloudDialog'),form=$('cloudLogin'),message=$('cloudMessage');
 let client=null,user=null,busy=false,inflight=null,timer=null,poll=null,stopping=false,clientRemember=false,subscription=null;
 let resolving=false,conflictRows=[];
 $('cloudRemember').checked=hasRememberedSession(browserStorage());
 function status(text){message.textContent=text;$('cloudState').textContent=text;}
 function renderConflicts(){
  const root=$('cloudConflicts');root.replaceChildren();root.hidden=!user||!conflictRows.length;
  if(root.hidden)return;
  const title=document.createElement('h3');title.textContent='Conflictos entre dispositivos';root.append(title);
  const hint=document.createElement('p');hint.textContent='Tus cambios locales y la nube se conservan. Puedes separar ambas versiones en proyectos independientes.';root.append(hint);
  for(const entry of conflictRows){
   const row=document.createElement('div');row.className='projectRow';
   const desc=document.createElement('div');desc.className='desc';
   const name=document.createElement('strong');name.textContent=entry.local.data.name;
   const detail=document.createElement('small');detail.textContent='Local: revisión '+entry.local.revision+(entry.local.deleted?' (papelera)':'')+' · Nube: '+(entry.remote?'revisión '+entry.remote.revision+(entry.remote.deleted?' (papelera)':''):'no disponible');
   desc.append(name,detail);row.append(desc);
   if(canPreserveConflict(entry.local,entry.remote,user.id)){
    const b=document.createElement('button');b.type='button';b.textContent='Conservar ambas versiones';b.disabled=busy;
    b.onclick=()=>run(()=>resolveConflict(entry));row.append(b);
   }else{const note=document.createElement('small');note.textContent='No se puede verificar la otra versión. Exporta JSON; no se sobrescribirá.';row.append(note);}
   root.append(row);
  }
 }
 async function resolveConflict(entry){
  if(!dialog.open)throw Error('Abre la cuenta para resolver el conflicto.');
  if(!confirm('Se conservarán tus cambios como un proyecto nuevo y se recuperará la versión de la nube en el original. ¿Continuar?'))return;
  resolving=true;
  try{
   if(inflight)await inflight;
   await flushLocal();
   const owner=(await confirmedUser()).id;
   const current=await local.get(entry.local.id);
   const remote=await readRemote(client,owner,entry.local.id);
   if(!canPreserveConflict(current,remote,owner)||current.revision!==entry.local.revision||remote.revision!==entry.remote.revision)throw Error('Las versiones cambiaron. Actualiza la lista y vuelve a revisar el conflicto.');
   const valid={...remote,data:validate(copy(remote.data))};
   if(!sameJSON(valid.data,remote.data)||!sameJSON(validate(copy(current.data)),current.data))throw Error('No se puede validar el plano. Exporta el JSON local.');
   if(stopping||user?.id!==owner)throw Error('Sesión finalizada.');
   const result=await local.preserve(valid,owner,current);
   if(!result)throw Error('El proyecto cambió durante la operación. No se sustituyó ningún plano.');
   if(activeId()===current.id)await openFork(result.fork);
   conflictRows=conflictRows.filter(e=>e.local.id!==current.id);renderConflicts();
   await refreshProjects();
  }finally{resolving=false;}
  await sync();
 }
 function render(){
  form.hidden=!!user;$('cloudAccount').hidden=!user;$('cloudEmail').textContent=user?.email||'';
  $('cloudOpen').textContent=user?'Cuenta':'Iniciar sesión';
  renderConflicts();
  $('cloudLoginButton').disabled=busy;$('cloudRefresh').disabled=busy||!user;$('cloudLogout').disabled=busy||!user;$('cloudClose').disabled=busy;
 }
 async function run(action){if(busy)return;busy=true;render();try{await action();}catch(e){status(e.message||'No se pudo completar la operación de nube.');}finally{busy=false;render();}}
 async function attachClient(remember){
  if(client&&clientRemember===remember)return client;
  if(client){subscription?.unsubscribe();client.auth.stopAutoRefresh();subscription=null;client=null;}
  client=await newClient(remember);clientRemember=remember;
  subscription=client.auth.onAuthStateChange((event,session)=>{
   if(!user||stopping)return;
   if(event==='SIGNED_OUT'||session?.user?.id&&session.user.id!==user.id){
    stopping=true;stopPoll();user=null;conflictRows=[];render();status('Sesión finalizada · guardado local');
    // Never call async auth methods within the SDK callback.
    setTimeout(async()=>{if(inflight)await inflight;if(!user)await prepareOwner(null).catch(()=>{});},0);
   }
  }).data.subscription;
  return client;
 }
 async function confirmedUser(){
  if(!client||!user||stopping)throw Error('Inicia sesión para sincronizar.');
  return verifiedSession(client,user.id);
 }
 async function activate(expected,allowActive){
  const u=await verifiedSession(client,expected);
  await prepareOwner(u.id);user=u;stopping=false;render();startPoll();await sync(allowActive);
 }
 async function restore(){
  if(user||busy||!hasRememberedSession(browserStorage()))return;
  await run(async()=>{status('Recuperando sesión…');await attachClient(true);await activate(null,false);});
 }
 window.addEventListener('online',()=>{if(!user&&!stopping)void restore();});
 async function syncOnce(allowActive){
  const owner=(await confirmedUser()).id;status('Sincronizando…');
  const remotes=await listRemote(client,owner),byId=new Map(remotes.map(r=>[r.id,r]));
  const rows=[...await local.list(false),...await local.list(true)];
  let conflicts=0,pending=0,errors=0;const detected=[];
  const report=()=>status(conflicts?'Nube: '+conflicts+' conflicto(s) · copias conservadas':errors||pending?'Nube pendiente · datos locales conservados':'Sincronizado');
  for(let row of rows){
   if(stopping||user?.id!==owner)return;
   if(row.cloudOwner&&row.cloudOwner!==owner||row.deleted&&!row.cloudOwner)continue;
   // The implicit blank starter on a new device must not duplicate real projects.
   if(!row.cloudOwner&&remotes.length&&row.revision===0&&row.data.name==='Mi vivienda'&&['walls','doors','windows','floors','labels','objects','dimensions'].every(k=>!row.data[k]?.length))continue;
   const remote=byId.get(row.id);byId.delete(row.id);
   try{
    row=await local.claim(row.id,owner);if(!row){conflicts++;continue;}
    const decision=syncDecision(row,remote);
    if(decision==='skip')continue;
    if(decision==='conflict'){conflicts++;detected.push({local:row,remote});continue;}
    if(decision==='pull'){
     if(row.id===activeId()&&!allowActive){pending++;continue;}
     const valid={...remote,data:validate(copy(remote.data))};
     if(!sameJSON(valid.data,remote.data)){conflicts++;continue;}
     const updated=await local.pull(valid,owner,row);
     if(!updated){pending++;continue;}
     if(row.id===activeId()&&allowActive)await applyActive(updated);
     continue;
    }
    const payload=validate(copy(row.data));
    if(!sameJSON(payload,row.data)){conflicts++;continue;}
    let confirmed=remote;
    if(decision==='insert')confirmed=await verifiedBackup(client,owner,row.id,payload);
    if(decision==='push')confirmed=await verifiedUpdate(client,owner,row,remote);
    const ack=await local.ack(row.id,owner,row.revision,confirmed.revision);if(!ack||ack.revision!==row.revision)pending++;
   }catch{errors++;}
  }
  for(const remote of byId.values()){
   if(stopping||user?.id!==owner)return;
   try{const valid={...remote,data:validate(copy(remote.data))};if(!sameJSON(valid.data,remote.data)||!await local.pull(valid,owner,null))conflicts++;}catch{errors++;}
  }
  if(stopping||user?.id!==owner)return;
  conflictRows=detected;renderConflicts();report();await refreshProjects();
 }
 function sync(allowActive=false){
  if(!user||stopping||resolving)return Promise.resolve();
  if(inflight)return inflight;
  inflight=syncOnce(allowActive).catch(e=>status(e.message||'Nube pendiente · datos locales conservados')).finally(()=>{inflight=null;});
  return inflight;
 }
 function requestSync(){
  if(!user||stopping)return;
  status('Nube pendiente…');clearTimeout(timer);timer=setTimeout(async()=>{if(inflight)await inflight;await sync();},900);
 }
 function startPoll(){clearInterval(poll);poll=setInterval(()=>sync(),20000);window.addEventListener('online',requestSync);}
 function stopPoll(){clearTimeout(timer);clearInterval(poll);window.removeEventListener('online',requestSync);}
 form.onsubmit=e=>{e.preventDefault();const email=$('cloudLoginEmail').value.trim(),password=$('cloudPassword').value;$('cloudPassword').value='';run(async()=>{
  status('Verificando acceso…');const remember=$('cloudRemember').checked;
  if(!remember&&hasRememberedSession(browserStorage())){await attachClient(true);const out=await client.auth.signOut({scope:'local'});if(out.error)throw Error('No se pudo cerrar la sesión recordada.');}
  await attachClient(remember);
  const r=await client.auth.signInWithPassword({email,password});
  if(r.error||!r.data.user||r.data.user.is_anonymous){user=null;throw Error('No se pudo iniciar sesión. Revisa tus credenciales.');}
  try{await activate(r.data.user.id,true);}catch(e){await client.auth.signOut({scope:'local'});throw e;}
  dialog.close();
 });};
 $('cloudRefresh').onclick=()=>run(async()=>{if(inflight)await inflight;await sync(true);});
 $('cloudLogout').onclick=()=>run(async()=>{
  stopping=true;stopPoll();if(inflight)await inflight;
  const r=await client.auth.signOut({scope:'local'});
  if(r.error){stopping=false;startPoll();throw Error('No se pudo cerrar sesión. Intenta de nuevo.');}
  user=null;conflictRows=[];await prepareOwner(null);status('Modo local');$('cloudRemember').checked=false;dialog.close();
 });
 $('cloudClose').onclick=()=>{if(!busy)dialog.close();};
 dialog.addEventListener('cancel',e=>{if(busy)e.preventDefault();});
 dialog.addEventListener('close',()=>{$('cloudPassword').value='';});
 render();
 return {open(){if(!dialog.open)dialog.showModal();render();},requestSync,sync,restore};
}
