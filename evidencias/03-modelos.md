# Semana 3 · Selección de modelo y presupuesto

Mismo prompt, seis consultas ficticias y respuestas esperadas en [evaluar.mjs](../evaluar.mjs). Son categorías (recepción, TV, computador, móvil, cotización y sin datos); así la calidad se comprueba objetivamente, sin puntuar una explicación “convincente”.

| Opción en OpenRouter | Calidad en casos | Tarifas publicadas (USD/1M, entrada / salida) | Privacidad efectiva | Latencia |
|---|---|---|---|---|
| [Liquid LFM 3](https://openrouter.ai/liquid/lfm-3-1.7b:free) | Sin medir | 0 / 0 (variante gratuita) | Sin comprobar | Sin medir |
| [Gemma 4 26B](https://openrouter.ai/google/gemma-4-26b-a4b-it:free) | Sin medir | 0 / 0 (variante gratuita) | Sin comprobar | Sin medir |
| [GLM 5.3](https://openrouter.ai/z-ai/glm-5.3:free) | Sin medir | 0 / 0 (variante gratuita) | Sin comprobar | Sin medir |

**Pesos:** calidad 45%, costo 25%, privacidad 20%, latencia 10%. La prueba de sensibilidad usa 35/15/20/30. Se excluyen opciones con privacidad menor a 4/5 o algún criterio sin datos. En un ejemplo ficticio de dos opciones elegibles, A gana con los pesos base y B al priorizar velocidad. El test automatizado comprueba ambos casos. No hay ganador real mientras no haya mediciones.

**Cómo medir:** configura una clave de pruebas con tope y ejecuta `node --env-file=.env evaluar.mjs --live`. Son hasta 18 llamadas con datos ficticios. El script conserva modelo efectivo, latencia de ida y vuelta, tokens, costo cuando el proveedor lo devuelve y fallos. Escala propuesta: calidad = proporción de aciertos × 5; costo medio por consulta de 5 a 1 con umbrales USD 0,00005 / 0,00010 / 0,00025 / 0,001; latencia mediana de 5 a 1 con umbrales 500 / 1.000 / 2.000 / 4.000 ms. Da 4 en privacidad solo si la ruta efectiva cumple la política de no recolección/ZDR y se documenta; 5 requiere además una política verificable de no entrenamiento y tratamiento compatible con el caso. Un fallo de cuota o de ruta no mide calidad; no se puntúa la opción si faltan casos. Participan los proveedores que cumplen, aunque no todos los modelos tengan una ruta al momento de correr.

**Presupuesto:** USD 0 para entrada y salida con las [variantes gratuitas de OpenRouter](https://openrouter.ai/collections/free-models), verificadas en el catálogo el 18/12/2026. El programa solo permite estos tres IDs exactos y exige un techo de precio de 0. No añade saldo ni cambia a una ruta paga si no encuentra una ruta gratuita con la privacidad requerida. No equivale a una medición de disponibilidad: si la cuota se agota o no hay ruta compatible, se registra el fallo. No se determinó ganador. El chatbot limita el contexto a la frase fija de una categoría.

Documentación de la API: [primera solicitud a OpenRouter](https://learn.openrouter.ai/courses/first-request/make-a-request).
