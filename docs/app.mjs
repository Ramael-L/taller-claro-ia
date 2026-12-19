import {clasificar,ocultar,respuesta} from './guia.mjs';
const $=s=>document.querySelector(s);
const chat=$('#chat'), input=$('#pregunta'), modo=$('#modo'), button=$('#enviar');
const permisoIA=$('#permiso-ia'), opcionesIA=$('#opciones-ia');
let epoch=0, busy=false, remoto=false;
const ping=location.hostname.endsWith('.github.io')?null:await fetch('./api/estado',{signal:AbortSignal.timeout(2500)}).then(r=>r.ok?r.json():null).catch(()=>null);
remoto=ping?.enabled===true;
if (remoto) {
  modo.textContent='IA disponible · en modo local hasta que la autorices';
  if (opcionesIA) opcionesIA.hidden=false;
  permisoIA?.addEventListener('change',()=>{
    modo.textContent=permisoIA.checked ? 'IA autorizada · solo se envían categorías, no tu texto' : 'Modo local · no se usa IA';
  });
}
function item(content,who) {
  chat.querySelector('.vacio')?.remove();
  const div=document.createElement('div'); div.className='turno'; div.dataset.role=who;
  const p=document.createElement('p'); p.textContent=content; div.append(p);
  chat.append(div); chat.scrollTop=chat.scrollHeight; return div;
}
function fuente(block,data,label) {
  const nota=document.createElement('small'); nota.textContent=label; block.prepend(nota);
  const a=document.createElement('a'); a.textContent='Fuente: '+data.title; a.href='./fuentes.html#'+data.id; block.append(a);
}
$('#borrar').addEventListener('click',()=>{
  ++epoch; busy=false; button.disabled=false; input.value=''; chat.replaceChildren();
  if (permisoIA) { permisoIA.checked=false; permisoIA.dispatchEvent(new Event('change')); }
  const p=document.createElement('p'); p.className='vacio'; p.textContent='Conversación nueva. ¿Qué equipo quieres revisar?'; chat.append(p); input.focus();
});
document.querySelectorAll('.chips button').forEach(b=>b.addEventListener('click',()=>{input.value=b.textContent; input.focus();}));
$('#consulta').addEventListener('submit',async e=>{
  e.preventDefault(); const text=input.value.trim(); if(!text||busy)return;
  const current=++epoch; busy=true; button.disabled=true; input.value='';
  item(ocultar(text),'usuario'); const loading=item('Buscando la ficha…','sistema');
  const id=clasificar(text);
  let data=respuesta(id), etiqueta='Ficha local · sin IA';
  try{
    if(remoto && permisoIA?.checked === true && !['seguridad','sin_datos'].includes(id)){
      const r=await fetch('./api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({topic:id}),signal:AbortSignal.timeout(9000)});
      if(!r.ok)throw Error('Servicio no disponible');
      const out=await r.json();
      if(out.mode!=='openrouter'||out.id!==id)throw Error('Resultado no verificable');
      data=respuesta(id,'openrouter',String(out.model??'modelo no informado'));
      etiqueta='Categoría validada por IA · '+data.model+' · respuesta de ficha';
    }else await new Promise(ok=>setTimeout(ok,330));
  }catch{
    etiqueta='No pude verificar con IA · se muestra la ficha local';
  }
  if(current!==epoch)return;
  loading.remove(); fuente(item(data.answer,'asistente'),data,etiqueta);
  chat.scrollTop=chat.scrollHeight; busy=false; button.disabled=false; input.focus();
});
