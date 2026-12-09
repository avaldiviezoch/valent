import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
// A presentation resource only. Never reads or writes a user's architectural model.
export function mountHero(host){
 let alive=true,frame=0,renderer,model;const cleanup=[];
 if(navigator.connection?.saveData||navigator.deviceMemory&&navigator.deviceMemory<=2)return ()=>{};
 try{
  const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-9,9,8,-8,.1,100);
  const target=new THREE.Vector3(0,.5,0),origin=new THREE.Vector3(12,11,14);
  camera.position.copy(origin);camera.lookAt(target);
  renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.2;
  host.append(renderer.domElement);renderer.domElement.setAttribute('aria-hidden','true');
  scene.add(new THREE.HemisphereLight(0xfff7e9,0x707971,3));
  const light=new THREE.DirectionalLight(0xfff2db,4);light.position.set(-5,12,7);light.castShadow=true;light.shadow.mapSize.set(1024,1024);Object.assign(light.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:.1,far:40});light.shadow.normalBias=.03;light.shadow.bias=-.0003;light.shadow.radius=4;scene.add(light);
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.ShadowMaterial({opacity:.13}));ground.rotation.x=-Math.PI/2;ground.position.y=-.31;ground.receiveShadow=true;scene.add(ground);
  function draw(){if(alive)renderer.render(scene,camera);}
  function resize(){if(!alive)return;const {width,height}=host.getBoundingClientRect();if(!width||!height)return;const aspect=width/height,span=fitSpan(aspect);camera.left=-span*aspect;camera.right=span*aspect;camera.top=span;camera.bottom=-span;camera.updateProjectionMatrix();renderer.setSize(width,height);draw();}
  const observer=new ResizeObserver(resize);observer.observe(host);cleanup.push(()=>observer.disconnect());
  // Orbit the existing camera: the model, lighting and metric editor remain untouched.
  const surface=host.closest('.homeScreen')||host,reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const yawLimit=.38,pitchLimit=.14,orbit=new THREE.Spherical().setFromVector3(origin.clone().sub(target));
  let yaw=0,pitch=0,wantedYaw=0,wantedPitch=0,lastTime=0;
  function position(){camera.position.setFromSphericalCoords(orbit.radius,orbit.phi+pitch,orbit.theta+yaw).add(target);camera.lookAt(target);}
  function fitSpan(aspect){
   if(!model)return 8.8;
   // Fit the entire allowed orbit, so the orthographic scale never pumps with the pointer.
   const box=new THREE.Box3().setFromObject(model),point=new THREE.Vector3();let span=8.8;
   for(const turn of [-yawLimit,0,yawLimit])for(const tilt of [-pitchLimit,0,pitchLimit]){
    camera.position.setFromSphericalCoords(orbit.radius,orbit.phi+tilt,orbit.theta+turn).add(target);camera.lookAt(target);camera.updateMatrixWorld();
    for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z]){
     point.set(x,y,z).applyMatrix4(camera.matrixWorldInverse);span=Math.max(span,Math.abs(point.x)*1.12/aspect,Math.abs(point.y)*1.12);
    }
   }
   position();return span;
  }
  function animate(time){
   frame=0;if(!alive||document.hidden)return;
   const dt=Math.min(64,lastTime?time-lastTime:16);lastTime=time;
   const ease=1-Math.exp(-dt/120);
   yaw+=(wantedYaw-yaw)*ease;pitch+=(wantedPitch-pitch)*ease;
   const settled=Math.abs(wantedYaw-yaw)+Math.abs(wantedPitch-pitch)<.0001;
   if(settled){yaw=wantedYaw;pitch=wantedPitch;lastTime=0;}
   position();draw();if(!settled)frame=requestAnimationFrame(animate);
  }
  function schedule(){if(alive&&!frame&&!document.hidden&&!renderer.domElement.hidden)frame=requestAnimationFrame(animate);}
  function move(e){
   if(reduce.matches||!alive||e.pointerType==='touch'||document.querySelector('dialog[open]'))return;
   const b=surface.getBoundingClientRect();if(!b.width||!b.height)return;
   const x=THREE.MathUtils.clamp((e.clientX-b.left)/b.width*2-1,-1,1);
   const y=THREE.MathUtils.clamp((e.clientY-b.top)/b.height*2-1,-1,1);
   wantedYaw=x*yawLimit;wantedPitch=y*pitchLimit;schedule();
  }
  function reset(){wantedYaw=0;wantedPitch=0;schedule();}
  function stop(){cancelAnimationFrame(frame);frame=0;lastTime=0;yaw=pitch=wantedYaw=wantedPitch=0;camera.position.copy(origin);camera.lookAt(target);if(!document.hidden)draw();}
  function preference(){if(reduce.matches)stop();}
  function visibility(){if(document.hidden)stop();else draw();}
  surface.addEventListener('pointermove',move,{passive:true});surface.addEventListener('pointerleave',reset);
  window.addEventListener('blur',stop);document.addEventListener('visibilitychange',visibility);reduce.addEventListener('change',preference);
  cleanup.push(()=>{surface.removeEventListener('pointermove',move);surface.removeEventListener('pointerleave',reset);window.removeEventListener('blur',stop);document.removeEventListener('visibilitychange',visibility);reduce.removeEventListener('change',preference);});
  const onLost=e=>{e.preventDefault();cancelAnimationFrame(frame);frame=0;lastTime=0;host.querySelector('.modelFallback').hidden=false;renderer.domElement.hidden=true;};renderer.domElement.addEventListener('webglcontextlost',onLost);cleanup.push(()=>renderer.domElement.removeEventListener('webglcontextlost',onLost));
  new GLTFLoader().load(new URL('../models/maqueta.glb',import.meta.url).href,gltf=>{if(!alive){dispose(gltf.scene);return;}model=gltf.scene;model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});scene.add(model);host.querySelector('.modelFallback').hidden=true;resize();},undefined,()=>{renderer.domElement.hidden=true;});
  resize();
  return ()=>{alive=false;cancelAnimationFrame(frame);cleanup.forEach(fn=>fn());dispose(scene);renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove();host.querySelector('.modelFallback').hidden=false;};
 }catch{renderer?.dispose();renderer?.domElement.remove();cleanup.forEach(fn=>fn());return ()=>{alive=false;};}
}
function dispose(root){const geometry=new Set(),materials=new Set();root.traverse(o=>{if(o.geometry)geometry.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:o.material?[o.material]:[])materials.add(m);});for(const g of geometry)g.dispose();for(const m of materials){for(const v of Object.values(m))if(v?.isTexture)v.dispose();m.dispose();}}
