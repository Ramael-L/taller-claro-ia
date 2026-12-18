import {modelosGratis,validarCategoria} from './openrouter.mjs';

const temas=new Set(['recepcion','televisor','computador','movil','cotizacion']);
const json=(d,status=200)=>Response.json(d,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
async function leerLimitado(req){
  const reader=req.body?.getReader(); if(!reader)throw Error('Falta el cuerpo');
  const decoder=new TextDecoder(); let n=0,s='';
  while(true){
    const {value,done}=await reader.read();if(done)break;
    n+=value.byteLength;if(n>512){await reader.cancel();throw Error('Máximo de entrada');}
    s+=decoder.decode(value,{stream:true});
  }
  return JSON.parse(s+decoder.decode());
}
export function crearWorker(proveedor=validarCategoria){
 return {async fetch(req,env){
  const url=new URL(req.url);
  const enabled=env.ENABLE_AI==='1'&&Boolean(env.OPENROUTER_API_KEY)&&modelosGratis.includes(env.OPENROUTER_MODEL);
  if(url.pathname==='/healthz'&&req.method==='GET')return json({ok:true});
  if(url.pathname==='/api/estado'&&req.method==='GET')return json({enabled});
  if(url.pathname==='/api/chat'&&req.method==='POST'){
    if(!enabled)return json({error:'Sin proveedor gratuito configurado'},503);
    if(req.headers.has('origin')&&req.headers.get('origin')!==url.origin)return json({error:'Origen no permitido'},403);
    if(!/^application\/json(?:;|$)/i.test(req.headers.get('Content-Type')??''))return json({error:'Se requiere JSON'},415);
    let input;
    try{input=await leerLimitado(req);}catch{return json({error:'Solicitud inválida'},400);}
    if(!input||typeof input!=='object'||Object.keys(input).length!==1||!temas.has(input.topic))return json({error:'Categoría no permitida'},400);
    try{return json(await proveedor(input.topic,{key:env.OPENROUTER_API_KEY,model:env.OPENROUTER_MODEL}));}
    catch{return json({error:'Ruta gratuita con privacidad exigida no disponible'},502);}
  }
  if(url.pathname.startsWith('/api/'))return json({error:'Ruta no encontrada'},404);
  return env.ASSETS.fetch(req);
 }};
}
export default crearWorker();
