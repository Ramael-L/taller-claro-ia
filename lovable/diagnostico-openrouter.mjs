import { pathToFileURL } from 'node:url';

// Prueba manual de integración. No acepta texto del usuario ni modelos alternativos.
export const MODELO = 'google/gemma-4-26b-a4b-it-20260403:free';
const MODELOS_EFECTIVOS = new Set([MODELO, 'google/gemma-4-26b-a4b-it:free']);

export async function probarGemma({ key, fetcher = fetch }) {
  if (!/^sk-or-/i.test(key ?? '')) return { ok: false, motivo: 'clave de API ausente o inválida' };
  try {
    const r = await fetcher('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: MODELO, temperature: 0, max_tokens: 128,
        messages: [
          { role: 'system', content: 'Responde solo con la palabra TV.' },
          { role: 'user', content: 'Caso ficticio: mi televisor enciende, pero no muestra imagen. ¿Qué equipo es?' },
        ],
        provider: {
          allow_fallbacks: false, data_collection: 'deny',
          max_price: { prompt: 0, completion: 0, request: 0 },
        },
      }),
      signal: AbortSignal.timeout(20000),
    });
    if (!r.ok) return { ok: false, http: r.status };
    const j = await r.json();
    if (!MODELOS_EFECTIVOS.has(j.model)) return { ok: false, motivo: 'ID de modelo no verificado' };
    if (j.usage?.cost !== 0) return { ok: false, motivo: 'costo cero no acreditado' };
    if (j.choices?.[0]?.message?.content?.trim().toUpperCase() !== 'TV') {
      return { ok: false, motivo: 'respuesta esperada no verificada' };
    }
    return { ok: true, modelo: j.model, costoUSD: 0 };
  } catch (error) {
    return { ok: false, motivo: error?.name === 'TimeoutError' ? 'tiempo de espera agotado' : 'fallo de conexión o formato' };
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const resultado = await probarGemma({ key: process.env.OPENROUTER_API_KEY });
  console.log(JSON.stringify(resultado));
  if (!resultado.ok) process.exitCode = 1;
}
