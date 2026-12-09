// Optional canonical finishes. Pure data/validation/sampling, shared by UI and renderer.
const entry=(id,name,color,texture,roughness=.7,metalness=0)=>({id,name,color,texture,roughness,metalness});
export const MATERIALS=Object.freeze([
 entry('walnut-dark','Nogal oscuro','#61412c','wood',.48),entry('walnut-natural','Nogal natural','#a67646','wood',.48),entry('oak-light','Roble claro','#d3b681','wood',.62),
 entry('melamine-beige','Melamina beige mate','#c5bba7','none',.82),entry('melamine-white','Melamina blanca mate','#eeece5','none',.82),entry('melamine-black','Melamina negra mate','#272826','none',.82),
 entry('porcelain-beige','Porcelanato beige','#d4cab7','tile',.3),entry('porcelain-grey','Porcelanato gris','#969b99','tile',.35),entry('marble-white','Mármol blanco','#e5e4de','stone',.24),entry('quartz-white','Cuarzo blanco','#e9e6df','stone',.4),
 entry('stainless','Acero inoxidable','#b8bfc1','none',.27,.95),entry('glass-clear','Vidrio transparente','#eef7f5','none',.08),entry('paint-white','Pintura blanca','#eeece5','none',.9),entry('paint-beige','Pintura beige','#d9cfb9','none',.9)
].map(Object.freeze));
export const PATTERNS={straight:'Recto',staggered:'Escalonado',herringbone:'Espiga',longitudinal:'Tablas longitudinales',transverse:'Tablas transversales'};
export const COMPONENTS={surface:'Superficie',body:'Cuerpo',doors:'Puertas',countertop:'Encimera'};
export function finishDefaults(id='paint-white'){
 const p=MATERIALS.find(m=>m.id===id)||MATERIALS[12];
 return {...p,scale:1,rotation:0,gloss:0,pieceWidth:p.texture==='wood'?.2:.6,pieceLength:p.texture==='wood'?1.2:.6,pattern:p.texture==='wood'?'staggered':'straight',groutWidth:p.texture==='stone'?0:.002,groutColor:'#897e6b'};
}
export function resolvedFinish(raw){return {...finishDefaults(raw?.id),...raw};}
export function validateFinishes(finishes){
 if(finishes===undefined)return;
 if(!finishes||typeof finishes!=='object'||Array.isArray(finishes)||Object.keys(finishes).length>16)throw Error('Materiales: componentes inválidos.');
 for(const [component,m] of Object.entries(finishes)){
  // Unknown component names/fields are preserved for future import/export compatibility.
  if(!/^[a-z][a-z0-9_-]{0,39}$/i.test(component)||!m||typeof m!=='object'||Array.isArray(m))throw Error('Material: componente inválido.');
  if(typeof m.id!=='string'||!/^[a-z][a-z0-9_-]{0,79}$/i.test(m.id))throw Error('Material: identificador inválido.');
  for(const key of ['color','groutColor'])if(m[key]!==undefined&&!/^#[a-f0-9]{6}$/i.test(m[key]))throw Error('Material: color hexadecimal inválido.');
  for(const [key,lo,hi] of [['scale',.05,20],['rotation',-36000,36000],['roughness',0,1],['gloss',0,1],['metalness',0,1],['pieceWidth',.02,5],['pieceLength',.02,10],['groutWidth',0,.03]])if(m[key]!==undefined&&(typeof m[key]!=='number'||!Number.isFinite(m[key])||m[key]<lo||m[key]>hi))throw Error('Material: '+key+' fuera de rango.');
  if(m.texture!==undefined&&!['none','wood','stone','tile'].includes(m.texture))throw Error('Material: textura no admitida (solo catálogo local).');
  if(m.pattern!==undefined&&!PATTERNS[m.pattern])throw Error('Material: patrón no admitido.');
  const d=resolvedFinish(m);if(d.groutWidth>=Math.min(d.pieceWidth,d.pieceLength)/3)throw Error('La junta debe ser menor a un tercio de la pieza.');
  if(d.pattern==='herringbone'&&Math.abs(d.pieceLength/d.pieceWidth-Math.round(d.pieceLength/d.pieceWidth))>1e-5)throw Error('Espiga requiere longitud múltiplo del ancho de pieza.');
 }
}
const mod=(x,n)=>(x%n+n)%n,hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
export function finishPeriod(raw){const m=resolvedFinish(raw);return m.pattern==='herringbone'?[2*m.pieceLength,2*m.pieceLength]:[m.pieceLength*2,m.pieceWidth*2];}
// Coordinates in metres BEFORE scale/rotation. Used for texture baking and real swatches.
export function sampleFinish(raw,x,y){return sampleResolved(resolvedFinish(raw),x,y);}
function sampleResolved(m,x,y,base=hex(m.color),grout=hex(m.groutColor)){
 const W=m.pieceWidth,L=m.pieceLength;let u=mod(x,L),v=mod(y,W),row=Math.floor(y/W),col=Math.floor(x/L),vertical=false;
 if(m.pattern==='herringbone'){
  const n=Math.max(1,Math.round(L/W)),ix=Math.floor(x/W),iy=Math.floor(y/W),s=mod(ix+iy,2*n);vertical=s>=n;
  u=(vertical?s-n:s)*W+mod(vertical?y:x,W);v=mod(vertical?x:y,W);row=vertical?ix:iy;col=Math.floor((ix+iy)/(2*n));
 }else if(m.pattern==='staggered'){u=mod(x+mod(row,2)*L/2,L);col=Math.floor((x+mod(row,2)*L/2)/L);}
 const joint=m.texture!=='none'&&(u<m.groutWidth||v<m.groutWidth);
 const noise=Math.sin(x*163+y*97)*Math.sin(x*71-y*131);let shade=1,height=.65;
 if(m.texture==='wood'){const grain=Math.sin(v/W*220+Math.sin(u/L*6.28)*1.2);shade=.93+.08*grain+.025*noise+.035*Math.sin(row*8.7+col*3.1);height+=grain*.04;}
 if(m.texture==='tile'){shade=.98+noise*.012+.018*Math.sin(row*7+col*5);}
 if(m.texture==='stone'){const a=x/(2*L)*Math.PI*2,b=y/(2*W)*Math.PI*2,vein=Math.pow(Math.abs(Math.sin(2*a+Math.sin(b)*.4+Math.sin(a-b)*.1)),22);shade=1-vein*(m.id==='quartz-white'?.05:.22)+noise*.008;height+=noise*.008;}
 return {rgb:joint?grout:base.map(n=>Math.min(255,Math.max(0,Math.round(n*shade)))),height:joint?.25:height,vertical};
}
export function finishImage(raw,size=256){
 const m=resolvedFinish(raw),period=finishPeriod(m),base=hex(m.color),grout=hex(m.groutColor),color=new Uint8Array(size*size*4),height=new Uint8Array(size*size*4);
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){const s=sampleResolved(m,x/size*period[0],y/size*period[1],base,grout),i=(y*size+x)*4;for(let c=0;c<3;c++){color[i+c]=s.rgb[c];height[i+c]=Math.round(s.height*255);}color[i+3]=height[i+3]=255;}
 return {color,height,period,size};
}
