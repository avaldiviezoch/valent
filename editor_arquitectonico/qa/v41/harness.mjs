import {mountStudio3D} from '../../assets/runtime/studio3d.js';
const $=id=>document.getElementById(id),data=await (await fetch('../../fixtures/v4-qa.json')).json();
// This page exercises only synthetic in-memory geometry. No app/storage/cloud imports.
let failNext=false,delayMs=0,issues=[],cut=false,baseline=JSON.stringify(data),engine;
const invariant=()=>{$('invariant').textContent=JSON.stringify(data)===baseline?'JSON canónico: idéntico al punto de control':'JSON canónico: CAMBIO INESPERADO';};
function workerFactory(){
 const real=new Worker(new URL('../../assets/runtime/geometry-worker.js',import.meta.url),{type:'module'}),failures=new Set(),timers=new Set(),handle={onmessage:null,onerror:null,postMessage(message){if(failNext&&message.task.kind==='walls'){failNext=false;failures.add(message.id);}real.postMessage(message);},terminate(){for(const timer of timers)clearTimeout(timer);timers.clear();real.terminate();}};
 real.onmessage=({data})=>{const timer=setTimeout(()=>{timers.delete(timer);handle.onmessage?.({data:failures.delete(data.id)?{id:data.id,ok:false,message:'Fallo simulado y localizado de QA',diagnostics:[],ms:0}:data});},delayMs);timers.add(timer);};real.onerror=e=>handle.onerror?.(e);return handle;
}
engine=mountStudio3D($('threeCanvas'),{workerFactory,onSelect:()=>{},onError:message=>$('result').textContent=message,onDiagnostics:rows=>{issues=rows;const failed=rows.filter(i=>i.kind==='failed');$('result').textContent=failed.length?`${failed.length} componente fallido · última geometría válida: ${failed[0].retained?'conservada':'ausente'}`:'Geometría completa, sin componentes fallidos';$('result').dataset.failed=String(!!failed.length);invariant();},onContext:state=>{$('context').textContent=state==='lost'?'Contexto WebGL perdido · modelo intacto':'Contexto WebGL restaurado';invariant();}});
engine.update(data,'fixture-A',null);
$('fail').onclick=()=>{failNext=true;data.walls[0].height+=.05;baseline=JSON.stringify(data);engine.update(data,'fixture-A',null);};
$('retry').onclick=()=>{engine.retry(issues.find(i=>i.kind==='failed')?.key);invariant();};
let extension;const context=()=>{const canvas=$('threeCanvas').querySelector('canvas');return canvas.getContext('webgl2').getExtension('WEBGL_lose_context');};
$('lost').onclick=()=>{extension=context();if(extension)extension.loseContext();else $('context').textContent='Extensión de prueba no disponible';};
$('restore').onclick=()=>extension?.restoreContext();
$('cut').onclick=()=>{cut=!cut;engine.cut(cut?1.2:Infinity);invariant();};
$('topPending').onclick=()=>{delayMs=500;engine.update(data,'fixture-slow',null);engine.camera('top');invariant();};
$('switch').onclick=()=>{engine.update({...structuredClone(data),walls:[],doors:[],windows:[],floors:[],objects:[]},'fixture-B',null);engine.update(data,'fixture-A',null);invariant();};
window.addEventListener('pagehide',()=>engine.dispose(),{once:true});
