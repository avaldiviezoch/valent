import {buildWallShell,buildFloor} from './geometry3d.mjs';

// Public pure dispatcher is also exercised by Node integration tests.
export function runGeometryTask(task){
 const diagnostics=[],start=performance.now();
 try{
  const options={...task.options,hidden:new Set(task.options?.hidden||[]),diagnostics};
  const parts=task.kind==='walls'?buildWallShell(task.walls,task.doors,task.windows,options).parts:[buildFloor(task.floor,{...options,walls:task.walls,doors:task.doors})];
  return {ok:true,parts:parts.map(p=>({id:p.id,k:p.k,positions:new Float32Array(p.positions)})),diagnostics,ms:performance.now()-start};
 }catch(e){return {ok:false,message:e.message,diagnostics:[...diagnostics,...(e.diagnostic&&!diagnostics.includes(e.diagnostic)?[e.diagnostic]:[])],ms:performance.now()-start};}
}
if(typeof self!=='undefined'&&typeof self.postMessage==='function')self.onmessage=({data})=>{
 const result=runGeometryTask(data.task);
 self.postMessage({id:data.id,...result},result.ok?result.parts.map(p=>p.positions.buffer):[]);
};
