import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {buildWallShell,buildFloor} from './geometry3d.mjs';
import {normalizeRing,createClipping,ringArea} from './clipping3d.mjs';
import {validate,blank,copy} from './core.mjs';
import {runGeometryTask} from './geometry-worker.mjs';

const wall=(id,x1,y1,x2,y2,thick=.15,height=2.6)=>({id,x1,y1,x2,y2,thick,height});
const finite=s=>assert.ok(s.parts.every(p=>p.positions.every(Number.isFinite)));
const normalized=normalizeRing([[0,0],[0,0],[2,0],[2,1],[1,1],[0,1],[0,0]]);
assert.equal(normalized.length,5);assert.equal(ringArea(normalized),2);
assert.throws(()=>normalizeRing([[0,0],[NaN,1],[1,0]]),/finita/);
assert.throws(()=>normalizeRing([[0,0],[3,0],[0,3],[4,4]]),/autointersectado/);
for(const ws of [
 [wall('a',0,0,4,0),wall('b',0,0,4,0)],
 [wall('a',0,0,4,0),wall('b',4,0,0,0)],
 [wall('a',0,0,4,0),wall('b',2,0,6,0,.2,3.1)],
 [wall('a',0,0,4,0),wall('b',0,1e-6,4,1e-6)],
 [wall('a',-5,-8.6,5,-8.6),wall('b',-5,-8.6,5,-8.59,.2,2.4)],
 [wall('a',99990,99990,99994,99990),wall('b',99994,99990,99994,99993)]
]){const before=JSON.stringify(ws);finite(buildWallShell(ws));assert.equal(JSON.stringify(ws),before);}
for(let seed=1;seed<=150;seed++){
 let state=seed;const r=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296),walls=[];
 for(let i=0;i<7;i++){const x=5.4+(r()-.5)*1e-5,y=-8.6+(r()-.5)*1e-5,a=(i%3)*Math.PI/2+(r()-.5)*1e-5,l=.9+r();walls.push(wall('w'+i,x,y,x+Math.cos(a)*l,y+Math.sin(a)*l));}
 finite(buildWallShell(walls));
}
for(const n of [50,100,300,600]){
 const walls=Array.from({length:n},(_,i)=>wall('large'+i,i*.5,0,(i+1)*.5,0)),before=JSON.stringify(walls),start=performance.now(),s=buildWallShell(walls);
 finite(s);assert.equal(s.parts.length,n);assert.equal(JSON.stringify(walls),before);
 console.log(`MEASURE V4.1 ${n} walls: ${(performance.now()-start).toFixed(1)} ms, ${s.parts.reduce((t,p)=>t+p.positions.length/9,0)} triangles`);
}
const fixture=validate(JSON.parse(readFileSync(new URL('./fixtures/v4-qa.json',import.meta.url)))),original=JSON.stringify(fixture),past=[],future=[];let current=copy(fixture);
for(let i=0;i<60;i++){past.push(copy(current));current.walls[0].height=2.6+(i%8)*.05;current=validate(current);finite(buildWallShell(current.walls,current.doors,current.windows));}
while(past.length){future.push(copy(current));current=past.pop();finite(buildWallShell(current.walls,current.doors,current.windows));}assert.equal(JSON.stringify(current),original);
while(future.length){current=future.pop();finite(buildWallShell(current.walls,current.doors,current.windows));}
const invalid=validate(JSON.parse(readFileSync(new URL('./fixtures/v41-partial.json',import.meta.url))));
assert.throws(()=>buildFloor(invalid.floors.at(-1)),/autointersectado/);
const bad=runGeometryTask({kind:'floor',floor:invalid.floors.at(-1),walls:[],doors:[],options:{}});assert.equal(bad.ok,false);assert.equal(bad.diagnostics[0].operation,'difference');assert.equal(bad.diagnostics[0].stage,'input');
const good=runGeometryTask({kind:'walls',walls:fixture.walls,doors:fixture.doors,windows:fixture.windows,options:{}});assert.equal(good.ok,true);assert.ok(good.parts[0].positions instanceof Float32Array);
// A failed task cannot poison the next operation or alter source data.
assert.equal(runGeometryTask({kind:'walls',walls:fixture.walls,doors:fixture.doors,windows:fixture.windows,options:{}}).ok,true);assert.equal(JSON.stringify(fixture),original);
const clipping=createClipping(),hole=clipping.difference([[[[0,0],[4,0],[4,4],[0,4],[0,0]]]],[[[[1,1],[2,1],[2,2],[1,2],[1,1]]]]);assert.equal(hole[0].length,2);
console.log('PASS V4.1: overlaps/reversal/acute/far, 150 seeded degeneracies, 60 edits with undo/redo, invalid rings, worker result isolation and metric model invariance.');

for(const n of [50,100,300,600]){
 const walls=Array.from({length:n},(_,i)=>{const x=i%20*1.25-12.5,y=Math.floor(i/20)*1.25-8,a=i%4===0?Math.PI/4:i%2?Math.PI/2:0;return wall('grid'+i,x,y,x+Math.cos(a)*1.25,y+Math.sin(a)*1.25,[.12,.15,.2][i%3],[2.4,2.6,3][i%3]);});
 const before=JSON.stringify(walls),start=performance.now(),result=buildWallShell(walls);finite(result);assert.equal(result.parts.length,n);assert.equal(JSON.stringify(walls),before);
 console.log(`MEASURE V4.1 mixed ${n}: ${(performance.now()-start).toFixed(1)} ms, ${result.parts.reduce((s,p)=>s+p.positions.length/9,0)} triangles`);
}
