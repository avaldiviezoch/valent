// Presentation owns navigation/library DOM; all project operations use app's adapter.
import {wallGeometry,groups} from './core.mjs?v=4.1.3-dev.2';
const $=id=>document.getElementById(id),NS='http://www.w3.org/2000/svg';
const cache=new Map();
export function thumbnail(data){
 const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','-1 -1 12 9');svg.setAttribute('aria-label','Miniatura del plano');svg.setAttribute('role','img');
 const add=(tag,attrs)=>{const n=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);svg.append(n);return n;};
 for(const f of data.floors)add('polygon',{points:f.points.map(p=>`${p.x},${p.y}`).join(' '),fill:f.color||'#e7e2d9'});
 const geometry=wallGeometry(data.walls,[...data.doors,...data.windows]);
 const d=geometry.solids.map(p=>'M'+p.map(q=>`${q.x},${q.y}`).join('L')+'Z').join('');
 add('path',{d,fill:'#354744','fill-rule':'nonzero'});
 // Openings are drawn after joints, exactly as in the main renderer.
 for(const p of geometry.cuts)add('polygon',{points:p.map(q=>`${q.x},${q.y}`).join(' '),fill:'#fafbf9'});
 for(const o of data.objects){const g=add('g',{transform:`translate(${o.x} ${o.y}) rotate(${o.rotation||0})`});const r=document.createElementNS(NS,'rect');for(const [k,v] of Object.entries({x:-o.width/2,y:-o.depth/2,width:o.width,height:o.depth,fill:'#e0e5df',stroke:'#83918a','stroke-width':.025}))r.setAttribute(k,v);g.append(r);}
 const points=[...data.walls.flatMap(w=>[{x:w.x1,y:w.y1},{x:w.x2,y:w.y2}]),...data.floors.flatMap(f=>f.points),...data.objects.flatMap(o=>[{x:o.x-o.width,y:o.y-o.depth},{x:o.x+o.width,y:o.y+o.depth}]),...data.labels];
 if(points.length){const xs=points.map(p=>p.x),ys=points.map(p=>p.y),x=Math.min(...xs),y=Math.min(...ys),w=Math.max(.5,Math.max(...xs)-x),h=Math.max(.5,Math.max(...ys)-y),pad=Math.max(w,h)*.12+.2;svg.setAttribute('viewBox',`${x-pad} ${y-pad} ${w+pad*2} ${h+pad*2}`);}
 return svg;
}
export function mountShell(api){
 let screen='home',navigationEpoch=0,listEpoch=0,heroDispose=null,heroEpoch=0,rows=[],busy=false;
 const previews=new WeakMap();
 const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting||screen!=='library'||!entry.target.isConnected)continue;const r=previews.get(entry.target);if(!r)continue;const key=r.id+':'+r.revision;let mini=cache.get(key);if(!mini){mini=thumbnail(r.data);cache.set(key,mini);if(cache.size>120)cache.delete(cache.keys().next().value);}entry.target.prepend(mini.cloneNode(true));observer.unobserve(entry.target);}}, {root:$('libraryScreen'),rootMargin:'120px'});
 const run=async fn=>{if(busy)return;busy=true;$('libraryError').textContent='';try{await fn();}catch(e){$('libraryError').textContent=e.message;if(location.hash!=='#'+screen)history.replaceState(null,'','#'+screen);}finally{busy=false;}};
 const leaveHero=()=>{heroEpoch++;heroDispose?.();heroDispose=null;};
 async function route(target,write=true){
  if(!['home','library','studio'].includes(target))target='home';
  const token=++navigationEpoch;await api.leave();if(token!==navigationEpoch)return;
  if(target==='studio'&&!api.active())target='library';
  leaveHero();observer.disconnect();screen=target;$('libraryError').textContent='';document.body.dataset.screen=target;
  for(const k of ['home','library','studio'])$(k+'Screen').hidden=k!==target;$(target+'Screen').scrollTop=0;
  if(write&&location.hash!=='#'+target)history.pushState(null,'','#'+target);
  if(target==='library')await refresh();
  if(target==='studio')requestAnimationFrame(()=>api.enter());
  if(target==='home'){
   const gen=heroEpoch;
   import('./assets/runtime/hero.js?v=4.1.1-dev').then(m=>{if(gen===heroEpoch&&screen==='home')heroDispose=m.mountHero($('modelStage'));}).catch(()=>{});
  }
  const heading=$(target+'Screen').querySelector('h1');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}
 }
 async function refresh(){
  if(screen!=='library')return;const token=++listEpoch;const next=await api.list();if(token!==listEpoch||screen!=='library')return;rows=next;renderRows();
 }
 function renderRows(){
  observer.disconnect();const q=$('projectSearch').value.trim().toLocaleLowerCase('es'),order=$('projectOrder').value,root=$('libraryGrid');root.replaceChildren();
  const filtered=rows.filter(r=>r.data.name.toLocaleLowerCase('es').includes(q)).sort((a,b)=>order==='name'?a.data.name.localeCompare(b.data.name,'es'):order==='oldest'?a.updated-b.updated:b.updated-a.updated);
  $('libraryCount').textContent=rows.length+' proyecto'+(rows.length===1?'':'s');
  $('libraryEmpty').hidden=!!filtered.length;$('emptyTitle').textContent=rows.length?'No hay coincidencias':'Tu próximo espacio comienza aquí';$('libraryEmpty').querySelector('[data-new-project]').textContent=rows.length?'Crear otro proyecto':'Crear mi primer proyecto';$('emptyText').textContent=rows.length?'Prueba con otro nombre.':'Crea un proyecto vacío o importa un plano que ya tengas.';
  for(const r of filtered){
   const card=document.createElement('article');card.className='projectCard';card.dataset.project=r.id;
   const open=document.createElement('button');open.className='projectOpen';open.setAttribute('aria-label','Abrir '+r.data.name);
   const preview=document.createElement('div');preview.className='projectPreview';previews.set(preview,r);observer.observe(preview);if(!groups.some(k=>r.data[k]?.length)){const p=document.createElement('span');p.textContent='Plano vacío';preview.append(p);}open.append(preview);
   const info=document.createElement('div');info.className='projectInfo';const title=document.createElement('h2');title.textContent=r.data.name;const date=document.createElement('p');date.textContent=new Date(r.updated).toLocaleDateString('es-PE',{day:'numeric',month:'short',year:'numeric'})+' · '+r.data.walls.length+(r.data.walls.length===1?' muro':' muros');const state=document.createElement('small');state.textContent=api.syncLabel(r);state.classList.toggle('conflict',state.textContent.startsWith('Conflicto'));info.append(title,date,state);open.append(info);open.onclick=()=>run(async()=>{await api.open(r.id);await route('studio');});
   const menu=document.createElement('details');menu.className='projectMenu';const trigger=document.createElement('summary');trigger.textContent='···';trigger.setAttribute('aria-label','Acciones de '+r.data.name);menu.append(trigger);const actions=document.createElement('div');actions.className='projectMenuActions';
   for(const [label,action] of [['Renombrar',()=>api.rename(r)],['Duplicar',()=>api.duplicate(r)],['Revisiones locales',()=>api.revisions(r)],['Historial en nube',()=>api.history(r)],['Mover a papelera',()=>api.trash(r)]]){const b=document.createElement('button');b.textContent=label;b.onclick=()=>run(async()=>{menu.open=false;await action();await refresh();});actions.append(b);}menu.append(actions);card.append(open,menu);root.append(card);
  }
 }
 document.querySelectorAll('[data-route]').forEach(b=>b.onclick=e=>{e.preventDefault();run(async()=>{await route(b.dataset.route);if($('cloudDialog').open)$('cloudDialog').close();});});
 document.querySelectorAll('[data-new-project]').forEach(b=>b.onclick=()=>run(async()=>{if(await api.create())await route('studio');}));
 document.querySelectorAll('[data-import-project]').forEach(b=>b.onclick=()=>api.import());
 document.querySelectorAll('[data-account]').forEach(b=>b.onclick=()=>{if(b.closest('#homeScreen')&&api.signedIn())run(()=>route('library'));else api.account();});
 $('projectSearch').oninput=renderRows;$('projectOrder').onchange=renderRows;
 for(const kind of ['grid','list'])$('view-'+kind).onclick=()=>{$('libraryGrid').dataset.view=kind;for(const k of ['grid','list'])$('view-'+k).setAttribute('aria-pressed',String(kind===k));};
 $('libraryTrash').onclick=()=>run(()=>api.showTrash());
 window.addEventListener('popstate',()=>run(()=>route(location.hash.slice(1)||'home',false)));
 // Mirrors only UI status text; cloud remains sole owner of account state.
 const status=new MutationObserver(()=>{for(const n of document.querySelectorAll('[data-cloud-status]'))n.textContent=$('cloudState').textContent||'Modo local';});status.observe($('cloudState'),{childList:true,characterData:true,subtree:true});
 const account=new MutationObserver(()=>{for(const n of document.querySelectorAll('[data-account]'))n.textContent=n.closest('#homeScreen')&&api.signedIn()?'Continuar a mis proyectos':$('cloudOpen').textContent;});account.observe($('cloudOpen'),{childList:true,characterData:true,subtree:true});
 return {start:()=>route(['library','studio'].includes(location.hash.slice(1))?location.hash.slice(1):'home',false),refresh,studio:()=>route('studio'),library:()=>route('library'),accountChanged:()=>{refresh().catch(e=>$('libraryError').textContent=e.message);}};
}
