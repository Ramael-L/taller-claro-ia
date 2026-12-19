# Taller Claro · IA, Trayecto 2

Asistente de recepción para un taller de electrónica. Ayuda a describir síntomas y a preparar una visita. No diagnostica, no agenda y no inventa precios, horarios ni garantías. Proyecto nuevo; los casos del taller son ficticios.

**[Demo pública en GitHub Pages](https://ramael-l.github.io/taller-claro-ia/)** · modo local, sin conexión activa a OpenRouter. También se puede abrir la [maqueta pública](https://ramael-l.github.io/taller-claro-ia/maqueta.html).

## Cómo probarlo

Con Node.js 22 o posterior, desde la raíz:

    npm test
    npm start

Abre http://127.0.0.1:3100. No requiere instalar paquetes. Usa los botones de ejemplo, consulta la fuente y prueba «Nueva conversación». En el navegador, la conversación es temporal y no se comparte entre usuarios. El modo de demostración local no llama a ningún proveedor.

| Evidencia | Dónde está | Estado |
|---|---|---|
| Semana 1 · Maqueta HTML/CSS y flujo | [Maqueta](docs/maqueta.html) y [flujo/prueba con pares](evidencias/01-maqueta.md) | Maqueta funcional; prueba con otro equipo pendiente |
| Semana 2 · Privacidad, sesgo y alto impacto | [Decisiones y pruebas](evidencias/02-uso-responsable.md) | Reglas implementadas y verificables |
| Semana 3 · Calidad, costo, privacidad y latencia | [Comparación](evidencias/03-modelos.md) y [matriz ejecutable](evaluar.mjs) | Comparación diseñada y sensibilidad probada; medición real pendiente |
| Lovable y OpenRouter | [Estado, evidencia y diagnóstico](evidencias/04-despliegue.md) | Vista previa privada con chat local verificado. Respuesta real de Gemma y publicación pública pendientes. |

## Prueba de la conexión en Lovable

Probé la conexión con la versión gratuita de Gemma en OpenRouter. Como no obtuve una respuesta del modelo, intenté ajustar la configuración en Lovable, pero se agotaron los créditos antes de que se aplicara el cambio. La versión entregada responde en modo local.

Fuente del encargo: [Entregable T2 · IA: tu asistente con IA](https://moodle.riwi.io/mod/assign/view.php?id=8364).

Desarrollado con apoyo de IA. Las pruebas simuladas del adaptador no son evidencia de una respuesta real del proveedor.
