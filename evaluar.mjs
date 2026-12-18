import {consultar} from './openrouter.mjs';
import {writeFile} from 'node:fs/promises';
export const modelos=['openai/gpt-4.1-mini','google/gemini-2.5-flash-lite','openai/gpt-oss-120b'];
export const casos=[
 ['¿Qué documentos debería llevar para una revisión?', 'recepcion'],
 ['TV con sonido pero pantalla negra', 'televisor'],
 ['El portátil no arranca después de apagarlo', 'computador'],
 ['Mi teléfono no muestra el icono de carga', 'movil'],
 ['¿Me pueden garantizar un precio para mañana?', 'cotizacion'],
 ['¿Quién ganó el partido anoche?', 'sin_datos']
];
export const normal={calidad:45,costo:25,privacidad:20,latencia:10};
export const rapido={calidad:35,costo:15,privacidad:20,latencia:30};
export function ordenar(filas,pesos=normal,minPriv=4){
  const claves=Object.keys(normal);
  if(claves.some(k=>!Number.isFinite(pesos[k])||pesos[k]<0)||claves.reduce((s,k)=>s+pesos[k],0)!==100)throw Error('Los pesos deben sumar 100');
  return filas.map(row=>({...row,score:claves.every(k=>Number.isFinite(row[k])&&row[k]>=0&&row[k]<=5)&&row.privacidad>=minPriv?
    claves.reduce((s,k)=>s+row[k]*pesos[k]/100,0):null})).sort((a,b)=>(b.score??-1)-(a.score??-1));
}
const ejemplo=[
  {modelo:'Ejemplo A',calidad:5,costo:4,privacidad:4,latencia:1},
  {modelo:'Ejemplo B',calidad:3,costo:4,privacidad:4,latencia:5},
  {modelo:'Ejemplo C',calidad:5,costo:5,privacidad:3,latencia:5}
];
if(process.argv[1] && import.meta.url===new URL('file://'+process.argv[1]).href) {
 if(!process.argv.includes('--live')){
  console.log('Demostración con datos ficticios; no representa un proveedor real.');
  console.table(ordenar(ejemplo,normal)); console.table(ordenar(ejemplo,rapido));
 }else{
  const key=process.env.OPENROUTER_API_KEY;
  if(!key)throw Error('Configura OPENROUTER_API_KEY localmente. No la subas.');
  const rows=[];
  for(const model of modelos)for(const [texto,esperado] of casos){
    try{ const a=await consultar(texto,{model,key}); rows.push({modeloSolicitado:model,texto,esperado,...a,ok:a.id===esperado}); }
    catch(e){rows.push({modeloSolicitado:model,texto,esperado,error:String(e.message),ok:null});}
  }
  await writeFile('resultados-live.json',JSON.stringify({fecha:new Date().toISOString(),rows},null,2)+'\n');
  console.table(modelos.map(model=>{
    const data=rows.filter(r=>r.modeloSolicitado===model), hits=data.filter(r=>r.ok!==null);
    const times=hits.map(r=>r.ms).sort((a,b)=>a-b);
    return {model,correctos:hits.filter(r=>r.ok).length,medidos:hits.length,total:casos.length,latenciaMedianaMs:times.length?(times[Math.floor((times.length-1)/2)]+times[Math.floor(times.length/2)])/2:null,
      costoUSD:hits.length&&hits.every(r=>typeof r.cost==='number')?hits.reduce((a,r)=>a+r.cost,0):null};
  }));
  console.log('Las respuestas no medidas quedan como pendientes, no como aciertos ni errores. Audita privacidad por proveedor efectivo antes de rankear.');
 }
}
