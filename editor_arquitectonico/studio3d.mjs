import {cabinetPanels} from './furniture.mjs';
import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {wallComponents,geometrySignature,openingProfile} from './geometry3d.mjs';
import {at} from './core.mjs';
import {createGeometryJobs} from './geometry-jobs.mjs';
import {createArchitecturalRendering} from './architectural-rendering.mjs';
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';
import {createAmbientOcclusion} from './ambient-occlusion.mjs';

// Explicit resource owner: one mount per active project/view; nothing is persisted.
export function mountStudio3D(host,{onSelect,onError,onDiagnostics=()=>{},onContext=()=>{},workerFactory=()=>new Worker(new URL('./geometry-worker.js?v=4.1.3-dev.2',import.meta.url),{type:'module'})}){
 const scene=new T.Scene();scene.background=new T.Color('#eeefea');
 const renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'default'});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false;
 renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;
 renderer.domElement.tabIndex=0;renderer.domElement.setAttribute('aria-label','Vista 3D. Arrastra para orbitar; rueda para zoom; botón derecho para desplazar.');host.append(renderer.domElement);
 const physical=createArchitecturalRendering(renderer,scene);
 const root=new T.Group();scene.add(root);let camera,controls,cameraKind='ortho',alive=true,frame=0,origin=null,model=null,selection=null,cut=Infinity,technical=false,architectural=false,qualityLevel='normal',presentationMs=0,projectId=null;
 const hidden=new Set(),entries=new Map(),raycaster=new T.Raycaster(),pointer=new T.Vector2();let down=null,wallBuilds=0,lastBuildMs=0,lastMainMs=0,lastTask='ninguna',draws=0,pending=0,contextLost=false,needsFrame=true,cutTimer=0;
 const desired=new Map(),issues=new Map();
 let occlusionEnabled=true,occlusion=null,finishPreview=null,preparing=false,environmentReady=false,environmentPending=false;const environmentAbort=new AbortController();
 const selectionBox=new T.Box3Helper(new T.Box3(),0x176c63);selectionBox.visible=false;scene.add(selectionBox);
 const jobs=createGeometryJobs({workerFactory,onPending:n=>{pending=n;if(alive){if(!n&&model)finishUpdate(selection);invalidate();}}});
 const mats=new Map(),bounds=new T.Box3(),status=document.getElementById('threeStatus'),metrics=document.getElementById('threeMetrics');
 const ground=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShadowMaterial({opacity:.1}));ground.rotation.x=-Math.PI/2;ground.position.y=-.085;ground.receiveShadow=true;scene.add(ground);
 const hemi=new T.HemisphereLight(0xfff9ed,0x929b90,2.8);scene.add(hemi);
 const sun=new T.DirectionalLight(0xfff5e5,3);sun.position.set(-8,14,10);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.015;sun.shadow.bias=-.0001;scene.add(sun,sun.target);
 function material(key,color,extra={}){if(!mats.has(key)){const mat=new T.MeshStandardMaterial({color,roughness:.88,metalness:0,...extra});mat.name=key;mats.set(key,mat);}return mats.get(key);}
 const wallMat=material('wall','#e6e3d9'),frameMat=material('frame','#a9a89b'),leafMat=material('leaf','#d3c6af'),glassMat=material('glass','#b7d8d8',{transparent:true,opacity:.26,depthWrite:false,side:T.DoubleSide}),neutral=material('object','#d7d8cf'),selectedMat=material('selected','#80b4a0',{emissive:'#12362b',emissiveIntensity:.2});
 const degradedMat=material('degraded','#d3a458');
 const flat=material('technical','#dae6e1',{roughness:1}),edgeMat=new T.LineBasicMaterial({color:'#53675e',transparent:true,opacity:.55});
 function meshGeometry(part){const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(part.positions instanceof Float32Array?part.positions:new Float32Array(part.positions),3));g.computeVertexNormals();const p=g.getAttribute('position'),uv=[];for(let i=0;i<p.count;i++){const n=g.getAttribute('normal'),horizontal=Math.abs(n.getY(i))>.9,tangent=Math.hypot(n.getX(i),n.getZ(i))||1;uv.push(horizontal?p.getX(i):(n.getZ(i)*p.getX(i)-n.getX(i)*p.getZ(i))/tangent,horizontal?p.getZ(i):p.getY(i));}g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeBoundingBox();g.computeBoundingSphere();return g;}
 function mesh(g,mat,parent,id,k,edges=false){const m=new T.Mesh(g,mat);m.userData={id,k,base:mat};m.castShadow=true;m.receiveShadow=true;parent.add(m);if(edges){const lines=new T.LineSegments(new T.EdgesGeometry(g,30),edgeMat);lines.visible=technical;m.add(lines);lines.userData.outline=true;}return m;}
 function disposeNode(node){node.traverse(o=>{o.geometry?.dispose();if(o.userData.issueHelper)o.material?.dispose();});node.removeFromParent();}
 function clear(){clearTimeout(cutTimer);jobs.clear();desired.clear();issues.clear();needsFrame=true;for(const e of entries.values())disposeNode(e.group);entries.clear();hidden.clear();origin=null;bounds.makeEmpty();}
 function draw(){frame=0;if(!alive||contextLost||preparing&&architectural||!camera||!host.clientWidth||!host.clientHeight)return;const started=performance.now();if(architectural&&qualityLevel!=='low'){occlusion??=createAmbientOcclusion(renderer,scene,camera);occlusion.render(camera,qualityLevel,occlusionEnabled);}else renderer.render(scene,camera);const renderMs=performance.now()-started;draws++;const info=renderer.info;metrics.textContent=`${info.render.triangles} triángulos · ${info.render.calls} draw calls · ${info.memory.geometries} geometrías · ${wallBuilds} generaciones de muros · ${lastBuildMs.toFixed(1)} ms última tarea (${lastTask}) · ${lastMainMs.toFixed(1)} ms preparar escena · ${draws} renders · ${pending} tareas pendientes · ${info.memory.textures} texturas GPU · ${renderMs.toFixed(1)} ms envío render CPU · ${presentationMs.toFixed(1)} ms cambio de estilo`;const delta=camera.position.clone().sub(controls.target);document.getElementById('orientation3d').textContent=`N ${((Math.atan2(delta.x,delta.z)*180/Math.PI+360)%360).toFixed(0)}° · altura Y`;}
 function invalidate(shadows=false){if(!alive)return;if(shadows)renderer.shadowMap.needsUpdate=true;if(!frame)frame=requestAnimationFrame(draw);}
 function resize(){if(!camera||!host.clientWidth||!host.clientHeight)return;const a=host.clientWidth/host.clientHeight;renderer.setSize(host.clientWidth,host.clientHeight);if(camera.isPerspectiveCamera){const factor=Math.max(1,1/a)/Math.max(1,1/camera.aspect);camera.position.sub(controls.target).multiplyScalar(factor).add(controls.target);camera.aspect=a;camera.far=Math.max(camera.far,camera.position.distanceTo(controls.target)*12);controls.update();}else{const previous=(camera.right-camera.left)/(camera.top-camera.bottom),half=(camera.top-camera.bottom)/2*Math.max(1,1/a)/Math.max(1,1/previous);camera.top=half;camera.bottom=-half;camera.left=-half*a;camera.right=half*a;}camera.updateProjectionMatrix();invalidate();}
 function frameBox(box,reset=false){if(box.isEmpty())box=new T.Box3(new T.Vector3(-2,0,-2),new T.Vector3(2,2.6,2));const size=box.getSize(new T.Vector3()),center=box.getCenter(new T.Vector3()),radius=Math.max(.1,size.length()/2),a=Math.max(.2,host.clientWidth/Math.max(1,host.clientHeight));
  let dir=reset?(cameraKind==='top'?new T.Vector3(0,1,.0001):new T.Vector3(1,1,1)):camera.position.clone().sub(controls.target);if(dir.length()<.001)dir.set(1,1,1);dir.normalize();
  const distance=radius/Math.sin(T.MathUtils.degToRad(22.5))*Math.max(1,1/a)*1.18;
  camera.position.copy(center).addScaledVector(dir,distance);controls.target.copy(center);camera.near=Math.max(.001,distance/10000);camera.far=Math.max(100,distance*12);camera.zoom=1;
  if(camera.isOrthographicCamera){const span=radius*1.25*Math.max(1,1/a);camera.top=span;camera.bottom=-span;camera.left=-span*a;camera.right=span*a;}else camera.aspect=a;
  controls.minDistance=Math.max(.05,radius*.03);controls.maxDistance=Math.max(100,radius*30);camera.updateProjectionMatrix();controls.update();invalidate();
 }
 function setCamera(kind){cameraKind=kind;const target=controls?.target.clone()||new T.Vector3(),position=camera?.position.clone()||new T.Vector3(8,8,10);controls?.dispose();camera=kind==='perspective'?new T.PerspectiveCamera(45,1,.01,1000):new T.OrthographicCamera(-10,10,10,-10,.01,1000);camera.position.copy(position);controls=new OrbitControls(camera,renderer.domElement);controls.target.copy(target);controls.enableDamping=false;controls.minPolarAngle=.01;controls.maxPolarAngle=Math.PI/2-.01;controls.screenSpacePanning=true;controls.addEventListener('change',()=>invalidate());frameBox(bounds,true);if(kind==='top'){const radius=Math.max(1,bounds.getSize(new T.Vector3()).length());camera.position.copy(controls.target).add(new T.Vector3(0,radius*3,.0001));controls.update();}resize();}
 function report(){onDiagnostics([...issues.values()].map(i=>({key:i.key,ids:i.ids,kind:i.kind,message:i.message,retained:i.retained})));}
 function put(key,signature,build){const old=entries.get(key);if(old?.signature===signature)return;const group=build();if(old)disposeNode(old.group);entries.set(key,{signature,group});root.add(group);}
 function putGeometry(key,signature,task,mat){
  if(desired.get(key)===signature)return;desired.set(key,signature);
  jobs.schedule(key,task,result=>{
   if(!alive||desired.get(key)!==signature)return;
   lastBuildMs=result.ms||0;lastTask=task.kind==='walls'?'muros':'piso';const old=entries.get(key),ids=task.kind==='walls'?task.walls.map(w=>w.id):[task.floor.id];
   if(result.ok){
    const group=new T.Group();for(const part of result.parts)if(part.positions.length)mesh(meshGeometry(part),mat,group,part.id,part.k,task.kind==='walls');
    if(old)disposeNode(old.group);entries.set(key,{signature,group});root.add(group);if(task.kind==='walls')wallBuilds++;
    if(result.diagnostics.length)issues.set(key,{key,ids,kind:'recovered',message:'Componente reconstruido con ajuste numérico controlado.',diagnostics:result.diagnostics});else issues.delete(key);
   }else{
    // Keep a successful previous mesh, explicitly amber and labelled as outdated.
    if(old?.signature){old.group.traverse(o=>{if(o.isMesh)o.userData.degraded=true;});}
    else{if(old)disposeNode(old.group);const points=task.kind==='walls'?task.walls.flatMap(w=>[new T.Vector3(w.x1-origin.x,0,w.y1-origin.y),new T.Vector3(w.x2-origin.x,w.height,w.y2-origin.y)]):task.floor.points.map(p=>new T.Vector3(p.x-origin.x,0,p.y-origin.y));const box=new T.Box3().setFromPoints(points).expandByScalar(.02),group=new T.Group();const helper=new T.Box3Helper(box,0xb17a2b);helper.userData.issueHelper=true;group.add(helper);root.add(group);entries.set(key,{signature:null,group});}
    issues.set(key,{key,ids,kind:'failed',message:result.message,retained:!!old?.signature,diagnostics:result.diagnostics,reproduce:task});
   }
   report();finishUpdate(selection);
  });
 }
 function addBox(group,id,k,pos,size,mat=neutral,component='surface'){const g=new T.BoxGeometry(...size),p=g.attributes.position,n=g.attributes.normal,uv=[];for(let i=0;i<p.count;i++)uv.push(Math.abs(n.getX(i))>.9?p.getZ(i):p.getX(i),Math.abs(n.getY(i))>.9?p.getZ(i):p.getY(i));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));const m=mesh(g,mat,group,id,k);m.userData.component=component;m.position.set(...pos);return m;}
 function openingGroup(o,k,w){const group=new T.Group(),profile=openingProfile(o,k,w),height=profile.top-profile.bottom;if(height<=0)return group;const pt=at(w,o.t),theta=Math.atan2(w.y2-w.y1,w.x2-w.x1),frame=Math.min(.045,o.width/8,height/8),depth=w.thick+.012;
  group.position.set(pt.x-origin.x,0,pt.y-origin.y);group.rotation.y=-theta;
  const box=(x,y,z,width,h,d,mat)=>addBox(group,o.id,k,[x,y,z],[width,h,d],mat);
  for(const x of [frame/2,o.width-frame/2])box(x,profile.bottom+height/2,0,frame,height,depth,frameMat);
  box(o.width/2,profile.top-frame/2,0,o.width-frame*2,frame,depth,frameMat);
  if(k==='windows'){box(o.width/2,profile.bottom+frame/2,0,o.width-frame*2,frame,depth,frameMat);box(o.width/2,profile.bottom+height/2,0,frame,height-frame*2,depth*.55,frameMat);box(o.width/2,profile.bottom+height/2,0,o.width-frame*2,height-frame*2,.012,glassMat);}
  else if(o.kind==='sliding'){for(let i=0;i<2;i++)box(frame+(o.width-frame*2)*(i+.5)/2,(profile.bottom+profile.top)/2,i?.018:-.018,(o.width-frame*2)/2,height-frame,.028,leafMat);}
  else{const leaf=(hinge,end,swing)=>{const width=Math.abs(end-hinge),pivot=new T.Group();pivot.position.set(hinge,profile.bottom,0);pivot.rotation.y=-Math.sign(end-hinge)*swing*Math.PI/2;group.add(pivot);addBox(pivot,o.id,k,[Math.sign(end-hinge)*width/2,(height-frame)/2,0],[width,height-frame,.035],leafMat);};if(o.kind==='double'){leaf(frame,o.width/2,o.swing);leaf(o.width-frame,o.width/2,-o.swing);}else leaf(o.hinge?o.width-frame:frame,o.hinge?frame:o.width-frame,o.swing);}
  return group;
 }
 function objectGroup(o){const group=new T.Group();group.position.set(o.x-origin.x,0,o.y-origin.y);group.rotation.y=-o.rotation*Math.PI/180;const w=o.width,d=o.depth,k='objects',id=o.id;
  if(o.kind==='cabinet-base'){for(const panel of cabinetPanels(o))addBox(group,id,k,panel.position,panel.size,panel.component==='hardware'?frameMat:neutral,panel.component);return group;}
  const box=(x,y,z,W,H,D,mat=neutral)=>addBox(group,id,k,[x*w,y,z*d],[W*w,H,D*d],mat),legs=h=>{for(const x of [-.4,.4])for(const z of [-.4,.4])box(x,h/2,z,.055,h,.055,frameMat);};
  if(o.kind==='bed'){box(0,.2,0,1,.32,1,frameMat);box(0,.43,0,.98,.18,.98);box(0,.65,-.46,1,.65,.08);for(const x of [-.24,.24])box(x,.56,-.3,.42,.1,.2);}
  else if(o.kind==='sofa'){box(0,.25,0,1,.3,1,frameMat);box(0,.47,0,.84,.15,.8);box(0,.7,-.42,1,.65,.16);for(const x of [-.45,.45])box(x,.55,0,.1,.55,1);}
  else if(['table','chair'].includes(o.kind)){const h=o.kind==='chair'?.45:.74;legs(h);box(0,h,0,1,.06,1);if(o.kind==='chair')box(0,.72,-.44,1,.55,.1);}
  else if(o.kind==='stairs'){for(let i=0;i<12;i++)box(0,(i+1)*.11,-.5+(i+.5)/12,1,(i+1)*.22,1/12);}
  else if(o.kind==='shower'){box(0,.035,0,1,.07,1);for(const x of [-.48,.48])box(x,1,0,.015,2,1,glassMat);}
  else if(o.kind==='toilet'){box(0,.22,.15,.72,.44,.65);box(0,.55,-.32,.88,.7,.25);}
  else if(o.kind==='sink'){box(0,.8,0,1,.12,1);box(0,.47,0,.8,.6,.8,frameMat);}
  else if(o.layer==='electric'||o.layer==='plumbing'){const h=o.kind==='light'?2.5:o.kind==='switch'?1.15:o.kind==='water'?.55:.15;box(0,h,0,1,.035,1,material(o.layer,o.layer==='electric'?'#c7ad72':'#83a8ae'));}
  else{const h={wardrobe:2.1,fridge:1.8,stove:.88,washer:.85,column:2.6}[o.kind]||.75;box(0,h/2,0,1,h,1);if(['wardrobe','fridge'].includes(o.kind))box(0,h/2,.505,.015,h*.9,.008,frameMat);}
  return group;
 }
 function lighting(){
  const low=qualityLevel==='low',size=architectural?(qualityLevel==='high'?2048:1024):1024;
  renderer.setPixelRatio(Math.min(devicePixelRatio,low?1:qualityLevel==='high'?1.5:1));renderer.shadowMap.enabled=!low;
  if(sun.shadow.mapSize.x!==size){sun.shadow.map?.dispose();sun.shadow.map=null;sun.shadow.mapSize.set(size,size);}
  sun.shadow.radius=architectural?3:1;sun.intensity=architectural?2.2:3;hemi.intensity=architectural?.6:2.8;
  renderer.toneMappingExposure=architectural?1:1.1;scene.background.set(architectural?'#e8e5df':'#eeefea');
 }
 function select(sel){
  if(finishPreview&&(sel?.id!==finishPreview.id||sel?.k!==finishPreview.k))finishPreview=null;
  selection=sel;let found=false;const box=new T.Box3(),byId=new Map();
  for(const k of ['walls','floors','objects','doors','windows'])for(const item of model?.[k]||[])byId.set(k+':'+item.id,item);
  physical.begin();
  root.traverse(o=>{if(!o.isMesh)return;const yes=o.userData.id===sel?.id&&o.userData.k===sel?.k;if(yes){found=true;box.expandByObject(o);}
   const entity=byId.get(o.userData.k+':'+o.userData.id),component=o.userData.component||'surface';
   const finish=finishPreview?.id===o.userData.id&&finishPreview.k===o.userData.k&&finishPreview.component===component?finishPreview.descriptor:entity?.finishes?.[component]||entity?.finishes?.surface;
   o.material=o.userData.degraded?degradedMat:yes&&!architectural?selectedMat:technical&&o.userData.k==='walls'?flat:architectural?physical.material(o.userData.base,finish):o.userData.base;
   o.castShadow=!(architectural&&(o.userData.base===glassMat||o.material.transmission>0));o.children.filter(c=>c.userData.outline).forEach(c=>c.visible=technical);
  });physical.end();selectionBox.visible=architectural&&found;if(found)selectionBox.box.copy(box).expandByScalar(.005);
  document.getElementById('frameSelection3d').disabled=!found;document.getElementById('hideWall3d').disabled=sel?.k!=='walls'||!found;invalidate();
 }
 async function prepareEnvironment(){
  if(environmentPending||environmentReady||!alive)return;environmentPending=true;preparing=true;status.textContent='Preparando HDRI local y shaders…';const start=performance.now();
  try{
   const response=await fetch(new URL('../environments/studio_small_09_1k.hdr',import.meta.url),{signal:environmentAbort.signal});if(!response.ok)throw Error('HDRI local no disponible');
   const bytes=await response.arrayBuffer();if(!alive)return;const texture=new HDRLoader().createDataTexture(bytes);texture.mapping=T.EquirectangularReflectionMapping;physical.photograph(texture);if(contextLost){environmentReady=true;return;}physical.activate(architectural);select(selection);
   if(!contextLost)await renderer.compileAsync(scene,camera);if(!alive)return;environmentReady=true;presentationMs=performance.now()-start;
  }catch(e){if(alive&&e.name!=='AbortError'){physical.activate(architectural);onError('HDRI no disponible; entorno procedural de respaldo. '+e.message);}}
  finally{environmentPending=false;preparing=false;if(alive){finishUpdate(selection);invalidate(true);}}
 }
 function update(data,id,sel){
  if(!alive)return;const started=performance.now(),newProject=id!==projectId;if(newProject){clear();projectId=id;}
  model=data;finishPreview=null;if(!origin){const pts=[...data.walls.flatMap(w=>[{x:w.x1,y:w.y1},{x:w.x2,y:w.y2}]),...data.floors.flatMap(f=>f.points),...data.objects];origin=pts.length?{x:(Math.min(...pts.map(p=>p.x))+Math.max(...pts.map(p=>p.x)))/2,y:(Math.min(...pts.map(p=>p.y))+Math.max(...pts.map(p=>p.y)))/2}:{x:0,y:0};}
  const keys=new Set(),walls=data.layers.architecture===false?[]:data.walls;
  for(const component of wallComponents(walls)){
   const ids=new Set(component.map(w=>w.id)),key='wall:'+component.map(w=>w.id).join('|'),doors=data.doors.filter(o=>ids.has(o.wall)),windows=data.windows.filter(o=>ids.has(o.wall)),localHidden=new Set([...hidden].filter(id=>ids.has(id)));keys.add(key);
   putGeometry(key,geometrySignature(component,doors,windows,cut,localHidden),{kind:'walls',walls:component,doors,windows,options:{hidden:[...localHidden],origin,cut}},wallMat);
  }
  for(const [k,items] of [['doors',data.doors],['windows',data.windows],['floors',data.floors],['objects',data.objects]])for(const o of items){if((k==='doors'||k==='windows')&&(data.layers.architecture===false||hidden.has(o.wall))||k==='floors'&&data.layers.floors===false||k==='objects'&&data.layers[o.layer]===false)continue;const key=k+':'+o.id,w=walls.find(w=>w.id===o.wall);if((k==='doors'||k==='windows')&&!w)continue;keys.add(key);
   const {finishes,...geometryItem}=o;const signature=JSON.stringify([geometryItem,k==='floors'?[walls.map(w=>[w.id,w.x1,w.y1,w.x2,w.y2,w.thick]),data.doors.map(d=>[d.wall,d.t,d.width])]:w]);
   if(k==='floors')putGeometry(key,signature,{kind:'floor',floor:o,walls,doors:data.doors,options:{origin}},material('floor:'+o.material+':'+o.color,o.color,{roughness:{wood:.75,tile:.5,concrete:.95,solid:.85}[o.material]??.85,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1}));
   else put(key,signature,()=>k==='objects'?objectGroup(o):openingGroup(o,k,w));
  }
  jobs.retain(keys);
  for(const key of desired.keys())if(!keys.has(key)){desired.delete(key);issues.delete(key);}
  for(const [key,entry] of entries)if(!keys.has(key)){disposeNode(entry.group);entries.delete(key);}
  lastMainMs=performance.now()-started;report();finishUpdate(sel);
 }
 function finishUpdate(sel){
  if(!pending){const used=new Set();root.traverse(o=>{if(o.isMesh)used.add(o.userData.base);});for(const [key,mat] of mats)if(key.startsWith('floor:')&&!used.has(mat)){physical.release(mat);mat.dispose();mats.delete(key);}}

  bounds.setFromObject(root);const size=bounds.isEmpty()?new T.Vector3(4,2.6,4):bounds.getSize(new T.Vector3()),center=bounds.isEmpty()?new T.Vector3():bounds.getCenter(new T.Vector3()),span=Math.max(size.x,size.z,2);
  ground.scale.set(span*1.8,span*1.8,1);ground.position.x=center.x;ground.position.z=center.z;sun.target.position.copy(center);sun.position.copy(center).add(new T.Vector3(-span,span*1.5,span));Object.assign(sun.shadow.camera,{left:-span,right:span,top:span,bottom:-span,near:.1,far:span*6+20});sun.shadow.camera.updateProjectionMatrix();
  status.textContent=preparing?'Preparando HDRI local y shaders…':pending?'Actualizando geometría en segundo plano…':bounds.isEmpty()?'Proyecto vacío · dibuja en 2D para visualizarlo aquí.':'Modelo en metros · edición mediante comandos 2D';document.getElementById('showWalls3d').disabled=!hidden.size;select(sel);if(needsFrame&&!pending&&!bounds.isEmpty()){frameBox(bounds,true);needsFrame=false;}invalidate(true);
 }
 const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(host);
 const downHandler=e=>{down={x:e.clientX,y:e.clientY,button:e.button};renderer.domElement.focus();};
 const upHandler=e=>{if(!down||down.button!==0||Math.hypot(e.clientX-down.x,e.clientY-down.y)>4){down=null;return;}down=null;const b=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);raycaster.setFromCamera(pointer,camera);const hit=raycaster.intersectObjects(root.children,true).find(h=>h.object.isMesh&&h.object.userData.id);onSelect(hit?{id:hit.object.userData.id,k:hit.object.userData.k}:null);};
 const lost=e=>{e.preventDefault();contextLost=true;cancelAnimationFrame(frame);frame=0;onContext('lost');};
 const restored=()=>{if(!alive)return;contextLost=false;try{occlusion?.dispose();occlusion=null;physical.restore(architectural&&environmentReady);onContext('restored');resize();invalidate(true);}catch(e){onError(e.message);}};
 renderer.domElement.addEventListener('pointerdown',downHandler);renderer.domElement.addEventListener('pointerup',upHandler);renderer.domElement.addEventListener('webglcontextlost',lost);renderer.domElement.addEventListener('webglcontextrestored',restored);
 setCamera('ortho');
 return {update,select,resize,ao(value){occlusionEnabled=!!value;invalidate(true);},previewFinish(sel,component,descriptor){finishPreview=descriptor?{...sel,component,descriptor}:null;select(selection);invalidate(true);},retry(key){for(const [id,issue] of issues)if(!key||key===id){desired.delete(id);issues.delete(id);}if(model)update(model,projectId,selection);},diagnostic(){const pick=(o,keys)=>Object.fromEntries(keys.filter(k=>o?.[k]!==undefined).map(k=>[k,o[k]])),safe=t=>t?{kind:t.kind,walls:t.walls?.map(w=>pick(w,['id','x1','y1','x2','y2','thick','height'])),doors:t.doors?.map(o=>pick(o,['id','wall','t','width','height','sillHeight'])),windows:t.windows?.map(o=>pick(o,['id','wall','t','width','height','sillHeight'])),floor:pick(t.floor,['id','points','color','material']),options:{origin:t.options?.origin,hidden:t.options?.hidden,...(Number.isFinite(t.options?.cut)?{cut:t.options.cut}:{})}}:undefined;return {format:'vivienda-geometry-diagnostic',version:1,units:'m',engine:'clipper-lib@6.4.2',issues:[...issues.values()].map(i=>({...i,reproduce:safe(i.reproduce)}))};},quality(value){qualityLevel=['low','normal','high'].includes(value)?value:'normal';if(qualityLevel==='low'){occlusion?.dispose();occlusion=null;}lighting();resize();invalidate(true);},camera:kind=>setCamera(kind),fit:()=>frameBox(bounds),reset:()=>{setCamera('ortho');frameBox(bounds,true);},frameSelection(){const b=new T.Box3();root.traverse(o=>{if(o.isMesh&&o.userData.id===selection?.id)b.expandByObject(o);});if(!b.isEmpty())frameBox(b);},
  cut(value){cut=value;clearTimeout(cutTimer);cutTimer=setTimeout(()=>{if(alive&&model)update(model,projectId,selection);},100);renderer.clippingPlanes=Number.isFinite(value)?[new T.Plane(new T.Vector3(0,-1,0),value+1e-5)]:[];invalidate(true);},style(value){if(contextLost)throw Error('Espera a que WebGL se restaure o vuelve a 2D.');const started=performance.now(),next=value==='architectural';physical.activate(next&&environmentReady);architectural=next;technical=value==='technical';if(!next){occlusion?.dispose();occlusion=null;}if(next&&!environmentReady)void prepareEnvironment();lighting();select(selection);presentationMs=performance.now()-started;invalidate(true);},hideWall(){if(selection?.k==='walls'){hidden.add(selection.id);update(model,projectId,selection);}},showWalls(){hidden.clear();if(model)update(model,projectId,selection);},
  dispose(){if(!alive)return;alive=false;environmentAbort.abort();occlusion?.dispose();occlusion=null;selectionBox.geometry.dispose();selectionBox.material.dispose();jobs.dispose();cancelAnimationFrame(frame);resizeObserver.disconnect();controls?.dispose();renderer.domElement.removeEventListener('pointerdown',downHandler);renderer.domElement.removeEventListener('pointerup',upHandler);renderer.domElement.removeEventListener('webglcontextlost',lost);renderer.domElement.removeEventListener('webglcontextrestored',restored);clear();physical.dispose();ground.geometry.dispose();ground.material.dispose();for(const m of mats.values())m.dispose();edgeMat.dispose();sun.shadow.dispose();renderer.renderLists.dispose();renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove();model=null;}
 };
}
