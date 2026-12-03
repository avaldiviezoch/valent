import assert from 'node:assert/strict';
import {sameJSON,verifiedBackup} from './cloud.mjs';

const payload={version:3,units:'m',name:'QA',walls:[{id:'wall',x1:0,y1:0,x2:3.45,y2:0,thick:.15}],extra:{b:2,a:1}};
const reordered={extra:{a:1,b:2},walls:payload.walls,name:'QA',units:'m',version:3};
assert(sameJSON(payload,reordered),'JSONB key order');
assert(!sameJSON([1,2],[2,1]),'array order');
const makeClient=(failure)=>({from(table){
 assert(table==='arch_projects','table');
 return {async insert(row){assert(row.id==='id'&&sameJSON(row.data,payload),'payload');return {error:['insert','ambiguous'].includes(failure)?{}:null};},
 select(){const filters={};return {eq(k,v){filters[k]=v;return this;},async single(){assert(filters.id==='id'&&filters.owner_id==='owner','owner filter');return {error:['read','insert'].includes(failure)?{}:null,data:{id:failure==='id'?'wrong':'id',owner_id:failure==='owner'?'wrong':'owner',revision:failure==='revision'?2:1,deleted:failure==='deleted',data:failure==='payload'?{}:reordered}};}};}};
}});
assert((await verifiedBackup(makeClient(), 'owner','id',payload)).revision===1,'verified');
assert((await verifiedBackup(makeClient('ambiguous'), 'owner','id',payload)).revision===1,'readback after ambiguous result');
for(const error of ['insert','read','id','owner','revision','deleted','payload']){let rejected=false;try{await verifiedBackup(makeClient(error),'owner','id',payload);}catch{rejected=true;}assert(rejected,'must reject '+error);}

console.log('cloud backup mocks OK');
