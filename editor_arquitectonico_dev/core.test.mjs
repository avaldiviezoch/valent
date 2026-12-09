import assert from 'node:assert/strict';
import * as G from './core.mjs';
const wall=(id,x1,y1,x2,y2)=>({id,x1,y1,x2,y2,thick:.15});
const d=G.blank();d.walls=[wall('a',0,0,4,0),wall('b',4,0,4,3),wall('c',4,3,0,3),wall('d',0,3,0,0)];
assert.equal(G.area(G.faces(d.walls)[0]),12);
d.walls.push(wall('diag',0,0,4,3));assert.equal(G.faces(d.walls).length,2);assert.equal(G.faces(d.walls).reduce((s,p)=>s+G.area(p),0),12);
assert.deepEqual(G.intersection(wall('a',0,0,4,4),wall('b',0,4,4,0)),{x:2,y:2});
assert.equal(G.snapPoint({x:2.01,y:2.01},[wall('a',0,0,4,4),wall('b',0,4,4,0)],.05,.1).kind,'Intersección');
const legacy={version:2,units:'m',walls:d.walls.slice(0,4),doors:[{id:'door',wall:'a',t:1,width:.9,swing:1,hinge:0}],custom:{retain:true}};
const v3=G.validate(legacy);assert.equal(v3.version,3);assert.deepEqual(v3.custom,{retain:true});assert.deepEqual(v3.windows,[]);assert.equal(legacy.version,2);
for(const mutate of [x=>x.walls[0].x1=NaN,x=>x.walls[1].id='a',x=>x.doors[0].wall='missing',x=>x.doors[0].width=20,x=>x.version=8,x=>x.units='cm',x=>x.walls[0].x2=0]){const bad=structuredClone(legacy);mutate(bad);assert.throws(()=>G.validate(bad));}
const overlap=structuredClone(v3);overlap.windows.push({id:'window',wall:'a',t:1.5,width:1});assert.throws(()=>G.validate(overlap));
const tJunction=G.blank();tJunction.walls=[...d.walls.slice(0,4),wall('split',2,0,2,3)];assert.equal(G.faces(tJunction.walls).length,2);
const floor={points:[{x:0,y:0},{x:4,y:0},{x:4,y:3},{x:0,y:3}]};assert.equal(G.perimeter(floor.points),14);G.translate(floor,'floors',10,-4);assert.equal(G.area(floor.points),12);
console.log('PASS: áreas, diagonales, intersecciones, snap, T, compatibilidad V2, rechazo de archivos inválidos y aberturas superpuestas.');

