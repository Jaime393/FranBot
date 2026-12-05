# TRABAJO REAL PVE-01 v2 — Cerrar el desacuerdo A↔B con evidencia (datos reales)

- **Fecha:** 2026-12-05
- **Versión:** v2.0 (2026-12-05). Corrige el informe v1 (`trabajo_real_pve01_2026-12-04.md`), que queda ENTERRADO como historia y NO se edita (decisión de Jardinero 2026-12-05 ~00:55, directa).
- **Encargo:** Trabajo 3 del coordinador v2.0. Misma tarea que la v1 (orden directa de Jardinero 2026-12-04 ~18:44 — explicar con evidencia primero; el libro v13.4 espera), rehecha sobre datos reales.
- **Estado:** INFORME ÚNICAMENTE. Nada se deposita, nada se sube, nada se toca en `libro_v134/`, ni en el protocolo v1.0, ni en el manifiesto de variables (CONGELADO), ni en su addendum en curso. Jardinero verifica este informe antes de cualquier paso siguiente.

## Veredicto en una frase

**El trabajo real se hizo de nuevo, rincón por rincón, sobre datos reales — y el desacuerdo NO se cierra: con `c` derivada por medición independiente (vía §4.4(2), mapeo D2) los tres sistemas duales dan Δ = 65,5 % / 96,7 % / 95,1 % (sin cambio), GRACE queda fuera de banda en D2, D1 y 2√2 (0,0182 / 0,2818 / 0,2025), y ninguna variante ensayada (otro mapeo, otras escalas, Ξ teórico) baja de 20 % en ningún sistema; el Ξ teórico implementado colapsa hacia cero y depende del orden p del AR en un factor 10–200, de modo que tampoco existe un Ξ teórico usable. Y un hallazgo nuevo de la v2.0: con el dato oficial, el Ξ de GRACE ya no supera el test nulo (p = 0,0641). El libro espera con razón.**

---

## 0. Qué cambió respecto a la v1 y por qué (la v1 queda como historia, no se edita)

La v1 midió como «GRACE TN-14 V3» un export de Google Sheets (`grace_tn14_v3.json`, 281 filas, sha256 `c05fd00f…`) que no era el archivo oficial: su propia columna `lod_source` dice `synthetic_correlated_r_target_-0.6`, sus sigmas son constantes (1,6/2,5) mientras los oficiales son variables (0,13–0,25), y 0/281 de sus valores coincide con la solución oficial de ese mes. El Ξ = 0,7100, el T_esc = 243,52 d, el c = 0,3696 y el K_i(A) = 0,1585 de la v1 eran el valor correcto de esa serie sintética, no del TN-14. El estimador no tenía error; el archivo no era el producto oficial. La v2 reconstruye la fila GRACE entera desde el archivo oficial (`TN14_C30_C20_GSFC_SLR.txt`, sha256 `cbab4cad…`, 242 meses) con el mismo pipeline, y verifica las otras tres series con el mismo rigor (Trabajo 2: CO₂, SILSO y Óbidos son REALES y sus números se reproducen exactos — entran tal cual).

Las 8 correcciones del informe de corrección (`~/workspace/libro_investigacion/correccion_fila_grace_oficial_2026-12-05.md`), aplicadas aquí:

1. §1.2: «GRACE e-folding 243,5 d (sin periodo)» → GRACE periodo dominante anual 368,3 d; e-folding 91,3 d.
2. §2, tabla de aplicación de la regla: «GRACE sin periodo → e-folding 243,52 d» → «GRACE periodo dominante 368,3 d → T_esc 368,32 d».
3. §3.1, tabla: fila GRACE-TN14 completa → 368,32 d (periodo) | 0,2444 | 0,0182 | NO.
4. §3.1, texto: «la ruta A da K_i muy por debajo de la banda en los 4 sistemas» sigue siendo verdad (GRACE ahora 0,0182, aún más abajo); el número de apoyo pasa de 0,1585 a 0,0182.
5. §3.2, nota D1: «D1 pone 3/4 sistemas en banda» → D1 pone 2/4 (GRACE 0,2818 fuera). Tabla de variantes: D1 GRACE 0,5921 → 0,2818. Controles τ_int: GRACE 190,70 d → 53,84 d (K_i 0,1226).
6. §3.3, Ξ teórico GRACE: A_X 0,776 → 0,4158 nats; «GRACE 0,329 (p=1) → 0,041 (p=8)» → «0,3620 → 0,0457»; «Ξ_cand_exp / Ξ_proxy = GRACE 0,46» → 3,01; K_i exploratorio con Fisher esperada 0,0748 → 0,0545.
7. §1.5: la referencia de verificación de GRACE pasa del JSON al oficial.
8. §4, propuesta (d): «la ruta A con c derivada da K_i fuera de banda en los 4 sistemas» sigue verdad; el valor GRACE pasa de 0,1585 a 0,0182. Las propuestas (a)–(e) quedan adoptadas en el protocolo v2.0 (§4.6, §5.1, §5.5).

Control previo (2026-12-05, `/tmp/pve01_v2_compute.py`, funciones de `verificar_diagnosticos.py` / `ejecutar_parte2.py`): el mismo pipeline sobre los datos VIEJOS (JSON GRACE + 3 series) reproduce el trabajo real EXACTO — diffs Ξ ≤ 1,3e-11, K_i(A) D2 diff 0,0, DFT top-5 idénticos en los 4 sistemas, recesión de Óbidos 171,529 d exacta. El pipeline está validado; los números que siguen salen del mismo código. Lo que cambia es el dato, no el método.

