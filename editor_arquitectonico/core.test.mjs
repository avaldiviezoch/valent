import assert from 'node:assert/strict';
import * as G from './core.mjs';
const wall=(id,x1,y1,x2,y2)=>({id,x1,y1,x2,y2,thick:.15});
const d=G.blank();d.walls=[wall('a',0,0,4,0),wall('b',4,0,4,3),wall('c',4,3,0,3),wall('d',0,3,0,0)];
assert.equal(G.area(G.faces(d.walls)[0]),12);
d.walls.push(wall('diag',0,0,4,3));assert.equal(G.faces(d.walls).length,2);assert.equal(G.faces(d.walls).reduce((s,p)=>s+G.area(p),0),12);
assert.deepEqual(G.intersection(wall('a',0,0,4,4),wall('b',0,4,4,0)),{x:2,y:2});
assert.equal(G.snapPoint({x:2.01,y:2.01},[wall('a',0,0,4,4),wall('b',0,4,4,0)],.05,.1).kind,'vértice / intersección');
const legacy={version:2,units:'m',walls:d.walls.slice(0,4),doors:[{id:'door',wall:'a',t:1,width:.9,swing:1,hinge:0}],custom:{retain:true}};
const v3=G.validate(legacy);assert.equal(v3.version,3);assert.deepEqual(v3.custom,{retain:true});assert.deepEqual(v3.windows,[]);assert.equal(legacy.version,2);
for(const mutate of [x=>x.walls[0].x1=NaN,x=>x.walls[1].id='a',x=>x.doors[0].wall='missing',x=>x.doors[0].width=20,x=>x.version=8,x=>x.units='cm',x=>x.walls[0].x2=0]){const bad=structuredClone(legacy);mutate(bad);assert.throws(()=>G.validate(bad));}
const overlap=structuredClone(v3);overlap.windows.push({id:'window',wall:'a',t:1.5,width:1});assert.throws(()=>G.validate(overlap));
const tJunction=G.blank();tJunction.walls=[...d.walls.slice(0,4),wall('split',2,0,2,3)];assert.equal(G.faces(tJunction.walls).length,2);
const floor={points:[{x:0,y:0},{x:4,y:0},{x:4,y:3},{x:0,y:3}]};assert.equal(G.perimeter(floor.points),14);G.translate(floor,'floors',10,-4);assert.equal(G.area(floor.points),12);
console.log('PASS: áreas, diagonales, intersecciones, snap, T, compatibilidad V2, rechazo de archivos inválidos y aberturas superpuestas.');