// V3.1: numeric entry, connected junctions, inference priority and metadata.
assert.equal(G.parseLength('3,50'),3.5);assert.equal(G.parseLength('.25'),.25);
for(const n of ['NaN','0','-1','1,2.3','Infinity'])assert.throws(()=>G.parseLength(n));
const original=G.validate(legacy),changed=G.resizeWall(original,'a','3,50');
assert.equal(changed.walls[0].x1,0);assert.equal(changed.walls[0].x2,3.5);assert.equal(changed.walls[1].x1,3.5);assert.equal(original.walls[0].x2,4);
const protectedData=G.copy(original);protectedData.doors[0].t=3;protectedData.doors[0].width=.8;
assert.throws(()=>G.resizeWall(protectedData,'a',2));assert.equal(protectedData.walls[0].x2,4);
const inference=G.endpoint({x:0,y:0},{x:3.47,y:.012,kind:'Vértice'},{ortho:true});assert.equal(inference.y,.012);
const exact=G.endpoint({x:0,y:0},{x:3.47,y:.012,kind:'Vértice'},{ortho:true,exact:3.5});assert.equal(exact.x,3.5);assert.equal(exact.y,0);assert.match(exact.constraint,/snap suspendido/);
const previous={x:0,y:0,kind:'Vértice'},near=[wall('one',0,0,1,0),wall('two',.1,0,2,0)];assert.equal(G.snapPoint({x:.09,y:0},near,.05,.1,previous).x,0);
const meta=G.copy(original);meta.walls[0].dimensionOffset=-.5;meta.walls[0].dimensionShift=.2;meta.walls[0].annotationManual=true;assert.equal(G.validate(meta).walls[0].dimensionOffset,-.5);meta.walls[0].dimensionOffset=NaN;assert.throws(()=>G.validate(meta));
console.log('PASS V3.1: coma decimal, uniones conectadas, rechazo transaccional, prioridades e histéresis de snap, metadatos persistentes.');
const withWindow=G.copy(original);withWindow.windows.push({id:'late-window',wall:'a',t:2.5,width:.5});const safeWindow=JSON.stringify(withWindow);assert.throws(()=>G.resizeWall(withWindow,'a',2));assert.equal(JSON.stringify(withWindow),safeWindow);
for(const px of [25,75,250]){const ws=[wall('zoom',0,0,1,0)];assert.equal(G.snapPoint({x:1+14/px,y:0},ws,.05,15/px).x,1);assert.equal(G.snapPoint({x:1+16/px,y:0},ws,.05,15/px).kind,'Cuadrícula');}
assert.equal(G.snapPoint({x:.01,y:0},[wall('own',0,0,4,0)],.01,.2,null,{x:0,y:0}).kind,'Cuadrícula');
const withFloor=G.copy(original);withFloor.floors.push({id:'floor',points:[{x:0,y:0},{x:4,y:0},{x:4,y:3},{x:0,y:3}],color:'#eeeeee'});const coherent=G.resizeWall(withFloor,'a',3.5);assert.equal(coherent.floors[0].points[1].x,3.5);
console.log('PASS V3.1: ventanas protegidas, radio visual a tres escalas, exclusión del origen y vértices de piso coherentes.');
const junction=G.blank();junction.walls=[wall('branch',0,0,2,0),wall('host',2,-2,2,2)];junction.doors=[{id:'host-door',wall:'host',t:2.5,width:.4,swing:1,hinge:0}];
const movedT=G.resizeWall(junction,'branch',3);assert.equal(movedT.walls.length,3);assert.equal(movedT.walls.filter(w=>w.x1===3&&w.y1===0||w.x2===3&&w.y2===0).length,3);assert.notEqual(movedT.doors[0].wall,'host');assert.equal(movedT.doors[0].t,.5);
const crossing=G.copy(junction);crossing.doors[0].t=1.8;crossing.doors[0].width=.4;assert.throws(()=>G.resizeWall(crossing,'branch',3),/atraviesa/);assert.equal(crossing.walls.length,2);
console.log('PASS V3.1: uniones T interiores conservadas, aberturas reasignadas y cruces de abertura rechazados.');
{


const wall=(id,x1,y1,x2,y2,thick=.2)=>({id,x1,y1,x2,y2,thick});
const has=(geo,p)=>geo.solids.some(ps=>G.inside(p,ps))&&!geo.cuts.some(ps=>G.inside(p,ps));
const L=[wall('right',0,0,2,0),wall('down',0,0,0,2)],before=JSON.stringify(L),geo=G.wallGeometry(L);assert.equal(JSON.stringify(L),before);assert(has(geo,{x:-.05,y:-.05}));
const T=G.wallGeometry([wall('host',-2,0,2,0),wall('branch',0,0,0,2)]);assert(has(T,{x:.05,y:.05}));assert(has(T,{x:-.05,y:-.05}));
const cross=G.wallGeometry([wall('h',-2,0,2,0),wall('v',0,-2,0,2)]);assert(has(cross,{x:.05,y:-.05}));
const diagonal=G.wallGeometry([wall('up',0,0,2,-2),wall('down',0,0,2,2)]);assert(has(diagonal,{x:-.09,y:0}));
const mixed=G.wallGeometry([wall('thin',0,0,2,0,.2),wall('thick',0,0,0,2,.4)]);assert(has(mixed,{x:-.15,y:-.05}));
const gap=G.wallGeometry([wall('a',-2,0,0,0),wall('b',.01,0,2,0)]);assert(!has(gap,{x:.005,y:0}));
const opening=G.wallGeometry(L,[{wall:'right',t:0,width:.4}]);assert(!has(opening,{x:.05,y:.05}));assert(has(opening,{x:.6,y:0}));
const acute=G.wallGeometry([wall('a',0,0,2,0),wall('b',0,0,2,.02)]);assert(acute.patches.every(ps=>ps.every(p=>Math.hypot(p.x,p.y)<=.40001)));
assert(!G.boxHitsPolygon({x:0,y:1.5,w:.1,h:.1},G.wallGeometry([wall('d',0,0,2,2)]).solids[0]));
const grouped=G.dimensionGroups([wall('a',0,0,0,3),wall('b',0,5,0,3),wall('c',.2,0,.2,3)]);assert.equal(grouped.length,2);assert.equal(grouped[0].walls.length,2);
console.log('PASS V3.2: polígonos L/T/cruz/diagonales, espesores mixtos, huecos, separación real, miter limitado, obstáculos precisos y agrupación independiente de dirección.');

}

{
 const legacy=G.blank();legacy.walls=[{id:'manual',x1:0,y1:0,x2:3,y2:0,thick:.15,dimensionOffset:-.8,dimensionShift:.2,annotationManual:true}];
 assert.equal(G.validate(legacy).walls[0].dimensionOffset,-.8);
 legacy.walls[0].dimensionTextOffset={x:.1,y:-.3};legacy.walls[0].dimensionTextManual=true;legacy.walls[0].dimensionTextHorizontal=false;
 const reloaded=G.validate(JSON.parse(JSON.stringify(legacy)));assert.deepEqual(reloaded.walls[0].dimensionTextOffset,{x:.1,y:-.3});legacy.walls[0].dimensionTextOffset.x=NaN;assert.throws(()=>G.validate(legacy));
 console.log('PASS V3.2: posiciones V3.1 conservadas y texto independiente persistente/validado.');
}
