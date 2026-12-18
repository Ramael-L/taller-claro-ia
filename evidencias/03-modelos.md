# Semana 3 · Selección de modelo y presupuesto

Mismo prompt, seis consultas ficticias y respuestas esperadas en [evaluar.mjs](../evaluar.mjs). Son categorías (recepción, TV, computador, móvil, cotización y sin datos); así la calidad se comprueba objetivamente, sin puntuar una explicación “convincente”.

| Opción en OpenRouter | Calidad en casos | Tarifas publicadas (USD/1M, entrada / salida) | Privacidad efectiva | Latencia |
|---|---|---|---|---|
| [GPT-4.1 mini](https://openrouter.ai/openai/gpt-4.1-mini) | Sin medir | 0,40 / 1,60 | Sin comprobar | Sin medir |
| [Gemini 2.5 Flash-Lite](https://openrouter.ai/google/gemini-2.5-flash-lite) | Sin medir | 0,10 / 0,40 | Sin comprobar | Sin medir |
| [gpt-oss-120b](https://openrouter.ai/openai/gpt-oss-120b) | Sin medir | Desde 0,03 / 0,15 | Sin comprobar | Sin medir |

**Pesos:** calidad 45%, costo 25%, privacidad 20%, latencia 10%. La prueba de sensibilidad usa 35/15/20/30. Se excluyen opciones con privacidad menor a 4/5 o algún criterio sin datos. En un ejemplo ficticio de dos opciones elegibles, A gana con los pesos base y B al priorizar velocidad. El test automatizado comprueba ambos casos. No hay ganador real mientras no haya mediciones.

**Cómo medir:** configura una clave de pruebas con tope y ejecuta `node --env-file=.env evaluar.mjs --live`. Son hasta 18 llamadas con datos ficticios. El script conserva modelo efectivo, latencia de ida y vuelta, tokens, costo cuando el proveedor lo devuelve y fallos. Escala propuesta: calidad = proporción de aciertos × 5; costo medio por consulta de 5 a 1 con umbrales USD 0,00005 / 0,00010 / 0,00025 / 0,001; latencia mediana de 5 a 1 con umbrales 500 / 1.000 / 2.000 / 4.000 ms. Da 4 en privacidad solo si la ruta efectiva cumple la política de no recolección/ZDR y se documenta; 5 requiere además una política verificable de no entrenamiento y tratamiento compatible con el caso. Un fallo de cuota o de ruta no mide calidad; no se puntúa la opción si faltan casos. Participan los proveedores que cumplen, aunque no todos los modelos tengan una ruta al momento de correr.

**Presupuesto de ejemplo, no medición:** [Gemini 2.5 Flash-Lite en OpenRouter](https://openrouter.ai/google/gemini-2.5-flash-lite), tarifa publicada consultada el 18/12/2026: USD 0,10/1M entrada y USD 0,40/1M salida. Con 200 tokens de entrada y 20 de salida estimados: (200×0,10 + 20×0,40)/1.000.000 = USD 0,000028 por consulta. Para 100: USD 0,0028; 1.000: USD 0,028; 10.000: USD 0,28. No incluye otros cargos. Se propone un tope inicial de USD 1 en una clave de prueba y no se guarda ni reenvía el historial: solo se manda la frase fija de la categoría. El precio mínimo de gpt-oss-120b es inferior en el catálogo, pero la ruta aprobada y el consumo real pueden cambiar el costo (incluidos tokens de razonamiento). No es una decisión final de proveedor.

Documentación de la API: [primera solicitud a OpenRouter](https://learn.openrouter.ai/courses/first-request/make-a-request).
