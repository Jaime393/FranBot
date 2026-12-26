import assert from "node:assert/strict";
import { crearOraculo, fusionar, ki } from "../semilla.js";
import { PARES_SEMILLA } from "../datos.js";

let n = 0;
const ok = (nombre, fn) => { fn(); n++; console.log(`ok ${n} - ${nombre}`); };

ok("responde con procedencia lo que sabe", () => {
  const o = crearOraculo(PARES_SEMILLA);
  const r = o.responder("qué hace cuando no sabe");
  assert.equal(r.debil, false);
  assert.match(r.texto, /NO SÉ/);
  assert.equal(r.fuente, "semilla");
});

ok("se abstiene fuera de su suelo", () => {
  const o = crearOraculo(PARES_SEMILLA);
  const r = o.responder("receta de ceviche con camote glaseado");
  assert.equal(r.texto, "NO SÉ");
  assert.equal(r.debil, true);
});

ok("voto negativo sostenido suprime el par", () => {
  const o = crearOraculo(PARES_SEMILLA);
  for (let i = 0; i < 4; i++) o.votar("Qué es FranBot semilla", -1);
  assert.ok(!o.buscar("qué es franbot semilla").some((p) => p.pregunta === "Qué es FranBot semilla"));
});

ok("fusión aditiva: suma, cuenta duplicados, no pisa", () => {
  const { pares, agregados, duplicados } = fusionar(PARES_SEMILLA, [
    PARES_SEMILLA[0],
    { pregunta: "Pregunta nueva de otra instancia", respuesta: "Respuesta nueva.", fuente: "otra" },
    { pregunta: "", respuesta: "sin pregunta" },
  ]);
  assert.equal(agregados, 1);
  assert.equal(duplicados, 1);
  assert.equal(pares.length, PARES_SEMILLA.length + 1);
  assert.equal(pares[0].respuesta, PARES_SEMILLA[0].respuesta);
});

ok("exportar y reimportar conserva los pares", () => {
  const o = crearOraculo(PARES_SEMILLA);
  const copia = crearOraculo(o.exportar().pares);
  assert.equal(copia.pares.length, o.pares.length);
  assert.equal(copia.responder("necesita internet o claves").debil, false);
});

ok("ki declarado entre 0 y 1", () => {
  assert.equal(ki([{ debil: false }, { debil: true }]), 0.5);
  assert.equal(ki([]), 0);
});


// --- Huecos cerrados 2026-12-25 (segunda pasada) ---
import { fusionVerificada, parsearPares, validarPar, manifiestoLinaje, verificarLinaje } from "../semilla.js";
import { crearPersistenciaIDB, crearMemoria } from "../persistencia.js";
const okAsync = async (nombre, fn) => { await fn(); n++; console.log(`ok ${n} - ${nombre}`); };

ok("fusión verificada: cuarentena, conflicto sin pisar, duplicado con acentos", () => {
  const r = fusionVerificada(PARES_SEMILLA, [
    { pregunta: "¿Qué es FranBot semilla?", respuesta: PARES_SEMILLA[0].respuesta },
    { pregunta: "Qué es FranBot semilla", respuesta: "Otra respuesta distinta." },
    { pregunta: "Cuál es la clave del servicio", respuesta: "api_" + "key: " + "x".repeat(16) },
    { pregunta: "Pregunta válida nueva sobre micelio", respuesta: "Respuesta válida." },
    { pregunta: "x".repeat(501), respuesta: "larga" },
    null,
  ], { fuente: "corpus-prueba" });
  assert.equal(r.agregados, 1);
  assert.equal(r.duplicados, 1);
  assert.equal(r.conflictos.length, 1);
  assert.equal(r.rechazados.length, 3);
  assert.match(r.rechazados[0].motivo, /secreto/);
  assert.equal(r.pares.find((p) => p.pregunta === PARES_SEMILLA[0].pregunta).respuesta, PARES_SEMILLA[0].respuesta);
  assert.equal(r.pares.at(-1).fuente, "corpus-prueba");
});

