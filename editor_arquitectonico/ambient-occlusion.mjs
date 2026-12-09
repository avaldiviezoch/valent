import * as T from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';

// GTAO uses an explicitly owned opaque-only G-buffer. Beauty retains glass/selection.
export function createAmbientOcclusion(renderer,scene,camera){
 const depth=new T.DepthTexture(1,1,T.UnsignedIntType),normalTarget=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthTexture:depth,minFilter:T.NearestFilter,magFilter:T.NearestFilter});
 const normal=new T.MeshNormalMaterial({side:T.DoubleSide}),composer=new EffectComposer(renderer),beauty=new RenderPass(scene,camera);
 const ao=new GTAOPass(scene,camera,1,1,{depthTexture:depth,normalTexture:normalTarget.texture},{radius:.22,thickness:.15,distanceExponent:1,distanceFallOff:1,samples:8},{samples:8,radius:4});
 ao.blendIntensity=.65;composer.addPass(beauty);composer.addPass(ao);const output=new OutputPass();composer.addPass(output);let width=0,height=0,profile=null;
 return {
  render(nextCamera,quality,enabled=true){
   const size=renderer.getSize(new T.Vector2()),ratio=renderer.getPixelRatio(),high=quality==='high';
   const w=Math.max(1,Math.round(size.x*ratio*(high?.75:.5))),h=Math.max(1,Math.round(size.y*ratio*(high?.75:.5)));
   beauty.camera=nextCamera;ao.camera=nextCamera;const perspective=nextCamera.isPerspectiveCamera?1:0;
   if(ao.gtaoMaterial.defines.PERSPECTIVE_CAMERA!==perspective){ao.gtaoMaterial.defines.PERSPECTIVE_CAMERA=perspective;ao.gtaoMaterial.needsUpdate=true;}
   if(width!==w||height!==h||profile!==quality){width=w;height=h;profile=quality;composer.setPixelRatio(ratio);composer.setSize(size.x,size.y);normalTarget.setSize(w,h);ao.setSize(w,h);ao.updateGtaoMaterial({samples:high?16:8});}
   const hidden=[],oldOverride=scene.overrideMaterial,oldTarget=renderer.getRenderTarget(),oldColor=renderer.getClearColor(new T.Color()),oldAlpha=renderer.getClearAlpha(),oldAuto=renderer.info.autoReset;
   renderer.info.reset();renderer.info.autoReset=false;const shadows=renderer.shadowMap.enabled;ao.enabled=enabled;
   if(!enabled){try{composer.render();}finally{renderer.info.autoReset=oldAuto;}return;}
   try{
    scene.traverse(o=>{if(o.visible&&(o.isLine||o.isPoints||o.isMesh&&(o.userData.base?.name==='glass'||o.material?.transparent||o.material?.transmission>0))){o.visible=false;hidden.push(o);}});
    renderer.shadowMap.enabled=false;scene.overrideMaterial=normal;renderer.setRenderTarget(normalTarget);renderer.setClearColor(0x7777ff,1);renderer.clear();renderer.render(scene,nextCamera);
   }finally{renderer.info.autoReset=oldAuto;renderer.shadowMap.enabled=shadows;for(const o of hidden)o.visible=true;scene.overrideMaterial=oldOverride;renderer.setRenderTarget(oldTarget);renderer.setClearColor(oldColor,oldAlpha);}
   renderer.info.autoReset=false;try{composer.render();}finally{renderer.info.autoReset=oldAuto;}
  },
  dispose(){ao.dispose();ao.gtaoMaterial.dispose();ao.blendMaterial.dispose();beauty.dispose();output.dispose();composer.dispose();normalTarget.dispose();normal.dispose();}
 };
}
