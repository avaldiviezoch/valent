import {MATERIALS,PATTERNS,COMPONENTS,finishDefaults,resolvedFinish,validateFinishes,finishImage} from './materials.mjs';

// UI drafts are disposable; only the supplied command confirms canonical changes.
export function mountMaterialsInspector(host,{element,kind,preview,confirm}){
 const details=document.createElement('details');details.className='finishInspector';details.open=true;
 const summary=document.createElement('summary');summary.textContent='Materiales y acabados';details.append(summary);host.append(details);
 const form=document.createElement('div');form.className='finishForm';details.append(form);let component='surface',draft=null,disposed=false,frame=0;
 const components=kind==='objects'&&element.kind==='cabinet-base'?['body','doors','countertop']:['surface'];
 const nodes={};
 const select=(label,values,key)=>{const field=document.createElement('label');field.className='field';field.append(document.createTextNode(label));const input=document.createElement('select');input.setAttribute('aria-label',label);for(const [value,text] of Object.entries(values)){const option=document.createElement('option');option.value=value;option.textContent=text;input.append(option);}field.append(input);form.append(field);nodes[key]=input;return input;};
 const input=(label,key,type='number',min,max)=>{const field=document.createElement('label');field.className='field';field.append(document.createTextNode(label));const control=document.createElement('input');control.type=type;control.setAttribute('aria-label',label);if(type==='number'){control.step='0.01';if(min!==undefined)control.min=min;if(max!==undefined)control.max=max;}field.append(control);form.append(field);nodes[key]=control;return control;};
 const componentInput=select('Componente',Object.fromEntries(components.map(c=>[c,COMPONENTS[c]])),'component');component=components[0];
 select('Acabado del catálogo',Object.fromEntries(MATERIALS.map(m=>[m.id,m.name])),'id');
 const swatch=document.createElement('canvas');swatch.width=swatch.height=80;swatch.className='finishSwatch';swatch.setAttribute('aria-label','Muestra del acabado');form.append(swatch);
 const gallery=document.createElement('details'),galleryTitle=document.createElement('summary');galleryTitle.textContent='Ver 14 muestras';gallery.append(galleryTitle);const grid=document.createElement('div');grid.className='finishGallery';gallery.append(grid);form.append(gallery);
 function paint(canvas,descriptor){const sample=finishImage(descriptor,canvas.width),ctx=canvas.getContext('2d');ctx.putImageData(new ImageData(new Uint8ClampedArray(sample.color),sample.size,sample.size),0,0);}
 for(const preset of MATERIALS){const button=document.createElement('button');button.type='button';button.title=preset.name;button.setAttribute('aria-label',preset.name);const canvas=document.createElement('canvas');canvas.width=canvas.height=40;paint(canvas,preset);button.append(canvas,document.createTextNode(preset.name));button.onclick=()=>{nodes.id.value=preset.id;choose();};grid.append(button);}
 input('Color del acabado','color','color');select('Textura local',{none:'Sin textura',wood:'Vetas de madera',tile:'Piezas y juntas',stone:'Piedra veteada'},'texture');
 input('Escala física (factor)','scale','number',.05,20);input('Giro de textura (°)','rotation','number',-36000,36000);
 input('Rugosidad (0–1)','roughness','number',0,1);input('Brillo de capa (0–1)','gloss','number',0,1);input('Metalness (0–1)','metalness','number',0,1);
 select('Patrón de colocación',PATTERNS,'pattern');input('Ancho de pieza (m)','pieceWidth','number',.02,5);input('Largo de pieza (m)','pieceLength','number',.02,10);input('Junta (m)','groutWidth','number',0,.03);input('Color de junta','groutColor','color');
 const status=document.createElement('p');status.className='tip';status.setAttribute('role','status');form.append(status);
 const actions=document.createElement('div');actions.className='actions';form.append(actions);const button=(text,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=fn;actions.append(b);return b;};
 function read(){const next={...draft};for(const [key,node] of Object.entries(nodes))if(key!=='component')next[key]=node.type==='number'?Number(node.value):node.value;validateFinishes({[component]:next});return next;}
 function availability(){for(const key of ['scale','rotation','pattern','pieceWidth','pieceLength','groutWidth','groutColor'])nodes[key].disabled=nodes.texture.value==='none';}
 function show(next){draft=resolvedFinish(next);if(!Array.from(nodes.id.options).some(o=>o.value===draft.id)){const option=document.createElement('option');option.value=draft.id;option.textContent='ID importado: '+draft.id;nodes.id.append(option);}for(const [key,node] of Object.entries(nodes))if(key!=='component')node.value=draft[key];paint(swatch,draft);availability();}
 function reset(){cancelAnimationFrame(frame);frame=0;preview(null,null);show(element.finishes?.[component]||finishDefaults(kind==='floors'?'walnut-natural':'paint-white'));status.textContent=element.finishes?.[component]?'Material confirmado.':'Acabado histórico conservado hasta confirmar una asignación.';}
 function update(){try{const next=read();draft=next;availability();cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{frame=0;if(!disposed){paint(swatch,next);preview(component,next);}});status.textContent='Vista previa temporal · sin guardar ni crear revisión.';}catch(e){status.textContent=e.message;}}
 function choose(){show({...finishDefaults(nodes.id.value),...Object.fromEntries(Object.entries(draft||{}).filter(([key])=>!Object.keys(finishDefaults()).includes(key)))});update();}
 for(const [key,node] of Object.entries(nodes))if(!['id','component'].includes(key))node.oninput=update;
 nodes.id.onchange=choose;componentInput.onchange=()=>{preview(null,null);component=componentInput.value;reset();};
 button('Confirmar material',()=>{try{const next=read();if(confirm(component,next)){preview(null,null);}}catch(e){status.textContent=e.message;}}).className='primary';
 button('Cancelar vista previa',reset);button('Usar acabado histórico',()=>confirm(component,null));reset();
 return {dispose(){if(disposed)return;disposed=true;cancelAnimationFrame(frame);frame=0;preview(null,null);details.remove();}};
}
