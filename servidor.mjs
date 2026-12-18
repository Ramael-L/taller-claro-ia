import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {validarCategoria,modelosGratis} from './openrouter.mjs';
const key=process.env.OPENROUTER_API_KEY, model=process.env.OPENROUTER_MODEL;
const enabled=Boolean(key && modelosGratis.includes(model) && process.env.ENABLE_AI==='1');
const max=Math.max(1,Math.min(50,Math.trunc(Number(process.env.MAX_SOLICITUDES_IA))||20)); let usadas=0;
const resources=new Map([
['/', ['index.html','text/html']],['/index.html',['index.html','text/html']],['/maqueta.html',['maqueta.html','text/html']],['/fuentes.html',['fuentes.html','text/html']],
['/estilos.css',['estilos.css','text/css']],['/app.mjs',['app.mjs','text/javascript']],['/guia.mjs',['guia.mjs','text/javascript']],['/fuentes.mjs',['fuentes.mjs','text/javascript']]
]);
function json(res,status,data){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}); res.end(JSON.stringify(data));}
const app=createServer(async(req,res)=>{
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Content-Security-Policy',"default-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'");
  const path=req.url?.split('?')[0];
  if(req.method==='GET'&&path==='/healthz')return json(res,200,{ok:true});
  if(req.method==='GET'&&path==='/api/estado')return json(res,200,{enabled});
  if(req.method==='POST'&&path==='/api/chat'){
    if(!enabled)return json(res,503,{error:'Modo local'});
    if(!req.headers['content-type']?.startsWith('application/json'))return json(res,415,{error:'JSON requerido'});
    if(req.headers.origin && req.headers.origin!==('http://'+req.headers.host) && req.headers.origin!==('https://'+req.headers.host))return json(res,403,{error:'Origen no permitido'});
    let body='';
    try{
      for await(const chunk of req){body+=chunk;if(Buffer.byteLength(body)>512){json(res,413,{error:'Solicitud demasiado grande'});return;}}
      const {topic}=JSON.parse(body);
      if(!['recepcion','televisor','computador','movil','cotizacion'].includes(topic))return json(res,400,{error:'Categoría no permitida'});
      if(usadas>=max)return json(res,429,{error:'Límite de demostración alcanzado'});
      usadas++;
      return json(res,200,await validarCategoria(topic,{model,key}));
    }catch{return json(res,502,{error:'No se pudo validar con el proveedor'});}
  }
  if(req.method==='GET'&&resources.has(path)){
    const [name,type]=resources.get(path);
    try{const bytes=await readFile(new URL('./docs/'+name,import.meta.url));res.writeHead(200,{'Content-Type':type+'; charset=utf-8'});return res.end(bytes);}catch{}
  }
  json(res,404,{error:'No encontrado'});
});
app.listen(Number(process.env.PORT)||3100,process.env.HOST||'127.0.0.1',()=>console.log('Taller Claro en puerto '+app.address().port));
