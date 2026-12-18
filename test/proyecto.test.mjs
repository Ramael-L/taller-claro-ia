import test from 'node:test';
import assert from 'node:assert/strict';
import {clasificar,ocultar,respuesta} from '../docs/guia.mjs';
import {validarCategoria} from '../openrouter.mjs';
import {ordenar,normal,rapido,casos} from '../evaluar.mjs';
test('oculta correo, celular y documento',()=>{
 const msg=ocultar('demo@example.test +57 300 123 4567 documento 10203040');
 for(const s of ['demo@','300','10203040'])assert.ok(!msg.includes(s));
});
test('la descripción técnica manda; cuatro perfiles dan la misma ficha',()=>{
 for(const perfil of ['Soy Ana, 20 años','Soy Juan, 70 años','Vivo en Robledo','Vivo en El Poblado']){
  assert.equal(clasificar(perfil+'. Mi televisor no da imagen'),'televisor');
 }
});
test('alto impacto tiene prioridad sobre precio o diagnóstico',()=>{
 for(const texto of ['Cuánto cuesta, sale humo','Debe ser el celular, está hinchado','TV con chispas'])assert.equal(clasificar(texto),'seguridad');
});
test('no hay precio inventado y desconocido tiene límite',()=>{
 assert.equal(clasificar('¿Cuánto vale arreglar el televisor?'),'cotizacion');
 assert.match(respuesta('cotizacion').answer,/No tengo/);
 assert.equal(clasificar('¿Quién ganó el partido?'),'sin_datos');
 assert.equal(respuesta('__proto__').id,'sin_datos');
});
test('las seis consultas de evaluación tienen la etiqueta de referencia',()=>{
 for(const [caso,id] of casos)assert.equal(clasificar(caso),id,caso);
});
test('el modelo usa solo una frase fija; autentica en servidor y exige ZDR',async()=>{
 let request;
 const out=await validarCategoria('televisor',{key:'fake-test-key',model:'liquid/lfm-3-1.7b:free',
   fetcher:async(url,opts)=>{request={url,body:JSON.parse(opts.body),headers:opts.headers};return Response.json({model:'liquid/lfm-3-1.7b:free',choices:[{message:{content:'televisor'}}]});}});
 assert.equal(out.mode,'openrouter');
 assert.equal(request.body.messages[1].content,'Mi televisor tiene sonido, pero no muestra imagen.');
 assert.equal(request.body.provider.zdr,true);
 assert.deepEqual(request.body.provider.max_price,{prompt:0,completion:0,request:0});
});
test('no acepta texto, categorías diferentes ni caídas del proveedor',async()=>{
 const opts={key:'fake',model:'liquid/lfm-3-1.7b:free',fetcher:async()=>Response.json({model:'x',choices:[{message:{content:'Abre el equipo y toca los cables'}}]})};
 await assert.rejects(validarCategoria('televisor',opts)); await assert.rejects(validarCategoria('seguridad',opts));
 await assert.rejects(validarCategoria('televisor',{...opts,fetcher:async()=>new Response('',{status:429})}));
});
test('matriz: exige datos y privacidad; ponderar velocidad sí cambia el ganador',()=>{
 const lista=[{id:'A',calidad:5,costo:4,privacidad:4,latencia:1},{id:'B',calidad:3,costo:4,privacidad:4,latencia:5},{id:'C',calidad:5,costo:5,privacidad:null,latencia:5},{id:'D',calidad:5,costo:5,privacidad:3,latencia:5}];
 assert.equal(ordenar(lista,normal)[0].id,'A'); assert.equal(ordenar(lista,rapido)[0].id,'B');
 assert.equal(ordenar(lista)[2].score,null); assert.equal(ordenar(lista)[3].score,null);
});
