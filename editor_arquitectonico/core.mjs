import {validateFinishes} from './materials.mjs';
import {validateCabinet} from './furniture.mjs';
// Geometría en metros. Sin dependencias del DOM ni redondeos destructivos.
export const EPS=1e-7;
export const uid=()=>globalThis.crypto.randomUUID();
export const copy=x=>structuredClone(x);
export const groups=['walls','doors','windows','floors','labels','objects','dimensions'];
export const layerNames={architecture:'Muros y aberturas',floors:'Pisos',furniture:'Mobiliario',electric:'Electricidad',plumbing:'Agua y desagüe',dimensions:'Cotas',labels:'Etiquetas'};
export function blank(name='Mi vivienda'){return {version:3,units:'m',name,walls:[],doors:[],windows:[],floors:[],labels:[],objects:[],dimensions:[],layers:Object.fromEntries(Object.keys(layerNames).map(k=>[k,true]))};}
export const length=w=>Math.hypot(w.x2-w.x1,w.y2-w.y1);
export const at=(w,t)=>({x:w.x1+(w.x2-w.x1)*t/length(w),y:w.y1+(w.y2-w.y1)*t/length(w)});
export const area=ps=>Math.abs(signedArea(ps));
export const signedArea=ps=>ps.reduce((s,a,i)=>{const b=ps[(i+1)%ps.length];return s+a.x*b.y-b.x*a.y},0)/2;
export const perimeter=ps=>ps.reduce((s,a,i)=>{const b=ps[(i+1)%ps.length];return s+Math.hypot(b.x-a.x,b.y-a.y)},0);
export function inside(p,ps){let c=false;for(let i=0,j=ps.length-1;i<ps.length;j=i++){const a=ps[i],b=ps[j];if((a.y>p.y)!==(b.y>p.y)&&p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x)c=!c}return c;}
export function intersection(a,b){const dx=a.x2-a.x1,dy=a.y2-a.y1,ex=b.x2-b.x1,ey=b.y2-b.y1,c=dx*ey-dy*ex;if(Math.abs(c)<EPS)return null;const x=b.x1-a.x1,y=b.y1-a.y1,t=(x*ey-y*ex)/c,u=(x*dy-y*dx)/c;return t>=-EPS&&t<=1+EPS&&u>=-EPS&&u<=1+EPS?{x:a.x1+t*dx,y:a.y1+t*dy}:null;}
export function project(p,w){const l=length(w),t=Math.max(0,Math.min(l,((p.x-w.x1)*(w.x2-w.x1)+(p.y-w.y1)*(w.y2-w.y1))/l)),q=at(w,t);return {w,t,q,dist:Math.hypot(p.x-q.x,p.y-q.y)};}
export function nearest(p,walls,r=Infinity){return walls.map(w=>project(p,w)).filter(n=>n.dist<=r).sort((a,b)=>a.dist-b.dist)[0]||null;}
export function vertices(walls){const pts=walls.flatMap(w=>[{x:w.x1,y:w.y1},{x:w.x2,y:w.y2}]);for(let i=0;i<walls.length;i++)for(let j=i+1;j<walls.length;j++){const p=intersection(walls[i],walls[j]);if(p)pts.push(p)}return pts;}
export function snapPoint(p,walls,step,r,previous=null,exclude=null){
 const points=walls.flatMap(w=>[{x:w.x1,y:w.y1,kind:'Vértice'},{x:w.x2,y:w.y2,kind:'Vértice'}]);
 for(let i=0;i<walls.length;i++)for(let j=i+1;j<walls.length;j++){const q=intersection(walls[i],walls[j]);if(q&&!points.some(v=>Math.hypot(v.x-q.x,v.y-q.y)<EPS))points.push({...q,kind:'Intersección'});}
 const candidates=points.filter(q=>!exclude||Math.hypot(q.x-exclude.x,q.y-exclude.y)>EPS);
 // Hysteresis: keep the acquired point until the cursor leaves 1.35 radii.
 if(previous&&previous.kind!=='Cuadrícula'){const q=candidates.find(q=>q.x===previous.x&&q.y===previous.y);if(q&&Math.hypot(p.x-q.x,p.y-q.y)<=r*1.35)return {...q};}
 const best=candidates.map(q=>({...q,dist:Math.hypot(p.x-q.x,p.y-q.y)})).filter(q=>q.dist<=r).sort((a,b)=>a.dist-b.dist)[0];
 return best?{x:best.x,y:best.y,kind:best.kind}:{x:Math.round(p.x/step)*step,y:Math.round(p.y/step)*step,kind:'Cuadrícula'};
}
export function parseLength(value){const s=String(value).trim();if(!/^(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(s))throw Error('Introduce una longitud positiva en metros (punto o coma decimal).');const n=Number(s.replace(',','.'));if(!Number.isFinite(n)||n<.001||n>100000)throw Error('La longitud debe estar entre 0.001 y 100000 m.');return n;}
export function endpoint(a,q,{ortho=false,angle=false,exact=0}={}){let dx=q.x-a.x,dy=q.y-a.y;const real=q.kind!=='Cuadrícula';
 if(real&&!exact)return {...q,constraint:q.kind+(ortho?' · snap prioritario sobre ortogonal':'')};
 if(ortho){if(Math.abs(dx)>=Math.abs(dy))dy=0;else dx=0;}else if(angle){const v=Math.round(Math.atan2(dy,dx)/(Math.PI/4))*Math.PI/4,l=Math.hypot(dx,dy);dx=Math.cos(v)*l;dy=Math.sin(v)*l;}
 if(exact>0){const n=Math.hypot(dx,dy);if(n>EPS){dx=dx/n*exact;dy=dy/n*exact;}else dx=exact;}
 const p={x:a.x+dx,y:a.y+dy};const matched=real&&Math.hypot(p.x-q.x,p.y-q.y)<EPS;
 return {...(matched?q:p),constraint:exact?'Longitud exacta'+(ortho?' · ortogonal':'')+(matched?' · '+q.kind:' · snap suspendido'):ortho?'Ortogonal · cuadrícula':angle?'Ángulo 45° · cuadrícula':'Cuadrícula'};
}
export function moveJunction(d,old,next){
 if(Math.hypot(next.x-old.x,next.y-old.y)<EPS)return;
 const same=p=>Math.hypot(p.x-old.x,p.y-old.y)<1e-6;
 // A T junction or intersection can lie inside a wall. Split that host before
 // moving the shared node; keep opening references on the corresponding half.
 for(const w of [...d.walls]){const n=project(old,w),l=length(w);if(n.dist>=1e-6||n.t<=1e-6||n.t>=l-1e-6)continue;
  const openings=[...d.doors,...d.windows].filter(o=>o.wall===w.id);
  if(openings.some(o=>o.t<n.t-EPS&&o.t+o.width>n.t+EPS))throw Error('La unión atraviesa una puerta o ventana. No se modificó el proyecto.');
  const tail={...copy(w),id:uid(),x1:old.x,y1:old.y};w.x2=old.x;w.y2=old.y;d.walls.push(tail);
  for(const o of openings)if(o.t>=n.t-EPS){o.wall=tail.id;o.t=Math.max(0,o.t-n.t);}
 }
 for(const w of d.walls)for(const i of [1,2])if(same({x:w['x'+i],y:w['y'+i]})){w['x'+i]=next.x;w['y'+i]=next.y;}
 for(const f of d.floors){const ps=[];for(let i=0;i<f.points.length;i++){const a=f.points[i],b=f.points[(i+1)%f.points.length];ps.push(a);if(!same(a)&&!same(b)){const n=project(old,{x1:a.x,y1:a.y,x2:b.x,y2:b.y});if(n.dist<1e-6&&n.t>EPS&&n.t<Math.hypot(b.x-a.x,b.y-a.y)-EPS)ps.push({...old});}}f.points=ps;for(const p of f.points)if(same(p)){p.x=next.x;p.y=next.y;}}
 for(const c of d.dimensions)for(const i of [1,2])if(same({x:c['x'+i],y:c['y'+i]})){c['x'+i]=next.x;c['y'+i]=next.y;}
}
export function resizeWall(raw,id,newLength){const d=copy(raw),w=d.walls.find(w=>w.id===id);if(!w)throw Error('El muro ya no existe.');const n=parseLength(newLength),l=length(w),old={x:w.x2,y:w.y2},next={x:w.x1+(w.x2-w.x1)/l*n,y:w.y1+(w.y2-w.y1)/l*n};moveJunction(d,old,next);return validate(d);}
// Grafo planar subdividido en extremos, uniones T e intersecciones diagonales.
export function faces(walls){const nodes=new Map(),adj=new Map(),pts=vertices(walls),key=p=>`${Math.round(p.x*1e6)},${Math.round(p.y*1e6)}`;
 const add=(a,b)=>{const A=key(a),B=key(b);if(A===B)return;nodes.set(A,a);nodes.set(B,b);if(!adj.has(A))adj.set(A,new Set());if(!adj.has(B))adj.set(B,new Set());adj.get(A).add(B);adj.get(B).add(A)};
 for(const w of walls){const l=length(w);if(l<EPS)continue;const ts=[0,l];for(const p of pts){const n=project(p,w);if(n.dist<1e-6&&n.t>EPS&&n.t<l-EPS)ts.push(n.t)}ts.sort((a,b)=>a-b);for(let i=1;i<ts.length;i++)add(at(w,ts[i-1]),at(w,ts[i]));}
 const seen=new Set(),result=[];for(const [a,ns] of adj)for(const b of ns){if(seen.has(a+'|'+b))continue;let u=a,v=b,ps=[],closed=false;for(let i=0;i<adj.size*8;i++){const edge=u+'|'+v;if(seen.has(edge)){closed=u===a&&v===b;break}seen.add(edge);ps.push(nodes.get(u));const o=nodes.get(v),list=[...adj.get(v)].sort((j,k)=>{const A=nodes.get(j),B=nodes.get(k);return Math.atan2(A.y-o.y,A.x-o.x)-Math.atan2(B.y-o.y,B.x-o.x)});const next=list[(list.indexOf(u)+list.length-1)%list.length];u=v;v=next}if(closed&&signedArea(ps)>EPS)result.push(ps)}return result;
}
export function openingOK(data,item,omit=item.id){const w=data.walls.find(w=>w.id===item.wall);return !!w&&item.width>0&&item.t>=-EPS&&item.t+item.width<=length(w)+EPS&&![...data.doors,...data.windows].some(x=>x.id!==omit&&x.wall===item.wall&&item.t<x.t+x.width-EPS&&item.t+item.width>x.t+EPS);}
export const library={'cabinet-base':['Gabinete inferior',.6,.6,'furniture'],bed:['Cama doble',1.5,2,'furniture'],sofa:['Sofá',2.1,.9,'furniture'],table:['Mesa',1.4,.8,'furniture'],chair:['Silla',.45,.45,'furniture'],wardrobe:['Armario',1.8,.6,'furniture'],fridge:['Refrigeradora',.7,.7,'furniture'],stove:['Cocina',.6,.6,'furniture'],washer:['Lavadora',.6,.6,'furniture'],toilet:['Inodoro',.4,.7,'furniture'],sink:['Lavatorio',.6,.45,'furniture'],shower:['Ducha',.9,.9,'furniture'],column:['Columna',.25,.25,'architecture'],stairs:['Escalera',1,3,'architecture'],switch:['Interruptor',.15,.15,'electric'],outlet:['Tomacorriente',.15,.15,'electric'],light:['Luminaria',.3,.3,'electric'],water:['Punto de agua',.15,.15,'plumbing'],drain:['Desagüe',.15,.15,'plumbing']};
export const materialNames={solid:'Color liso',wood:'Madera',tile:'Cerámico',concrete:'Concreto'};
export function validate(raw){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('El archivo debe contener un proyecto JSON.');
 if(raw.version!=null&&![2,3].includes(raw.version))throw Error('Versión no compatible. El archivo no se ha modificado.');
 if(raw.units!=null&&raw.units!=='m')throw Error('Solo se admiten coordenadas en metros (units: m).');
 const d=copy(raw),ids=new Set();const fail=s=>{throw Error('Proyecto inválido: '+s)};
 const num=(v,n,min=-100000,max=100000)=>{if(typeof v!=='number'||!Number.isFinite(v)||v<min||v>max)fail(n);};
 const point=(p,n)=>{if(!p||typeof p!=='object')fail(n);num(p.x,n+'.x');num(p.y,n+'.y');};
 const color=(v,n)=>{if(typeof v!=='string'||!/^#[0-9a-f]{6}$/i.test(v))fail(n+' (color hexadecimal)');};
 if(!Array.isArray(d.walls)||!Array.isArray(d.doors))fail('faltan walls o doors');
 for(const k of groups){d[k]??=[];if(!Array.isArray(d[k])||d[k].length>5000)fail(k+' (máximo 5000 elementos)');for(const o of d[k]){if(!o||typeof o!=='object'||typeof o.id!=='string'||!o.id||o.id.length>150||ids.has(o.id))fail('identificador ausente o repetido');ids.add(o.id);}}
 if(d.walls.length>600)fail('máximo 600 muros por proyecto');
 for(const w of d.walls){['x1','y1','x2','y2'].forEach(k=>num(w[k],'muro.'+k));num(w.thick,'grosor',.01,5);if(length(w)<.001)fail('muro de longitud cero');w.height??=2.6;num(w.height,'altura',.1,30);}
 for(const k of ['doors','windows'])for(const o of d[k]){num(o.t,'posición de abertura',0);num(o.width,'ancho de abertura',.05,100);if(!openingOK(d,o))fail('abertura fuera del muro o superpuesta');if(k==='doors'){if(![1,-1].includes(o.swing)||![0,1].includes(o.hinge))fail('bisagra o apertura');o.kind??='simple';if(!['simple','double','sliding'].includes(o.kind))fail('tipo de puerta');}}
 for(const f of d.floors){if(!Array.isArray(f.points)||f.points.length<3||f.points.length>2000)fail('polígono de piso');f.points.forEach(p=>point(p,'piso'));if(area(f.points)<EPS)fail('piso sin área');color(f.color,'piso');f.material??='solid';if(!materialNames[f.material])fail('material');f.name??='Ambiente';if(typeof f.name!=='string'||f.name.length>200)fail('nombre de ambiente');}
 for(const t of d.labels){point(t,'etiqueta');num(t.size,'tamaño de texto',.03,10);color(t.color,'etiqueta');if(typeof t.text!=='string'||t.text.length>2000)fail('texto');t.halo=!!t.halo;}
 for(const o of d.objects){point(o,'objeto');if(!library[o.kind])fail('tipo de objeto');num(o.width,'ancho',.05,100);num(o.depth,'fondo',.05,100);num(o.rotation,'rotación',-36000,36000);o.layer??=library[o.kind][3];if(!layerNames[o.layer])fail('capa');}
 for(const c of d.dimensions){['x1','y1','x2','y2'].forEach(k=>num(c[k],'cota.'+k));if(length(c)<.001)fail('cota de longitud cero');num(c.offset,'desfase cota',-100,100);}
 for(const k of groups)for(const o of d[k]){if(['walls','floors','objects','doors','windows'].includes(k))validateFinishes(o.finishes);if(k==='objects')validateCabinet(o);for(const prop of ['dimensionOffset','dimensionShift'])if(o[prop]!=null)num(o[prop],prop);if(o.labelOffset!=null)point(o.labelOffset,'desplazamiento de etiqueta');if(o.dimensionTextOffset!=null)point(o.dimensionTextOffset,'desplazamiento de texto de cota');for(const prop of ['dimensionTextManual','dimensionTextHorizontal'])if(o[prop]!=null&&typeof o[prop]!=='boolean')fail(prop);if(o.annotationManual!=null&&typeof o.annotationManual!=='boolean')fail('posición manual');}
 d.layers={...blank().layers,...d.layers};for(const k of Object.keys(d.layers)){if(!layerNames[k]||typeof d.layers[k]!=='boolean')fail('capas');}
 d.name=typeof d.name==='string'&&d.name.trim()?d.name.trim().slice(0,150):'Plano importado';d.version=3;d.units='m';return d;
}
export function translate(o,k,dx,dy){if(['walls','dimensions'].includes(k)){o.x1+=dx;o.y1+=dy;o.x2+=dx;o.y2+=dy;}else if(k==='floors')o.points.forEach(p=>{p.x+=dx;p.y+=dy});else{o.x+=dx;o.y+=dy;}}
// V3.2 — visual geometry only; the metric wall model is never rewritten here.
export function wallGeometry(walls,openings=[]){
 const solids=[],cuts=[],byWall=new Map(),joints=[],positive=ps=>signedArea(ps)<0?ps.reverse():ps;
 const rect=(a,b,h)=>{const l=Math.hypot(b.x-a.x,b.y-a.y),nx=-(b.y-a.y)/l*h,ny=(b.x-a.x)/l*h;return positive([{x:a.x+nx,y:a.y+ny},{x:b.x+nx,y:b.y+ny},{x:b.x-nx,y:b.y-ny},{x:a.x-nx,y:a.y-ny}]);};
 const addJoint=p=>{if(!joints.some(q=>Math.hypot(p.x-q.x,p.y-q.y)<=EPS))joints.push({x:p.x,y:p.y});};
 for(const w of walls){const l=length(w),ps=[],ops=openings.filter(o=>o.wall===w.id).sort((a,b)=>a.t-b.t);let cursor=0;
  for(const o of [...ops,{t:l,width:0}]){if(o.t-cursor>EPS){const poly=rect(at(w,cursor),at(w,o.t),w.thick/2);solids.push(poly);ps.push(poly);}cursor=o.t+o.width;}
  for(const o of ops)cuts.push(rect(at(w,o.t),at(w,o.t+o.width),w.thick/2+EPS));byWall.set(w.id,ps);addJoint({x:w.x1,y:w.y1});addJoint({x:w.x2,y:w.y2});
 }
 for(let i=0;i<walls.length;i++)for(let j=i+1;j<walls.length;j++){const p=intersection(walls[i],walls[j]);if(p)addJoint(p);}
 // Join patches must be simple convex envelopes. With reflex ray pairs the
 // offset-line intersection can reverse A/M/B and create a bow-tie polygon.
 const envelope=points=>{const sorted=points.map(p=>({...p})).sort((a,b)=>a.x-b.x||a.y-b.y).filter((p,i,a)=>!i||p.x!==a[i-1].x||p.y!==a[i-1].y),turn=(a,b,c)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x),half=ps=>{const out=[];for(const p of ps){while(out.length>1&&turn(out.at(-2),out.at(-1),p)<=0)out.pop();out.push(p);}return out;};return [...half(sorted).slice(0,-1),...half([...sorted].reverse()).slice(0,-1)];};
 const patches=[];
 for(const p of joints){const rays=[];for(const w of walls){const n=project(p,w),l=length(w);if(n.dist>EPS)continue;const ux=(w.x2-w.x1)/l,uy=(w.y2-w.y1)/l,ops=openings.filter(o=>o.wall===w.id);
  for(const sign of [-1,1]){let available=sign<0?n.t:l-n.t;if(available<=EPS)continue;
   for(const o of ops){if(sign>0&&n.t>=o.t-EPS&&n.t<o.t+o.width-EPS||sign<0&&n.t>o.t+EPS&&n.t<=o.t+o.width+EPS){available=0;break;}if(sign>0&&o.t>n.t)available=Math.min(available,o.t-n.t);if(sign<0&&o.t+o.width<n.t)available=Math.min(available,n.t-o.t-o.width);}
   if(available<=EPS)continue;const r={ux:ux*sign,uy:uy*sign,h:w.thick/2,available,owner:w.id};r.angle=Math.atan2(r.uy,r.ux);const old=rays.find(a=>Math.abs(a.ux*r.uy-a.uy*r.ux)<EPS&&a.ux*r.ux+a.uy*r.uy>0);if(old){if(r.h>old.h)old.owner=r.owner;old.h=Math.max(old.h,r.h);old.available=Math.max(old.available,r.available);}else rays.push(r);
  }}
  rays.sort((a,b)=>a.angle-b.angle);if(rays.length<2)continue;
  for(let i=0;i<rays.length;i++){const a=rays[i],b=rays[(i+1)%rays.length],cross=a.ux*b.uy-a.uy*b.ux;if(Math.abs(cross)<EPS)continue;
   const A={x:p.x-a.uy*a.h,y:p.y+a.ux*a.h},B={x:p.x+b.uy*b.h,y:p.y-b.ux*b.h},dx=B.x-A.x,dy=B.y-A.y,t=(dx*b.uy-dy*b.ux)/cross,M={x:A.x+a.ux*t,y:A.y+a.uy*t},limit=4*Math.max(a.h,b.h);
   // A bevel replaces unbounded acute miters, never round caps or inflated walls.
   const poly=envelope(Math.hypot(M.x-p.x,M.y-p.y)<=limit?[p,A,M,B]:[p,A,B]);if(area(poly)>EPS*EPS){solids.push(poly);patches.push(poly);byWall.get(a.owner)?.push(poly);}
  }
 }
 return {solids,cuts,byWall,patches};
}
export function boxHitsPolygon(box,ps){const minX=Math.min(...ps.map(p=>p.x)),maxX=Math.max(...ps.map(p=>p.x)),minY=Math.min(...ps.map(p=>p.y)),maxY=Math.max(...ps.map(p=>p.y));if(box.x>maxX||box.x+box.w<minX||box.y>maxY||box.y+box.h<minY)return false;
 const qs=[{x:box.x,y:box.y},{x:box.x+box.w,y:box.y},{x:box.x+box.w,y:box.y+box.h},{x:box.x,y:box.y+box.h}];if(qs.some(p=>inside(p,ps))||ps.some(p=>p.x>=box.x&&p.x<=box.x+box.w&&p.y>=box.y&&p.y<=box.y+box.h))return true;
 for(let i=0;i<ps.length;i++)for(let j=0;j<4;j++){const a=ps[i],b=ps[(i+1)%ps.length],c=qs[j],d=qs[(j+1)%4];if(intersection({x1:a.x,y1:a.y,x2:b.x,y2:b.y},{x1:c.x,y1:c.y,x2:d.x,y2:d.y}))return true;}return false;
}
export function dimensionGroups(walls){const groups=[];for(const w of walls){const l=length(w);let ux=(w.x2-w.x1)/l,uy=(w.y2-w.y1)/l;if(ux<-EPS||Math.abs(ux)<=EPS&&uy<0){ux=-ux;uy=-uy;}const nx=-uy,ny=ux,v=w.x1*nx+w.y1*ny;let g=groups.find(g=>Math.abs(g.ux*uy-g.uy*ux)<1e-6&&Math.abs(g.v-v)<1e-6);if(!g){g={ux,uy,nx,ny,v,half:0,walls:[]};groups.push(g);}g.walls.push(w);g.half=Math.max(g.half,w.thick/2);}
 return groups;
}
