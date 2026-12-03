import 'fake-indexeddb/auto';
import assert from 'node:assert/strict';
import * as DB from './storage.mjs';
import {blank} from './core.mjs';
const db=await DB.openDB(),r=await DB.create(db,blank('Prueba'));
assert.equal(await DB.last(db),r.id);let revision=0;
for(let i=0;i<15;i++){const d=blank('Rev '+i);revision=await DB.save(db,r.id,d,revision);}
assert.equal((await DB.snapshots(db,r.id)).length,12);
await assert.rejects(DB.save(db,r.id,blank('No sobrescribir'),0),/otra pestaña/);
assert.equal((await DB.get(db,r.id)).data.name,'Rev 14');
await DB.remove(db,r.id);assert.equal((await DB.list(db)).length,0);assert.equal((await DB.list(db,true)).length,1);
await assert.rejects(DB.save(db,r.id,blank('No resucitar'),revision),/otra pestaña/);
await DB.remove(db,r.id,false);assert.equal((await DB.list(db)).length,1);assert.equal((await DB.snapshots(db,r.id)).length,12);
db.close();const reopened=await DB.openDB();assert.equal((await DB.get(reopened,r.id)).data.name,'Rev 14');reopened.close();
console.log('PASS IndexedDB: transacciones, 12 revisiones, rechazo de conflicto, papelera, restauración y reapertura.');
