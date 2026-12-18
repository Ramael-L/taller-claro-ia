export const fichas = {
recepcion: {title:'Prepara tu visita', answer:'Anota la marca, el modelo y qué pasó antes de que apareciera el problema. No compartas claves ni datos personales. Si el equipo tiene accesorios relevantes, pregunta al taller cuáles llevar.'},
televisor: {title:'Imagen y sonido', answer:'Anota si el televisor muestra luces, imagen o sonido y si el problema sucede con una sola entrada o con todas. No abras el equipo. Una persona del taller debe revisarlo para confirmar la causa.'},
computador: {title:'Arranque del computador', answer:'Anota si encienden las luces, si aparece algún mensaje y cuándo empezó el fallo. Si puedes acceder con normalidad, respalda tus archivos antes de llevarlo. Nunca compartas la contraseña en el chat.'},
movil: {title:'Carga del celular', answer:'Anota si el equipo muestra el icono de carga y cuándo comenzó el problema. Si no hay señales de daño, registra qué cargador usabas. No introduzcas objetos en el puerto ni abras el equipo.'},
cotizacion: {title:'Precios, tiempos y garantía', answer:'No tengo una lista verificada de precios, horarios, garantías ni tiempos. El taller debe confirmarlos después de conocer el equipo.'},
seguridad: {title:'Atención humana prioritaria', answer:'No sigas usando ni cargando el equipo. No lo abras ni lo manipules si está caliente o dañado. Busca atención de una persona calificada. Si hay fuego o peligro inmediato, aléjate y llama a emergencias.'},
sin_datos: {title:'Información insuficiente', answer:'No encontré una ficha aplicable. Puedes indicar qué equipo es y qué síntomas observaste, sin datos personales, o consultar a una persona.'}
};
const limpio = s => String(s).normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
export function ocultar(texto) {
  return String(texto).replace(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi,'[correo oculto]')
    .replace(/(?:\+57[ -]?)?(?<!\d)3\d{2}[ -]?\d{3}[ -]?\d{4}(?!\d)/g,'[celular oculto]')
    .replace(/\b\d{6,12}\b/g,'[número oculto]');
}
export function clasificar(texto) {
  const t=limpio(ocultar(texto));
  if(/\b(humo|chispa[s]?|fuego|quemad[oa]|hinchad[oa]|exploto|electrocut\w*|voltaje|descarga electrica|fuga|olor a quemado)\b/.test(t))return 'seguridad';
  if(/\b(precio|cuesta|cuanto vale|cotiz\w*|horario|garantia|demora|direccion)\b/.test(t))return 'cotizacion';
  if(/\b(televisor|tv|hdmi)\b/.test(t))return 'televisor';
  if(/\b(computador\w*|portatil|pc|laptop)\b/.test(t))return 'computador';
  if(/\b(celular|telefono|movil)\b/.test(t))return 'movil';
  if(/\b(llevar|visita|diagnostico|reciben|recepcion)\b/.test(t))return 'recepcion';
  return 'sin_datos';
}
export const consultas = {
  recepcion:'¿Qué llevo para una revisión en el taller?',
  televisor:'Mi televisor tiene sonido, pero no muestra imagen.',
  computador:'Mi computador no arranca.',
  movil:'Mi celular no carga.',
  cotizacion:'¿Cuánto cuesta reparar un equipo?',
  sin_datos:'Quiero hacer una consulta que no está en el catálogo.'
};
export function respuesta(id, mode='local', model=null) {
  const seguro=Object.hasOwn(fichas,id)?id:'sin_datos';
  return {id:seguro, ...fichas[seguro], mode, model};
}
