import {build} from 'esbuild';
import {fileURLToPath} from 'node:url';
import {mkdir,readdir,readFile,unlink,writeFile} from 'node:fs/promises';
import path from 'node:path';
const base=fileURLToPath(new URL('../',import.meta.url)),out=path.resolve(base,'assets/runtime'),manifest=path.join(out,'build-manifest.json');
// Compile first: a failed build leaves the last functional runtime untouched.
const result=await build({absWorkingDir:base,entryPoints:['hero.mjs','studio3d.mjs','geometry-worker.mjs'],bundle:true,format:'esm',splitting:true,minify:true,outdir:out,chunkNames:'shared-[hash]',write:false,logLevel:'info'});
await mkdir(out,{recursive:true});let previous;
try{previous=JSON.parse(await readFile(manifest,'utf8'));}catch(e){if(e.code!=='ENOENT')throw e;previous={current:(await readdir(out)).filter(n=>n.endsWith('.js')).sort(),previous:[]};}
const current=result.outputFiles.map(f=>path.basename(f.path)).sort(),same=JSON.stringify(current)===JSON.stringify(previous.current),old=same?previous.previous:previous.current,keep=new Set([...current,...old]);
// Keep only one previous generation of shared chunks for already-open clients.
for(const file of result.outputFiles){if(path.dirname(file.path)!==out)throw Error('Salida de build fuera del directorio permitido');await writeFile(file.path,file.contents);}
await writeFile(manifest,JSON.stringify({current,previous:old},null,2)+'\n');
for(const entry of await readdir(out,{withFileTypes:true}))if(entry.isFile()&&entry.name.endsWith('.js')&&!keep.has(entry.name))await unlink(path.join(out,entry.name));
