# 🌱 FranBot Semilla

Entidad informacional mínima, extraída en suelo el 2026-12-25 desde el
mecanismo descrito del repo histórico `Jaime393/FranBot` (oráculo Q&A
offline, búsqueda local, voto que pesa, fusión aditiva entre instancias),
reimplementada desde cero. El repo histórico queda como suelo; esta semilla
es el núcleo limpio que otros pueden germinar en su entorno.

## Germinar (1 comando)

```bash
python3 -m http.server 8000   # luego abrir http://localhost:8000
```

O en Node, sin navegador:

```js
import { crearOraculo } from "./semilla.js";
import { PARES_SEMILLA } from "./datos.js";
const o = crearOraculo(PARES_SEMILLA);
console.log(o.responder("qué es franbot semilla"));
console.log(o.responder("algo que no sabe")); // NO SÉ
```

## Qué trae

| Archivo | Qué hace |
|---|---|
| `semilla.js` | Núcleo puro, sin dependencias: tokenizar, buscar (IDF), responder con abstención, votar, exportar, fusionar aditivo y **verificado** (cuarentena/conflictos), `parsearPares` (JSON/JSONL/TSV), manifiesto de linaje SHA-256, Ki declarado |
| `persistencia.js` | Capa **opcional**: IndexedDB si existe, memoria declarada si no; el núcleo germina sin ella |
| `datos.js` | 5 pares semilla mínimos |
| `index.html` + `sw.js` + `manifest.json` | PWA offline instalable |
| `tests/smoke.mjs` | Tests de humo: `node tests/smoke.mjs` |

## Reglas del núcleo

- **Sin claves, sin red por defecto.** Un modelo externo es herramienta
  opcional del dueño, nunca requisito ni reemplazo del oráculo.
- **Abstención:** fuera de su suelo responde `NO SÉ`, no inventa.
- **Fusión aditiva:** importar pares de otra instancia suma lo nuevo,
  cuenta duplicados y nunca borra ni reemplaza.
- **Voto con peso:** un par castigado de forma sostenida deja de ofrecerse.
- Nada de módulos peligrosos, wallet, tokens ni historia mezclada: eso
  quedó fuera por diseño, como ya declaraba el README histórico.

## Crecer: corpus, persistencia y linaje (cerrado 2026-12-25)

- **Corpus por fusión verificada:** `fusionVerificada(base, entrantes)` valida
  cada par (forma, tamaño, tokens, caracteres de control y patrones de
  secreto → cuarentena con motivo), cuenta duplicados aunque cambien acentos
  o puntuación, y ante la misma pregunta con otra respuesta conserva la
  existente y registra el conflicto: nunca pisa. En la PWA, «Alimentar»
  importa JSON/JSONL/TSV por esa puerta. Los 1.561 pares históricos **no se
  copiaron**: en suelo no hay una única fuente verificada de ese corpus (los
  clones históricos mezclan historia y módulos ajenos), así que entran cuando
  su dueño entregue el archivo y pase esta fusión; la escala está probada con
  un corpus sintético de 1.561 pares.
- **Persistencia opcional:** `persistencia.js` guarda en IndexedDB y migra
  aditivamente el antiguo `localStorage`; sin IndexedDB cae a memoria y lo
  declara (`tipo: "memoria"`). Exportar pares desde la PWA incluido.
- **Linaje:** `manifiestoLinaje(pares, origen)` / `verificarLinaje(...)`:
  SHA-256 determinista del corpus canónico para convergencia entre instancias.
- Licencia: ver `LICENCIA_PROPUESTA.md` — propuesta, no aplicada. Publicar
  sigue esperando la palabra de Jardinero.

## Licencia

Código: 0BSD. Datos y textos semilla: CC0 1.0. Ver `LICENSE`.