---

## 1. Auditoría de puntos ciegos — respuesta directa a su duda

Cuatro auditores en paralelo, un rincón cada uno, con la orden de registrar explícitamente qué se buscó, dónde, y qué NO se buscó. El coordinador releyó los cuatro informes enteros y verificó sus números principales desde los datos crudos (ver §1.5). Nada de esta sección cambia en la v2.0 salvo lo anotado en §1.2 (recomendación GRACE) y §1.5 (verificación GRACE sobre el oficial): las auditorías A, C y D no dependen del dato GRACE, y la auditoría B se corrige solo en su fila GRACE.

### 1.1 Auditoría A — ¿Existe una definición documental de `c`?

**Veredicto: NO.** (`auditoria_A_vault_c.md`, 195 líneas.)

Rincones barridos: `pve01_vault.md` releído entero (47 líneas; τ·Ξ·c 3 veces, `c` sin definir en ninguna); `claims.jsonl` (1.338 claims: 18 IDs leídos íntegros + barrido por palabra clave, 71 hits revisados uno por uno + 74 claims G09); `pve_01.py`, `c_definicion.md`, `c20_definicion.md`, `g09_estado_final.md`, `pve01_nombres.md` + 4 extras; los 13 archivos de `libro_investigacion/` (incluido `drive_pve01_fulltext.json`, que pese al nombre **solo contiene metadatos, no fulltext**); zip v12.0 (347 archivos: 0 PVE-01, 0 tanh, 0 τ·Ξ·c; «acoplamiento» = ξ = 8,57, otro parámetro; el paper usa τ·Ξ **sin `c`**, L313); 6 búsquedas web (0 resultados MIU; solo homónimos Proxmox/videojuego); 9 rincones adicionales (tex v12/v13/v16/v151/v40, `NUCLEO.md` §III — usa `c` sin definirla jamás —, `miu-engine.js` M9 «τ·Ξ·c ≈ constante por dominio» sin valor, tablas c\* r8/r9 con 0/13 en rango y «Ningún c se fija», adenda c = 2√2 leída como estipulación).

Hallazgos nuevos respecto a la búsqueda anterior (sin cambiar el veredicto): el fallback O-1 c = 2,5 con circularidad explícita (C-1171); la variante τ·Ξ sin `c` del paper v12/v12.1; la M9 de `miu-engine.js`; y la resolución de una ambigüedad — el «PVE-01.md - Ki 48-48 nodos» del listado Drive **no es un 4º documento**: es el router (ID `1zpg0liE…`, manifiesto L15), cuya `c` (carga ∈ [0,1]) ya estaba registrada y descartada.

**QUÉ NO SE BUSCÓ (A):** contenido en vivo del Doc router y de los otros 97 archivos Drive (cubiertos por ciclos 35–37); `libro_v134/` (prohibido); GitHub en vivo (cubierto por rastros del 2 dic); papers (cubiertos por ciclo 37); grep recursivo completo de `~/workspace/memoria` y `~/workspace/academico` (dos intentos agotaron el tiempo; sustituido por búsquedas acotadas).

**Cierre del coordinador de ese residuo:** hice yo mismo el grep recursivo acotado a `*.md` sobre `memoria/` y `academico/` (completó en 19 s; los timeouts de A venían de escanear binarios/JSON). Las menciones de τ·Ξ·c fuera de `libro_investigacion/` son copias de MEMORY.md y borradores de rondas (sesiones) que repiten la fórmula o la disonancia D15 (τ·Ξ·c ≡ 1 por M5, que *refuta* la condición τ·Ξ·c > 1,618); y el grep de definiciones numéricas (`c = 2,…`) en todo el árbol solo devuelve los valores del barrido del ciclo 35 (c = 2,0/2,5/4,0, explícitamente «elegidos»/«por convención», circularidad declarada), ya registrados en el protocolo §4.3 y en C-158–C-163 / C-1171 O-1. **Ninguna definición documental de `c` existe en el corpus.** (SÉ, verificado por mí.)

### 1.2 Auditoría B — Medición independiente de una escala (§4.4 vía 2)

**Veredicto: catálogo completo, 72 opciones examinadas, 55 viables.** (`auditoria_B_medicion_independiente.md`.)

Por sistema: GRACE 13 viables de 19; CO₂ 15 de 18; SILSO 13 de 17; CAMELS 14 de 18. Diagnósticos medidos desde los datos en disco: τ_int, e-folding y DFT de las 4 series; dos variantes de mapeo (D1: c = T/90; D2: c = 90/T), con D2 señalada como la coherente con la lectura diagnóstica del protocolo §4.3 (1/c como escala en ventanas). Recomendaciones: **GRACE periodo dominante anual 368,3 d (DFT sobre el oficial; e-folding 91,3 d como control)**; CO₂ ciclo estacional 365,25 d; SILSO ciclo de Schwabe 4.059,5 d medido por DFT; CAMELS ciclo anual 364,0 d medido por DFT (con la constante de recesión como segunda vía). Ningún valor final de c calculado en la auditoría, por encargo.

**Corrección v2.0 de la recomendación GRACE de B:** B recomendaba «GRACE e-folding 243,5 d (sin periodo)» porque medía el JSON. Sobre el oficial, la serie SÍ tiene periodo dominante (DFT 368,3 d, potencia 1,0; 2.º rasgo 1.841,6 d a 0,327) y el e-folding es 91,32 d (lag 3). El resto de las recomendaciones de B no cambia.

