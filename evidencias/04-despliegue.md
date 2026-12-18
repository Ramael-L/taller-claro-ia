# Publicación sin Lovable

Taller Claro tiene dos rutas. [GitHub Pages](https://ramael-l.github.io/taller-claro-ia/) publica la maqueta y el chat local; no ejecuta Node.js ni acepta secretos. `servidor.mjs` sirve el mismo sitio y conecta OpenRouter en el servidor. No hace falta Lovable para que funcione, pero si el docente exige **Lovable como plataforma**, el despliegue alternativo no equivale a ese requisito sin su autorización.

## Prueba real, primero en local

1. Crea en OpenRouter una clave de **prueba** con tope de gasto bajo. No uses una clave compartida ni la copies al chat.
2. Copia `.env.example` a `.env`. Agrega el valor en ese archivo local, activa `ENABLE_AI=1` y conserva un modelo admitido por OpenRouter con ruta de no retención.
3. Ejecuta `node --env-file=.env servidor.mjs` y abre `http://127.0.0.1:3100`. Consulta «Mi televisor no da imagen». La evidencia de éxito es **Categoría validada por IA**, seguida del modelo efectivo y del enlace a la ficha. Si aparece «No pude verificar con IA», no lo registres como éxito.
4. Ejecuta `node --env-file=.env evaluar.mjs --live` para contrastar los modelos con las mismas seis preguntas. El archivo `resultados-live.json` se ignora en Git para que se revisen las evidencias antes de subir un resumen. No registra la clave.

## Publicar en Render

Este repo trae [`render.yaml`](../render.yaml) para un servicio Node en el plan Free. En [Render](https://dashboard.render.com/), crea un **Blueprint** desde el repo `Ramael-L/taller-claro-ia`. Si Render pide vincular GitHub, permite únicamente el acceso a este repo. Antes de aplicar el Blueprint, confirma que el plan seleccionado sea Free. Ingresa la clave solo como variable secreta **OPENROUTER_API_KEY** del servicio. La [referencia oficial](https://render.com/docs/blueprint-spec) explica cómo funciona `sync: false`.

Abre la URL que Render confirme para el servicio. Prueba `/healthz`, carga la interfaz desde una ventana sin sesión, haz la consulta de TV y verifica modelo y fuente. La clave no se envía al navegador. El tope de 20 solicitudes se aplica por proceso y puede reiniciarse; usa además el límite de gasto de la clave para no depender del contador de la app. Puedes apagar el proveedor con `ENABLE_AI=0` sin bajar la web.

Para otro alojamiento que acepte contenedores, hay un [`Dockerfile`](../Dockerfile); pasa las mismas variables al ejecutar el contenedor, nunca como argumentos de construcción.

**Evidencia sin completar:** URL del backend publicado, fecha de prueba, etiqueta exacta del modelo y resultado de validación. No se confunde con la demo local.
