import 'fake-indexeddb/auto';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import * as T from 'three';
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';
import {MATERIALS,finishDefaults,validateFinishes,finishImage,finishPeriod,sampleFinish} from './materials.mjs';
import {cabinetPanels,validateCabinet} from './furniture.mjs';
import {validate,copy} from './core.mjs';
import * as DB from './storage.mjs';
import {createArchitecturalRendering} from './architectural-rendering.mjs';

const legacy=JSON.parse(fs.readFileSync('fixtures/kitchen-base-qa.json')),before=JSON.stringify(legacy);
const normalized=validate(legacy);assert.equal(JSON.stringify(legacy),before);assert(!normalized.floors[0].finishes);
const data=validate(JSON.parse(fs.readFileSync('fixtures/v413-kitchen-qa.json'))),original=copy(data);
for(const preset of MATERIALS){const m=finishDefaults(preset.id);validateFinishes({surface:m});assert.equal(finishImage(m,32).color.length,32*32*4);}
const m={...finishDefaults('walnut-dark'),scale:2,rotation:90,vendor:{unknown:true}};
const changed=copy(data);changed.floors[0].finishes.surface=m;changed.unknown={keep:'yes'};changed.objects[0].unknownObject=[1,2,3];
assert.deepEqual(validate(JSON.parse(JSON.stringify(changed))),changed);
assert.deepEqual(data,original);assert.deepEqual(changed.walls,data.walls);assert.deepEqual(changed.floors[0].points,data.floors[0].points);
const future={id:'future-material',someFutureField:{keep:1}};validateFinishes({future_component:future});assert.deepEqual(future.someFutureField,{keep:1});
for(const bad of [{scale:0},{roughness:2},{metalness:NaN},{pieceWidth:-1},{groutWidth:.03,pieceWidth:.02},{pattern:'bad'},{texture:'https://remote/texture'},{id:'../../escape'},{color:'red'}])assert.throws(()=>validateFinishes({surface:{...m,...bad}}));
assert.throws(()=>validateFinishes({surface:{...m,pattern:'herringbone',pieceLength:1.1}}));
const herring={...m,scale:1,pattern:'herringbone',pieceWidth:.2,pieceLength:1.2};validateFinishes({surface:herring});
assert.equal(sampleFinish(herring,.1,.1).vertical,false);assert.equal(sampleFinish(herring,1.3,.1).vertical,true);
assert.deepEqual(finishPeriod(herring),[2.4,2.4]);assert.deepEqual(finishImage(m,32),finishImage(m,32));
const cabinet=data.objects.find(o=>o.kind==='cabinet-base'),panels=cabinetPanels(cabinet);
assert.equal(panels.filter(p=>p.component==='doors').length,2);assert.equal(panels.filter(p=>p.component==='countertop').length,1);
assert.equal(Math.max(...panels.map(p=>p.position[1]+p.size[1]/2)),cabinet.height);
assert.equal(Math.min(...panels.map(p=>p.position[1]-p.size[1]/2)),0);
assert(Math.abs(Math.max(...panels.map(p=>p.position[0]+p.size[0]/2))-(cabinet.width+.02)/2)<1e-10);
const elevated={...cabinet,height:1.1,elevation:.4,width:1.2};const elevatedPanels=cabinetPanels(elevated);assert(Math.abs(Math.max(...elevatedPanels.map(p=>p.position[1]+p.size[1]/2))-1.5)<1e-10);
for(const bad of [{height:null},{height:.1},{boardThickness:.5},{width:.1},{elevation:-1}])assert.throws(()=>validateCabinet({...cabinet,...bad}));
assert.deepEqual(data,original,'Panel generation must not alter the project');

const renderer={capabilities:{getMaxAnisotropy:()=>8}},scene=new T.Scene(),rendering=createArchitecturalRendering(renderer,scene),base=new T.MeshStandardMaterial();base.name='floor:wood:#f0e5d3';
let releases=0;
for(let i=0;i<40;i++){rendering.begin();const mat=rendering.material(base,{...m,rotation:i});mat.addEventListener('dispose',()=>releases++);assert.equal(mat.map.colorSpace,T.SRGBColorSpace);assert.equal(mat.bumpMap.colorSpace,T.NoColorSpace);assert.equal(mat.map.repeat.x,1/(finishPeriod(m)[0]*m.scale));rendering.end();assert.equal(rendering.stats().customMaterials,1);}
assert.equal(releases,39);assert.equal(rendering.stats().customSources,1,'Scale/rotation must reuse baked sources');rendering.begin();rendering.end();assert.equal(releases,40);rendering.dispose();base.dispose();

const db=await DB.openDB(),record=await DB.create(db,data);const revision=await DB.save(db,record.id,changed,record.revision);
assert.deepEqual((await DB.get(db,record.id)).data,changed);
const clone=await DB.create(db,copy(changed));assert.notEqual(clone.id,record.id);assert.deepEqual(clone.data,changed);
const undo=await DB.save(db,record.id,data,revision),redo=await DB.save(db,record.id,changed,undo);assert(redo>undo);
db.close();const reopened=await DB.openDB();assert.deepEqual((await DB.get(reopened,record.id)).data,changed);assert.deepEqual((await DB.get(reopened,clone.id)).data,changed);reopened.close();
const bytes=fs.readFileSync('assets/environments/studio_small_09_1k.hdr'),manifest=JSON.parse(fs.readFileSync('assets/environments/manifest.json'));
assert.equal(createHash('sha256').update(bytes).digest('hex'),manifest.sha256);assert.equal(manifest.license,'CC0-1.0');
const texture=new HDRLoader().createDataTexture(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength));assert.equal(texture.image.width,1024);assert.equal(texture.image.height,512);texture.dispose();
console.log('PASS V4.1.3: historical JSON, optional finishes/extras, metric patterns, cabinet dimensions/elevation, bounded preview resources, real IndexedDB save/reopen/duplicate, undo/redo payloads and local licensed HDRI checksum/decode.');