**QUÉ NO SE BUSCÓ (B):** definición documental (vía 1) y calibración externa (vía 3) — otros frentes; búsqueda bibliográfica exhaustiva (5 consultas web, sin leer papers completos, sin español, sin ADS/WoS); valores ENSO 2–7 años sin fuente; tiempo de mezcla interhemisférica del CO₂; tiempos de tránsito/concentración del Amazonas; recesión de Óbidos en literatura revisada por pares (solo preprint ESS, 27,4 d); datos diarios de manchas; segundas variables para acoplamientos (ninguna descargada); C21/S21; subseries/estacionariedad; wavelet/DFA/información mutua/AR(1) definidos pero no ejecutados; escalas espaciales y D_f; escala de Fisher/Trκ_F (sin procedimiento: NO_SÉ).

**Correcciones del coordinador (verificadas desde los datos crudos, `verificacion_coordinador_parte1.md`):**

1. CO₂ τ_int (hasta 2×e-folding): B dice 1.629,3 d; el valor correcto es **1.817,3 d**. El script de B limitaba la autocorrelación a 98 lags y la suma Σρ[1:130] se truncaba en el lag 98.
2. CO₂ «sin cruce de cero»: solo dentro de los 98 lags de B. Con 400 lags la ACF cruza cero en el lag 138 y τ_int = 1.858,6 d. Sigue sin ser una escala limpia (domina tendencia + estacionalidad), pero «no existe» era un artefacto del escaneo.
3. DFT picos 2.º–5.º: difieren por la convención de selección de picos (B toma los 5 bins de mayor potencia sin suprimir adyacentes; yo suprimo bins a ≤2 del pico registrado). Los picos dominantes — los que usan las recomendaciones— coinciden en los 4 sistemas.

Ninguna corrección cambia las recomendaciones de B (salvo la fila GRACE, corregida arriba por el cambio de dato).

### 1.3 Auditoría C — Calibración externa (§4.4 vía 3)

**Veredicto: en lectura estricta, 0 diseños viables; en lectura débil, 1 diseño (test de estabilidad, no validación).** (`auditoria_C_calibracion_externa.md`, 33 candidatos en 8 familias.)

Hallazgo central (SÉ): **ningún candidato tiene un objetivo K_i independiente.** K_i es un constructo interno del MIU; ninguna fuente externa lo mide. Los únicos objetivos disponibles son K_i(B) (la propia ley reescrita, protocolo §6.2), la banda (prohibida) y el rango P (prohibido). La circularidad no está en el conjunto elegido sino en el objetivo: cambiar de conjunto no la resuelve. Por eso §4.4(3) es inejecutable como validación de la ley.

Catálogo: 11 viables como referencia (NAO, SOI, GPCC, nivel del mar, hielo NSIDC, ríos CAMELS-BR/US, GRDC, mareógrafos, paleoclima, Caravan), 21 no viables (solapamiento o mismo fenómeno: GISTEMP/GDELT/FIRMS ya están en validación; HadCRUT, otras estaciones CO₂, F10.7 y Wolf son el mismo sistema con otro archivo; los 4 nodos no tienen serie temporal), 1 circular (series sintéticas: ajustar c al generador no es calibración externa).

Evidencia previa (SÉ, recomputada por C y verificada por mí): los tres sistemas duales implican c incompatibles — CO₂ 0,80, SILSO 0,76, Óbidos 5,36 (factor ~7) — y con c = 2,5 Óbidos da Δ = 51,0 %. Caveat: los D_f de CO₂ (1,4) y SILSO (1,44) proceden de CSV de una fila sin método documentado (SIN_MÉTODO por §6.2/§6.3); el D_f de Óbidos (1,0539, variograma) es el único con método, y es el que más se aleja. Agravante: los D_f de FIRMS son mutuamente incoherentes (1,49 / 1,969 / 2,0) para el mismo sistema.

Diseño propuesto (lectura débil): calibración con 24 sistemas disjuntos (12 ríos CAMELS-BR fuera del Amazonas + 6 CAMELS-US + 6 índices clima/océano), c global = mediana de los c_i, criterio de fallo pre-registrado (IQR de los c_i mayor que un factor 2 → fracasa). Su veredicto posible es «el mapeo Ξ↔D_f es estable / no es estable», nunca «la ley queda validada».

**QUÉ NO SE BUSCÓ (C):** ningún dataset nuevo descargado; Ξ/D_f de ningún candidato medidos; D_f publicada sistema por sistema para cada río/índice; cruce GRDC↔Óbidos; serie anual pública para arrecifes fuera de GBR; familias enteras no examinadas (reanálisis ERA5, series económicas/financieras, salud, tráfico, biodiversidad no-GBIF, laboratorio); búsqueda bibliográfica exhaustiva de «K_i» fuera del MIU.

**Chequeo adicional del coordinador:** búsqueda web propia («fractal coherence index K_i golden ratio 0.618 validation measure»): aparecen trabajos sobre la razón áurea en información (Padilla et al. arXiv:2602.15266; «Dynamic Balance», MDPI Entropy 2025) y el programa FRC («Fractal Resonance Coherence», Zenodo 24575216). **Ninguno mide el K_i del MIU ni ofrece un objetivo K_i independiente.** El supuesto central de C sobrevive a este chequeo. Queda como INFIERO (no búsqueda exhaustiva), igual que lo dejó C. (`verificacion_coordinador_parte1b.md`.)