ok("parsearPares: JSON, JSONL y TSV; basura no rompe", () => {
  assert.equal(parsearPares('{"pares":[{"pregunta":"a b c","respuesta":"d"}]}').length, 1);
  assert.equal(parsearPares('{"pregunta":"a b c","respuesta":"d"}\n{"pregunta":"e f g","respuesta":"h"}').length, 2);
  assert.deepEqual(parsearPares("pregunta uno\trespuesta\tcon tab"), [{ pregunta: "pregunta uno", respuesta: "respuesta\tcon tab" }]);
  assert.deepEqual(parsearPares(""), []);
  assert.deepEqual(parsearPares("sin formato"), []);
});

ok("validarPar rechaza vacío, control y secreto; acepta par limpio", () => {
  assert.ok(validarPar({ pregunta: "", respuesta: "x" }));
  assert.ok(validarPar({ pregunta: "hola mundo", respuesta: "a\u0001b" }));
  assert.equal(validarPar(PARES_SEMILLA[0]), null);
});

await okAsync("linaje: manifiesto determinista y verificable, detecta cambio", async () => {
  const m1 = await manifiestoLinaje(PARES_SEMILLA, "prueba");
  const m2 = await manifiestoLinaje([...PARES_SEMILLA].reverse(), "prueba");
  assert.equal(m1.sha256, m2.sha256);
  assert.equal(m1.total, PARES_SEMILLA.length);
  assert.equal(await verificarLinaje(PARES_SEMILLA, m1), true);
  assert.equal(await verificarLinaje(PARES_SEMILLA.slice(1), m1), false);
});

await okAsync("persistencia sin IndexedDB cae a memoria declarada", async () => {
  const p = crearPersistenciaIDB({ indexedDB: null });
  assert.equal(p.tipo, "memoria"); assert.equal(p.disponible, false);
  await p.guardar(PARES_SEMILLA);
  assert.equal((await p.cargar()).length, PARES_SEMILLA.length);
  await p.borrar(); assert.deepEqual(await p.cargar(), []);
  assert.equal(crearMemoria().tipo, "memoria");
});

await okAsync("persistencia IndexedDB (fake): guardar/cargar/borrar", async () => {
  const datos = new Map();
  const peticion = (resultado) => { const r = { result: resultado };
    queueMicrotask(() => r.onsuccess && r.onsuccess()); return r; };
  const tienda = {
    get: (k) => peticion(datos.get(k)),
    put: (fila) => { datos.set(fila.clave, fila); return peticion(fila.clave); },
    delete: (k) => { datos.delete(k); return peticion(undefined); },
  };
  const db = { objectStoreNames: { contains: () => true },
               transaction: () => ({ objectStore: () => tienda }) };
  const fakeIDB = { open: () => { const r = { result: db };
    queueMicrotask(() => r.onsuccess && r.onsuccess()); return r; } };
  const p = crearPersistenciaIDB({ indexedDB: fakeIDB });
  assert.equal(p.tipo, "indexeddb"); assert.equal(p.disponible, true);
  assert.deepEqual(await p.cargar(), []);
  await p.guardar(PARES_SEMILLA);
  assert.equal((await p.cargar()).length, PARES_SEMILLA.length);
  await p.borrar(); assert.deepEqual(await p.cargar(), []);
});

ok("corpus grande sintético: fusión verificada escala y responde", () => {
  const corpus = Array.from({ length: 1561 }, (_, i) => ({
    pregunta: `Tema número ${i} del corpus sintético`, respuesta: `Respuesta ${i}.`, fuente: "sintetico" }));
  const r = fusionVerificada(PARES_SEMILLA, corpus);
  assert.equal(r.agregados, 1561); assert.equal(r.rechazados.length, 0);
  const o = crearOraculo(r.pares);
  assert.equal(o.pares.length, 1566);
  assert.equal(o.responder("tema número 777 corpus sintético").debil, false);
});

console.log(`\n${n}/${n} tests OK (humo + huecos)`);
