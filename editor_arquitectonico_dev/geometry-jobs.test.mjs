import assert from 'node:assert/strict';
import {Worker} from 'node:worker_threads';
import {createGeometryJobs} from './geometry-jobs.mjs';
const workers=[];const jobs=createGeometryJobs({workerFactory:()=>{const w={sent:[],terminated:false,postMessage(m){this.sent.push(m);},terminate(){this.terminated=true;}};workers.push(w);return w;}}),seen=[];
jobs.schedule('a',{kind:'old'},r=>seen.push(r.name));const stale=workers[0],old=stale.sent[0];
jobs.schedule('a',{kind:'latest'},r=>seen.push(r.name));assert.equal(stale.terminated,true);stale.onmessage({data:{id:old.id,name:'stale'}});stale.onerror();assert.deepEqual(seen,[]);
const active=workers[1];jobs.schedule('b',{kind:'b-old'},r=>seen.push(r.name));jobs.schedule('b',{kind:'b-new'},r=>seen.push(r.name));active.onmessage({data:{id:active.sent[0].id,name:'a'}});assert.equal(active.sent[1].task.kind,'b-new');active.onmessage({data:{id:active.sent[1].id,name:'b'}});assert.deepEqual(seen,['a','b']);
jobs.schedule('c',{},()=>assert.fail('cancelled result accepted'));jobs.retain(new Set());active.onmessage({data:{id:active.sent.at(-1).id}});jobs.dispose();
// Exercise the dispatcher off-thread with a real transferable ArrayBuffer.
const url=new URL('./geometry-worker.mjs',import.meta.url).href;
const worker=new Worker(`const {parentPort}=require('node:worker_threads'); import(${JSON.stringify(url)}).then(({runGeometryTask})=>parentPort.on('message',task=>{const r=runGeometryTask(task);parentPort.postMessage(r,r.ok?r.parts.map(p=>p.positions.buffer):[])}));`,{eval:true});
try{const result=await new Promise((resolve,reject)=>{worker.once('message',resolve);worker.once('error',reject);worker.postMessage({kind:'walls',walls:[{id:'a',x1:0,y1:0,x2:3.45,y2:0,thick:.15,height:2.6}],doors:[],windows:[],options:{}});});assert.equal(result.ok,true);assert.ok(result.parts[0].positions instanceof Float32Array);}finally{await worker.terminate();}
console.log('PASS worker: latest-per-component, cancellation, stale rejection, queue replacement, disposal and real off-thread transfer.');
