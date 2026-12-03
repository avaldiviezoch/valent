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
export function snapPoint(p,walls,step,r){let best=null,d=r;for(const q of vertices(walls)){const n=Math.hypot(p.x-q.x,p.y-q.y);if(n<d){d=n;best=q}}return best?{...best,kind:'vértice / intersección'}:{x:Math.round(p.x/step)*step,y:Math.round(p.y/step)*step,kind:'cuadrícula'};}
// Grafo planar subdividido en extremos, uniones T e intersecciones diagonales.
export function faces(walls){const nodes=new Map(),adj=new Map(),pts=vertices(walls),key=p=>`${Math.round(p.x*1e6)},${Math.round(p.y*1e6)}`;
 const add=(a,b)=>{const A=key(a),B=key(b);if(A===B)return;nodes.set(A,a);nodes.set(B,b);if(!adj.has(A))adj.set(A,new Set());if(!adj.has(B))adj.set(B,new Set());adj.get(A).add(B);adj.get(B).add(A)};
 for(const w of walls){const l=length(w);if(l<EPS)continue;const ts=[0,l];for(const p of pts){const n=project(p,w);if(n.dist<1e-6&&n.t>EPS&&n.t<l-EPS)ts.push(n.t)}ts.sort((a,b)=>a-b);for(let i=1;i<ts.length;i++)add(at(w,ts[i-1]),at(w,ts[i]));}
 const seen=new Set(),result=[];for(const [a,ns] of adj)for(const b of ns){if(seen.has(a+'|'+b))continue;let u=a,v=b,ps=[],closed=false;for(let i=0;i<adj.size*8;i++){const edge=u+'|'+v;if(seen.has(edge)){closed=u===a&&v===b;break}seen.add(edge);ps.push(nodes.get(u));const o=nodes.get(v),list=[...adj.get(v)].sort((j,k)=>{const A=nodes.get(j),B=nodes.get(k);return Math.atan2(A.y-o.y,A.x-o.x)-Math.atan2(B.y-o.y,B.x-o.x)});const next=list[(list.indexOf(u)+list.length-1)%list.length];u=v;v=next}if(closed&&signedArea(ps)>EPS)result.push(ps)}return result;
}
export function openingOK(data,item,omit=item.id){const w=data.walls.find(w=>w.id===item.wall);return !!w&&item.width>0&&item.t>=-EPS&&item.t+item.width<=length(w)+EPS&&![...data.doors,...data.windows].some(x=>x.id!==omit&&x.wall===item.wall&&item.t<x.t+x.width-EPS&&item.t+item.width>x.t+EPS);}
export const library={bed:['Cama doble',1.5,2,'furniture'],sofa:['Sofá',2.1,.9,'furniture'],table:['Mesa',1.4,.8,'furniture'],chair:['Silla',.45,.45,'furniture'],wardrobe:['Armario',1.8,.6,'furniture'],fridge:['Refrigeradora',.7,.7,'furniture'],stove:['Cocina',.6,.6,'furniture'],washer:['Lavadora',.6,.6,'furniture'],toilet:['Inodoro',.4,.7,'furniture'],sink:['Lavatorio',.6,.45,'furniture'],shower:['Ducha',.9,.9,'furniture'],column:['Columna',.25,.25,'architecture'],stairs:['Escalera',1,3,'architecture'],switch:['Interruptor',.15,.15,'electric'],outlet:['Tomacorriente',.15,.15,'electric'],light:['Luminaria',.3,.3,'electric'],water:['Punto de agua',.15,.15,'plumbing'],drain:['Desagüe',.15,.15,'plumbing']};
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
 d.layers={...blank().layers,...d.layers};for(const k of Object.keys(d.layers)){if(!layerNames[k]||typeof d.layers[k]!=='boolean')fail('capas');}
 d.name=typeof d.name==='string'&&d.name.trim()?d.name.trim().slice(0,150):'Plano importado';d.version=3;d.units='m';return d;
}
export function translate(o,k,dx,dy){if(['walls','dimensions'].includes(k)){o.x1+=dx;o.y1+=dy;o.x2+=dx;o.y2+=dy;}else if(k==='floors')o.points.forEach(p=>{p.x+=dx;p.y+=dy});else{o.x+=dx;o.y+=dy;}}
