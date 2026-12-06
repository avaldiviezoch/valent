import {build} from 'esbuild';
import {fileURLToPath} from 'node:url';
import {mkdir,readdir,unlink,writeFile} from 'node:fs/promises';
import path from 'node:path';
const base=fileURLToPath(new URL('../',import.meta.url)),out=path.resolve(base,'assets/runtime');
// Compile first: a failed build must not delete the last functional runtime.
const result=await build({absWorkingDir:base,entryPoints:['hero.mjs','studio3d.mjs'],bundle:true,format:'esm',splitting:true,minify:true,outdir:out,chunkNames:'shared-[hash]',write:false,logLevel:'info'});
await mkdir(out,{recursive:true});const keep=new Set();
for(const file of result.outputFiles){if(path.dirname(file.path)!==out)throw Error('Salida de build fuera del directorio permitido');keep.add(path.basename(file.path));await writeFile(file.path,file.contents);}
// Prune individual stale JS files exclusively inside the generated directory.
for(const entry of await readdir(out,{withFileTypes:true}))if(entry.isFile()&&entry.name.endsWith('.js')&&!keep.has(entry.name))await unlink(path.join(out,entry.name));
