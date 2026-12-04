// UI/lifecycle adapter. The SVG editor supplies its canonical model and commands.
export function mountView3D(api){
 const $=id=>document.getElementById(id),viewport=$('viewports'),host=$('threeCanvas');
 let mode='2d',engine=null,generation=0,loading=null,sceneId=null,active=false;
 const compact=matchMedia('(max-width: 850px)');
 function fail(e){$('threeError').hidden=false;$('threeError').textContent=e.message||String(e);}
 function stop(){generation++;engine?.dispose();engine=null;sceneId=null;loading=null;}
 async function ensure(){
  if(!active||mode==='2d')return;if(engine&&sceneId===api.id())return;
  stop();const token=generation;sceneId=api.id();$('threeError').hidden=true;$('threeStatus').textContent='Preparando geometría del proyecto…';
  loading=import('./assets/runtime/studio3d.js').then(({mountStudio3D})=>{
   if(token!==generation||!active||mode==='2d')return;
   engine=mountStudio3D(host,{onSelect:api.select,onError:message=>fail(Error(message))});
   engine.update(api.project(),api.id(),api.selection());engine.cut($('sectionEnabled').checked?Number($('sectionHeight').value):Infinity);engine.style($('style3d').value);engine.camera($('camera3d').value);
  }).catch(e=>{if(token===generation){engine?.dispose();engine=null;fail(e);}}).finally(()=>{if(token===generation)loading=null;});
  await loading;
 }
 function layout(next){
  if(next==='split'&&compact.matches)next='3d';
  api.cancel();mode=next;viewport.dataset.view=next;document.getElementById('studioScreen').dataset.view=next;
  for(const key of ['2d','split','3d'])$('view-'+key).setAttribute('aria-pressed',String(mode===key));
  $('splitControl').hidden=mode!=='split';$('threePane').hidden=mode==='2d';
  if(mode==='2d')stop();else void ensure();requestAnimationFrame(()=>{api.resize();engine?.resize();});
 }
 for(const key of ['2d','split','3d'])$('view-'+key).onclick=()=>layout(key);
 $('splitRatio').oninput=()=>{viewport.style.setProperty('--split',$('splitRatio').value+'%');};
 $('camera3d').onchange=()=>engine?.camera($('camera3d').value);
 $('style3d').onchange=()=>engine?.style($('style3d').value);
 $('fit3d').onclick=()=>engine?.fit();$('frameSelection3d').onclick=()=>engine?.frameSelection();
 $('reset3d').onclick=()=>{$('camera3d').value='ortho';engine?.reset();};
 $('hideWall3d').onclick=()=>engine?.hideWall();$('showWalls3d').onclick=()=>engine?.showWalls();
 const section=()=>{const value=Number($('sectionHeight').value);$('sectionValue').textContent=value.toFixed(2)+' m';$('sectionHeight').disabled=!$('sectionEnabled').checked;try{engine?.cut($('sectionEnabled').checked?value:Infinity);}catch(e){fail(e);}};
 $('sectionEnabled').onchange=section;$('sectionHeight').oninput=section;
 const responsive=()=>{$('view-split').disabled=compact.matches;$('view-split').title=compact.matches?'Amplía la ventana para mostrar ambas vistas':'Plano y modelo simultáneos';if(compact.matches&&mode==='split')layout('3d');};compact.addEventListener('change',responsive);responsive();
 return {enter(){active=true;if(mode!=='2d')void ensure();},leave(){active=false;stop();},
  update(){if(!active||mode==='2d')return;if(sceneId!==api.id()||!engine){if(!loading)void ensure();return;}try{engine.update(api.project(),api.id(),api.selection());}catch(e){stop();fail(e);}},
  select(sel){engine?.select(sel);},mode:()=>mode};
}