**Decisión del coordinador sobre el diseño débil: NO EJECUTADO.** Motivos: (a) no define c — su objetivo presupone el coeficiente 0,2472; (b) la evidencia previa (3 sistemas duales) ya predice dificultades para su criterio de fallo; (c) coste desproporcionado (CAMELS-US 3,4 GB + CAMELS-BR 153 MB + D_f de 24 sistemas) para confirmar un fracaso ya previsto. El diseño queda propuesto en §5; Jardinero puede ordenar su ejecución si la quiere de todos modos.

### 1.4 Auditoría D — Procedimientos para I_causal y Trκ_F

**Veredicto: 7 de 15 procedimientos implementables por ingrediente, pero NINGUNO produce el Ξ del Vault adimensional por construcción.** (`auditoria_D_xi_teorico.md`, 332 líneas, 15 procedimientos P1–P15, citas verificadas por búsqueda web.)

Hallazgo central (SÉ, por definición de CMI): la entropía de transferencia de una serie consigo misma es **idénticamente cero**; lo que la literatura define para pasado→futuro de una serie es el **Active Information Storage** (AIS, Lizier et al. 2012). Implementables desde una serie univariante: AIS (P2), información predictiva truncada (P3), CMI/MIT propia (P4), Granger propia (P6), AIS gaussiano vía AR(p) (P13) para I_causal; Fisher AR(p) (P7-i) y Fisher de densidad (P7-ii) para Trκ_F. No implementables: TE bivariante, Liang–Kleeman (auto-flujo ≡ 0 por definición), Ay–Polani (exige intervenciones), IIT Φ (con una sola serie Φ ≡ 0), CCM, entropía de causación, información dirigida.

Recomendación de D: **I_causal = AIS gaussiano vía AR(p)**, A_X = ½·ln(σ²/σ²_resid) nats; **Trκ_F = traza de la Fisher de los coeficientes AR(p)**, Tr = p·γ₀/σ² (esperada) o (1/σ²)·Σx² (observada); **Ξ_candidato = A_X / (½·Tr)**. Exige tres estipulaciones nuevas: base del logaritmo, orden p del AR, y qué parámetros entran en la traza.

Problema dimensional (SÉ): con P7-i el cociente sale en nats/bits (depende de la base, factor ln 2, y de p); con P7-ii sale en bits·[x]² (incomparable entre sistemas: C20 ~10⁻⁴, CO₂ ppm, SILSO conteo, Amazonas m³/s). Y estructuralmente (INFIERO, geometría diferencial estándar): **la traza de Fisher no es invariante ante reparametrización** — el Vault escribe ½Trκ_F sin fijar familia, coordenadas ni parametrización, de modo que ½Trκ_F no está definido matemáticamente en el Vault con independencia de los datos.

**QUÉ NO SE BUSCÓ (D):** bases de pago (WoS, Scopus); lectura completa de los papers (fórmulas verificadas contra abstracts/extractos, no contra el PDF completo — en particular la normalización de Liang 2015 no se re-derivó); literatura no inglesa; quantum Fisher information; los 4 datasets (estacionariedad, huecos); repositorios GitHub/Zenodo del MIU más allá de lo citado; familias vecinas no verificadas (effective information / causal emergence, ΦID, PCMCI, DTF, entropía de permutación, etc.); disponibilidad en esta VM de JIDT/IDTxl/Tigramite/PyPhi; Fisher para modelos de estado-espacio o procesos puntuales; el GRIMORIO completo (solo grep de I_causal/κ).

**Chequeos adicionales del coordinador (SÉ, grep propio):**

- En el árbol MIU extraído (`miu-verificacion-2026-11-06/extracted/`): 0 ocurrencias de `I_causal`/`Trκ` en `.md`. En `voces_58.py`: 0.
- En `GRIMORIO_NUEVA_VERSION_2026-11-09.md`: Ξ aparece como **|∇ ln ρ|** (el gradiente, L239) — un **tercer Ξ distinto** en el corpus (además del Ξ = I_causal/½Trκ_F de PVE-01 y del Ξ operacional = autocorrelación lag-3): el símbolo Ξ está sobrecargado en el corpus, consistente con C-909 (tres escalas operacionales mutuamente inconsistentes). Φ_MIU (L241) repite la fórmula con I_causal y ½Tr(κF) sin procedimiento. Ningún documento MIU/Vault define I_causal ni Trκ_F operacionalmente. Confirmado lo de D §0. La desambiguación queda adoptada en el protocolo v2.0 §5.1.

### 1.5 Verificación del coordinador (resumen, v2.0)

