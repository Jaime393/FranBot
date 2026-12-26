// FranBot Semilla — núcleo limpio, sin claves, sin red, sin dependencias.
// Mecanismo extraído por descripción (oráculo Q&A + búsqueda + voto + fusión
// aditiva + abstención), reimplementado desde cero en suelo. No copia código
// del repo histórico.

export const normalizar = (s) =>
  String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const VACIAS = new Set("de la el en y a los del se las por un para con no una su al lo como mas pero sus le ya o este si porque esta entre cuando muy sin sobre tambien me hasta hay donde quien desde todo nos durante uno ni contra eso que es".split(" "));

export const tokenizar = (s) =>
  normalizar(s).split(/[^a-z0-9]+/).filter((t) => t.length > 2 && !VACIAS.has(t));

export const clavePar = (p) =>
  normalizar(typeof p === "string" ? p : p?.pregunta).replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");

export function crearOraculo(pares = []) {
  const mapa = new Map();
  for (const p of pares) {
    if (!p?.pregunta || !p?.respuesta) continue;
    const k = clavePar(p);
    if (!mapa.has(k)) mapa.set(k, { pregunta: p.pregunta, respuesta: p.respuesta, peso: Number(p.peso) || 0, fuente: p.fuente || "semilla" });
  }
  const lista = [...mapa.values()];
  const df = new Map();
  for (const p of lista) for (const t of new Set(tokenizar(p.pregunta))) df.set(t, (df.get(t) || 0) + 1);
  const idf = (t) => Math.log(1 + lista.length / (1 + (df.get(t) || 0)));
  const tokensPorPar = new Map(lista.map((p) => [p, new Set(tokenizar(p.pregunta))]));

  function buscar(consulta, n = 5) {
    const qt = tokenizar(consulta);
    if (!qt.length || !lista.length) return [];
    return lista
      .map((p) => {
        const pt = tokensPorPar.get(p);
        let score = 0;
        for (const t of qt) if (pt.has(t)) score += idf(t);
        score /= Math.sqrt(Math.max(1, pt.size));
        return { ...p, score: score * (1 + Math.max(-0.9, Math.min(2, p.peso)) * 0.25) };
      })
      .filter((p) => p.score > 0 && p.peso > -3)
      .sort((a, b) => b.score - a.score)
      .slice(0, n);
  }

  return {
    pares: lista,
    buscar,
    responder(consulta, umbral = 0.35) {
      const [mejor] = buscar(consulta, 1);
      if (!mejor || mejor.score < umbral)
        return { texto: "NO SÉ", debil: true, score: mejor?.score ?? 0, fuente: null };
      return { texto: mejor.respuesta, debil: false, score: mejor.score, fuente: mejor.fuente, pregunta: mejor.pregunta };
    },
    votar(pregunta, delta) {
      const p = mapa.get(clavePar(pregunta));
      if (!p) return false;
      p.peso += Math.sign(delta) || 0;
      return true;
    },
    exportar() {
      return { formato: "franbot-semilla/1", pares: lista.map(({ pregunta, respuesta, peso, fuente }) => ({ pregunta, respuesta, peso, fuente })) };
    },
  };
}

// Fusión aditiva: nunca borra ni reemplaza; duplicado exacto se cuenta, no se pisa.
export function fusionar(base, entrantes) {
  const vistos = new Set(base.map(clavePar));
  const salida = [...base];
  let agregados = 0, duplicados = 0;
  for (const p of entrantes || []) {
    if (!p?.pregunta || !p?.respuesta) continue;
    const k = clavePar(p);
    if (vistos.has(k)) { duplicados++; continue; }
    vistos.add(k);
    salida.push({ pregunta: p.pregunta, respuesta: p.respuesta, peso: Number(p.peso) || 0, fuente: p.fuente || "fusion" });
    agregados++;
  }
  return { pares: salida, agregados, duplicados };
}

// Ki operativo simple y declarado: fracción de respuestas no débiles, acotada.
export function ki(respuestas) {
  if (!respuestas?.length) return 0;
  return respuestas.filter((r) => !r.debil).length / respuestas.length;
}

// --- Fusión verificada: la puerta por la que entra un corpus externo ---
// Nada entra a ciegas: cada par se valida, lo sospechoso va a cuarentena
// (rechazados, con motivo) y un conflicto nunca pisa lo existente.

