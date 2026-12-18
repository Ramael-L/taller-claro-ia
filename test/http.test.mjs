import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {createServer} from 'node:net';
const reservar=createServer().listen(0,'127.0.0.1');
await once(reservar,'listening');
const {port}=reservar.address(); await new Promise(ok=>reservar.close(ok));
test('servidor: sirvo la demo y las fuentes; no expongo claves ni ejecuto IA sin configurar',async t=>{
  const child=spawn(process.execPath,['servidor.mjs'],{env:{PORT:String(port),HOST:'127.0.0.1',ENABLE_AI:'0'}});
  t.after(()=>child.kill());
  const ready=once(child.stdout,'data'); await ready;
  const root='http://127.0.0.1:'+port;
  for(const [path,pattern] of [['/','Taller Claro'],['/maqueta.html','Error honesto'],['/fuentes.html','Fichas y límites']]){
    const r=await fetch(root+path); assert.equal(r.status,200); assert.match(await r.text(),new RegExp(pattern));
  }
  const h=await fetch(root+'/healthz');assert.deepEqual(await h.json(),{ok:true});
  const state=await fetch(root+'/api/estado');assert.deepEqual(await state.json(),{enabled:false});
  const ai=await fetch(root+'/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:'{"topic":"televisor"}'});assert.equal(ai.status,503);
  for(const path of ['/.env','/.env.example','/servidor.mjs','/openrouter.mjs']){
    assert.equal((await fetch(root+path)).status,404);
  }
});
