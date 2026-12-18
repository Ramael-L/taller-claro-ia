import {consultas} from './docs/guia.mjs';
export const modelosGratis=Object.freeze(["liquid/lfm-3-1.7b:free","google/gemma-4-26b-a4b-it:free","z-ai/glm-5.3:free"]);
export const categorias=Object.keys(consultas);
export const prompt='Clasifica esta pregunta de recepción de un taller. Devuelve SOLO una categoría exacta: '+categorias.join(', ')+'. Si no corresponde, devuelve sin_datos. No expliques.';
export async function consultar(texto,{model,key,fetcher=fetch}){
  if(!modelosGratis.includes(model))throw Error('Solo modelos gratuitos aprobados');
  const inicio=performance.now();
  const r=await fetcher('https://openrouter.ai/api/v1/chat/completions',{
    method:'POST', headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},
    body:JSON.stringify({model,messages:[{role:'system',content:prompt},{role:'user',content:texto}],max_tokens:96,temperature:0,provider:{data_collection:'deny',zdr:true,allow_fallbacks:false,max_price:{prompt:0,completion:0,request:0}}}),
    signal:AbortSignal.timeout(8000)
  });
  if(!r.ok)throw Error('OpenRouter HTTP '+r.status);
  const j=await r.json();
  if(typeof j.usage?.cost==='number'&&j.usage.cost>0)throw Error('Respuesta con costo inesperado');
  return {id:j.choices?.[0]?.message?.content?.trim(),model:j.model??null,provider:j.provider??null,ms:Math.round(performance.now()-inicio),cost:j.usage?.cost??null,input:j.usage?.prompt_tokens??null,output:j.usage?.completion_tokens??null};
}
export async function validarCategoria(id,opts) {
  if(!Object.hasOwn(consultas,id)||id==='sin_datos')throw Error('Categoría inválida');
  const out=await consultar(consultas[id],opts);
  if(out.id!==id||typeof out.model!=='string'||out.model.length>140)throw Error('Modelo no confirmó la categoría');
  return {id,model:out.model,mode:'openrouter'};
}
