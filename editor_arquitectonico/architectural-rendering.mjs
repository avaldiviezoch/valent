import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

// Presentation resources only. No project data, storage, history or geometry jobs.
// Original procedural samples; one UV unit is one metre in the floor geometry.
export function surfaceSample(kind,size=256){
 if(!Number.isInteger(size)||size<16||size>512)throw Error('Resolución de textura fuera del presupuesto');
 if(!['wood','tile','concrete'].includes(kind))throw Error('Acabado no texturizado');
 const color=new Uint8Array(size*size*4),height=new Uint8Array(size*size*4),tau=Math.PI*2;
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const u=x/size,v=y/size,i=(y*size+x)*4;
  const noise=Math.sin(tau*(31*u+17*v))*Math.sin(tau*(13*u-29*v));
  let rgb,h;
  if(kind==='wood'){
   // Six 20cm planks in a 1.2m repeat, with staggered 1.2m end joints.
   const row=Math.floor(v*6),joint=v*6%1<.012||(u+(row%2)*.5)%1<.0025;
   const grain=Math.sin(tau*(v*62+Math.sin(tau*u)*.2+Math.sin(tau*u*3)*.08));
   const shade=1+grain*.07+noise*.018+Math.sin(row*7.1)*.05;
   rgb=joint?[90,72,52]:[184*shade,143*shade,99*shade];h=joint?85:180+grain*10;
  }else if(kind==='tile'){
   // Four 60cm pieces per 1.2m repeat; ~3mm grout.
   const joint=u*2%1<.005||v*2%1<.005,shade=noise*2;
   rgb=joint?[158,154,145]:[236+shade,234+shade,227+shade];h=joint?75:190+noise;
  }else{const shade=noise*7;rgb=[204+shade,202+shade,196+shade];h=160+noise*20;}
  for(let c=0;c<3;c++){color[i+c]=Math.round(rgb[c]);height[i+c]=Math.round(h);}color[i+3]=height[i+3]=255;
 }
 return {color,height,size,metres:1.2};
}

export function createArchitecturalRendering(renderer,scene,{environmentFactory=()=>new RoomEnvironment(),generatorFactory=()=>new T.PMREMGenerator(renderer)}={}){
 const variants=new Map(),textures=new Map();let environment=null,disposed=false;
 function ensureEnvironment(){
  if(environment||disposed)return;
  let room,generator;
  try{room=environmentFactory();generator=generatorFactory();environment=generator.fromScene(room,0,.1,100,{size:256});}
  finally{room?.dispose();generator?.dispose();}
 }
 function maps(kind){
  if(textures.has(kind))return textures.get(kind);
  const sample=surfaceSample(kind),make=(bytes,colorSpace)=>{
   const texture=new T.DataTexture(bytes,sample.size,sample.size,T.RGBAFormat);
   texture.colorSpace=colorSpace;texture.wrapS=texture.wrapT=T.RepeatWrapping;
   texture.repeat.set(1/sample.metres,1/sample.metres);texture.magFilter=T.LinearFilter;
   texture.minFilter=T.LinearMipmapLinearFilter;texture.generateMipmaps=true;
   texture.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());texture.needsUpdate=true;return texture;
  };
  const result={map:make(sample.color,T.SRGBColorSpace),bumpMap:make(sample.height,T.NoColorSpace)};textures.set(kind,result);return result;
 }
 function material(base){
  if(disposed)throw Error('Recursos gráficos liberados');
  if(variants.has(base))return variants.get(base);
  const key=base.name,mat=key==='glass'?new T.MeshPhysicalMaterial({color:'#edf5f3',roughness:.08,transmission:.75,thickness:.012,ior:1.5,side:T.DoubleSide}):base.clone();
  mat.name='architectural:'+key;mat.envMapIntensity=.85;
  if(key==='wall'){mat.color.set('#eeeae1');mat.roughness=.82;}
  if(key==='frame'){mat.color.set('#a9ada8');mat.metalness=.65;mat.roughness=.32;}
  if(key==='leaf'){mat.color.set('#bc9870');mat.roughness=.48;}
  if(key==='object'){mat.color.set('#d4cbbc');mat.roughness=.65;}
  if(key.startsWith('floor:')){
   const kind=key.split(':')[1];
   if(['wood','tile','concrete'].includes(kind)){Object.assign(mat,maps(kind));mat.bumpScale=kind==='tile'?.0015:kind==='wood'?.0008:.0005;}
   mat.roughness={wood:.48,tile:.28,concrete:.92,solid:.75}[kind]??.75;
  }
  variants.set(base,mat);return mat;
 }
 return {
  material,
  activate(enabled){if(disposed)return;if(enabled)ensureEnvironment();scene.environment=enabled?environment.texture:null;scene.environmentIntensity=enabled ? .8 : 1;},
  restore(enabled){if(disposed)return;scene.environment=null;environment?.dispose();environment=null;this.activate(enabled);},
  release(base){variants.get(base)?.dispose();variants.delete(base);},
  stats(){return {materials:variants.size,textures:textures.size*2,environment:!!environment};},
  dispose(){if(disposed)return;disposed=true;scene.environment=null;environment?.dispose();environment=null;for(const mat of variants.values())mat.dispose();variants.clear();for(const pair of textures.values())for(const texture of Object.values(pair))texture.dispose();textures.clear();}
 };
}