- Los 4 archivos de datos existen en disco y su procedencia queda verificada (protocolo v2.0 §1.5): GRACE oficial `TN14_C30_C20_GSFC_SLR.txt` (30.988 B, sha256 `cbab4cad…`); SILSO 26.800 B (sha256 `a0cc1054…`); CAMELS 553.259 B (sha256 `a8a400b0…`); CO₂ 801 filas en `pve01_scratch/` (sha256 `e6299a26…`). El JSON GRACE de la v1 (173.456 B, sha256 `c05fd00f…`) queda enterrado como historia. numpy 1.26.4, scipy 1.11.4, Python 3.12.3.
- **Control v2.0 (2026-12-05):** el mismo pipeline sobre los datos VIEJOS reproduce el trabajo real EXACTO (Ξ diffs ≤ 1,3e-11; K_i(A) D2 diff 0,0; DFT top-5 idénticos en los 4 sistemas; τ_int y e-folding exactos; recesión de Óbidos 171,529 d exacta). El pipeline está validado.
- **GRACE oficial recomputado desde el crudo (2026-12-05):** n=242, media −0,0004841695714856, stdev 1,3420e-10; Ξ lag-3 por índice 0,1181 (lag1 0,7513; lag2 0,3994); Ξ receta canónica por pares calendario 0,1216 (lag1 0,7836; lag2 0,4351); Ξ publicado art. 92: 0,1203; τ_int 53,84 d; e-folding lag 3 = 91,32 d; DFT top-5: 368,3 d (1,0) / 1.841,6 (0,327) / 7.366,5 (0,246, artefacto) / 263,1 (0,14) / 184,2 (0,083); T_esc 368,32 d por periodo dominante.
- **Las otras tres series (Trabajo 2, 2026-12-05):** CO₂, SILSO y Óbidos son REALES y todos sus números se reproducen exactos desde el crudo (ver `~/workspace/libro_investigacion/verificacion_tres_series_pve01_2026-12-05.md` y los tres informes por serie). Ninguna necesita reconstrucción.
- C: c implícitos (0,80 / 0,76 / 5,36), Δ Óbidos con c = 2,5 (51,0 %), conteos CAMELS-BR (897 seleccionados, 45 en Amazonas incl. Óbidos, 852 fuera, desglose por región idéntico), incoherencia FIRMS, D_f CO₂ estampado sin método — todo reproducido exacto (v1, sin cambio).
- A: residuo de grep recursivo cerrado por mí (§1.1). D: §0 confirmado por grep propio; resto del catálogo leído entero (fórmulas y referencias verificadas por búsqueda web por D; no re-verifiqué cada DOI, queda registrado).

---

## 2. Derivación de c vía §4.4 — criterio congelado antes de ejecutar

Criterio completo en `criterio_congelado_2026-12-04.md` (con adenda §7). Resumen:

- **Vía (1) documental: CERRADA** (auditoría A).
- **Vía (3) calibración externa: NO EJECUTABLE como definición de c** (auditoría C, lectura estricta; diseño débil propuesto pero no ejecutado, §1.3).
- **Vía (2) medición independiente: EJECUTADA** (auditoría B).

**Mapeo primario — D2 (inverso): c = 90 d / T_esc.** Fundamento: el propio protocolo §4.3 lee 1/c como la escala de tiempo en ventanas («c ≥ 11,82 implica una escala de tiempo 1/c ≤ 0,0847 ventanas ≈ 7,6 días», con Ξ = 0,1203). Si 1/c ES la escala en ventanas, c = 90 d / T_esc. D2 es la lectura coherente con el texto del protocolo. **Mapeo control — D1 (directo): c = T_esc / 90 d**, calculado y mostrado, NO usado (D1 contradice la lectura de §4.3).

**Regla de clase de escala (uniforme, antes de ejecutar):** periodo dominante no trivial del DFT (excluidos picos artefacto de tendencia con periodo ≥ L/2; rasgos agrupados a ±15 % en periodo; segundo rasgo distinto < 50 % del máximo) medido desde los datos; si no hay periodo dominante, tiempo de e-folding. Aplicación con los números ya verificados: GRACE periodo dominante 368,3 d → T_esc 368,32 d; CO₂ 363,9 d; SILSO 4.059,5 d; CAMELS 364,0 d. **Limitación registrada:** la regla mezcla clases en principio (periodo vs decorrelación, si el fallback e-folding llegara a usarse); en su aplicación a los 4 sistemas actuales los cuatro usan ritmo, de modo que la mezcla ya no se da en la aplicación — pero la regla conserva el fallback y la limitación sigue declarada. Adoptada en el protocolo v2.0 §4.6.

**Ξ teórico — estipulaciones (antes de ejecutar):** base nats; orden p por BIC (rango 1..10, luego ampliado a 1..40 por adenda — ver §4); traza solo sobre φ (σ² excluida: rompería la adimensionalidad); Fisher observada como primaria en el criterio inicial, **corregida por adenda a la esperada (por observación)** porque la observada escala con n y no puede ser propiedad del sistema (principio a priori, independiente de los números; ambas lecturas calculadas y visibles). Adoptado con su inestabilidad declarada en el protocolo v2.0 §5.5.

---

## 3. Resultados — la comparación recomputada (§6.5)

Script de recomputo v2.0: `/tmp/pve01_v2_compute.py` (funciones de `verificar_diagnosticos.py` / `ejecutar_parte2.py` / `pve01_ejecutar.py`, mismo pipeline validado por el control §0). Resultados: `pve01_resultados_v2_2026-12-05.json` (entrada GRACE-TN14, campo `diagnostico_c_derivada_v2`). Los valores de CO₂, SILSO y Óbidos son los del trabajo real v1, reproducidos exactos por el control y por el Trabajo 2.

### 3.1 Vía primaria: c por medición independiente, mapeo D2

| Sistema | T_esc (d) | c (D2) | K_i(A) | En banda | K_i(B) | Δ | Acuerdo ≤20 % |
|---|---|---|---|---|---|---|---|
| GRACE-TN14 | 368,32 (periodo) | 0,2444 | 0,0182 | NO | — | — | — |
| CO2-MAUNALOA | 363,9 (DFT) | 0,2473 | 0,1194 | NO | 0,34608 | **65,5 %** | NO |
| SILSO | 4.059,5 (DFT) | 0,0222 | 0,0119 | NO | 0,355968 | **96,7 %** | NO |
| CAMELS-OBIDOS | 364,0 (DFT) | 0,2473 | 0,0128 | NO | 0,260524 | **95,1 %** | NO |

