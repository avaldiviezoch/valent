import {mountStudio3D} from '../../assets/runtime/studio3d.js?v=4.1.3-dev.2';
const $=id=>document.getElementById(id);let engine,data,baseline,opened=false,cut=false,extension;
const invariant=()=>{$('invariant').textContent=JSON.stringify(data)===baseline?'JSON canónico: idéntico al punto de control':'CAMBIO INESPERADO DEL JSON';};
function mount(){engine=mountStudio3D($('threeCanvas'),{onSelect:selection=>{engine.select(selection);$('pick').textContent=selection?`Selección: ${selection.k} / ${selection.id}`:'Sin selección';invariant();},onError:message=>$('result').textContent=message,onDiagnostics:issues=>{$('result').textContent=issues.length?issues.map(i=>i.message).join(' · '):'Geometría completa';invariant();},onContext:state=>{$('context').textContent=state;invariant();}});engine.update(data,$('fixture').value,null);engine.style($('style').value);engine.quality($('quality').value);}
async function load(){engine?.dispose();data=await(await fetch(`../../fixtures/${$('fixture').value}.json`)).json();baseline=JSON.stringify(data);opened=cut=false;$('finish').value=data.floors[0].material;mount();invariant();}
$('ao').onchange=()=>{engine.ao($('ao').checked);invariant();};
$('fixture').onchange=()=>void load();
$('style').onchange=()=>{engine.style($('style').value);invariant();};$('quality').onchange=()=>{engine.quality($('quality').value);invariant();};
$('finish').onchange=()=>{data.floors[0].material=$('finish').value;baseline=JSON.stringify(data);engine.update(data,$('fixture').value,null);invariant();};
$('open').onclick=()=>{opened=!opened;if(opened)for(const wall of data.walls.slice(1,3)){engine.select({k:'walls',id:wall.id});engine.hideWall();}else engine.showWalls();engine.select(null);invariant();};
$('cut').onclick=()=>{cut=!cut;engine.cut(cut?1.2:Infinity);invariant();};
$('lost').onclick=()=>{extension=$('threeCanvas').querySelector('canvas').getContext('webgl2').getExtension('WEBGL_lose_context');extension?.loseContext();};$('restore').onclick=()=>extension?.restoreContext();
$('switch').onclick=()=>{engine.update({...structuredClone(data),walls:[],doors:[],windows:[],floors:[],objects:[]},'fixture-empty',null);engine.update(data,$('fixture').value,null);opened=false;invariant();};
$('remount').onclick=()=>{engine.dispose();opened=cut=false;mount();invariant();};
window.addEventListener('pagehide',()=>engine?.dispose(),{once:true});await load();
