import test from 'node:test';
import assert from 'node:assert/strict';
import {crearWorker} from '../worker.mjs';
import {modelosGratis,consultar} from '../openrouter.mjs';
const env={ENABLE_AI:'1',OPENROUTER_API_KEY:'prueba-ficticia',OPENROUTER_MODEL:modelosGratis[0],ASSETS:{fetch:()=>new Response('Demo de Taller Claro')}};
const crear=(data,headers={})=>new Request('https://example.test/api/chat',{method:'POST',headers:{'Content-Type':'application/json',...headers},body:JSON.stringify(data)});
test('Cloudflare: entrega HTML estático y no activa IA si falta clave o la variante es de pago',async()=>{
 const w=crearWorker();
 assert.equal(await (await w.fetch(new Request('https://example.test/'),env)).text(),'Demo de Taller Claro');
 assert.equal((await w.fetch(crear({topic:'televisor'}),{...env,OPENROUTER_API_KEY:''})).status,503);
 assert.equal((await w.fetch(crear({topic:'televisor'}),{...env,OPENROUTER_MODEL:modelosGratis[0].replace(':free','')})).status,503);
});
test('Cloudflare: rechaza texto libre y origen externo; envía una categoría válida',async()=>{
 let passed=[];
 const w=crearWorker(async id=>{passed.push(id);return {id,mode:'openrouter',model:'modelo-ficticio'};});
 assert.equal((await w.fetch(crear({topic:'televisor',text:'cualquier cosa'}),env)).status,400);
 assert.equal((await w.fetch(crear({topic:'televisor'},{origin:'https://else.test'}),env)).status,403);
 assert.equal((await w.fetch(crear({topic:'televisor'}),env)).status,200);
 assert.deepEqual(passed,['televisor']);
});
test('OpenRouter nunca llama a un modelo que no esté en la lista gratuita',async()=>{
 await assert.rejects(consultar('dato ficticio',{key:'clave-falsa',model:'openai/gpt-4.1-mini',fetcher:()=>assert.fail('No se debe enviar')}),/Solo modelos gratuitos/);
});
