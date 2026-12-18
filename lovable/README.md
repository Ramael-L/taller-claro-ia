# Conectar Taller Claro desde Lovable

El repositorio contiene una maqueta previa, una web que funciona sin modelo y dos adaptadores: [servidor Node](../servidor.mjs) y [Edge Function de referencia](funcion-openrouter.ts). La mera existencia de estos archivos no equivale a una app conectada o publicada en Lovable.

## Prueba local opcional

Copia `.env.example` a `.env`, configura `OPENROUTER_API_KEY` en ese archivo local e indica `OPENROUTER_MODEL`. Activa `ENABLE_AI=1` y ejecuta `node --env-file=.env servidor.mjs`. Guarda la clave únicamente en el servidor, con límite de gasto. La ruta rechaza contenido libre desde el cliente y limita solicitudes por proceso.

## Preparar Lovable

1. En un proyecto nuevo de Lovable, recrea la interfaz de `docs/index.html`, `docs/estilos.css` y las fichas de `docs/guia.mjs`. Conserva modo de muestra, aviso, fuentes y salida humana.
2. Activa el backend de Lovable Cloud y añade `OPENROUTER_API_KEY` y `OPENROUTER_MODEL` en sus secretos. No añadas la clave al prompt del editor, al frontend ni a GitHub.
3. Usa `funcion-openrouter.ts` como base de una función de servidor. Mantén la verificación de autenticación y añade verificación de usuario, límite por usuario y tope para una clave de pruebas. Ajusta CORS al origen publicado si el navegador y la función tienen orígenes distintos. No publiques una función de pago abierta a tráfico anónimo.
4. Conecta el frontend enviando solo un objeto con `topic`. Deja los casos de seguridad y sin datos en modo local; si el proveedor falla o no confirma la categoría, muestra una ficha local con su aviso.
5. Publica el enlace de demostración. Si el modo IA exige cuenta, ofrece una prueba al docente con acceso controlado y deja la demo local disponible sin cuenta. Comprueba el enlace fuera del editor y deja evidencia de una respuesta con el ID efectivo del modelo. No presentes la demo estática como Lovable conectado.
