// Copiar en una Edge Function privada de Lovable Cloud. No habilitarla anónimamente.
// Debe conservar la verificación de JWT del gateway.
const fichas: Record<string,string> = {
  recepcion:"¿Qué llevo para una revisión en el taller?",
  televisor:"Mi televisor tiene sonido, pero no muestra imagen.",
  computador:"Mi computador no arranca.",
  movil:"Mi celular no carga.",
  cotizacion:"¿Cuánto cuesta reparar un equipo?"
};
const json=(data: unknown,status=200)=>Response.json(data,{status});
Deno.serve(async (req:Request)=>{
  if(req.method!=="POST")return json({error:"Método no permitido"},405);
  if(!req.headers.get("authorization")?.startsWith("Bearer "))return json({error:"Autenticación necesaria"},401);
  const key=Deno.env.get("OPENROUTER_API_KEY"), model=Deno.env.get("OPENROUTER_MODEL");
  if(!key||!model)return json({error:"Modo local"},503);
  try{
    const raw=await req.text(); if(raw.length>180)return json({error:"Solicitud demasiado grande"},413);
    const {topic}=JSON.parse(raw);
    if(!Object.hasOwn(fichas,topic))return json({error:"Categoría no admitida"},400);
    const upstream=await fetch("https://openrouter.ai/api/v1/chat/completions",{
      method:"POST",signal:AbortSignal.timeout(8000),
      headers:{Authorization:"Bearer "+key,"Content-Type":"application/json"},
      body:JSON.stringify({model,messages:[{role:"system",content:"Devuelve solo una clave: "+Object.keys(fichas).join(", ")},{role:"user",content:fichas[topic]}],
        temperature:0,max_tokens:24,provider:{data_collection:"deny",zdr:true,allow_fallbacks:false}})
    });
    if(!upstream.ok)return json({error:"Proveedor no disponible"},502);
    const out=await upstream.json();
    if(out.choices?.[0]?.message?.content?.trim()!==topic||typeof out.model!=="string")return json({error:"Categoría no verificable"},502);
    return json({id:topic,model:out.model,mode:"openrouter"});
  }catch{return json({error:"No se pudo validar"},502);}
});
