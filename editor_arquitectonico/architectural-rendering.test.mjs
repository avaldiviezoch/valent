import assert from 'node:assert/strict';
import * as T from 'three';
import {surfaceSample,createArchitecturalRendering} from './architectural-rendering.mjs';

for(const kind of ['wood','tile','concrete']){
 const a=surfaceSample(kind),b=surfaceSample(kind);
 assert.deepEqual(a,b,'Samples must be deterministic across reopening');
 assert.equal(a.color.byteLength,256*256*4);assert.equal(a.height.byteLength,a.color.byteLength);
 assert.equal(a.metres,1.2);assert(a.color.some(n=>n!==255));
}
for(const size of [0,8,1024,NaN,16.5])assert.throws(()=>surfaceSample('wood',size));
assert.throws(()=>surfaceSample('unknown'));
const scene=new T.Scene(),renderer={capabilities:{getMaxAnisotropy:()=>16}};
let builds=0,roomsDisposed=0,generatorsDisposed=0,targetsDisposed=0;
const rendering=createArchitecturalRendering(renderer,scene,{
 environmentFactory:()=>({dispose(){roomsDisposed++;}}),
 generatorFactory:()=>({fromScene(){builds++;return {texture:new T.Texture(),dispose(){targetsDisposed++;}};},dispose(){generatorsDisposed++;}})
});
assert.equal(builds,0,'No environment allocation in the default technical/maquette view');
rendering.activate(true);const environment=scene.environment;
rendering.activate(false);assert.equal(scene.environment,null);
rendering.activate(true);assert.equal(scene.environment,environment);assert.equal(builds,1);
assert.equal(roomsDisposed,1);assert.equal(generatorsDisposed,1);
const wood=new T.MeshStandardMaterial({color:'#ded7c7',roughness:.75,side:T.DoubleSide});wood.name='floor:wood:#ded7c7';
const original=wood.toJSON(),physical=rendering.material(wood);
assert.equal(physical,rendering.material(wood),'Reuse across selection and style switching');
assert.notEqual(wood,physical);assert.deepEqual(wood.toJSON(),original,'Do not mutate base material');
assert.equal(physical.map.colorSpace,T.SRGBColorSpace);assert.equal(physical.bumpMap.colorSpace,T.NoColorSpace);
assert.equal(physical.map.repeat.x,1/1.2);assert.equal(physical.map.repeat.y,1/1.2);
assert.equal(physical.map.anisotropy,4);assert.equal(physical.side,T.DoubleSide);assert.equal(physical.polygonOffset,wood.polygonOffset);
const variants=[];for(const kind of ['wood','tile','concrete']){
 for(let i=0;i<10;i++){const base=wood.clone();base.name='floor:'+kind+':'+i;variants.push(base);rendering.material(base);}
}
assert.equal(rendering.stats().textures,6,'Texture budget independent of dimensions, colors and object count');
let materialDisposals=0;physical.addEventListener('dispose',()=>materialDisposals++);
rendering.release(wood);rendering.release(wood);assert.equal(materialDisposals,1);
for(const base of variants)rendering.release(base);assert.equal(rendering.stats().materials,0);
const glass=new T.MeshStandardMaterial();glass.name='glass';const realGlass=rendering.material(glass);
assert(realGlass.isMeshPhysicalMaterial);assert(realGlass.transmission>0);assert.equal(realGlass.ior,1.5);
rendering.restore(true);assert.equal(builds,2);assert.equal(targetsDisposed,1);assert.notEqual(scene.environment,environment);
rendering.dispose();rendering.dispose();assert.equal(scene.environment,null);assert.equal(targetsDisposed,2);
assert.equal(rendering.stats().materials,0);assert.equal(rendering.stats().textures,0);assert.throws(()=>rendering.material(wood));
let cleaned=0;const broken=createArchitecturalRendering(renderer,new T.Scene(),{environmentFactory:()=>({dispose(){cleaned++;}}),generatorFactory:()=>({fromScene(){throw Error('GPU unavailable');},dispose(){cleaned++;}})});
assert.throws(()=>broken.activate(true),/GPU unavailable/);assert.equal(cleaned,2);broken.dispose();
wood.dispose();glass.dispose();for(const base of variants)base.dispose();
console.log('PASS architectural rendering: metric/color-space textures, immutable bases, bounded cache, lazy IBL, restoration and idempotent disposal.');
