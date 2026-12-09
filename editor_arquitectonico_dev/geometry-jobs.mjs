// One worker, one active task, latest queued task per component. No project storage.
export function createGeometryJobs({workerFactory,onPending=()=>{}}){
 let worker=null,active=null,sequence=0,disposed=false;const queue=new Map();
 const count=()=>onPending(queue.size+(active?1:0));
 function stopWorker(){worker?.terminate();worker=null;}
 function pump(){
  if(disposed||active||!queue.size){count();return;}
  const [key,job]=queue.entries().next().value;queue.delete(key);active={...job,key};count();
  try{
   if(!worker){worker=workerFactory();const owner=worker;worker.onmessage=({data})=>{if(disposed||worker!==owner||!active||data.id!==active.id)return;const done=active;active=null;try{done.done(data);}finally{pump();}};
    worker.onerror=()=>{if(disposed||worker!==owner)return;const failed=active;active=null;stopWorker();try{failed?.done({ok:false,message:'No se pudo procesar la geometría en segundo plano.',diagnostics:[]});}finally{pump();}};}
   worker.postMessage({id:active.id,task:active.task});
  }catch(e){const failed=active;active=null;stopWorker();try{failed.done({ok:false,message:e.message,diagnostics:[]});}finally{pump();}}
 }
 return {
  schedule(key,task,done){if(disposed)return;queue.set(key,{id:++sequence,task,done});if(active?.key===key){stopWorker();active=null;}pump();},
  retain(keys){for(const key of queue.keys())if(!keys.has(key))queue.delete(key);if(active&&!keys.has(active.key)){stopWorker();active=null;}pump();},
  clear(){queue.clear();active=null;stopWorker();count();},
  dispose(){disposed=true;queue.clear();active=null;stopWorker();count();}
 };
}
