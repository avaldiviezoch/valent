import{a as Ji,b as es,c as ts,d as is,e as ss,f as os,i as as}from"./shared-KBGBPBKZ.js";import{$ as Xe,$a as Yi,Aa as ki,C as st,E as $t,Ea as Lt,F as Si,Fa as Ut,G as Ei,Ga as Fi,H as Jt,I as ye,Ia as zi,J as Pi,Ja as ji,K as gt,Ka as Se,L as Di,La as Re,Ma as Vi,Na as wt,Oa as ii,Pa as It,Qa as Bi,R as ei,S as _t,T as Ri,U as Ci,V as Ct,W as q,X as ti,Y as k,Ya as Gi,Z as Ai,_a as Hi,aa as ot,ba as Ni,bb as Wi,c as Ye,ca as Ke,cb as kt,d as We,da as Ie,db as Zi,e as mi,ea as At,fa as qe,g as gi,ga as vt,gb as Xi,h as Ze,ha as Oi,i as xe,ia as at,ib as Ki,j as _i,jb as si,k as ft,ka as Nt,kb as oi,l as mt,lb as qi,m as qt,mb as Qi,n as Qt,na as Ot,nb as $i,o as vi,p as wi,pa as Li,q as Mi,r as Rt,ra as ge,s as xi,t as yi,u as Ti,ua as Qe,v as bi,w as De,xa as Ui,ya as Ii,z as it}from"./shared-EGHSYEE3.js";var ns={type:"change"},ni={type:"start"},ls={type:"end"},Ft=new Li,rs=new Ot,vs=Math.cos(70*Ct.DEG2RAD),te=new k,pe=2*Math.PI,H={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ai=1e-6,zt=class extends qi{constructor(e,t=null){super(e,t),this.state=H.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ye.ROTATE,MIDDLE:Ye.DOLLY,RIGHT:Ye.PAN},this.touches={ONE:We.ROTATE,TWO:We.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new ti,this._lastTargetPosition=new k,this._quat=new ti().setFromUnitVectors(e.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new si,this._sphericalDelta=new si,this._scale=1,this._panOffset=new k,this._rotateStart=new q,this._rotateEnd=new q,this._rotateDelta=new q,this._panStart=new q,this._panEnd=new q,this._panDelta=new q,this._dollyStart=new q,this._dollyEnd=new q,this._dollyDelta=new q,this._dollyDirection=new k,this._mouse=new q,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ms.bind(this),this._onPointerDown=ws.bind(this),this._onPointerUp=xs.bind(this),this._onContextMenu=Ds.bind(this),this._onMouseWheel=bs.bind(this),this._onKeyDown=Ss.bind(this),this._onTouchStart=Es.bind(this),this._onTouchMove=Ps.bind(this),this._onMouseDown=ys.bind(this),this._onMouseMove=Ts.bind(this),this._interceptControlDown=Rs.bind(this),this._interceptControlUp=Cs.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=H.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ns),this.update(),this.state=H.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;te.copy(t).sub(this.target),te.applyQuaternion(this._quat),this._spherical.setFromVector3(te),this.autoRotate&&this.state===H.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let o=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(o)&&isFinite(n)&&(o<-Math.PI?o+=pe:o>Math.PI&&(o-=pe),n<-Math.PI?n+=pe:n>Math.PI&&(n-=pe),o<=n?this._spherical.theta=Math.max(o,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(o+n)/2?Math.max(o,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=a!=this._spherical.radius}if(te.setFromSpherical(this._spherical),te.applyQuaternion(this._quatInverse),t.copy(this.target).add(te),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let s=te.length();a=this._clampDistance(s*this._scale);let m=s-a;this.object.position.addScaledVector(this._dollyDirection,m),this.object.updateMatrixWorld(),l=!!m}else if(this.object.isOrthographicCamera){let s=new k(this._mouse.x,this._mouse.y,0);s.unproject(this.object);let m=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=m!==this.object.zoom;let g=new k(this._mouse.x,this._mouse.y,0);g.unproject(this.object),this.object.position.sub(g).add(s),this.object.updateMatrixWorld(),a=te.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ft.origin.copy(this.object.position),Ft.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ft.direction))<vs?this.object.lookAt(this.target):(rs.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ft.intersectPlane(rs,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>ai||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ai||this._lastTargetPosition.distanceToSquared(this.target)>ai?(this.dispatchEvent(ns),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?pe/60*this.autoRotateSpeed*e:pe/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){te.setFromMatrixColumn(t,0),te.multiplyScalar(-e),this._panOffset.add(te)}_panUp(e,t){this.screenSpacePanning===!0?te.setFromMatrixColumn(t,1):(te.setFromMatrixColumn(t,0),te.crossVectors(this.object.up,te)),te.multiplyScalar(e),this._panOffset.add(te)}_pan(e,t){let o=this.domElement;if(this.object.isPerspectiveCamera){let n=this.object.position;te.copy(n).sub(this.target);let l=te.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/o.clientHeight,this.object.matrix),this._panUp(2*t*l/o.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/o.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/o.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let o=this.domElement.getBoundingClientRect(),n=e-o.left,l=t-o.top,a=o.width,s=o.height;this._mouse.x=n/a*2-1,this._mouse.y=-(l/s)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(pe*this._rotateDelta.x/t.clientHeight),this._rotateUp(pe*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(pe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-pe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(pe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-pe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),o=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._rotateStart.set(o,n)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),o=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panStart.set(o,n)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),o=e.pageX-t.x,n=e.pageY-t.y,l=Math.sqrt(o*o+n*n);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let o=this._getSecondPointerPosition(e),n=.5*(e.pageX+o.x),l=.5*(e.pageY+o.y);this._rotateEnd.set(n,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(pe*this._rotateDelta.x/t.clientHeight),this._rotateUp(pe*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),o=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panEnd.set(o,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),o=e.pageX-t.x,n=e.pageY-t.y,l=Math.sqrt(o*o+n*n);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,s=(e.pageY+t.y)*.5;this._updateZoomParameters(a,s)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new q,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,o={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:o.deltaY*=16;break;case 2:o.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(o.deltaY*=10),o}};function ws(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Ms(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function xs(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ls),this.state=H.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function ys(r){let e;switch(r.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=H.DOLLY;break;case Ye.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=H.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=H.ROTATE}break;case Ye.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=H.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=H.PAN}break;default:this.state=H.NONE}this.state!==H.NONE&&this.dispatchEvent(ni)}function Ts(r){switch(this.state){case H.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case H.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case H.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function bs(r){this.enabled===!1||this.enableZoom===!1||this.state!==H.NONE||(r.preventDefault(),this.dispatchEvent(ni),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(ls))}function Ss(r){this.enabled!==!1&&this._handleKeyDown(r)}function Es(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case We.ROTATE:if(this.enableRotate===!1){this.state=H.NONE;break}this._handleTouchStartRotate(r),this.state=H.TOUCH_ROTATE;break;case We.PAN:if(this.enablePan===!1){this.state=H.NONE;break}this._handleTouchStartPan(r),this.state=H.TOUCH_PAN;break;default:this.state=H.NONE}break;case 2:switch(this.touches.TWO){case We.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=H.TOUCH_DOLLY_PAN;break;case We.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=H.TOUCH_DOLLY_ROTATE;break;default:this.state=H.NONE}break;default:this.state=H.NONE}this.state!==H.NONE&&this.dispatchEvent(ni)}function Ps(r){switch(this._trackPointer(r),this.state){case H.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case H.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case H.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case H.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=H.NONE}}function Ds(r){this.enabled!==!1&&r.preventDefault()}function Rs(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Cs(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function hs({workerFactory:r,onPending:e=()=>{}}){let t=null,o=null,n=0,l=!1,a=new Map,s=()=>e(a.size+(o?1:0));function m(){t?.terminate(),t=null}function g(){if(l||o||!a.size){s();return}let[p,S]=a.entries().next().value;a.delete(p),o={...S,key:p},s();try{if(!t){t=r();let F=t;t.onmessage=({data:M})=>{if(l||t!==F||!o||M.id!==o.id)return;let I=o;o=null;try{I.done(M)}finally{g()}},t.onerror=()=>{if(l||t!==F)return;let M=o;o=null,m();try{M?.done({ok:!1,message:"No se pudo procesar la geometr\xEDa en segundo plano.",diagnostics:[]})}finally{g()}}}t.postMessage({id:o.id,task:o.task})}catch(F){let M=o;o=null,m();try{M.done({ok:!1,message:F.message,diagnostics:[]})}finally{g()}}}return{schedule(p,S,F){l||(a.set(p,{id:++n,task:S,done:F}),o?.key===p&&(m(),o=null),g())},retain(p){for(let S of a.keys())p.has(S)||a.delete(S);o&&!p.has(o.key)&&(m(),o=null),g()},clear(){a.clear(),o=null,m(),s()},dispose(){l=!0,a.clear(),o=null,m(),s()}}}var jt=class extends At{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Ut;e.deleteAttribute("uv");let t=new wt({side:gi}),o=new wt,n=new Wi(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);let l=new ge(e,t);l.position.set(-.757,13.219,.717),l.scale.set(31.713,28.305,28.591),this.add(l);let a=new Ui(e,o,6),s=new Ni;s.position.set(-10.906,2.009,1.846),s.rotation.set(0,-.195,0),s.scale.set(2.328,7.905,4.651),s.updateMatrix(),a.setMatrixAt(0,s.matrix),s.position.set(-5.607,-.754,-.758),s.rotation.set(0,.994,0),s.scale.set(1.97,1.534,3.955),s.updateMatrix(),a.setMatrixAt(1,s.matrix),s.position.set(6.167,.857,7.803),s.rotation.set(0,.561,0),s.scale.set(3.927,6.285,3.687),s.updateMatrix(),a.setMatrixAt(2,s.matrix),s.position.set(-2.017,.018,6.124),s.rotation.set(0,.333,0),s.scale.set(2.002,4.566,2.064),s.updateMatrix(),a.setMatrixAt(3,s.matrix),s.position.set(2.291,-.756,-2.621),s.rotation.set(0,-.286,0),s.scale.set(1.546,1.552,1.496),s.updateMatrix(),a.setMatrixAt(4,s.matrix),s.position.set(-2.193,-.369,-5.547),s.rotation.set(0,.516,0),s.scale.set(3.875,3.487,2.986),s.updateMatrix(),a.setMatrixAt(5,s.matrix),this.add(a);let m=new ge(e,nt(50));m.position.set(-16.116,14.37,8.208),m.scale.set(.1,2.428,2.739),this.add(m);let g=new ge(e,nt(50));g.position.set(-16.109,18.021,-8.207),g.scale.set(.1,2.425,2.751),this.add(g);let p=new ge(e,nt(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let S=new ge(e,nt(43));S.position.set(-.462,8.89,14.52),S.scale.set(4.38,5.441,.088),this.add(S);let F=new ge(e,nt(20));F.position.set(3.235,11.486,-12.541),F.scale.set(2.5,2,.1),this.add(F);let M=new ge(e,nt(100));M.position.set(0,20,0),M.scale.set(1,.1,1),this.add(M)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function nt(r){return new Bi({color:0,emissive:16777215,emissiveIntensity:r})}function As(r,e=256){if(!Number.isInteger(e)||e<16||e>512)throw Error("Resoluci\xF3n de textura fuera del presupuesto");if(!["wood","tile","concrete"].includes(r))throw Error("Acabado no texturizado");let t=new Uint8Array(e*e*4),o=new Uint8Array(e*e*4),n=Math.PI*2;for(let l=0;l<e;l++)for(let a=0;a<e;a++){let s=a/e,m=l/e,g=(l*e+a)*4,p=Math.sin(n*(31*s+17*m))*Math.sin(n*(13*s-29*m)),S,F;if(r==="wood"){let M=Math.floor(m*6),I=m*6%1<.012||(s+M%2*.5)%1<.0025,u=Math.sin(n*(m*62+Math.sin(n*s)*.2+Math.sin(n*s*3)*.08)),T=1+u*.07+p*.018+Math.sin(M*7.1)*.05;S=I?[90,72,52]:[184*T,143*T,99*T],F=I?85:180+u*10}else if(r==="tile"){let M=s*2%1<.005||m*2%1<.005,I=p*2;S=M?[158,154,145]:[236+I,234+I,227+I],F=M?75:190+p}else{let M=p*7;S=[204+M,202+M,196+M],F=160+p*20}for(let M=0;M<3;M++)t[g+M]=Math.round(S[M]),o[g+M]=Math.round(F);t[g+3]=o[g+3]=255}return{color:t,height:o,size:e,metres:1.2}}function ds(r,e,{environmentFactory:t=()=>new jt,generatorFactory:o=()=>new Qi(r)}={}){let n=new Map,l=new Map,a=new Map,s=new Map,m=null,g=!1,p=null;function S(){if(m||g)return;let u,T;try{u=t(),T=o(),m=p?T.fromEquirectangular(p):T.fromScene(u,0,.1,100,{size:256})}finally{u?.dispose(),T?.dispose()}}function F(u){if(l.has(u))return l.get(u);let T=As(u),_=(N,A)=>{let L=new Qe(N,T.size,T.size,gt);return L.colorSpace=A,L.wrapS=L.wrapT=De,L.repeat.set(1/T.metres,1/T.metres),L.magFilter=st,L.minFilter=$t,L.generateMipmaps=!0,L.anisotropy=Math.min(4,r.capabilities.getMaxAnisotropy()),L.needsUpdate=!0,L},C={map:_(T.color,_t),bumpMap:_(T.height,ei)};return l.set(u,C),C}function M(u,T){if(T)return I(u,T);if(g)throw Error("Recursos gr\xE1ficos liberados");if(n.has(u))return n.get(u);let _=u.name,C=_==="glass"?new ii({color:"#edf5f3",roughness:.08,transmission:.75,thickness:.012,ior:1.5,side:Ze}):u.clone();if(C.name="architectural:"+_,C.envMapIntensity=.85,_==="wall"&&(C.color.set("#eeeae1"),C.roughness=.82),_==="frame"&&(C.color.set("#a9ada8"),C.metalness=.65,C.roughness=.32),_==="leaf"&&(C.color.set("#bc9870"),C.roughness=.48),_==="object"&&(C.color.set("#d4cbbc"),C.roughness=.65),_.startsWith("floor:")){let N=_.split(":")[1];["wood","tile","concrete"].includes(N)&&(Object.assign(C,F(N)),C.bumpScale=N==="tile"?.0015:N==="wood"?8e-4:5e-4),C.roughness={wood:.48,tile:.28,concrete:.92,solid:.75}[N]??.75}return n.set(u,C),C}function I(u,T){let _=es(T),C=JSON.stringify([u.name,_]);if(a.has(C))return a.get(C).used=!0,a.get(C).material;let N=new ii({color:_.color,roughness:_.roughness,metalness:_.metalness,clearcoat:_.gloss,clearcoatRoughness:Math.max(.05,_.roughness),side:u.side,polygonOffset:u.polygonOffset,polygonOffsetFactor:u.polygonOffsetFactor,polygonOffsetUnits:u.polygonOffsetUnits}),A=[];if(_.id==="glass-clear"&&(N.transmission=.9,N.ior=1.5,N.thickness=.012,N.depthWrite=!0),_.texture!=="none"){let L=JSON.stringify([_.id,_.color,_.texture,_.pattern,_.pieceWidth,_.pieceLength,_.groutWidth,_.groutColor]);if(!s.has(L)){let v=ts(_),w=(E,R)=>{let b=new Qe(E,v.size,v.size,gt);return b.colorSpace=R,b.wrapS=b.wrapT=De,b.magFilter=st,b.minFilter=$t,b.generateMipmaps=!0,b.anisotropy=Math.min(4,r.capabilities.getMaxAnisotropy()),b.needsUpdate=!0,b};if(s.set(L,{period:v.period,map:w(v.color,_t),bump:w(v.height,ei)}),s.size>8){let[E,R]=s.entries().next().value;R.map.dispose(),R.bump.dispose(),s.delete(E)}}let G=s.get(L);s.delete(L),s.set(L,G);let B=v=>{let w=v.clone();return w.repeat.set(1/(G.period[0]*_.scale),1/(G.period[1]*_.scale)),w.rotation=(_.rotation+(_.pattern==="transverse"?90:0))*Math.PI/180,A.push(w),w};N.color.set("#ffffff"),N.map=B(G.map),N.bumpMap=B(G.bump),N.bumpScale=.001}return N.name="finish:"+_.id,a.set(C,{material:N,owned:A,used:!0}),N}return{material:M,begin(){for(let u of a.values())u.used=!1},end(){for(let[u,T]of a)T.used||(T.material.dispose(),T.owned.forEach(_=>_.dispose()),a.delete(u))},photograph(u){p?.dispose(),p=u,m?.dispose(),m=null},activate(u){g||(u&&S(),e.environment=u?m.texture:null,e.environmentIntensity=u?.8:1)},restore(u){g||(e.environment=null,m?.dispose(),m=null,this.activate(u))},release(u){n.get(u)?.dispose(),n.delete(u)},stats(){return{materials:n.size,textures:l.size*2,environment:!!m,customMaterials:a.size,customSources:s.size}},dispose(){if(!g){g=!0,e.environment=null,p?.dispose(),p=null;for(let u of a.values())u.material.dispose(),u.owned.forEach(T=>T.dispose());a.clear();for(let u of s.values())u.map.dispose(),u.bump.dispose();s.clear(),m?.dispose(),m=null;for(let u of n.values())u.dispose();n.clear();for(let u of l.values())for(let T of Object.values(u))T.dispose();l.clear()}}}}var Vt=class extends Gi{constructor(e){super(e),this.type=ye}parse(e){let a=function(v,w){switch(v){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(w||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(w||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(w||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(w||""))}},S=function(v,w,E){w=w||1024;let b=v.pos,O=-1,U=0,W="",z=String.fromCharCode.apply(null,new Uint16Array(v.subarray(b,b+128)));for(;0>(O=z.indexOf(`
`))&&U<w&&b<v.byteLength;)W+=z,U+=z.length,b+=128,z=String.fromCharCode.apply(null,new Uint16Array(v.subarray(b,b+128)));return-1<O?(E!==!1&&(v.pos+=U+O+1),W+z.slice(0,O)):!1},F=function(v){let w=/^#\?(\S+)/,E=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,b=/^\s*FORMAT=(\S+)\s*$/,O=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,U={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},W,z;for((v.pos>=v.byteLength||!(W=S(v)))&&a(1,"no header found"),(z=W.match(w))||a(3,"bad initial token"),U.valid|=1,U.programtype=z[1],U.string+=W+`
`;W=S(v),W!==!1;){if(U.string+=W+`
`,W.charAt(0)==="#"){U.comments+=W+`
`;continue}if((z=W.match(E))&&(U.gamma=parseFloat(z[1])),(z=W.match(R))&&(U.exposure=parseFloat(z[1])),(z=W.match(b))&&(U.valid|=2,U.format=z[1]),(z=W.match(O))&&(U.valid|=4,U.height=parseInt(z[1],10),U.width=parseInt(z[2],10)),U.valid&2&&U.valid&4)break}return U.valid&2||a(3,"missing format specifier"),U.valid&4||a(3,"missing image size specifier"),U},M=function(v,w,E){let R=w;if(R<8||R>32767||v[0]!==2||v[1]!==2||v[2]&128)return new Uint8Array(v);R!==(v[2]<<8|v[3])&&a(3,"wrong scanline width");let b=new Uint8Array(4*w*E);b.length||a(4,"unable to allocate buffer space");let O=0,U=0,W=4*R,z=new Uint8Array(4),oe=new Uint8Array(W),he=E;for(;he>0&&U<v.byteLength;){U+4>v.byteLength&&a(1),z[0]=v[U++],z[1]=v[U++],z[2]=v[U++],z[3]=v[U++],(z[0]!=2||z[1]!=2||(z[2]<<8|z[3])!=R)&&a(3,"bad rgbe scanline format");let Y=0,$;for(;Y<W&&U<v.byteLength;){$=v[U++];let Z=$>128;if(Z&&($-=128),($===0||Y+$>W)&&a(3,"bad scanline data"),Z){let X=v[U++];for(let Te=0;Te<$;Te++)oe[Y++]=X}else oe.set(v.subarray(U,U+$),Y),Y+=$,U+=$}let ue=R;for(let Z=0;Z<ue;Z++){let X=0;b[O]=oe[Z+X],X+=R,b[O+1]=oe[Z+X],X+=R,b[O+2]=oe[Z+X],X+=R,b[O+3]=oe[Z+X],O+=4}he--}return b},I=function(v,w,E,R){let b=v[w+3],O=Math.pow(2,b-128)/255;E[R+0]=v[w+0]*O,E[R+1]=v[w+1]*O,E[R+2]=v[w+2]*O,E[R+3]=1},u=function(v,w,E,R){let b=v[w+3],O=Math.pow(2,b-128)/255;E[R+0]=vt.toHalfFloat(Math.min(v[w+0]*O,65504)),E[R+1]=vt.toHalfFloat(Math.min(v[w+1]*O,65504)),E[R+2]=vt.toHalfFloat(Math.min(v[w+2]*O,65504)),E[R+3]=vt.toHalfFloat(1)},T=new Uint8Array(e);T.pos=0;let _=F(T),C=_.width,N=_.height,A=M(T.subarray(T.pos),C,N),L,G,B;switch(this.type){case Jt:B=A.length/4;let v=new Float32Array(B*4);for(let E=0;E<B;E++)I(A,E*4,v,E*4);L=v,G=Jt;break;case ye:B=A.length/4;let w=new Uint16Array(B*4);for(let E=0;E<B;E++)u(A,E*4,w,E*4);L=w,G=ye;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:C,height:N,data:L,header:_.string,gamma:_.gamma,exposure:_.exposure,type:G,colorSpace:Ri,minFilter:st,magFilter:st,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};var rt={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var _e=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ns=new kt(-1,1,1,-1,0,1),ri=class extends Nt{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}},Os=new ri,ke=class{constructor(e){this._mesh=new ge(Os,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ns)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Bt=class extends _e{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Re?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Se.clone(e.uniforms),this.material=new Re({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ke(this.material)}render(e,t,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Mt=class extends _e{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,o){let n=e.getContext(),l=e.state;l.buffers.color.setMask(!1),l.buffers.depth.setMask(!1),l.buffers.color.setLocked(!0),l.buffers.depth.setLocked(!0);let a,s;this.inverse?(a=0,s=1):(a=1,s=0),l.buffers.stencil.setTest(!0),l.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),l.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),l.buffers.stencil.setClear(s),l.buffers.stencil.setLocked(!0),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),l.buffers.color.setLocked(!1),l.buffers.depth.setLocked(!1),l.buffers.color.setMask(!0),l.buffers.depth.setMask(!0),l.buffers.stencil.setLocked(!1),l.buffers.stencil.setFunc(n.EQUAL,1,4294967295),l.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),l.buffers.stencil.setLocked(!0)}},Gt=class extends _e{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ht=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let o=e.getSize(new q);this._width=o.width,this._height=o.height,t=new Xe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ye}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Bt(rt),this.copyPass.material.blending=xe,this.timer=new Xi}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),o=!1;for(let n=0,l=this.passes.length;n<l;n++){let a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,o),a.needsSwap){if(o){let s=this.renderer.getContext(),m=this.renderer.state.buffers.stencil;m.setFunc(s.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),m.setFunc(s.EQUAL,1,4294967295)}this.swapBuffers()}Mt!==void 0&&(a instanceof Mt?o=!0:a instanceof Gt&&(o=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new q);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let o=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(o,n),this.renderTarget2.setSize(o,n);for(let l=0;l<this.passes.length;l++)this.passes[l].setSize(o,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Yt=class extends _e{constructor(e,t,o=null,n=null,l=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=o,this.clearColor=n,this.clearAlpha=l,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ie}render(e,t,o){let n=e.autoClear;e.autoClear=!1;let l,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(l=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(l),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=n}};var xt={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Wt=class extends _e{constructor(){super(),this.isOutputPass=!0,this.uniforms=Se.clone(xt.uniforms),this.material=new Vi({name:xt.name,uniforms:this.uniforms,vertexShader:xt.vertexShader,fragmentShader:xt.fragmentShader}),this._fsQuad=new ke(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ai.getTransfer(this._outputColorSpace)===Ci&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===vi?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===wi?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Mi?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Rt?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===yi?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ti?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===xi&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var yt={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new q},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ot},cameraProjectionMatrixInverse:{value:new ot},cameraWorldMatrix:{value:new ot},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new k(-1,-1,-1)},sceneBoxMax:{value:new k(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Tt={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Zt={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function ps(r=5){let e=Math.floor(r)%2===0?Math.floor(r)+1:Math.floor(r),t=Ls(e),o=t.length,n=new Uint8Array(o*4);for(let a=0;a<o;++a){let s=t[a],m=2*Math.PI*s/o,g=new k(Math.cos(m),Math.sin(m),0).normalize();n[a*4]=(g.x*.5+.5)*255,n[a*4+1]=(g.y*.5+.5)*255,n[a*4+2]=127,n[a*4+3]=255}let l=new Qe(n,e,e);return l.wrapS=De,l.wrapT=De,l.needsUpdate=!0,l}function Ls(r){let e=Math.floor(r)%2===0?Math.floor(r)+1:Math.floor(r),t=e*e,o=Array(t).fill(0),n=Math.floor(e/2),l=e-1;for(let a=1;a<=t;){if(n===-1&&l===e?(l=e-2,n=0):(l===e&&(l=0),n<0&&(n=e-1)),o[n*e+l]!==0){l-=2,n++;continue}else o[n*e+l]=a++;l++,n--}return o}var bt={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:li(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new q},cameraProjectionMatrixInverse:{value:new ot},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function li(r,e,t){let o=Us(r,e,t),n="vec3[SAMPLES](";for(let l=0;l<r;l++){let a=o[l];n+=`vec3(${a.x}, ${a.y}, ${a.z})${l<r-1?",":")"}`}return n}function Us(r,e,t){let o=[];for(let n=0;n<r;n++){let l=2*Math.PI*e*n/r,a=Math.pow(n/(r-1),t);o.push(new k(Math.cos(l),Math.sin(l),a))}return o}var Xt=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let o,n,l,a=.5*(Math.sqrt(3)-1),s=(e+t)*a,m=Math.floor(e+s),g=Math.floor(t+s),p=(3-Math.sqrt(3))/6,S=(m+g)*p,F=m-S,M=g-S,I=e-F,u=t-M,T,_;I>u?(T=1,_=0):(T=0,_=1);let C=I-T+p,N=u-_+p,A=I-1+2*p,L=u-1+2*p,G=m&255,B=g&255,v=this.perm[G+this.perm[B]]%12,w=this.perm[G+T+this.perm[B+_]]%12,E=this.perm[G+1+this.perm[B+1]]%12,R=.5-I*I-u*u;R<0?o=0:(R*=R,o=R*R*this._dot(this.grad3[v],I,u));let b=.5-C*C-N*N;b<0?n=0:(b*=b,n=b*b*this._dot(this.grad3[w],C,N));let O=.5-A*A-L*L;return O<0?l=0:(O*=O,l=O*O*this._dot(this.grad3[E],A,L)),70*(o+n+l)}noise3d(e,t,o){let n,l,a,s,g=(e+t+o)*.3333333333333333,p=Math.floor(e+g),S=Math.floor(t+g),F=Math.floor(o+g),M=1/6,I=(p+S+F)*M,u=p-I,T=S-I,_=F-I,C=e-u,N=t-T,A=o-_,L,G,B,v,w,E;C>=N?N>=A?(L=1,G=0,B=0,v=1,w=1,E=0):C>=A?(L=1,G=0,B=0,v=1,w=0,E=1):(L=0,G=0,B=1,v=1,w=0,E=1):N<A?(L=0,G=0,B=1,v=0,w=1,E=1):C<A?(L=0,G=1,B=0,v=0,w=1,E=1):(L=0,G=1,B=0,v=1,w=1,E=0);let R=C-L+M,b=N-G+M,O=A-B+M,U=C-v+2*M,W=N-w+2*M,z=A-E+2*M,oe=C-1+3*M,he=N-1+3*M,Y=A-1+3*M,$=p&255,ue=S&255,Z=F&255,X=this.perm[$+this.perm[ue+this.perm[Z]]]%12,Te=this.perm[$+L+this.perm[ue+G+this.perm[Z+B]]]%12,ae=this.perm[$+v+this.perm[ue+w+this.perm[Z+E]]]%12,ne=this.perm[$+1+this.perm[ue+1+this.perm[Z+1]]]%12,fe=.6-C*C-N*N-A*A;fe<0?n=0:(fe*=fe,n=fe*fe*this._dot3(this.grad3[X],C,N,A));let re=.6-R*R-b*b-O*O;re<0?l=0:(re*=re,l=re*re*this._dot3(this.grad3[Te],R,b,O));let ve=.6-U*U-W*W-z*z;ve<0?a=0:(ve*=ve,a=ve*ve*this._dot3(this.grad3[ae],U,W,z));let we=.6-oe*oe-he*he-Y*Y;return we<0?s=0:(we*=we,s=we*we*this._dot3(this.grad3[ne],oe,he,Y)),32*(n+l+a+s)}noise4d(e,t,o,n){let l=this.grad4,a=this.simplex,s=this.perm,m=(Math.sqrt(5)-1)/4,g=(5-Math.sqrt(5))/20,p,S,F,M,I,u=(e+t+o+n)*m,T=Math.floor(e+u),_=Math.floor(t+u),C=Math.floor(o+u),N=Math.floor(n+u),A=(T+_+C+N)*g,L=T-A,G=_-A,B=C-A,v=N-A,w=e-L,E=t-G,R=o-B,b=n-v,O=w>E?32:0,U=w>R?16:0,W=E>R?8:0,z=w>b?4:0,oe=E>b?2:0,he=R>b?1:0,Y=O+U+W+z+oe+he,$=a[Y][0]>=3?1:0,ue=a[Y][1]>=3?1:0,Z=a[Y][2]>=3?1:0,X=a[Y][3]>=3?1:0,Te=a[Y][0]>=2?1:0,ae=a[Y][1]>=2?1:0,ne=a[Y][2]>=2?1:0,fe=a[Y][3]>=2?1:0,re=a[Y][0]>=1?1:0,ve=a[Y][1]>=1?1:0,we=a[Y][2]>=1?1:0,Ee=a[Y][3]>=1?1:0,Ce=w-$+g,be=E-ue+g,ie=R-Z+g,$e=b-X+g,lt=w-Te+2*g,me=E-ae+2*g,Je=R-ne+2*g,Q=b-fe+2*g,ce=w-re+3*g,ht=E-ve+3*g,de=R-we+3*g,et=b-Ee+3*g,Fe=w-1+4*g,ze=E-1+4*g,ct=R-1+4*g,dt=b-1+4*g,je=T&255,Ae=_&255,Ve=C&255,Ne=N&255,Be=s[je+s[Ae+s[Ve+s[Ne]]]]%32,Et=s[je+$+s[Ae+ue+s[Ve+Z+s[Ne+X]]]]%32,Kt=s[je+Te+s[Ae+ae+s[Ve+ne+s[Ne+fe]]]]%32,le=s[je+re+s[Ae+ve+s[Ve+we+s[Ne+Ee]]]]%32,Ge=s[je+1+s[Ae+1+s[Ve+1+s[Ne+1]]]]%32,Me=.6-w*w-E*E-R*R-b*b;Me<0?p=0:(Me*=Me,p=Me*Me*this._dot4(l[Be],w,E,R,b));let Pe=.6-Ce*Ce-be*be-ie*ie-$e*$e;Pe<0?S=0:(Pe*=Pe,S=Pe*Pe*this._dot4(l[Et],Ce,be,ie,$e));let Oe=.6-lt*lt-me*me-Je*Je-Q*Q;Oe<0?F=0:(Oe*=Oe,F=Oe*Oe*this._dot4(l[Kt],lt,me,Je,Q));let He=.6-ce*ce-ht*ht-de*de-et*et;He<0?M=0:(He*=He,M=He*He*this._dot4(l[le],ce,ht,de,et));let Le=.6-Fe*Fe-ze*ze-ct*ct-dt*dt;return Le<0?I=0:(Le*=Le,I=Le*Le*this._dot4(l[Ge],Fe,ze,ct,dt)),27*(p+S+F+M+I)}_dot(e,t,o){return e[0]*t+e[1]*o}_dot3(e,t,o,n){return e[0]*t+e[1]*o+e[2]*n}_dot4(e,t,o,n,l){return e[0]*t+e[1]*o+e[2]*n+e[3]*l}};var St=class r extends _e{constructor(e,t,o=512,n=512,l,a,s){super(),this.width=o,this.height=n,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=ps(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Xe(this.width,this.height,{type:ye,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Re({defines:Object.assign({},yt.defines),uniforms:Se.clone(yt.uniforms),vertexShader:yt.vertexShader,fragmentShader:yt.fragmentShader,blending:xe,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new It,this.normalMaterial.blending=xe,this.pdMaterial=new Re({defines:Object.assign({},bt.defines),uniforms:Se.clone(bt.uniforms),vertexShader:bt.vertexShader,fragmentShader:bt.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Re({defines:Object.assign({},Tt.defines),uniforms:Se.clone(Tt.uniforms),vertexShader:Tt.vertexShader,fragmentShader:Tt.fragmentShader,blending:xe}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Re({uniforms:Se.clone(rt.uniforms),vertexShader:rt.vertexShader,fragmentShader:rt.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Qt,blendDst:mt,blendEquation:ft,blendSrcAlpha:qt,blendDstAlpha:mt,blendEquationAlpha:ft}),this.blendMaterial=new Re({uniforms:Se.clone(Zt.uniforms),vertexShader:Zt.vertexShader,fragmentShader:Zt.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:_i,blendSrc:Qt,blendDst:mt,blendEquation:ft,blendSrcAlpha:qt,blendDstAlpha:mt,blendEquationAlpha:ft}),this._fsQuad=new ke(null),this._originalClearColor=new Ie,this.setGBuffer(l?l.depthTexture:void 0,l?l.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),s!==void 0&&this.updatePdMaterial(s)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let n=new Lt;n.format=Di,n.type=Pi,this.normalRenderTarget=new Xe(this.width,this.height,{minFilter:it,magFilter:it,type:ye,depthTexture:n})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let o=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=o,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=o,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=li(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,o){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case r.OUTPUT.Off:break;case r.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=o.texture,this.copyMaterial.blending=xe,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=xe,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=xe,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=xe,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=o.texture,this.copyMaterial.blending=xe,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,o,n,l){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),s=e.autoClear;e.setRenderTarget(o),e.autoClear=!1,n!=null&&(e.setClearColor(n),e.setClearAlpha(l||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=s,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,o,n,l){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),s=e.autoClear;e.setRenderTarget(o),e.autoClear=!1,n=t.clearColor||n,l=t.clearAlpha||l,n!=null&&(e.setClearColor(n),e.setClearAlpha(l||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=s,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(o){(o.isPoints||o.isLine||o.isLine2)&&o.visible&&(o.visible=!1,t.push(o))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Xt,o=e*e*4,n=new Uint8Array(o);for(let a=0;a<e;a++)for(let s=0;s<e;s++){let m=a,g=s;n[(a*e+s)*4]=(t.noise(m,g)*.5+.5)*255,n[(a*e+s)*4+1]=(t.noise(m+e,g)*.5+.5)*255,n[(a*e+s)*4+2]=(t.noise(m,g+e)*.5+.5)*255,n[(a*e+s)*4+3]=(t.noise(m+e,g+e)*.5+.5)*255}let l=new Qe(n,e,e,gt,Si);return l.wrapS=De,l.wrapT=De,l.needsUpdate=!0,l}};St.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};function us(r,e,t){let o=new Lt(1,1,Ei),n=new Xe(1,1,{type:ye,depthTexture:o,minFilter:it,magFilter:it}),l=new It({side:Ze}),a=new Ht(r),s=new Yt(e,t),m=new St(e,t,1,1,{depthTexture:o,normalTexture:n.texture},{radius:.22,thickness:.15,distanceExponent:1,distanceFallOff:1,samples:8},{samples:8,radius:4});m.blendIntensity=.65,a.addPass(s),a.addPass(m);let g=new Wt;a.addPass(g);let p=0,S=0,F=null;return{render(M,I,u=!0){let T=r.getSize(new q),_=r.getPixelRatio(),C=I==="high",N=Math.max(1,Math.round(T.x*_*(C?.75:.5))),A=Math.max(1,Math.round(T.y*_*(C?.75:.5)));s.camera=M,m.camera=M;let L=M.isPerspectiveCamera?1:0;m.gtaoMaterial.defines.PERSPECTIVE_CAMERA!==L&&(m.gtaoMaterial.defines.PERSPECTIVE_CAMERA=L,m.gtaoMaterial.needsUpdate=!0),(p!==N||S!==A||F!==I)&&(p=N,S=A,F=I,a.setPixelRatio(_),a.setSize(T.x,T.y),n.setSize(N,A),m.setSize(N,A),m.updateGtaoMaterial({samples:C?16:8}));let G=[],B=e.overrideMaterial,v=r.getRenderTarget(),w=r.getClearColor(new Ie),E=r.getClearAlpha(),R=r.info.autoReset;r.info.reset(),r.info.autoReset=!1;let b=r.shadowMap.enabled;if(m.enabled=u,!u){try{a.render()}finally{r.info.autoReset=R}return}try{e.traverse(O=>{O.visible&&(O.isLine||O.isPoints||O.isMesh&&(O.userData.base?.name==="glass"||O.material?.transparent||O.material?.transmission>0))&&(O.visible=!1,G.push(O))}),r.shadowMap.enabled=!1,e.overrideMaterial=l,r.setRenderTarget(n),r.setClearColor(7829503,1),r.clear(),r.render(e,M)}finally{r.info.autoReset=R,r.shadowMap.enabled=b;for(let O of G)O.visible=!0;e.overrideMaterial=B,r.setRenderTarget(v),r.setClearColor(w,E)}r.info.autoReset=!1;try{a.render()}finally{r.info.autoReset=R}},dispose(){m.dispose(),m.gtaoMaterial.dispose(),m.blendMaterial.dispose(),s.dispose(),g.dispose(),a.dispose(),n.dispose(),l.dispose()}}}function zo(r,{onSelect:e,onError:t,onDiagnostics:o=()=>{},onContext:n=()=>{},workerFactory:l=()=>new Worker(new URL("./geometry-worker.js?v=4.1.3-dev.2",import.meta.url),{type:"module"})}){let a=new At;a.background=new Ie("#eeefea");let s=new $i({antialias:!0,alpha:!1,powerPreference:"default"});s.setPixelRatio(Math.min(devicePixelRatio,1.5)),s.shadowMap.enabled=!0,s.shadowMap.type=mi,s.shadowMap.autoUpdate=!1,s.outputColorSpace=_t,s.toneMapping=Rt,s.toneMappingExposure=1.1,s.domElement.tabIndex=0,s.domElement.setAttribute("aria-label","Vista 3D. Arrastra para orbitar; rueda para zoom; bot\xF3n derecho para desplazar."),r.append(s.domElement);let m=ds(s,a),g=new Ke;a.add(g);let p,S,F="ortho",M=!0,I=0,u=null,T=null,_=null,C=1/0,N=!1,A=!1,L="normal",G=0,B=null,v=new Set,w=new Map,E=new Ki,R=new q,b=null,O=0,U=0,W=0,z="ninguna",oe=0,he=0,Y=!1,$=!0,ue=0,Z=new Map,X=new Map,Te=!0,ae=null,ne=null,fe=!1,re=!1,ve=!1,we=new AbortController,Ee=new oi(new qe,1535075);Ee.visible=!1,a.add(Ee);let Ce=hs({workerFactory:l,onPending:i=>{he=i,M&&(!i&&T&&Dt(_),le())}}),be=new Map,ie=new qe,$e=document.getElementById("threeStatus"),lt=document.getElementById("threeMetrics"),me=new ge(new zi(1,1),new ji({opacity:.1}));me.rotation.x=-Math.PI/2,me.position.y=-.085,me.receiveShadow=!0,a.add(me);let Je=new Hi(16775661,9608080,2.8);a.add(Je);let Q=new Zi(16774629,3);Q.position.set(-8,14,10),Q.castShadow=!0,Q.shadow.mapSize.set(1024,1024),Q.shadow.normalBias=.015,Q.shadow.bias=-1e-4,a.add(Q,Q.target);function ce(i,d,c={}){if(!be.has(i)){let x=new wt({color:d,roughness:.88,metalness:0,...c});x.name=i,be.set(i,x)}return be.get(i)}let ht=ce("wall","#e6e3d9"),de=ce("frame","#a9a89b"),et=ce("leaf","#d3c6af"),Fe=ce("glass","#b7d8d8",{transparent:!0,opacity:.26,depthWrite:!1,side:Ze}),ze=ce("object","#d7d8cf"),ct=ce("selected","#80b4a0",{emissive:"#12362b",emissiveIntensity:.2}),dt=ce("degraded","#d3a458"),je=ce("technical","#dae6e1",{roughness:1}),Ae=new Ii({color:"#53675e",transparent:!0,opacity:.55});function Ve(i){let d=new Nt;d.setAttribute("position",new Oi(i.positions instanceof Float32Array?i.positions:new Float32Array(i.positions),3)),d.computeVertexNormals();let c=d.getAttribute("position"),x=[];for(let f=0;f<c.count;f++){let P=d.getAttribute("normal"),D=Math.abs(P.getY(f))>.9,y=Math.hypot(P.getX(f),P.getZ(f))||1;x.push(D?c.getX(f):(P.getZ(f)*c.getX(f)-P.getX(f)*c.getZ(f))/y,D?c.getZ(f):c.getY(f))}return d.setAttribute("uv",new at(x,2)),d.computeBoundingBox(),d.computeBoundingSphere(),d}function Ne(i,d,c,x,f,P=!1){let D=new ge(i,d);if(D.userData={id:x,k:f,base:d},D.castShadow=!0,D.receiveShadow=!0,c.add(D),P){let y=new ki(new Fi(i,30),Ae);y.visible=N,D.add(y),y.userData.outline=!0}return D}function Be(i){i.traverse(d=>{d.geometry?.dispose(),d.userData.issueHelper&&d.material?.dispose()}),i.removeFromParent()}function Et(){clearTimeout(ue),Ce.clear(),Z.clear(),X.clear(),$=!0;for(let i of w.values())Be(i.group);w.clear(),v.clear(),u=null,ie.makeEmpty()}function Kt(){if(I=0,!M||Y||fe&&A||!p||!r.clientWidth||!r.clientHeight)return;let i=performance.now();A&&L!=="low"?(ae??=us(s,a,p),ae.render(p,L,Te)):s.render(a,p);let d=performance.now()-i;oe++;let c=s.info;lt.textContent=`${c.render.triangles} tri\xE1ngulos \xB7 ${c.render.calls} draw calls \xB7 ${c.memory.geometries} geometr\xEDas \xB7 ${O} generaciones de muros \xB7 ${U.toFixed(1)} ms \xFAltima tarea (${z}) \xB7 ${W.toFixed(1)} ms preparar escena \xB7 ${oe} renders \xB7 ${he} tareas pendientes \xB7 ${c.memory.textures} texturas GPU \xB7 ${d.toFixed(1)} ms env\xEDo render CPU \xB7 ${G.toFixed(1)} ms cambio de estilo`;let x=p.position.clone().sub(S.target);document.getElementById("orientation3d").textContent=`N ${((Math.atan2(x.x,x.z)*180/Math.PI+360)%360).toFixed(0)}\xB0 \xB7 altura Y`}function le(i=!1){M&&(i&&(s.shadowMap.needsUpdate=!0),I||(I=requestAnimationFrame(Kt)))}function Ge(){if(!p||!r.clientWidth||!r.clientHeight)return;let i=r.clientWidth/r.clientHeight;if(s.setSize(r.clientWidth,r.clientHeight),p.isPerspectiveCamera){let d=Math.max(1,1/i)/Math.max(1,1/p.aspect);p.position.sub(S.target).multiplyScalar(d).add(S.target),p.aspect=i,p.far=Math.max(p.far,p.position.distanceTo(S.target)*12),S.update()}else{let d=(p.right-p.left)/(p.top-p.bottom),c=(p.top-p.bottom)/2*Math.max(1,1/i)/Math.max(1,1/d);p.top=c,p.bottom=-c,p.left=-c*i,p.right=c*i}p.updateProjectionMatrix(),le()}function Me(i,d=!1){i.isEmpty()&&(i=new qe(new k(-2,0,-2),new k(2,2.6,2)));let c=i.getSize(new k),x=i.getCenter(new k),f=Math.max(.1,c.length()/2),P=Math.max(.2,r.clientWidth/Math.max(1,r.clientHeight)),D=d?F==="top"?new k(0,1,1e-4):new k(1,1,1):p.position.clone().sub(S.target);D.length()<.001&&D.set(1,1,1),D.normalize();let y=f/Math.sin(Ct.degToRad(22.5))*Math.max(1,1/P)*1.18;if(p.position.copy(x).addScaledVector(D,y),S.target.copy(x),p.near=Math.max(.001,y/1e4),p.far=Math.max(100,y*12),p.zoom=1,p.isOrthographicCamera){let h=f*1.25*Math.max(1,1/P);p.top=h,p.bottom=-h,p.left=-h*P,p.right=h*P}else p.aspect=P;S.minDistance=Math.max(.05,f*.03),S.maxDistance=Math.max(100,f*30),p.updateProjectionMatrix(),S.update(),le()}function Pe(i){F=i;let d=S?.target.clone()||new k,c=p?.position.clone()||new k(8,8,10);if(S?.dispose(),p=i==="perspective"?new Yi(45,1,.01,1e3):new kt(-10,10,10,-10,.01,1e3),p.position.copy(c),S=new zt(p,s.domElement),S.target.copy(d),S.enableDamping=!1,S.minPolarAngle=.01,S.maxPolarAngle=Math.PI/2-.01,S.screenSpacePanning=!0,S.addEventListener("change",()=>le()),Me(ie,!0),i==="top"){let x=Math.max(1,ie.getSize(new k).length());p.position.copy(S.target).add(new k(0,x*3,1e-4)),S.update()}Ge()}function Oe(){o([...X.values()].map(i=>({key:i.key,ids:i.ids,kind:i.kind,message:i.message,retained:i.retained})))}function He(i,d,c){let x=w.get(i);if(x?.signature===d)return;let f=c();x&&Be(x.group),w.set(i,{signature:d,group:f}),g.add(f)}function Le(i,d,c,x){Z.get(i)!==d&&(Z.set(i,d),Ce.schedule(i,c,f=>{if(!M||Z.get(i)!==d)return;U=f.ms||0,z=c.kind==="walls"?"muros":"piso";let P=w.get(i),D=c.kind==="walls"?c.walls.map(y=>y.id):[c.floor.id];if(f.ok){let y=new Ke;for(let h of f.parts)h.positions.length&&Ne(Ve(h),x,y,h.id,h.k,c.kind==="walls");P&&Be(P.group),w.set(i,{signature:d,group:y}),g.add(y),c.kind==="walls"&&O++,f.diagnostics.length?X.set(i,{key:i,ids:D,kind:"recovered",message:"Componente reconstruido con ajuste num\xE9rico controlado.",diagnostics:f.diagnostics}):X.delete(i)}else{if(P?.signature)P.group.traverse(y=>{y.isMesh&&(y.userData.degraded=!0)});else{P&&Be(P.group);let y=c.kind==="walls"?c.walls.flatMap(V=>[new k(V.x1-u.x,0,V.y1-u.y),new k(V.x2-u.x,V.height,V.y2-u.y)]):c.floor.points.map(V=>new k(V.x-u.x,0,V.y-u.y)),h=new qe().setFromPoints(y).expandByScalar(.02),j=new Ke,K=new oi(h,11631147);K.userData.issueHelper=!0,j.add(K),g.add(j),w.set(i,{signature:null,group:j})}X.set(i,{key:i,ids:D,kind:"failed",message:f.message,retained:!!P?.signature,diagnostics:f.diagnostics,reproduce:c})}Oe(),Dt(_)}))}function Pt(i,d,c,x,f,P=ze,D="surface"){let y=new Ut(...f),h=y.attributes.position,j=y.attributes.normal,K=[];for(let J=0;J<h.count;J++)K.push(Math.abs(j.getX(J))>.9?h.getZ(J):h.getX(J),Math.abs(j.getY(J))>.9?h.getZ(J):h.getY(J));y.setAttribute("uv",new at(K,2));let V=Ne(y,P,i,d,c);return V.userData.component=D,V.position.set(...x),V}function fs(i,d,c){let x=new Ke,f=ss(i,d,c),P=f.top-f.bottom;if(P<=0)return x;let D=is(c,i.t),y=Math.atan2(c.y2-c.y1,c.x2-c.x1),h=Math.min(.045,i.width/8,P/8),j=c.thick+.012;x.position.set(D.x-u.x,0,D.y-u.y),x.rotation.y=-y;let K=(V,J,ee,Ue,se,tt,_s)=>Pt(x,i.id,d,[V,J,ee],[Ue,se,tt],_s);for(let V of[h/2,i.width-h/2])K(V,f.bottom+P/2,0,h,P,j,de);if(K(i.width/2,f.top-h/2,0,i.width-h*2,h,j,de),d==="windows")K(i.width/2,f.bottom+h/2,0,i.width-h*2,h,j,de),K(i.width/2,f.bottom+P/2,0,h,P-h*2,j*.55,de),K(i.width/2,f.bottom+P/2,0,i.width-h*2,P-h*2,.012,Fe);else if(i.kind==="sliding")for(let V=0;V<2;V++)K(h+(i.width-h*2)*(V+.5)/2,(f.bottom+f.top)/2,V?.018:-.018,(i.width-h*2)/2,P-h,.028,et);else{let V=(J,ee,Ue)=>{let se=Math.abs(ee-J),tt=new Ke;tt.position.set(J,f.bottom,0),tt.rotation.y=-Math.sign(ee-J)*Ue*Math.PI/2,x.add(tt),Pt(tt,i.id,d,[Math.sign(ee-J)*se/2,(P-h)/2,0],[se,P-h,.035],et)};i.kind==="double"?(V(h,i.width/2,i.swing),V(i.width-h,i.width/2,-i.swing)):V(i.hinge?i.width-h:h,i.hinge?h:i.width-h,i.swing)}return x}function ms(i){let d=new Ke;d.position.set(i.x-u.x,0,i.y-u.y),d.rotation.y=-i.rotation*Math.PI/180;let c=i.width,x=i.depth,f="objects",P=i.id;if(i.kind==="cabinet-base"){for(let h of Ji(i))Pt(d,P,f,h.position,h.size,h.component==="hardware"?de:ze,h.component);return d}let D=(h,j,K,V,J,ee,Ue=ze)=>Pt(d,P,f,[h*c,j,K*x],[V*c,J,ee*x],Ue),y=h=>{for(let j of[-.4,.4])for(let K of[-.4,.4])D(j,h/2,K,.055,h,.055,de)};if(i.kind==="bed"){D(0,.2,0,1,.32,1,de),D(0,.43,0,.98,.18,.98),D(0,.65,-.46,1,.65,.08);for(let h of[-.24,.24])D(h,.56,-.3,.42,.1,.2)}else if(i.kind==="sofa"){D(0,.25,0,1,.3,1,de),D(0,.47,0,.84,.15,.8),D(0,.7,-.42,1,.65,.16);for(let h of[-.45,.45])D(h,.55,0,.1,.55,1)}else if(["table","chair"].includes(i.kind)){let h=i.kind==="chair"?.45:.74;y(h),D(0,h,0,1,.06,1),i.kind==="chair"&&D(0,.72,-.44,1,.55,.1)}else if(i.kind==="stairs")for(let h=0;h<12;h++)D(0,(h+1)*.11,-.5+(h+.5)/12,1,(h+1)*.22,1/12);else if(i.kind==="shower"){D(0,.035,0,1,.07,1);for(let h of[-.48,.48])D(h,1,0,.015,2,1,Fe)}else if(i.kind==="toilet")D(0,.22,.15,.72,.44,.65),D(0,.55,-.32,.88,.7,.25);else if(i.kind==="sink")D(0,.8,0,1,.12,1),D(0,.47,0,.8,.6,.8,de);else if(i.layer==="electric"||i.layer==="plumbing"){let h=i.kind==="light"?2.5:i.kind==="switch"?1.15:i.kind==="water"?.55:.15;D(0,h,0,1,.035,1,ce(i.layer,i.layer==="electric"?"#c7ad72":"#83a8ae"))}else{let h={wardrobe:2.1,fridge:1.8,stove:.88,washer:.85,column:2.6}[i.kind]||.75;D(0,h/2,0,1,h,1),["wardrobe","fridge"].includes(i.kind)&&D(0,h/2,.505,.015,h*.9,.008,de)}return d}function hi(){let i=L==="low",d=A&&L==="high"?2048:1024;s.setPixelRatio(Math.min(devicePixelRatio,i?1:L==="high"?1.5:1)),s.shadowMap.enabled=!i,Q.shadow.mapSize.x!==d&&(Q.shadow.map?.dispose(),Q.shadow.map=null,Q.shadow.mapSize.set(d,d)),Q.shadow.radius=A?3:1,Q.intensity=A?2.2:3,Je.intensity=A?.6:2.8,s.toneMappingExposure=A?1:1.1,a.background.set(A?"#e8e5df":"#eeefea")}function pt(i){ne&&(i?.id!==ne.id||i?.k!==ne.k)&&(ne=null),_=i;let d=!1,c=new qe,x=new Map;for(let f of["walls","floors","objects","doors","windows"])for(let P of T?.[f]||[])x.set(f+":"+P.id,P);m.begin(),g.traverse(f=>{if(!f.isMesh)return;let P=f.userData.id===i?.id&&f.userData.k===i?.k;P&&(d=!0,c.expandByObject(f));let D=x.get(f.userData.k+":"+f.userData.id),y=f.userData.component||"surface",h=ne?.id===f.userData.id&&ne.k===f.userData.k&&ne.component===y?ne.descriptor:D?.finishes?.[y]||D?.finishes?.surface;f.material=f.userData.degraded?dt:P&&!A?ct:N&&f.userData.k==="walls"?je:A?m.material(f.userData.base,h):f.userData.base,f.castShadow=!(A&&(f.userData.base===Fe||f.material.transmission>0)),f.children.filter(j=>j.userData.outline).forEach(j=>j.visible=N)}),m.end(),Ee.visible=A&&d,d&&Ee.box.copy(c).expandByScalar(.005),document.getElementById("frameSelection3d").disabled=!d,document.getElementById("hideWall3d").disabled=i?.k!=="walls"||!d,le()}async function gs(){if(ve||re||!M)return;ve=!0,fe=!0,$e.textContent="Preparando HDRI local y shaders\u2026";let i=performance.now();try{let d=await fetch(new URL("../environments/studio_small_09_1k.hdr",import.meta.url),{signal:we.signal});if(!d.ok)throw Error("HDRI local no disponible");let c=await d.arrayBuffer();if(!M)return;let x=new Vt().createDataTexture(c);if(x.mapping=bi,m.photograph(x),Y){re=!0;return}if(m.activate(A),pt(_),Y||await s.compileAsync(a,p),!M)return;re=!0,G=performance.now()-i}catch(d){M&&d.name!=="AbortError"&&(m.activate(A),t("HDRI no disponible; entorno procedural de respaldo. "+d.message))}finally{ve=!1,fe=!1,M&&(Dt(_),le(!0))}}function ut(i,d,c){if(!M)return;let x=performance.now();if(d!==B&&(Et(),B=d),T=i,ne=null,!u){let y=[...i.walls.flatMap(h=>[{x:h.x1,y:h.y1},{x:h.x2,y:h.y2}]),...i.floors.flatMap(h=>h.points),...i.objects];u=y.length?{x:(Math.min(...y.map(h=>h.x))+Math.max(...y.map(h=>h.x)))/2,y:(Math.min(...y.map(h=>h.y))+Math.max(...y.map(h=>h.y)))/2}:{x:0,y:0}}let P=new Set,D=i.layers.architecture===!1?[]:i.walls;for(let y of os(D)){let h=new Set(y.map(ee=>ee.id)),j="wall:"+y.map(ee=>ee.id).join("|"),K=i.doors.filter(ee=>h.has(ee.wall)),V=i.windows.filter(ee=>h.has(ee.wall)),J=new Set([...v].filter(ee=>h.has(ee)));P.add(j),Le(j,as(y,K,V,C,J),{kind:"walls",walls:y,doors:K,windows:V,options:{hidden:[...J],origin:u,cut:C}},ht)}for(let[y,h]of[["doors",i.doors],["windows",i.windows],["floors",i.floors],["objects",i.objects]])for(let j of h){if((y==="doors"||y==="windows")&&(i.layers.architecture===!1||v.has(j.wall))||y==="floors"&&i.layers.floors===!1||y==="objects"&&i.layers[j.layer]===!1)continue;let K=y+":"+j.id,V=D.find(se=>se.id===j.wall);if((y==="doors"||y==="windows")&&!V)continue;P.add(K);let{finishes:J,...ee}=j,Ue=JSON.stringify([ee,y==="floors"?[D.map(se=>[se.id,se.x1,se.y1,se.x2,se.y2,se.thick]),i.doors.map(se=>[se.wall,se.t,se.width])]:V]);y==="floors"?Le(K,Ue,{kind:"floor",floor:j,walls:D,doors:i.doors,options:{origin:u}},ce("floor:"+j.material+":"+j.color,j.color,{roughness:{wood:.75,tile:.5,concrete:.95,solid:.85}[j.material]??.85,side:Ze,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})):He(K,Ue,()=>y==="objects"?ms(j):fs(j,y,V))}Ce.retain(P);for(let y of Z.keys())P.has(y)||(Z.delete(y),X.delete(y));for(let[y,h]of w)P.has(y)||(Be(h.group),w.delete(y));W=performance.now()-x,Oe(),Dt(c)}function Dt(i){if(!he){let f=new Set;g.traverse(P=>{P.isMesh&&f.add(P.userData.base)});for(let[P,D]of be)P.startsWith("floor:")&&!f.has(D)&&(m.release(D),D.dispose(),be.delete(P))}ie.setFromObject(g);let d=ie.isEmpty()?new k(4,2.6,4):ie.getSize(new k),c=ie.isEmpty()?new k:ie.getCenter(new k),x=Math.max(d.x,d.z,2);me.scale.set(x*1.8,x*1.8,1),me.position.x=c.x,me.position.z=c.z,Q.target.position.copy(c),Q.position.copy(c).add(new k(-x,x*1.5,x)),Object.assign(Q.shadow.camera,{left:-x,right:x,top:x,bottom:-x,near:.1,far:x*6+20}),Q.shadow.camera.updateProjectionMatrix(),$e.textContent=fe?"Preparando HDRI local y shaders\u2026":he?"Actualizando geometr\xEDa en segundo plano\u2026":ie.isEmpty()?"Proyecto vac\xEDo \xB7 dibuja en 2D para visualizarlo aqu\xED.":"Modelo en metros \xB7 edici\xF3n mediante comandos 2D",document.getElementById("showWalls3d").disabled=!v.size,pt(i),$&&!he&&!ie.isEmpty()&&(Me(ie,!0),$=!1),le(!0)}let ci=new ResizeObserver(Ge);ci.observe(r);let di=i=>{b={x:i.clientX,y:i.clientY,button:i.button},s.domElement.focus()},pi=i=>{if(!b||b.button!==0||Math.hypot(i.clientX-b.x,i.clientY-b.y)>4){b=null;return}b=null;let d=s.domElement.getBoundingClientRect();R.set((i.clientX-d.left)/d.width*2-1,-(i.clientY-d.top)/d.height*2+1),E.setFromCamera(R,p);let c=E.intersectObjects(g.children,!0).find(x=>x.object.isMesh&&x.object.userData.id);e(c?{id:c.object.userData.id,k:c.object.userData.k}:null)},ui=i=>{i.preventDefault(),Y=!0,cancelAnimationFrame(I),I=0,n("lost")},fi=()=>{if(M){Y=!1;try{ae?.dispose(),ae=null,m.restore(A&&re),n("restored"),Ge(),le(!0)}catch(i){t(i.message)}}};return s.domElement.addEventListener("pointerdown",di),s.domElement.addEventListener("pointerup",pi),s.domElement.addEventListener("webglcontextlost",ui),s.domElement.addEventListener("webglcontextrestored",fi),Pe("ortho"),{update:ut,select:pt,resize:Ge,ao(i){Te=!!i,le(!0)},previewFinish(i,d,c){ne=c?{...i,component:d,descriptor:c}:null,pt(_),le(!0)},retry(i){for(let[d,c]of X)(!i||i===d)&&(Z.delete(d),X.delete(d));T&&ut(T,B,_)},diagnostic(){let i=(c,x)=>Object.fromEntries(x.filter(f=>c?.[f]!==void 0).map(f=>[f,c[f]])),d=c=>c?{kind:c.kind,walls:c.walls?.map(x=>i(x,["id","x1","y1","x2","y2","thick","height"])),doors:c.doors?.map(x=>i(x,["id","wall","t","width","height","sillHeight"])),windows:c.windows?.map(x=>i(x,["id","wall","t","width","height","sillHeight"])),floor:i(c.floor,["id","points","color","material"]),options:{origin:c.options?.origin,hidden:c.options?.hidden,...Number.isFinite(c.options?.cut)?{cut:c.options.cut}:{}}}:void 0;return{format:"vivienda-geometry-diagnostic",version:1,units:"m",engine:"clipper-lib@6.4.2",issues:[...X.values()].map(c=>({...c,reproduce:d(c.reproduce)}))}},quality(i){L=["low","normal","high"].includes(i)?i:"normal",L==="low"&&(ae?.dispose(),ae=null),hi(),Ge(),le(!0)},camera:i=>Pe(i),fit:()=>Me(ie),reset:()=>{Pe("ortho"),Me(ie,!0)},frameSelection(){let i=new qe;g.traverse(d=>{d.isMesh&&d.userData.id===_?.id&&i.expandByObject(d)}),i.isEmpty()||Me(i)},cut(i){C=i,clearTimeout(ue),ue=setTimeout(()=>{M&&T&&ut(T,B,_)},100),s.clippingPlanes=Number.isFinite(i)?[new Ot(new k(0,-1,0),i+1e-5)]:[],le(!0)},style(i){if(Y)throw Error("Espera a que WebGL se restaure o vuelve a 2D.");let d=performance.now(),c=i==="architectural";m.activate(c&&re),A=c,N=i==="technical",c||(ae?.dispose(),ae=null),c&&!re&&gs(),hi(),pt(_),G=performance.now()-d,le(!0)},hideWall(){_?.k==="walls"&&(v.add(_.id),ut(T,B,_))},showWalls(){v.clear(),T&&ut(T,B,_)},dispose(){if(M){M=!1,we.abort(),ae?.dispose(),ae=null,Ee.geometry.dispose(),Ee.material.dispose(),Ce.dispose(),cancelAnimationFrame(I),ci.disconnect(),S?.dispose(),s.domElement.removeEventListener("pointerdown",di),s.domElement.removeEventListener("pointerup",pi),s.domElement.removeEventListener("webglcontextlost",ui),s.domElement.removeEventListener("webglcontextrestored",fi),Et(),m.dispose(),me.geometry.dispose(),me.material.dispose();for(let i of be.values())i.dispose();Ae.dispose(),Q.shadow.dispose(),s.renderLists.dispose(),s.dispose(),s.forceContextLoss(),s.domElement.remove(),T=null}}}}export{zo as mountStudio3D};
