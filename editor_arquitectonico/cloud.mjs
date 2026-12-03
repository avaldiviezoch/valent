// Remote backup is opt-in. Never modify or delete local records.
import {validate,copy,uid} from './core.mjs';
const URL='https://ytdrvkofxshnnpliawlv.supabase.co';
const PUBLISHABLE_KEY="sb_publishable_dp3FXPH76TOms4g2VkvyrA_7iA6sBh_";
const SDK='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.2/+esm';
function canonical(value){if(Array.isArray(value))return value.map(canonical);if(value&&typeof value==="object")return Object.fromEntries(Object.keys(value).sort().map(k=>[k,canonical(value[k])]));return value;}
function sameJSON(a,b){return JSON.stringify(canonical(a))===JSON.stringify(canonical(b));}
async function verifiedBackup(client,owner,id,payload){
 let result;try{result=await client.from('arch_projects').insert({id,data:payload});}catch{result={error:true};}
 const read=await client.from('arch_projects').select('id,owner_id,revision,data,deleted').eq('id',id).eq('owner_id',owner).single();
 if(read.error||!read.data||read.data.id!==id||read.data.owner_id!==owner||read.data.revision!==1||read.data.deleted||!sameJSON(read.data.data,payload))throw Error(result.error?'No se confirmó el envío. Actualiza la lista antes de reintentar; el plano local permanece intacto.':'El envío no pudo verificarse. Revisa la lista de respaldos; no se modificó tu plano local.');
 return read.data;
}
export {sameJSON,verifiedBackup};
let clientPromise;
async function getClient(){
 if(!clientPromise)clientPromise=import(SDK).then(({createClient})=>createClient(URL,PUBLISHABLE_KEY,{auth:{persistSession:false,autoRefreshToken:true,detectSessionInUrl:false}})).catch(()=>{clientPromise=null;throw Error('No se pudo conectar con el servicio de nube. Puedes seguir usando el editor local.');});
 return clientPromise;
}
export function mountCloud({getSnapshot,restoreCopy}){
 const $=id=>document.getElementById(id),dialog=$('cloudDialog'),form=$('cloudLogin'),list=$('cloudList'),message=$('cloudMessage');
 let client=null,user=null,busy=false;
 function status(text){message.textContent=text;}
 function render(){
  form.hidden=!!user;$('cloudAccount').hidden=!user;$('cloudEmail').textContent=user?.email||'';
  $('cloudLoginButton').disabled=busy;$('cloudBackup').disabled=busy||!user;$('cloudRefresh').disabled=busy||!user;$('cloudLogout').disabled=busy||!user;$('cloudClose').disabled=busy;
  list.querySelectorAll('button').forEach(b=>b.disabled=busy||!user);
  if(!user)list.replaceChildren();
 }
 async function run(action){if(busy)return;busy=true;render();try{await action();}catch(e){status(e.message||'No se pudo completar la operación de nube.');}finally{busy=false;render();}}
 async function confirmedUser(){
  if(!client||!user)throw Error('Inicia sesión para acceder a los respaldos.');
  const r=await client.auth.getUser();
  if(r.error||!r.data.user||r.data.user.id!==user.id||r.data.user.is_anonymous){user=null;render();throw Error('La sesión no se pudo verificar. Inicia sesión nuevamente.');}
  return r.data.user;
 }
 async function refresh(){
  const u=await confirmedUser();
  const {data,error}=await client.from('arch_projects').select('id,name:data->>name,revision,updated_at').eq('owner_id',u.id).eq('deleted',false).order('updated_at',{ascending:false}).limit(100);
  if(error)throw Error('No se pudo consultar tus respaldos. Los planos locales no se modificaron.');
  list.replaceChildren();
  if(!data.length){list.textContent='Todavía no tienes respaldos en la nube.';return;}
  if(data.length===100){const hint=document.createElement('p');hint.textContent='Se muestran los 100 respaldos más recientes.';list.append(hint);}
  for(const r of data){
   const row=document.createElement('div');row.className='projectRow';
   const desc=document.createElement('div');desc.className='desc';const title=document.createElement('strong');title.textContent=r.name||'Plano';const small=document.createElement('small');small.textContent='Revisión '+r.revision+' · '+new Date(r.updated_at).toLocaleString('es-PE');desc.append(title,small);
   const button=document.createElement('button');button.type='button';button.textContent='Recuperar como copia local';button.onclick=()=>run(async()=>{
    if(!confirm('¿Recuperar este respaldo como un nuevo proyecto local? El plano actual se conservará.'))return;
    const owner=await confirmedUser();const result=await client.from('arch_projects').select('id,owner_id,data').eq('id',r.id).eq('owner_id',owner.id).eq('deleted',false).single();
    if(result.error||!result.data||result.data.owner_id!==owner.id)throw Error('No se pudo recuperar el respaldo.');
    const snapshot=validate(copy(result.data.data));await restoreCopy(snapshot);status('Respaldo recuperado como proyecto local independiente. El original remoto y el plano anterior se conservan.');
   });row.append(desc,button);list.append(row);
  }
 }
 form.onsubmit=e=>{e.preventDefault();const email=$('cloudLoginEmail').value.trim(),password=$('cloudPassword').value;$('cloudPassword').value='';run(async()=>{
  status('Verificando acceso…');client=await getClient();
  const r=await client.auth.signInWithPassword({email,password});
  if(r.error||!r.data.user||r.data.user.is_anonymous){user=null;throw Error('No se pudo iniciar sesión. Revisa las credenciales o solicita al administrador habilitar tu cuenta.');}
  user=r.data.user;render();status('Sesión iniciada. El plano permanece local hasta que crees un respaldo.');await refresh();
 });};
 $('cloudBackup').onclick=()=>run(async()=>{
  const snapshot=validate(copy(await getSnapshot()));
  if(!confirm('¿Crear un respaldo nuevo de «'+snapshot.name+'» en tu cuenta? No sustituirá otros respaldos.'))return;
  const u=await confirmedUser();status('Enviando y verificando respaldo…');await verifiedBackup(client,u.id,uid(),snapshot);status('Respaldo confirmado mediante lectura remota. El plano local se conserva.');await refresh();
 });
 $('cloudRefresh').onclick=()=>run(async()=>{await refresh();status('Lista actualizada.');});
 $('cloudLogout').onclick=()=>run(async()=>{const r=await client.auth.signOut({scope:'local'});if(r.error)throw Error('No se pudo confirmar el cierre de sesión. Cierra la pestaña para descartar la sesión en memoria.');user=null;list.replaceChildren();status('Sesión cerrada. Tus proyectos locales se conservan.');});
 $('cloudClose').onclick=()=>{if(!busy)dialog.close();};
 dialog.addEventListener('cancel',e=>{if(busy)e.preventDefault();});
 dialog.addEventListener('close',()=>{$('cloudPassword').value='';});
 render();
 return {open(){if(!dialog.open)dialog.showModal();render();}};
}