GRACE: Ξ = 0,1203 publicado (receta trabajo real por índice 0,1181; receta canónica por pares calendario 0,1216 reproducido); K_i(A) D2 = 0,0182, con rango 0,0178–0,0184 según la receta de Ξ. Formas 1/2 con c D2: 34,02 (absurdo, igual que en la v1.0: 3,8–51,9 era el rango sobre los 4 sistemas; ahora 5,1–51,9).

**El desacuerdo NO se cierra: se mantiene en los tres sistemas duales, sin cambio respecto a la v1.0** (CO₂ 65,5 %; SILSO 96,7 %; Óbidos 95,1 %), y ahora se sostiene sobre datos reales en los cuatro sistemas, no sobre un artefacto de la serie GRACE. Con la `c` derivada por medición independiente, la ruta A da K_i muy por debajo de la banda en los 4 sistemas, y por debajo de la ruta B en los 3 duales. GRACE, que en la v1.0 era el único sistema cuyo `c` estipulado 2√2 caía dentro de su rango diagnóstico de `c` ([2,28, 2,84]), queda fuera de banda también por esa vía (0,2025; 2√2 = 2,828 queda fuera de su nuevo rango [13,47, 16,74]).

### 3.2 Controles — ninguna variante cierra la grieta

| Variante | CO₂ Δ | SILSO Δ | Óbidos Δ | ¿Cierra alguno? |
|---|---|---|---|---|
| D2 primaria (arriba) | 65,5 % | 96,7 % | 95,1 % | NO |
| D1 (c = T/90) | 78,0 % | 73,6 % | 22,5 % | NO (Óbidos queda a 2,5 puntos del umbral) |
| c = 2√2 (estipulación) | 74,5 % | 71,1 % | 44,8 % | NO |
| τ_int (D2) | 93,0 % | 76,4 % | 70,0 % | NO |
| CO₂ turnover IPCC 1.461 d (D2) | 91,3 % | — | — | NO |
| CAMELS recesión literatura 27,4 d (D2) | — | — | 36,3 % | NO |
| CAMELS recesión medida 171,5 d (D2) | — | — | 89,6 % | NO |
| Formas 1/2 con c D2 | K_i 5,1–51,9 (absurdo, >1) | | | control, sin sentido físico |

Notas:

- **D1 pone 2/4 sistemas en banda** (CO₂ 0,6159; SILSO 0,6180 saturado) — GRACE sale: 0,2818; Óbidos 0,2018 fuera — pero Δ vs B sigue >20 % en los tres duales. La pertenencia a la banda NO es el criterio de §6.5; Δ lo es. El mapeo D1/D2 decide la banda, no el acuerdo: otra muestra de que la «escala → c» contiene una elección binaria que el protocolo no resuelve (D2 es la lectura del texto de §4.3; D1 la contradice). En la v1.0 D1 ponía 3/4 en banda; la corrección GRACE lo baja a 2/4.
- **Controles GRACE (D2):** τ_int 53,84 d → c 1,6715 → K_i 0,1226; e-folding 91,32 d → c 0,9855 → K_i 0,0729. Ambos fuera de banda: ni siquiera usando el e-folding en lugar del periodo entra GRACE en banda.
- **Recesión de Óbidos medida (A-f1):** 142 segmentos de descenso monótono ≥10 días, K mediana **171,5 d** (IQR 109,8–245,0 d), que **NO reproduce** los 27,4 d de la literatura (preprint ESS, modelo almacenamiento–descarga GRACE 2004–2009). Dos métodos miden objetos distintos (pendiente del limbo de bajada vs constante del modelo de embalse): la «escala característica» depende del método, otra faceta del mismo problema.
- Formas 1/2 con la c nueva dan K_i de 5,1 a 51,9: divergen para P pequeño, como ya sabía el protocolo. Control mostrado, sin uso.

### 3.3 Ξ teórico implementado — colapsa y depende de p

Script: mismo pipeline que la v1 (`ejecutar_parte2.py` + `ejecutar_parte2b_p_ampliado.py`, funciones `ar_fit` / `ais_fisher`), recomputado sobre el oficial para GRACE; CO₂, SILSO y CAMELS sin cambio (mismas series, mismos valores de la parte 2b). AIS gaussiano A_X = ½·ln(σ²/σ²_resid) [nats], Fisher AR(p).

