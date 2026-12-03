import assert from 'node:assert/strict';
import {sameJSON,verifiedBackup,syncDecision,verifiedUpdate,authOptions,hasRememberedSession,verifiedSession,canPreserveConflict} from './cloud.mjs';

const payload={version:3,units:'m',name:'QA',walls:[{id:'wall',x1:0,y1:0,x2:3.45,y2:0,thick:.15}],extra:{b:2,a:1}};
const reordered={extra:{a:1,b:2},walls:payload.walls,name:'QA',units:'m',version:3};
assert(sameJSON(payload,reordered),'JSONB key order');
assert(!sameJSON([1,2],[2,1]),'array order');
const makeClient=(failure)=>({from(table){
 assert(table==='arch_projects','table');
 return {async insert(row){assert(row.id==='id'&&row.owner_id==='owner'&&sameJSON(row.data,payload),'payload');return {error:['insert','ambiguous'].includes(failure)?{}:null};},
 select(){const filters={};return {eq(k,v){filters[k]=v;return this;},async single(){assert(filters.id==='id'&&filters.owner_id==='owner','owner filter');return {error:['read','insert'].includes(failure)?{}:null,data:{id:failure==='id'?'wrong':'id',owner_id:failure==='owner'?'wrong':'owner',revision:failure==='revision'?2:1,deleted:failure==='deleted',data:failure==='payload'?{}:reordered}};}};}};
}});
assert((await verifiedBackup(makeClient(), 'owner','id',payload)).revision===1,'verified');
assert((await verifiedBackup(makeClient('ambiguous'), 'owner','id',payload)).revision===1,'readback after ambiguous result');
for(const error of ['insert','read','id','owner','revision','deleted','payload']){let rejected=false;try{await verifiedBackup(makeClient(error),'owner','id',payload);}catch{rejected=true;}assert(rejected,'must reject '+error);}

console.log('cloud backup mocks OK');

const remote={id:'id',owner_id:'owner',data:{name:'Original'},revision:4,deleted:false};
const local={id:'id',cloudOwner:'owner',data:remote.data,revision:8,cloudRevision:4,cloudLocalRevision:8,deleted:false};
const edited={...local,data:{name:'Editado'},revision:9};
const newer={...remote,revision:5,data:{name:'Otro equipo'}};
for(const [a,b,expected] of [[null,remote,'pull'],[{...local,cloudRevision:undefined},null,'insert'],[local,remote,'ack'],[edited,remote,'push'],[local,newer,'pull'],[edited,newer,'conflict'],[local,null,'conflict'],[{...local,cloudRevision:undefined},newer,'conflict'],[{...local,deleted:true,revision:9},remote,'push'],[{...local,deleted:true,cloudRevision:undefined},null,'skip']])assert.equal(syncDecision(a,b),expected);
const mockUpdate=outcome=>({from(table){assert.equal(table,'arch_projects');return {
 update(body){assert.deepEqual(body,{data:edited.data,deleted:false});const filters={};return {eq(k,v){filters[k]=v;if(k==='revision'){assert.deepEqual(filters,{id:'id',owner_id:'owner',revision:4});return Promise.resolve({error:outcome==='ambiguous'?{}:null});}return this;}};},
 select(){return {eq(){return this},async maybeSingle(){return {error:null,data:outcome==='conflict'?newer:{...remote,data:edited.data,revision:5}};}};}
};}});
assert.equal((await verifiedUpdate(mockUpdate('ok'),'owner',edited,remote)).revision,5);
assert.equal((await verifiedUpdate(mockUpdate('ambiguous'),'owner',edited,remote)).revision,5);
await assert.rejects(verifiedUpdate(mockUpdate('conflict'),'owner',edited,remote),/Conflicto/);
console.log('cloud sync decisions and compare-and-swap mocks OK');

assert.equal(authOptions(false).persistSession,false);
assert.equal(authOptions(true).persistSession,true);
assert(authOptions(false).storageKey!==authOptions(true).storageKey);
assert.equal(authOptions(true).detectSessionInUrl,false);
assert.equal(hasRememberedSession({getItem:k=>k===authOptions(true).storageKey?'saved-session':null}),true);
assert.equal(hasRememberedSession({getItem:()=>null}),false);
assert.equal(hasRememberedSession({getItem:()=>{throw Error('blocked');}}),false);
const authUser={id:'owner',is_anonymous:false};
const authMock=(user,error=null)=>({auth:{async getUser(){return {data:{user},error};}}});
assert.equal((await verifiedSession(authMock(authUser),'owner')).id,'owner');
assert.equal((await verifiedSession(authMock(authUser))).id,'owner');
await assert.rejects(verifiedSession(authMock(authUser),'other'),/Sesión no verificada/);
await assert.rejects(verifiedSession(authMock({id:'owner',is_anonymous:true})),/Sesión no verificada/);
await assert.rejects(verifiedSession(authMock(null)),/Sesión no verificada/);
await assert.rejects(verifiedSession(authMock(authUser,{})),/Sesión no verificada/);
console.log('auth options and verified session mocks OK');

const conflictLocal={...edited,cloudOwner:'owner'};
assert.equal(canPreserveConflict(conflictLocal,newer,'owner'),true);
assert.equal(canPreserveConflict(conflictLocal,newer,'other'),false);
assert.equal(canPreserveConflict(conflictLocal,{...newer,owner_id:'other'},'owner'),false);
assert.equal(canPreserveConflict(conflictLocal,{...newer,id:'other'},'owner'),false);
assert.equal(canPreserveConflict(conflictLocal,null,'owner'),false);
assert.equal(canPreserveConflict(conflictLocal,remote,'owner'),false);
assert.equal(canPreserveConflict(conflictLocal,{...newer,revision:0},'owner'),false);
assert.equal(canPreserveConflict(conflictLocal,{...newer,deleted:true},'owner'),true);
console.log('conflict eligibility OK');
