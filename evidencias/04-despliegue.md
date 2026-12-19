# Despliegue y verificación · Taller Claro

## Estado de la entrega T2 de IA · 18 de diciembre de 2026

| Criterio | Evidencia y estado |
|---|---|
| Maqueta HTML previa a Lovable | [Maqueta pública](https://ramael-l.github.io/taller-claro-ia/maqueta.html) y [evidencia de semana 1](01-maqueta.md). La prueba con otro equipo se documentará cuando ocurra. |
| Uso responsable | [Decisiones y pruebas](02-uso-responsable.md). Se verificó aviso, fuentes, separación por pestaña y derivación segura; no son cuentas multiusuario. |
| Lovable + OpenRouter | Vista previa de Lovable navegable; se comprobó el chat local y su aviso de respaldo. La clave está configurada como secreto. La llamada con Gemma gratis no produjo una respuesta verificable. No se expuso la clave ni se compraron créditos. |
| Chatbot público | [Demo de GitHub Pages](https://ramael-l.github.io/taller-claro-ia/) solo en modo local. La publicación de la versión Lovable todavía está pendiente. |
| ZIP y GitHub | Este repositorio contiene la maqueta, evidencia, implementación local y diagnóstico. El ZIP debe descargarse de la misma versión del repositorio. No incluye credenciales ni equivale a una publicación funcional con IA. |

### Diagnóstico reproducible

Se probó una consulta sin datos personales en Lovable con la clave dedicada autorizada solo para Gemma 4 26B A4B gratis. El tope de USD 0 de la clave se retiró temporalmente para distinguir esa causa y se restauró después. La vista previa mostró «Reglas locales · sin IA» y no expuso el estado HTTP. El resultado no permite distinguir falta de un endpoint compatible, problemas de autenticación o límites del proveedor. La versión gratuita tiene un único proveedor en el [catálogo de OpenRouter](https://openrouter.ai/api/v1/models/google/gemma-4-26b-a4b-it:free/endpoints); ese catálogo no acredita que acepte la política sin recopilación del proyecto.

Para aislar el fallo, ejecutar desde la raíz `node --env-file=.env lovable/diagnostico-openrouter.mjs` con una clave de API dedicada en un archivo local ignorado por Git. Solo envía un caso fijo ficticio; no acepta preguntas del público, exige la ruta sin recopilación y limita el costo de la solicitud a cero. Reporta el HTTP si el proveedor falla, sin imprimir claves, cuerpos de error ni respuestas de usuarios. Las pruebas automáticas usan respuestas simuladas; no acreditan una llamada real.

**No relajar la privacidad del chat ni activar un modelo pago para completar la rúbrica.** Para dar el requisito por cumplido, comprobar una respuesta real en Lovable que muestre proveedor y modelo, probar el enlace público sin sesión tras aprobación, y actualizar el ZIP y el repositorio.

## Ruta alternativa local, no equivalente a Lovable
Taller Claro tiene dos rutas. [GitHub Pages](https://ramael-l.github.io/taller-claro-ia/) publica la maqueta y el chat local; no ejecuta Node.js ni acepta secretos. `servidor.mjs` sirve el mismo sitio y conecta OpenRouter en el servidor. No hace falta Lovable para que funcione, pero si el docente exige **Lovable como plataforma**, el despliegue alternativo no equivale a ese requisito sin su autorización.

## Prueba real, primero en local

1. Crea en OpenRouter una clave de **prueba** en una cuenta sin saldo comprado. No uses una clave compartida, no recargues y no la copies al chat. El código solo acepta variantes gratuitas de la lista.
2. Copia `.env.example` a `.env`. Agrega el valor en ese archivo local, activa `ENABLE_AI=1` y conserva un modelo admitido por OpenRouter con ruta de no retención.
3. Ejecuta `node --env-file=.env servidor.mjs` y abre `http://127.0.0.1:3100`. Consulta «Mi televisor no da imagen». La evidencia de éxito es **Categoría validada por IA**, seguida del modelo efectivo y del enlace a la ficha. Si aparece «No pude verificar con IA», no lo registres como éxito.
4. Ejecuta `node --env-file=.env evaluar.mjs --live` para contrastar los modelos con las mismas seis preguntas. El archivo `resultados-live.json` se ignora en Git para que se revisen las evidencias antes de subir un resumen. No registra la clave.

## Publicar sin tarjeta en Cloudflare Workers

El [plan gratuito de Workers](https://www.cloudflare.com/products/workers/) no requiere tarjeta según Cloudflare. Importa únicamente el repositorio público `Ramael-L/taller-claro-ia` a Workers & Pages y conserva el plan gratuito. El [archivo Wrangler](../wrangler.jsonc) sirve los archivos estáticos y envía al Worker únicamente las rutas de API y salud. No actives complementos de pago.

En Settings → Variables and Secrets agrega `OPENROUTER_API_KEY` de tipo **Secret**, no texto plano. No la subas a GitHub. Si no hay clave, se conserva la demo local. Si la ruta gratuita falla, no se usa un modelo pago; el asistente explica el fallo y muestra una ficha local. No cambies la lista de modelos a variantes sin el sufijo `:free`.

Verifica la URL que asigne Cloudflare, el estado `/healthz` y una pregunta de TV. Render queda como alternativa técnica, pero no se necesita y pidió tarjeta al intentar publicar en aquella cuenta.

**Evidencia sin completar:** URL del backend publicado, fecha de prueba, etiqueta exacta del modelo y resultado de validación. No se confunde con la demo local.