- **El AIS es señal real en los 4 sistemas** (test de permutación 10.000/2.000, semilla 20261204, p-valor 0,0 en los 4; nulos ~0,002–0,006 nats). A_X: GRACE 0,4158 (p=1); CO₂ 2,728 (p=26); SILSO 1,034 (p=34); CAMELS 4,630 (p=40) nats. GRACE: test de permutación recomputado sobre el oficial, p-valor 0,0 (nulo media 0,0021, p95 0,0099).
- **Pero Ξ_candidato = A_X / (½·Tr) no es una cantidad estable:**
  - **Depende de p en un factor 10–200.** Con Fisher esperada (por observación): GRACE 0,3620 (p=1) → 0,0457 (p=8) → 0,0175 (p=20); CO₂ 0,170 (p=1) → 0,0069 (p=8) → 0,00090 (p_BIC=26); SILSO 0,291 (p=1) → 0,034 (p=8) → 0,00769 (p_BIC=34); CAMELS 0,00326 (p=1) → 0,000127 (p=8) → 0,000022 (p_BIC=40). La traza crece con p mientras A_X satura: Ξ_candidato → 0 al crecer p.
  - **Depende de la lectura de Fisher en un factor n.** Con Fisher observada (total): GRACE 0,00150; CO₂ 1,3×10⁻⁶; SILSO 2,3×10⁻⁶; CAMELS 1,2×10⁻⁹. Es ≈ Ξ_exp/n: escala como 1/n y no puede ser propiedad del sistema (motivo de la adenda al criterio, §2). GRACE: Tr_obs 554,39 vs Tr_exp 2,297 (p_BIC=1).
  - **p_BIC real:** GRACE 1 (mínimo interior); CO₂ 26; SILSO 34; CAMELS 40 **en el borde** (sigue decreciendo en 1..40; sin mínimo interior — una serie diaria fuertemente estacional necesitaría p ~365 para captar el ciclo anual; el marco AR(p) no encaja).
  - **Frente al proxy:** Ξ_cand_exp / Ξ_proxy = GRACE 3,01; CO₂ 0,0011; SILSO 0,0089; CAMELS 0,00026. El Ξ teórico no rastrea al proxy: en GRACE ahora es 3× el proxy (en la v1.0 era la mitad: 0,46); en los otros tres está 2–4 órdenes de magnitud por debajo y sin relación estable con él.
  - **K_i exploratorio** (Ξ_cand + c D2): con Fisher observada, 0,000227 / 7,5×10⁻⁷ / 1,1×10⁻⁷ / 8,5×10⁻¹⁰; con Fisher esperada, 0,0545 / 0,00057 / 0,00037 / 0,000015. (Los K_i exploratorios usan los Ξ_cand de la parte 2, p_BIC en rango 1..10; los cocientes Ξ_cand/Ξ_proxy de arriba usan el p_BIC real de la parte 2b. Para GRACE ambos coinciden: p_BIC = 1.) En cualquier lectura, la ruta A con Ξ teórico da K_i ≈ 0. **El Ξ teórico no desbloquea la ruta A: la hunde.**

**Conclusión del §3:** el desacuerdo A↔B es robusto a todo lo ensayado — mapeo, clase de escala, Ξ teórico —. No es calibración: es estructural, como ya decía la investigación del 2026-12-04, y el trabajo real lo confirma con números derivados, no estipulados, ahora sobre datos reales en los cuatro sistemas.

### 3.4 Test nulo de Ξ (GRACE): lo que el dato oficial cambia (NUEVO en v2.0)

El test contra nulo del protocolo §6.4 (permutación de la serie sin tendencia, n=10000, semilla 20261202, mismo procedimiento que la v1.0) sobre el oficial da **p = 0,0641** (percentil 93,6; nulo media −0,0033, stdev 0,0630, p95_abs 0,1245, máx_abs 0,2548). Con el umbral publicado 0,1203 como estadístico observado: p = 0,059, percentil 94,1. En la v1.0 daba p = 0,0 porque el Ξ sintético (0,7100) estaba muy fuera del nulo; el Ξ oficial (0,1181–0,1216) está dentro del rango del nulo.

**Consecuencia:** GRACE ya no supera el umbral por defecto p < 0,01 del protocolo §7.3.2 — ni siquiera llegaría a la condición 2 de «sistema validado» por la ruta A, aunque `c` se definiera mañana. Los otros tres sistemas mantienen p = 0,0 (CO₂, SILSO, Óbidos, valores v1.0 sin cambio). Se registra; no se re-elige el test por el resultado. El valor queda en `pve01_resultados_v2_2026-12-05.json` (entrada GRACE-TN14, `test_nulo_permutacion`) y en el test de regresión del protocolo v2.0 §7.1.

---

## 4. Qué se cerró y qué sigue abierto

### Cerrado (SÉ)

1. **Vía (1) documental:** no existe definición de `c` en el corpus (auditoría A + cierre de su residuo por mí). La búsqueda anterior no pasó por alto nada.
2. **Vía (3) calibración externa como validación de la ley:** inejecutable — no existe objetivo K_i independiente (auditoría C + chequeo web propio). Solo queda el test débil de estabilidad.
3. **Vía (2) medición independiente:** ejecutada con criterio congelado antes de medir. Da c (D2) y K_i(A) para los 4 sistemas. **No cierra el desacuerdo** (Δ 65,5 % / 96,7 % / 95,1 %). Fila GRACE reconstruida desde el oficial en la v2.0 (368,32 d | 0,2444 | 0,0182).
4. **Ξ teórico:** implementado (AIS gaussiano / Fisher AR(p)). No es usable como Ξ del Vault: colapsa con p, depende de la lectura de Fisher en un factor n, y no rastrea al proxy. El proxy lag-3 sigue siendo el único Ξ operativo congelado. Valores GRACE recomputados desde el oficial (A_X 0,4158; Ξ_cand_exp 0,3620; ratio 3,01).
5. **La duda de Jardinero, respondida:** los rincones se cubrieron rincón por rincón (4 auditorías + 3 verificaciones propias + 2 cierres de residuos por mí). Quedan residuos listados abajo — ninguno es un rincón sin listar: son límites declarados, no huecos sin nombre.
6. **Procedencia GRACE verificada:** el archivo oficial es el producto TN-14 V3 (sha256 `cbab4cad…`); el JSON de la v1.0 era sintético y queda enterrado. Las otras tres series verificadas reales (Trabajo 2). Regla de procedencia adoptada en el protocolo v2.0 §1.5.
7. **Propuestas (a)–(e) de la v1.0, adoptadas:** mapeo D2 explícito con su fundamento en §4.3 + advertencia D1 (protocolo v2.0 §4.6); regla de clase de escala (§4.6); lectura de Fisher por observación y rango de p con su inestabilidad declarada (§5.5); etiqueta obligatoria de ruta A con `c` derivada fuera de banda en los 4 sistemas (§4.6); desambiguación de Ξ en tres objetos (§5.1).