const PATRONES_SECRETO = [
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /\b(?:sk|ghp|gho|github_pat|xox[baprs])[-_][A-Za-z0-9_-]{16,}\b/,
  /\bAKIA[0-9A-Z]{16}\b/,
  /\bBearer\s+[A-Za-z0-9._-]{16,}\b/i,
  /\b(?:api[_-]?key|password|passwd|secret|token)\s*[:=]\s*\S{8,}/i,
  /https?:\/\/[^/\s:@]+:[^/\s:@]+@/,
];

export function validarPar(p) {
  if (!p || typeof p !== "object") return "no es un objeto";
  const { pregunta, respuesta } = p;
  if (typeof pregunta !== "string" || typeof respuesta !== "string") return "pregunta/respuesta no son texto";
  if (!pregunta.trim() || !respuesta.trim()) return "pregunta o respuesta vacía";
  if (pregunta.length > 500) return "pregunta demasiado larga (>500)";
  if (respuesta.length > 4000) return "respuesta demasiado larga (>4000)";
  if (!tokenizar(pregunta).length) return "pregunta sin tokens buscables";
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(pregunta + respuesta)) return "caracteres de control";
  for (const re of PATRONES_SECRETO)
    if (re.test(pregunta) || re.test(respuesta)) return "posible secreto: cuarentena";
  return null;
}

const limpiarPar = (p, fuenteDefecto) => ({
  pregunta: p.pregunta.trim(),
  respuesta: p.respuesta.trim(),
  peso: Number.isFinite(Number(p.peso)) ? Math.max(-10, Math.min(10, Number(p.peso))) : 0,
  fuente: String(p.fuente || fuenteDefecto || "fusion").slice(0, 80),
});

export function fusionVerificada(base, entrantes, { fuente = "fusion" } = {}) {
  const porClave = new Map();
  const salida = [];
  for (const p of base || []) {
    if (validarPar(p)) continue;
    const limpio = limpiarPar(p, p.fuente);
    const k = clavePar(limpio);
    if (!porClave.has(k)) { porClave.set(k, limpio); salida.push(limpio); }
  }
  let agregados = 0, duplicados = 0;
  const conflictos = [], rechazados = [];
  (entrantes || []).forEach((p, indice) => {
    const motivo = validarPar(p);
    if (motivo) { rechazados.push({ indice, motivo }); return; }
    const limpio = limpiarPar(p, fuente);
    const k = clavePar(limpio);
    const existente = porClave.get(k);
    if (existente) {
      if (normalizar(existente.respuesta).trim() === normalizar(limpio.respuesta).trim()) duplicados++;
      else conflictos.push({ indice, pregunta: limpio.pregunta, motivo: "misma pregunta, respuesta distinta: se conserva la existente" });
      return;
    }
    porClave.set(k, limpio); salida.push(limpio); agregados++;
  });
  return { pares: salida, agregados, duplicados, conflictos, rechazados };
}

// Alimentación con archivos: JSON, JSONL o TSV (pregunta<TAB>respuesta).
export function parsearPares(texto) {
  const t = String(texto ?? "").trim();
  if (!t) return [];
  if (t.startsWith("[") || t.startsWith("{")) {
    try {
      const datos = JSON.parse(t);
      const lista = Array.isArray(datos) ? datos : datos.pares;
      if (Array.isArray(lista)) return lista;
    } catch { /* puede ser JSONL: sigue abajo */ }
  }
  const lineas = t.split(/\r?\n/).filter((l) => l.trim());
  if (lineas.every((l) => l.trim().startsWith("{")))
    return lineas.map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
  return lineas.filter((l) => l.includes("\t")).map((l) => {
    const [pregunta, ...resto] = l.split("\t");
    return { pregunta, respuesta: resto.join("\t") };
  });
}

// Linaje de convergencia: manifiesto determinista verificable entre instancias.
const canonico = (pares) =>
  JSON.stringify([...pares].map((p) => limpiarPar(p, p.fuente))
    .sort((a, b) => clavePar(a).localeCompare(clavePar(b))));

export async function manifiestoLinaje(pares, origen = "semilla") {
  const bytes = new TextEncoder().encode(canonico(pares || []));
  const digest = await globalThis.crypto.subtle.digest("SHA-256", bytes);
  const sha256 = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
  return { formato: "franbot-semilla/linaje/1", origen, total: (pares || []).length, sha256 };
}

export async function verificarLinaje(pares, manifiesto) {
  if (!manifiesto?.sha256) return false;
  const actual = await manifiestoLinaje(pares, manifiesto.origen);
  return actual.sha256 === manifiesto.sha256 && actual.total === manifiesto.total;
}
