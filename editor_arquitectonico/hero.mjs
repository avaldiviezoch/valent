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
  function resize(){if(!alive)return;const {width,height}=host.getBoundingClientRect();if(!width||!height)return;const aspect=width/height,span=8.8;camera.left=-span*aspect;camera.right=span*aspect;camera.top=span;camera.bottom=-span;camera.updateProjectionMatrix();renderer.setSize(width,height);draw();}
  const observer=new ResizeObserver(resize);observer.observe(host);cleanup.push(()=>observer.disconnect());
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  function move(e){if(reduce.matches||!alive)return;const b=host.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;camera.position.set(origin.x+x*.65,origin.y-y*.35,origin.z-x*.5);camera.lookAt(target);cancelAnimationFrame(frame);frame=requestAnimationFrame(draw);}
  function reset(){camera.position.copy(origin);camera.lookAt(target);draw();}
  host.addEventListener('pointermove',move);host.addEventListener('pointerleave',reset);cleanup.push(()=>{host.removeEventListener('pointermove',move);host.removeEventListener('pointerleave',reset);});
  const onLost=e=>{e.preventDefault();host.querySelector('.modelFallback').hidden=false;renderer.domElement.hidden=true;};renderer.domElement.addEventListener('webglcontextlost',onLost);cleanup.push(()=>renderer.domElement.removeEventListener('webglcontextlost',onLost));
  new GLTFLoader().load(new URL('../models/maqueta.glb',import.meta.url).href,gltf=>{if(!alive){dispose(gltf.scene);return;}model=gltf.scene;model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});scene.add(model);host.querySelector('.modelFallback').hidden=true;resize();},undefined,()=>{renderer.domElement.hidden=true;});
  resize();
  return ()=>{alive=false;cancelAnimationFrame(frame);cleanup.forEach(fn=>fn());dispose(scene);renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove();host.querySelector('.modelFallback').hidden=false;};
 }catch{renderer?.dispose();renderer?.domElement.remove();cleanup.forEach(fn=>fn());return ()=>{alive=false;};}
}
function dispose(root){const geometry=new Set(),materials=new Set();root.traverse(o=>{if(o.geometry)geometry.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:o.material?[o.material]:[])materials.add(m);});for(const g of geometry)g.dispose();for(const m of materials){for(const v of Object.values(m))if(v?.isTexture)v.dispose();m.dispose();}}
