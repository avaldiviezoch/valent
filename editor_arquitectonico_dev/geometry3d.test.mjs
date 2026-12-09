import assert from 'node:assert/strict';
import {buildWallShell,buildFloor,contains2D,toWorld,wallComponents,openingProfile} from './geometry3d.mjs';
import {blank,validate,area} from './core.mjs';
const wall=(id,x1,y1,x2,y2,thick=.15,height=2.6)=>({id,x1,y1,x2,y2,thick,height});
const close=(a,b,t=1e-7)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b}`);
function volume(parts){let total=0;for(const {positions:p} of parts)for(let i=0;i<p.length;i+=9){const [ax,ay,az,bx,by,bz,cx,cy,cz]=p.slice(i,i+9);total+=(ax*(by*cz-bz*cy)+ay*(bz*cx-bx*cz)+az*(bx*cy-by*cx))/6;}return total;}
function uniqueFaces(parts){const seen=new Set();for(const part of parts)for(let i=0;i<part.positions.length;i+=9){const p=part.positions.slice(i,i+9);assert.ok(p.every(Number.isFinite));const key=[p.slice(0,3),p.slice(3,6),p.slice(6,9)].map(v=>v.map(n=>n.toFixed(7)).join(',')).sort().join('|');assert.ok(!seen.has(key),'cara exterior duplicada');seen.add(key);}}
const w=wall('exact',0,0,3.45,0),data=validate({...blank(),walls:[w]});
const frozen=JSON.stringify(data),plain=buildWallShell(data.walls);close(volume(plain.parts),3.45*.15*2.6);uniqueFaces(plain.parts);assert.equal(JSON.stringify(data),frozen);
const door={id:'door',wall:w.id,t:.01,width:.9,swing:1,hinge:0,kind:'simple'},win={id:'window',wall:w.id,t:1.6,width:.8};
const opened=buildWallShell([w],[door],[win]);close(volume(opened.parts),3.45*.15*2.6-.9*.15*2.1-.8*.15*1.2);uniqueFaces(opened.parts);
assert.equal(contains2D(opened.bands.find(b=>b.low===0).footprint,{x:.3,y:0}),false);
assert.equal(contains2D(opened.bands.find(b=>b.low===.9).footprint,{x:1.8,y:0}),false);
assert.ok(contains2D(opened.bands.at(-1).footprint,{x:.3,y:0}),'dintel físico');
for(const walls of [
 [wall('a',0,0,4,0),wall('b',4,0,4,3)],
 [wall('a',0,0,4,0,.15,3),wall('b',2,0,2,3,.25,2.4)],
 [wall('a',-2,0,2,0,.2),wall('b',0,-2,0,2,.3)],
 [wall('a',-2,-2,1,1,.12),wall('b',1,1,3,-1,.22,3)],
 [wall('a',0,0,2,0),wall('b',2,0,4,0)],
 [wall('a',0,0,.001,0,.15)]
]){const shell=buildWallShell(walls);assert.ok(shell.parts.length);uniqueFaces(shell.parts);assert.ok(volume(shell.parts)>0);}
const two=buildWallShell([wall('a',0,0,2,0),wall('b',2,0,4,0)]);close(volume(two.parts),4*.15*2.6);assert.deepEqual(new Set(two.parts.map(p=>p.id)),new Set(['a','b']));
const cut=buildWallShell([w],[door],[win],{cut:1.4});close(volume(cut.parts),3.45*.15*1.4-.9*.15*1.4-.8*.15*.5);uniqueFaces(cut.parts);assert.ok(Math.max(...cut.parts.flatMap(p=>p.positions.filter((_,i)=>i%3===1)))<=1.4);
const separated=buildWallShell([wall('a',0,0,1,0),wall('b',1.01,0,2,0)]);assert.equal(contains2D(separated.bands[0].footprint,{x:1.005,y:0}),false);
assert.deepEqual(toWorld({x:-3,y:4},2.6,{x:-10,y:5}),[7,2.6,-1]);
const floor={id:'floor',points:[{x:0,y:0},{x:4,y:0},{x:4,y:1},{x:1,y:1},{x:1,y:4},{x:0,y:4}],color:'#e5ddd0',material:'wood'};
const f=buildFloor(floor);let topArea=0;for(let i=0;i<f.positions.length;i+=9){const p=f.positions.slice(i,i+9);topArea+=Math.abs((p[3]-p[0])*(p[8]-p[2])-(p[6]-p[0])*(p[5]-p[2]))/2;}close(topArea,area(floor.points));assert.equal(topArea,7);
const clipped=buildFloor(floor,{walls:[wall('edge',0,0,4,0,.2)]});assert.ok(!contains2D(clipped.polys,{x:2,y:.05}));
assert.equal(wallComponents([w,wall('far',20,20,21,20)]).length,2);
assert.equal(buildWallShell([w],[],[],{hidden:new Set([w.id])}).parts.length,0);
assert.equal(buildWallShell([]).parts.length,0);
assert.equal(openingProfile({},'windows',{height:1}).top,1);
const far=buildWallShell([wall('far',99990,-99990,99993.45,-99990)],[],[],{origin:{x:99990,y:-99990}});close(volume(far.parts),3.45*.15*2.6,1e-6);
console.log('PASS V4: envolventes métricas, huecos físicos/dinteles, L/T/cruz/diagonal, espesores/alturas, corte sin mutación, concavidad, IDs, sin caras duplicadas, separación real y origen relativo.');
import {Raycaster,Mesh,MeshBasicMaterial,BufferGeometry,Float32BufferAttribute,Vector3,DoubleSide} from 'three';
const material=new MeshBasicMaterial({side:DoubleSide});
const rayHits=(parts,x,y)=>{
 const meshes=parts.map(p=>new Mesh(new BufferGeometry().setAttribute('position',new Float32BufferAttribute(p.positions,3)),material));
 for(const m of meshes)m.updateMatrixWorld();
 const hits=new Raycaster(new Vector3(x,y,1),new Vector3(0,0,-1)).intersectObjects(meshes);
 for(const m of meshes)m.geometry.dispose();return hits.length;
};
assert.equal(rayHits(opened.parts,.3,1),0,'el raycast atraviesa el hueco de puerta');
assert.equal(rayHits(opened.parts,1.8,1.2),0,'el raycast atraviesa el hueco de ventana');
assert.ok(rayHits(opened.parts,.3,2.4)>0,'el raycast encuentra el dintel');
assert.ok(rayHits(opened.parts,1.8,.4)>0,'el raycast encuentra el antepecho');
material.dispose();
const independent=buildFloor({...floor,id:'other',points:floor.points.map(p=>({x:p.x+20,y:p.y-10}))});
assert.ok(independent.positions.every((n,i)=>i%3!==0||n>=20));
const chain=Array.from({length:120},(_,i)=>wall('large'+i,i*.5,0,(i+1)*.5,0));
const started=performance.now(),large=buildWallShell(chain),elapsed=performance.now()-started;
uniqueFaces(large.parts);close(volume(large.parts),60*.15*2.6,1e-5);assert.equal(large.parts.length,120);
console.log(`MEASURE Node: 120 muros conectados, ${large.parts.reduce((s,p)=>s+p.positions.length/9,0)} triángulos, ${elapsed.toFixed(1)} ms.`);
assert.equal(JSON.stringify(data),frozen,'corte, raycast y generación no modifican el modelo');
import {readFileSync} from 'node:fs';
const fixture=validate(JSON.parse(readFileSync(new URL('./fixtures/v4-qa.json',import.meta.url))));
const fixtureBefore=JSON.stringify(fixture),fixtureShell=buildWallShell(fixture.walls,fixture.doors,fixture.windows);
uniqueFaces(fixtureShell.parts);assert.equal(fixtureShell.parts.length,fixture.walls.length);
const signedArea=r=>r.slice(1).reduce((sum,p,i)=>sum+r[i][0]*p[1]-p[0]*r[i][1],0)/2;
const shellVolume=shell=>shell.bands.reduce((sum,b)=>sum+b.footprint.reduce((s,poly)=>s+poly.reduce((a,r)=>a+signedArea(r),0),0)*(b.high-b.low),0);
close(volume(fixtureShell.parts),shellVolume(fixtureShell),1e-6);
const varied=[wall('horizontal',-4,0,4,0,.15,3.2),wall('vertical',0,-3,0,3,.24,2.4),wall('diagonal',-4,-3,4,3,.2,2.8)];
const variedShell=buildWallShell(varied,[],[{id:'one',wall:'horizontal',t:.05,width:.8},{id:'two',wall:'horizontal',t:5,width:1.2}]);
uniqueFaces(variedShell.parts);close(volume(variedShell.parts),shellVolume(variedShell),1e-6);
assert.equal(JSON.stringify(fixture),fixtureBefore);
console.log('PASS V4: fixture residencial, múltiples aberturas, volúmenes de unión y alturas mixtas cruzadas.');

const doorwayFloor=buildFloor({...floor,points:[{x:0,y:-1},{x:4,y:-1},{x:4,y:1},{x:0,y:1}]},{walls:[w],doors:[door]});
assert.ok(contains2D(doorwayFloor.polys,{x:.3,y:0}),'piso continuo bajo el hueco de puerta');
assert.ok(!contains2D(doorwayFloor.polys,{x:1.2,y:0}),'piso recortado bajo muro sólido');
