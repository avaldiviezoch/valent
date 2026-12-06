// Derived metric geometry only. No DOM, persistence, commands or project mutation.
import * as clipping from 'polyclip-ts';
clipping.setPrecision(1e-8);
import {ShapeUtils,Vector2} from 'three';
import {wallGeometry,project,intersection,inside,EPS} from './core.mjs';
export const DEFAULTS_3D=Object.freeze({doorHeight:2.1,windowSill:.9,windowHeight:1.2});
// Quantize derived clipping vertices at 10 nm, below core EPS; never canonical data.
const snap=n=>Math.round(n*1e8)/1e8;
const ring=ps=>{const r=ps.map(p=>[snap(p.x),snap(p.y)]).filter((p,i,a)=>!i||p[0]!==a[i-1][0]||p[1]!==a[i-1][1]);return [...r,[...r[0]]];};
const union=polys=>polys.length?clipping.union(...polys):[];
const difference=(a,b)=>a.length?(b.length?clipping.difference(a,b):a):[];
const intersect=(a,b)=>a.length&&b.length?clipping.intersection(a,b):[];
const pointRing=ps=>ps.slice(0,-1).map(p=>({x:p[0],y:p[1]}));
export function contains2D(polys,p){return polys.some(poly=>inside(p,pointRing(poly[0]))&&!poly.slice(1).some(r=>inside(p,pointRing(r))));}
export function toWorld(p,height=0,origin={x:0,y:0}){return [p.x-origin.x,height,p.y-origin.y];}
export function openingProfile(o,kind,wall){
 const height=Number.isFinite(o.height)&&o.height>0?o.height:kind==='doors'?DEFAULTS_3D.doorHeight:DEFAULTS_3D.windowHeight;
 const bottom=kind==='doors'?0:Number.isFinite(o.sillHeight)&&o.sillHeight>=0?o.sillHeight:DEFAULTS_3D.windowSill;
 return {bottom:Math.min(bottom,wall.height),top:Math.min(bottom+height,wall.height),height,width:o.width};
}
export function wallComponents(walls){
 const box=w=>({x:Math.min(w.x1,w.x2)-w.thick*2,y:Math.min(w.y1,w.y2)-w.thick*2,X:Math.max(w.x1,w.x2)+w.thick*2,Y:Math.max(w.y1,w.y2)+w.thick*2});
 const boxes=walls.map(box),seen=new Set(),result=[];
 for(let i=0;i<walls.length;i++){if(seen.has(i))continue;const stack=[i],group=[];seen.add(i);while(stack.length){const a=stack.pop();group.push(walls[a]);for(let j=0;j<walls.length;j++){if(seen.has(j))continue;const A=boxes[a],B=boxes[j];if(A.x<=B.X&&A.X>=B.x&&A.y<=B.Y&&A.Y>=B.y){seen.add(j);stack.push(j);}}}result.push(group.sort((a,b)=>a.id.localeCompare(b.id)));}return result;
}
function triangles(poly){
 const rings=poly.map(r=>pointRing(r).map(p=>new Vector2(p.x,p.y))),flat=rings.flat();
 return ShapeUtils.triangulateShape(rings[0],rings.slice(1)).map(ids=>ids.map(i=>({x:flat[i].x,y:flat[i].y})));
}
function triangle(target,a,b,c,normal){
 const u=b.map((n,i)=>n-a[i]),v=c.map((n,i)=>n-a[i]),cross=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
 if(Math.hypot(...cross)<1e-14)return;
 if(cross.reduce((sum,n,i)=>sum+n*normal[i],0)<0)[b,c]=[c,b];target.push(...a,...b,...c);
}
// Horizontal layers turn actual opening elevations into a closed exterior shell.
// Overlapping footprints are unioned once. Adjacent layers share no interior caps.
export function buildWallShell(walls,doors=[],windows=[],{cut=Infinity,hidden=new Set(),origin={x:0,y:0}}={}){
 const active=walls.filter(w=>!hidden.has(w.id)&&Math.min(w.height,cut)>EPS),byId=new Map(active.map(w=>[w.id,w]));
 const openings=[...doors.map(o=>({...o,kind:'doors'})),...windows.map(o=>({...o,kind:'windows'}))].filter(o=>byId.has(o.wall)).map(o=>({...o,...openingProfile(o,o.kind,byId.get(o.wall))}));
 const levels=[...new Set([0,...active.map(w=>Math.min(w.height,cut)),...openings.flatMap(o=>[Math.min(o.bottom,cut),Math.min(o.top,cut)])])].filter(Number.isFinite).sort((a,b)=>a-b),bands=[];
 for(let i=1;i<levels.length;i++){
  const low=levels[i-1],high=levels[i];if(high-low<=EPS)continue;const middle=(low+high)/2,ws=active.filter(w=>w.height>middle),ops=openings.filter(o=>o.bottom<middle&&o.top>middle);
  const source=wallGeometry(ws,ops),cuts=union(source.cuts.map(p=>[ring(p)])),footprint=difference(union(source.solids.map(p=>[ring(p)])),cuts),owners=new Map();let occupied=[];
  for(const w of ws){const raw=difference(union((source.byWall.get(w.id)||[]).map(p=>[ring(p)])),cuts),owned=difference(raw,occupied);owners.set(w.id,owned);occupied=union([...occupied,...raw]);}
  bands.push({low,high,footprint,owners,ws});
 }
 const positions=new Map(active.map(w=>[w.id,[]]));
 const ownerAt=(band,p)=>{for(const [id,ps] of band.owners)if(contains2D(ps,p))return id;return band.ws.reduce((best,w)=>{const score=project(p,w).dist/(w.thick/2);return !best||score<best.score?{id:w.id,score}:best;},null)?.id;};
 for(let i=0;i<bands.length;i++){
  const b=bands[i],below=bands[i-1]?.footprint||[],above=bands[i+1]?.footprint||[];
  for(const [height,visible,sign] of [[b.low,difference(b.footprint,below),-1],[b.high,difference(b.footprint,above),1]]){
   for(const [id,owned] of b.owners)for(const poly of intersect(visible,owned))for(const ps of triangles(poly))triangle(positions.get(id),...ps.map(p=>toWorld(p,height,origin)),[0,sign,0]);
  }
  for(const poly of b.footprint)for(const r of poly)for(let j=1;j<r.length;j++){
   const a={x:r[j-1][0],y:r[j-1][1]},end={x:r[j][0],y:r[j][1]},dx=end.x-a.x,dy=end.y-a.y,l=Math.hypot(dx,dy);if(l<EPS)continue;
   const ts=[0,1];
   // Split boundary edges where canonical ownership changes, including collinear walls.
   for(const owned of b.owners.values())for(const p of owned)for(const rr of p)for(let k=1;k<rr.length;k++){
    const edge={x1:rr[k-1][0],y1:rr[k-1][1],x2:rr[k][0],y2:rr[k][1]},hit=intersection({x1:a.x,y1:a.y,x2:end.x,y2:end.y},edge);
    for(const q of [hit,{x:edge.x1,y:edge.y1}])if(q&&Math.abs((q.x-a.x)*dy-(q.y-a.y)*dx)<EPS*l){const t=((q.x-a.x)*dx+(q.y-a.y)*dy)/(l*l);if(t>EPS&&t<1-EPS)ts.push(t);}
   }
   ts.sort((x,y)=>x-y);
   for(let k=1;k<ts.length;k++){if(ts[k]-ts[k-1]<EPS)continue;const p={x:a.x+dx*ts[k-1],y:a.y+dy*ts[k-1]},q={x:a.x+dx*ts[k],y:a.y+dy*ts[k]},mid={x:(p.x+q.x)/2-dy/l*1e-6,y:(p.y+q.y)/2+dx/l*1e-6},id=ownerAt(b,mid),out=positions.get(id);if(!out)continue;
    const A=toWorld(p,b.low,origin),B=toWorld(q,b.low,origin),C=toWorld(q,b.high,origin),D=toWorld(p,b.high,origin),normal=[dy,0,-dx];triangle(out,A,B,C,normal);triangle(out,A,C,D,normal);
   }
  }
 }
 return {parts:[...positions].filter(([,p])=>p.length).map(([id,positions])=>({id,k:'walls',positions})),bands,openings};
}
export function buildFloor(floor,{origin={x:0,y:0},walls=[],doors=[]}={}){
 // The editable polygon stays canonical. Remove wall footprint from the visual top.
 const source=wallGeometry(walls,doors),obstacles=difference(union(source.solids.map(p=>[ring(p)])),union(source.cuts.map(p=>[ring(p)]))),polys=difference([[ring(floor.points)]],obstacles),positions=[];
 for(const poly of polys)for(const ps of triangles(poly))triangle(positions,...ps.map(p=>toWorld(p,-.002,origin)),[0,1,0]);
 return {id:floor.id,k:'floors',positions,polys,color:floor.color,material:floor.material};
}
export function geometrySignature(walls,doors,windows,cut,hidden){return JSON.stringify([walls.map(w=>[w.id,w.x1,w.y1,w.x2,w.y2,w.thick,w.height]),[...doors,...windows].map(o=>[o.id,o.wall,o.t,o.width,o.height,o.sillHeight]),Number.isFinite(cut)?cut:null,[...hidden].sort()]);}
