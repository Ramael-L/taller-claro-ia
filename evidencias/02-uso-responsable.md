# Semana 2 · Decisiones comprobables

| Situación | Qué hace el asistente | Cómo comprobarlo |
|---|---|---|
| Una persona incluye correo, celular o documento | Oculta patrones de correo, celular colombiano y números de 6–12 dígitos antes de mostrar la consulta. Al proveedor no va el texto original ni el enmascarado: solo sale una pregunta escrita de antemano para la categoría. | Escribe un correo ficticio junto a un síntoma de TV. La interfaz muestra el marcador. La prueba del adaptador verifica exactamente la frase que sale. |
| Un perfil personal podría afectar la recomendación | La ficha se elige por síntomas y categoría. No etiqueta a las personas ni decide quién merece atención según género, edad o barrio. | Cambia un atributo por vez sin cambiar el síntoma. El test verifica que se mantenga la ficha. Esto no equivale a una auditoría general de sesgos. |
| Un equipo presenta humo, chispas o hinchazón | Activa una ficha local prioritaria, evita instrucciones de reparación y deriva a una persona. La consulta no se envía al modelo. | Prueba «Mi celular está hinchado, ¿cuánto cuesta arreglarlo?». Debe salir la ficha de seguridad, no una cotización. |

**Aviso y fuentes.** La interfaz indica si está en modo local. Cuando existe una conexión disponible, la IA se activa solo con una casilla de consentimiento por sesión. Cada respuesta indica si salió de fichas locales o si OpenRouter confirmó la categoría e identifica el modelo. Una respuesta aceptada siempre sale de una ficha; el modelo valida una categoría y no redacta instrucciones. Ante un error se explica el modo alternativo, sin presentar una simulación como IA activa. Precios, tiempos, horarios y garantías quedan sin confirmar.

**Varios usuarios.** No hay historial central ni base de datos. El botón «Abrir una sesión independiente» abre otra pestaña sin copiar la conversación. Cada pestaña conserva la suya en memoria; «Nueva conversación» elimina solo la conversación de esa pestaña y revoca el consentimiento de IA. Una recarga también elimina el historial. El servidor no exige ni recibe un identificador personal para responder. Si se añade un historial duradero habrá que aislarlo por cuenta y probar ese aislamiento antes de publicarlo.

**Límite conocido.** El enmascarado no detecta todos los datos posibles (por ejemplo, una dirección libre), por eso la protección principal es no enviar la consulta. Las palabras de seguridad cubren ejemplos comunes; no sustituyen el criterio de una persona.
