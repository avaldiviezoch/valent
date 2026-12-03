"""Original courtyard model, procedural GLB 2.0 and matching static projection.
No external textures, private plans, Blender install or third-party assets.
Run from editor_arquitectonico: python scripts/model.py
"""
from pathlib import Path
import struct,json,math
root=Path(__file__).resolve().parents[1]/'assets'/'models';root.mkdir(parents=True,exist_ok=True)
boxes=[]
def box(name,x,y,z,w,h,d,mat=0):boxes.append((name,[x,y,z],[w,h,d],mat))
box('Plinth',0,-.18,0,12,.24,10,1)
box('Floor slab',0,0,0,10,.15,8,0)
box('Rear wall',0,1.4,-3.9,10,2.8,.2)
box('West wall',-4.9,1.4,0,.2,2.8,8)
box('East wall rear',4.9,1.4,-2.4,.2,2.8,3)
box('East sill',4.9,.3,1.3,.2,.6,4.4)
box('East lintel',4.9,2.5,1.3,.2,.6,4.4)
for z in [-.9,1.3,3.5]:box('Window mullion',4.91,1.4,z,.12,1.6,.08,3)
box('Front left',-3.5,1.4,3.9,3,2.8,.2)
box('Front right',3.5,1.4,3.9,3,2.8,.2)
box('Front lintel',0,2.55,3.9,4, .5,.2)
box('Courtyard rear partition',0,1.15,-1.4,5,.2,.15)
box('Bedroom wall',-1.7,1.3,-2.7,.14,2.6,2.4)
box('Rear roof partially open',-3.4,2.86,-2.65,3.2,.18,2.7)
box('Bedroom bed',-3.35,.32,-2.4,1.55,.55,2.1,2)
box('Bed pillow',-3.35,.64,-3.1,1.4,.1,.5,0)
box('Living rug',1.8,.1,1,3.5,.025,3,2)
box('Sofa seat',.35,.42,1,1,.65,2.6,0)
box('Sofa back',-.1,.78,1,.22,.7,2.6,0)
box('Coffee table',1.9,.32,1.1,1,.45,1,1)
box('Kitchen worktop',2.6,.95,-3.5,3.7,.16,.6,1)
box('Kitchen base',2.6,.48,-3.5,3.7,.8,.58,0)
box('Patio planter',-2.5,.3,1.4,1.1,.5,2,1)
for i in range(9):box('Planter foliage',-2.5+math.sin(i)*.2,.8+(i%3)*.14,.7+i*.17,.5,.5,.5,4)
for i in range(8):box('Terrace battens',-4+i*.5,.13,3.15,.035,.04,1.15,2)
for i in range(3):box('Entry step',0,-.12+i*.07,4.3+i*.25,3,.12,.35,1)
positions=[];normals=[]
# Six outward faces. Duplicated vertices enable sharp architectural normals.
for n,corners in [([1,0,0],[(1,-1,-1),(1,1,-1),(1,1,1),(1,-1,1)]),([-1,0,0],[(-1,-1,1),(-1,1,1),(-1,1,-1),(-1,-1,-1)]),([0,1,0],[(-1,1,-1),(-1,1,1),(1,1,1),(1,1,-1)]),([0,-1,0],[(-1,-1,1),(-1,-1,-1),(1,-1,-1),(1,-1,1)]),([0,0,1],[(1,-1,1),(1,1,1),(-1,1,1),(-1,-1,1)]),([0,0,-1],[(-1,-1,-1),(-1,1,-1),(1,1,-1),(1,-1,-1)])]:
 for i in [0,1,2,0,2,3]:positions+= [v*.5 for v in corners[i]];normals+=n
raw=struct.pack('<'+str(len(positions))+'f',*positions)+struct.pack('<'+str(len(normals))+'f',*normals)
colors=[[.82,.81,.76,1],[.63,.65,.6,1],[.7,.62,.49,1],[.19,.25,.23,1],[.35,.43,.32,1]]
doc={'asset':{'version':'2.0','generator':'Mi vivienda original procedural courtyard'},'scene':0,'scenes':[{'nodes':list(range(len(boxes)))}],'nodes':[{'name':n,'translation':pos,'scale':scale,'mesh':m} for n,pos,scale,m in boxes],'buffers':[{'byteLength':len(raw)}],'bufferViews':[{'buffer':0,'byteOffset':0,'byteLength':len(raw)//2,'target':34962},{'buffer':0,'byteOffset':len(raw)//2,'byteLength':len(raw)//2,'target':34962}],'accessors':[{'bufferView':0,'componentType':5126,'count':36,'type':'VEC3','min':[-.5]*3,'max':[.5]*3},{'bufferView':1,'componentType':5126,'count':36,'type':'VEC3'}],'materials':[{'name':['Plaster','Stone','Oak','Graphite','Foliage'][i],'pbrMetallicRoughness':{'baseColorFactor':c,'metallicFactor':0,'roughnessFactor':.85}} for i,c in enumerate(colors)],'meshes':[{'primitives':[{'attributes':{'POSITION':0,'NORMAL':1},'material':i}]} for i in range(5)]}
j=json.dumps(doc,separators=(',',':')).encode();j+=b' '*((-len(j))%4);raw+=b'\0'*((-len(raw))%4)
(root/'maqueta.glb').write_bytes(struct.pack('<III',0x46546c67,2,12+8+len(j)+8+len(raw))+struct.pack('<II',len(j),0x4e4f534a)+j+struct.pack('<II',len(raw),0x004e4942)+raw)
def proj(p):
 x,y,z=p;return (480+(x-z)*28,350+(x+z)*14-y*44)
polys=[]
for name,pos,scale,mat in sorted(boxes,key=lambda b:b[1][0]+b[1][2]):
 x,y,z=pos;w,h,d=[v/2 for v in scale];base=colors[mat]
 for face,factor in [([(x-w,y-h,z+d),(x+w,y-h,z+d),(x+w,y+h,z+d),(x-w,y+h,z+d)],.82), ([(x+w,y-h,z-d),(x+w,y-h,z+d),(x+w,y+h,z+d),(x+w,y+h,z-d)],.65), ([(x-w,y+h,z-d),(x-w,y+h,z+d),(x+w,y+h,z+d),(x+w,y+h,z-d)],1.08)]:
  rgb=','.join(str(round(min(1,c*factor)*255)) for c in base[:3]);pts=' '.join(f'{a:.1f},{b:.1f}' for a,b in map(proj,face));polys.append(f'<polygon points="{pts}" fill="rgb({rgb})"/>')
(root/'maqueta.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="40 70 880 600"><defs><filter id="s"><feGaussianBlur stdDeviation="18"/></filter></defs><ellipse cx="485" cy="500" rx="265" ry="65" fill="#555d4a" opacity=".14" filter="url(#s)"/>'+''.join(polys)+'</svg>',encoding='utf-8')
print(f'GLB original: {len(boxes)} instancias, {(root/"maqueta.glb").stat().st_size} bytes')
