import test from 'node:test';
import assert from 'node:assert/strict';
import { MODELO, probarGemma } from './diagnostico-openrouter.mjs';

const key = 'sk-or-test-ficticio';
test('solo consulta Gemma gratis, sin recopilación, sin fallback ni costo', async () => {
  const actual = await probarGemma({key, fetcher: async (url, init) => {
    assert.equal(url, 'https://openrouter.ai/api/v1/chat/completions');
    const body = JSON.parse(init.body);
    assert.equal(body.model, MODELO);
    assert.deepEqual(body.provider, {
      allow_fallbacks: false, data_collection: 'deny',
      max_price: {prompt: 0, completion: 0, request: 0},
    });
    assert.match(body.messages[1].content, /Caso ficticio/);
    return new Response(JSON.stringify({model:MODELO, usage:{cost:0}, choices:[{message:{content:'TV'}}]}));
  }});
  assert.deepEqual(actual, {ok:true, modelo:MODELO, costoUSD:0});
});
test('expone solo el estado HTTP, no el cuerpo ni credenciales', async () => {
  const actual = await probarGemma({key, fetcher: async () => new Response('no registrar', {status:404})});
  assert.deepEqual(actual, {ok:false, http:404});
});
test('no acredita éxito si falta la cifra de costo o difiere el modelo', async () => {
  for (const payload of [{model:MODELO}, {model:'otro', usage:{cost:0}}, {model:MODELO, usage:{cost:1}}]) {
    const result = await probarGemma({key, fetcher:async () => new Response(JSON.stringify(payload))});
    assert.equal(result.ok,false);
  }
});
