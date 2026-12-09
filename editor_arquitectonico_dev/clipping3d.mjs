// One numerical policy for derived geometry. Never accepts or writes a project.
import Clipper from 'clipper-lib';
Clipper.Error=message=>{throw Error(message);};
import {inside} from './core.mjs';

export const CLIP_GRID=1e-8;
export class GeometryError extends Error {
 constructor(message,diagnostic){super(message);this.name='GeometryError';this.diagnostic=diagnostic;}
}
const equal=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
export function ringArea(r){const a=r[0];return r.slice(1).reduce((s,p,i)=>s+(r[i][0]-a[0])*(p[1]-a[1])-(p[0]-a[0])*(r[i][1]-a[1]),0)/2;}
function crosses(r,grid){
 const orient=(a,b,c)=>{const p=[a,b,c].map(q=>q.map(n=>BigInt(Math.round(n/grid)))),v=(p[1][0]-p[0][0])*(p[2][1]-p[0][1])-(p[1][1]-p[0][1])*(p[2][0]-p[0][0]);return v>0n?1:v<0n?-1:0;};
 const segments=r.slice(1).map((b,i)=>({a:r[i],b,i,x:Math.min(r[i][0],b[0]),X:Math.max(r[i][0],b[0]),y:Math.min(r[i][1],b[1]),Y:Math.max(r[i][1],b[1])})).sort((a,b)=>a.x-b.x);
 for(let i=0;i<segments.length;i++)for(let j=i+1;j<segments.length&&segments[j].x<=segments[i].X;j++){
  const a=segments[i],b=segments[j];if(a.Y<b.y||b.Y<a.y||Math.abs(a.i-b.i)===1||Math.abs(a.i-b.i)===r.length-2)continue;
  if(orient(a.a,a.b,b.a)*orient(a.a,a.b,b.b)<0&&orient(b.a,b.b,a.a)*orient(b.a,b.b,a.b)<0)return true;
 }return false;
}
export function normalizeRing(raw,grid=CLIP_GRID){
 if(!Array.isArray(raw))throw Error('Anillo ausente');
 let r=[];
 for(const p of raw){if(!Array.isArray(p)||p.length<2||!p.slice(0,2).every(n=>Number.isFinite(n)&&Math.abs(n)<=1e6))throw Error('Coordenada no finita');const q=p.slice(0,2).map(n=>Math.round(n/grid)*grid);if(!r.length||!equal(q,r.at(-1)))r.push(q);}
 if(r.length>1&&equal(r[0],r.at(-1)))r.pop();
 // Remove exact redundant vertices only. Every retry starts from the same inputs.
 let changed=true;while(changed&&r.length>2){changed=false;r=r.filter((p,i)=>{const a=r[(i+r.length-1)%r.length],b=r[(i+1)%r.length];if(cross(a,p,b)===0&&(p[0]-a[0])*(p[0]-b[0])+(p[1]-a[1])*(p[1]-b[1])<=0){changed=true;return false;}return true;});}
 if(r.length<3)return null;r.push([...r[0]]);
 if(crosses(r,grid)){const e=Error('Anillo autointersectado');e.ring=r;throw e;}
 if(Math.abs(ringArea(r))<=grid*grid)return null;
 return r;
}
export function normalizePolygons(polys,grid=CLIP_GRID){
 if(!Array.isArray(polys))throw Error('Polígonos ausentes');const out=[];
 for(const poly of polys){if(!Array.isArray(poly)||!poly.length)throw Error('Polígono vacío');const outer=normalizeRing(poly[0],grid);if(!outer)continue;if(ringArea(outer)<0)outer.reverse();const rings=[outer];
  for(const raw of poly.slice(1)){const hole=normalizeRing(raw,grid);if(!hole)continue;if(ringArea(hole)>0)hole.reverse();if(!inside({x:hole[0][0],y:hole[0][1]},outer.map(([x,y])=>({x,y}))))throw Error('Hueco fuera del contorno');rings.push(hole);}out.push(rings);
 }return out;
}
const totalArea=ps=>ps.reduce((sum,p)=>sum+p.reduce((s,r)=>s+ringArea(r),0),0);
const perimeter=ps=>ps.reduce((sum,p)=>sum+p.reduce((s,r)=>s+r.slice(1).reduce((v,q,i)=>v+Math.hypot(q[0]-r[i][0],q[1]-r[i][1]),0),0),0);
export function createClipping({ids=[],diagnostics=[]}={}){
 // Operands are immutable during one build. Validate each shared band once,
 // rather than revalidating the same large footprint for every wall owner.
 const normalized=new WeakMap(),statistics=new WeakMap();
 const normalize=(ps,grid=CLIP_GRID)=>{let byGrid=normalized.get(ps);if(byGrid?.has(grid))return byGrid.get(grid);const out=normalizePolygons(ps,grid);if(!byGrid){byGrid=new Map();normalized.set(ps,byGrid);}byGrid.set(grid,out);normalized.set(out,new Map([[grid,out]]));return out;};
 const stats=ps=>{if(statistics.has(ps))return statistics.get(ps);const box={x:Infinity,y:Infinity,X:-Infinity,Y:-Infinity};for(const p of ps)for(const r of p)for(const [x,y] of r){box.x=Math.min(box.x,x);box.X=Math.max(box.X,x);box.y=Math.min(box.y,y);box.Y=Math.max(box.Y,y);}const value={area:totalArea(ps),perimeter:perimeter(ps),box};statistics.set(ps,value);return value;};
 function operate(operation,operands){
  // Fixed-point Vatti clipping: independent engine and integer grid per operation.
  let base;const attempts=[];
  try{base=operands.map(p=>normalize(p));}catch(e){const diagnostic={kind:'failed',stage:'input',operation,ids:[...ids],message:e.message};diagnostics.push(diagnostic);throw new GeometryError('Polígono derivado inválido: '+e.message,diagnostic);}
  for(const grid of [CLIP_GRID,2e-8,1e-7]){
   try{
    const input=base.map(p=>normalize(p,grid)),engine=new Clipper.Clipper(Clipper.Clipper.ioStrictlySimple),tree=new Clipper.PolyTree();
    const paths=ps=>ps.flatMap(poly=>poly.map(r=>r.slice(0,-1).map(([x,y])=>{const X=Math.round(x/grid),Y=Math.round(y/grid);if(Math.abs(X)>1e14||Math.abs(Y)>1e14)throw Error('Rango entero excedido');return {X,Y};})));
    const subject=operation==='union'?input.flat():input[0];engine.AddPaths(paths(subject),Clipper.PolyType.ptSubject,true);
    if(operation!=='union')engine.AddPaths(paths(input[1]),Clipper.PolyType.ptClip,true);
    if(!engine.Execute({union:Clipper.ClipType.ctUnion,difference:Clipper.ClipType.ctDifference,intersection:Clipper.ClipType.ctIntersection}[operation],tree,Clipper.PolyFillType.pftNonZero,Clipper.PolyFillType.pftNonZero))throw Error('Clipping entero incompleto');
    const polygons=[],contour=node=>{const r=Clipper.Clipper.CleanPolygon(node.Contour(),1.01).map(p=>[p.X*grid,p.Y*grid]);return r.length?[...r,[...r[0]]]:[];};
    const visit=node=>{for(const child of node.Childs()){if(!child.IsHole())polygons.push([contour(child),...child.Childs().filter(n=>n.IsHole()).map(contour)]);visit(child);}};visit(tree);
    const output=normalize(polygons,grid),areas=input.map(p=>stats(p).area),value=totalArea(output),tolerance=Math.max(1e-12,input.reduce((s,p)=>s+stats(p).perimeter,0)*grid*8);
    const upper=operation==='union'?areas.reduce((a,b)=>a+b,0):operation==='intersection'?Math.min(...areas):areas[0];
    const lower=operation==='union'?Math.max(0,...areas):0;
    const box={x:Infinity,y:Infinity,X:-Infinity,Y:-Infinity};for(const ps of input){const b=stats(ps).box;box.x=Math.min(box.x,b.x);box.X=Math.max(box.X,b.X);box.y=Math.min(box.y,b.y);box.Y=Math.max(box.Y,b.Y);}
    if(output.some(p=>p.some(r=>r.some(([x,y])=>x<box.x-grid*2||x>box.X+grid*2||y<box.y-grid*2||y>box.Y+grid*2))))throw Error('Salida fuera de los límites de entrada');
    if(!Number.isFinite(value)||value>upper+tolerance||value<lower-tolerance)throw Error('Área de salida incompatible');
    if(attempts.length)diagnostics.push({kind:'recovered',operation,ids:[...ids],grid,attempts});
    return output;
   }catch(e){attempts.push({grid,message:String(e.message).slice(0,300),ring:e.ring});}
  }
  const diagnostic={kind:'failed',operation,ids:[...ids],attempts,operands:base};diagnostics.push(diagnostic);
  throw new GeometryError('No se pudo construir un componente geométrico.',diagnostic);
 }
 return {
  union:polys=>polys.length?operate('union',polys.map(p=>[p])):[],
  difference:(a,b)=>a.length?operate('difference',[a,b]):[],
  intersect:(a,b)=>a.length&&b.length?operate('intersection',[a,b]):[]
 };
}
