export function validateCabinet(o){
 if(o.kind!=='cabinet-base')return;
 for(const [key,min,max] of [['height',.4,1.5],['elevation',0,5],['boardThickness',.01,.04],['counterThickness',.015,.1],['plinthHeight',.04,.25]]){if(o[key]===null)throw Error('Gabinete: '+key+' no puede ser null.');const value=o[key]??({height:.9,elevation:0,boardThickness:.018,counterThickness:.035,plinthHeight:.1}[key]);if(typeof value!=='number'||!Number.isFinite(value)||value<min||value>max)throw Error('Gabinete: '+key+' fuera de rango.');}
 const t=o.boardThickness??.018;if(o.width<.2||o.depth<.25||(o.height??.9)<(o.plinthHeight??.1)+(o.counterThickness??.035)+t*3||o.width<t*6||o.depth<t*6)throw Error('Gabinete: dimensiones incompatibles con tableros/zócalo.');
}

// Derived panel descriptions in local metres. Canonical object remains untouched.
export function cabinetPanels(o){
 validateCabinet(o);const w=o.width,d=o.depth,h=o.height??.9,e=o.elevation??0,t=o.boardThickness??.018,c=o.counterThickness??.035,p=o.plinthHeight??.1,b=h-c-p,panels=[];
 const panel=(x,y,z,W,H,D,component='body')=>panels.push({position:[x,y+e,z],size:[W,H,D],component});
 panel(0,p/2,-.035,w-.08,p,d-.09);panel(0,p+t/2,0,w,t,d);panel(0,p+b-t/2,0,w,t,d);
 for(const x of [-w/2+t/2,w/2-t/2])panel(x,p+b/2,0,t,b,d);panel(0,p+b/2,-d/2+t/2,w-2*t,b,t);
 for(const x of [-w/4,w/4]){panel(x,p+b/2,d/2+.002,w/2-.004,b-.004,t,'doors');panel(x+w/8,p+b*.78,d/2+t+.015,.012,.12,.02,'hardware');}
 panel(0,h-c/2,0,w+.02,c,d+.03,'countertop');return panels;
}
