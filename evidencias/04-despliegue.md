# Publicación sin Lovable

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