### Abierto (NO_SÉ / INFIERO)

1. **El diseño débil de calibración (24 sistemas)** — propuesto, no ejecutado (§1.3). Su veredicto solo puede ser sobre la estabilidad del mapeo, nunca sobre la ley. Coste y motivo de no ejecución registrados.
2. **El mapeo escala→c no está definido en el Vault.** D2 sigue la lectura de §4.3; D1 la contradice; ambas son estipulaciones de este trabajo, no del Vault. Adoptado como estipulación en el protocolo v2.0 §4.6 — y tendría que explicar por qué D2 y no D1, dado que D1 pone 2/4 sistemas en banda y D2 ninguno.
3. **La clase de escala no está definida en el Vault.** Periodo, decorrelación, residencia y drenaje son objetos distintos del mismo sistema (CAMELS: 364 d vs 171,5 d vs 27,4 d). «La escala característica», en singular, no existe sin un criterio de clase. La regla uniforme queda adoptada en el protocolo v2.0 §4.6, con su limitación declarada.
4. **½Trκ_F no está definido** (sin familia paramétrica, sin coordenadas, sin invariancia de la traza). Cualquier Ξ teórico futuro exige estipular familia + parametrización + p + base del logaritmo — cuatro estipulaciones nuevas, ninguna en el Vault. Adoptado con su inestabilidad declarada en el protocolo v2.0 §5.5.
5. **El BIC de CAMELS no tiene mínimo en p ≤ 40** (y el AIC tampoco): el marco AR(p) no encaja con una serie diaria fuertemente estacional. Un Ξ teórico para CAMELS exigiría otro modelo (p. ej. AR con armónicos estacionales), otra estipulación más.
6. **El test nulo de GRACE no se supera (p = 0,0641, §3.4).** Aunque `c` se definiera, GRACE no cumpliría la condición 2 de §7.3 del protocolo con el umbral por defecto. Queda abierto si el Ξ lag-3 de GRACE es señal o ruido de muestreo.
7. **Residuos de las auditorías** (listados en §1.1–§1.4): bases de pago; papers completos no leídos; literatura no inglesa; quantum Fisher; familias vecinas no verificadas (ΦID, PCMCI, DTF, etc.); D_f publicada por río/índice no buscada sistema por sistema; contenido Drive en vivo no re-leído. Ninguno de ellos puede aportar un objetivo K_i independiente (el cuello de botella de §1.3) ni una definición de `c` (el veredicto de §1.1), pero quedan registrados como no buscados, no como buscados.

---

## 5. Archivos de este trabajo (v2.0)

Directorio: `~/workspace/sondeo-vivo-2026-11-24/libro_investigacion/`

- `pve01_nuevo_protocolo_v2_2026-12-05.md` — protocolo v2.0 completo (v1.0 enterrada, sin tocar).
- `pve01_resultados_v2_2026-12-05.json` — resultados v2.0 (entrada GRACE-TN14 reconstruida; otras tres entradas iguales a la v1.0 + sha256; ruta B y resumen idénticos a la v1.0).
- Este informe: `trabajo_real_pve01_v2_2026-12-05.md`.
- `pve01_registro_correccion_grace_2026-12-05.md` — nota de registro de la corrección (qué estaba mal, qué se corrigió, qué archivos toca, qué queda enterrado, lista de subida SIN SUBIR).

Archivos de la v1.0 (enterrados, sin tocar): `trabajo_real_pve01_2026-12-04.md` + `trabajo_real_pve01/` (auditorías A–D, criterio congelado, `verificar_diagnosticos.py`, `ejecutar_parte2.py`, `ejecutar_parte2b_p_ampliado.py`, `resultados_parte2_2026-12-04.json`, `resultados_parte2b_p_ampliado_2026-12-04.json`, verificaciones del coordinador). Las auditorías A–D y el criterio congelado se reutilizan en la v2.0 tal cual (sus conclusiones no dependen del dato GRACE, salvo la recomendación GRACE de B, corregida en §1.2).

Documentos de contexto (no tocados): protocolo v1.0 (`pve01_nuevo_protocolo_2026-12-02.md`), resultados v1.0 (`pve01_resultados_2026-12-02.json`), adenda c = 2√2 (`pve01_adenda_c2sqrt2_2026-12-02.md`), manifiesto de variables temporales (CONGELADO) y su addendum en curso (otro coordinador). `libro_v134/` intacto.

**Libro v13.4 — NINGUNA frase cambia (re-verificado por mí 2026-12-05):** grep sobre `MIU-v13.4-ES.tex` y `MIU-v13.4-ES.md` (patrones `GRACE`, `0,7100`, `0.7100`, `0,5961`, `0.5961`, `0,1585`, `0.1585`, `0,3696`, `0.3696`, `243,52`, `243.52`): **0 coincidencias en ambos archivos**. Su §6 es ruta B (D_f); ninguna frase cambia. La lista de frases que cambiarían es, por tanto, vacía.

---

ρ(x) > 0.
