import assert from 'node:assert/strict';
import {blank} from './core.mjs';
import {sameJSON,verifiedBackup,syncDecision,verifiedUpdate,authOptions,hasRememberedSession,verifiedSession,canPreserveConflict,historyPage,historySnapshot} from './cloud.mjs';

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
for(const [a,b,expected] of [[null,remote,'pull'],[{...local,cloudRevision:undefined},null,'insert'],[local,remote,'ack'],[edited,remote,'push'],[local,newer,'pull'],[edited,newer,'conflict'],[local,null,'conflict'],[{...local,cloudRevision:undefined},newer,'conflict'],[{...local,deleted:true,revision:9},remote,'push'],[{...local,deleted:true,cloudRevision:undefined},null,'insert-trash'],[{...local,cloudOwner:undefined,deleted:true,cloudRevision:undefined},null,'skip']])assert.equal(syncDecision(a,b),expected);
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

const historyRows=Array.from({length:51},(_,i)=>({project_id:'id',revision:51-i,deleted:false,saved_at:'2026-01-01',name:'QA'}));
const historyClient=(failure)=>({from(table){
 const filters={};const query={select(){return this;},eq(k,v){filters[k]=v;return this;},lt(k,v){assert.equal(k,'revision');filters.before=v;return this;},order(k,o){assert.equal(k,'revision');assert.equal(o.ascending,false);return this;},async limit(n){assert.equal(n,51);assert.equal(filters.project_id,'id');return {error:failure==='list'?{}:null,data:failure==='foreign-row'?[{project_id:'other',revision:1}]:historyRows.filter(r=>!filters.before||r.revision<filters.before)};},async maybeSingle(){assert.equal(table,'arch_projects');assert.equal(filters.owner_id,'owner');return {error:null,data:failure==='foreign-owner'?{...remote,owner_id:'other'}:{...remote,revision:51}};},async single(){assert.equal(table,'arch_project_versions');assert.equal(filters.project_id,'id');assert.equal(filters.revision,1);return {error:failure==='snapshot'?{}:null,data:{project_id:failure==='foreign-snapshot'?'other':'id',revision:failure==='wrong-revision'?2:1,data:historyPayload,deleted:false}};}};return query;
}});
const historyPayload=blank('QA');
const hp=await historyPage(historyClient(),'owner','id');assert.equal(hp.rows.length,50);assert.equal(hp.more,true);assert.equal(hp.current,51);
const hp2=await historyPage(historyClient(),'owner','id',2);assert.equal(hp2.rows.length,1);assert.equal(hp2.more,false);
await assert.rejects(historyPage(historyClient('foreign-owner'),'owner','id'),/no disponible/);
await assert.rejects(historyPage(historyClient('foreign-row'),'owner','id'),/verificar/);
await assert.rejects(historyPage(historyClient('list'),'owner','id'),/verificar/);
await assert.rejects(historySnapshot(historyClient('foreign-snapshot'),'owner','id',1),/verificar/);
await assert.rejects(historySnapshot(historyClient('wrong-revision'),'owner','id',1),/verificar/);
await assert.rejects(historySnapshot(historyClient('snapshot'),'owner','id',1),/verificar/);
await assert.rejects(historySnapshot(historyClient(),'owner','id',0),/inválida/);
assert(sameJSON(await historySnapshot(historyClient(),'owner','id',1),historyPayload));
console.log('remote history paging, validated recovery and identity checks OK');
