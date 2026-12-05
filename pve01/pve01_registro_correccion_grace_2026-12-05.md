# Registro de la corrección GRACE — PVE-01 v2.0

- **Fecha:** 2026-12-05
- **Decisión:** Jardinero, 2026-12-05 ~00:55, directa: la nueva versión sale con los datos que corresponden; la v1.0 queda ENTERRADA (historia, NO se edita); toda la cadena que usó el dato GRACE sintético se reevalúa y se reconfigura sobre los ladrillos correctos.
- **Estado:** REGISTRO ÚNICAMENTE. Todo local; nada subido. Esta nota se fusiona en el addendum del manifiesto de variables cuando este aterrice (el addendum lo escribe otro coordinador; NO se toca aquí).

## 1. Qué estaba mal

La v1.0 del PVE-01 midió como «GRACE TN-14 V3» un archivo que no era el archivo oficial:

- **El archivo:** `~/workspace/memoria/anexo-vi/hidden_files/drive_ciclo34/grace_tn14_v3.json`, 173.456 B, sha256 `c05fd00f68b5b9b1239028dc01d607649a45d89e4173dc930ca038f2fb854329`. Export de Google Sheets (dict `majorDimension`/`range`/`values`), snapshot 2026-11-11T13:48:07Z del rango `MIU_V98_TN14_V3_2025_REAL_281_FILAS_RIGOR_EPISTEMICO_VALOR_REAL.csv!A1:Q282`. Hoja origen en Drive, ID `10vP1cU46r8qN9525HO13MhckeUhcL_6WlUWSRo4BGGo`.
- **La delación:** su propia columna `lod_source` dice literalmente `synthetic_correlated_r_target_-0.6`; sus sigmas son constantes (c20_sigma 1,6; c30_sigma 2,5 en las 281 filas) mientras los oficiales son variables (0,13–0,25); su columna `mjd` trae fechas julianas del día 1 del mes, no los MJD oficiales; **0/281 de sus valores coincide con la solución oficial de ese mes** (tolerancia 1e-13); correlación JSON vs oficial en el mismo mes: −0,2868; tendencia secular de signo contrario a la oficial (+0,29 vs −2,12 por década, unidades 1e-10); sin ciclo anual (la oficial lo tiene).
- **El error no estaba en el estimador:** lag por índice, detrend lineal, 281 filas → lag1 0,8851, lag2 0,7902, lag3 0,7100, reproducido exacto. El estimador estaba bien; la serie no era el TN-14. El error estaba en no haber verificado la procedencia del archivo antes de medir (protocolo v2.0 §1.5, regla nueva).
- **Valores viejos (erróneos como «GRACE TN-14 V3»):** Ξ = 0,7100; T_esc = 243,52 d (e-folding, lag 8); c (D2) = 0,3696; K_i(A) D2 = 0,1585; K_i(A) D1 = 0,5921 (en banda); K_i(A) 2√2 = 0,5961 (en banda); n = 281; media −0,0004841694622436; stdev 6,3745e-11; A_X = 0,776 nats; Ξ_cand_exp = 0,329 (p=1) → 0,041 (p=8); Ξ_cand_obs = 0,00118; ratio Ξ_cand_exp/Ξ_proxy = 0,46; K_i exploratorio 0,0748; test nulo p = 0,0.

Fuentes: `~/workspace/libro_investigacion/cruce_xi_grace_2026-12-05.md` y `~/workspace/libro_investigacion/correccion_fila_grace_oficial_2026-12-05.md`; mapa completo de huellas: `~/workspace/libro_investigacion/cadena_grace_v2_mapa_2026-12-05.md`.

## 2. Qué se corrigió

- **Fila GRACE reconstruida desde el archivo oficial** `sondeo-vivo-2026-11-24/analisis_articulo92/TN14_C30_C20_GSFC_SLR.txt` (30.988 B, sha256 `cbab4cadf88d3d7172d4bba1e61761db1be6a668ddd76f40e6d3e782112f5ddf`): 261 filas de solución, ventana abr 2002–ago 2025 con 248 filas, 242 meses únicos (6 dobles con media de ambas soluciones; 39 meses sin solución, sin rellenar).
- **Control previo (2026-12-05):** el mismo pipeline sobre los datos VIEJOS reproduce el trabajo real EXACTO (diffs Ξ ≤ 1,3e-11; K_i(A) D2 diff 0,0; DFT top-5 idénticos; recesión de Óbidos 171,529 d exacta). El pipeline está validado; cambia el dato, no el método.
- **Las tres series restantes verificadas reales (Trabajo 2, 2026-12-05):** CO₂ (sha256 `e6299a26…`), SILSO (`a0cc1054…`) y Óbidos (`a8a400b0…`) — todos sus números se reproducen exactos desde el crudo; entran en la v2.0 sin cambios.
- **Hallazgo nuevo de la v2.0:** con el dato oficial, el test nulo de GRACE da p = 0,0641 (percentil 93,6; n=10000, semilla 20261202) — ya no supera el umbral por defecto p < 0,01 del protocolo §7.3. En la v1.0 daba p = 0,0.

### Viejo vs nuevo (GRACE), número por número

| | Viejo — JSON 281 filas | Nuevo — oficial 242 meses |
|---|---|---|
| Archivo | `grace_tn14_v3.json`, sha256 `c05fd00f…` | `TN14_C30_C20_GSFC_SLR.txt`, sha256 `cbab4cad…` |
| n | 281 | 242 (261 filas, 6 dobles, 39 sin solución) |
| Media | −0,0004841694622436 | −0,0004841695714856 |
| Stdev | 6,3745e-11 | 1,3420e-10 |
| Mín / máx | −0,0004841696033 / −0,0004841692812 | −0,0004841698267 / −0,0004841693108 |
| Ξ lag-3 (receta trabajo real, por índice) | 0,7100 (lag1 0,8851; lag2 0,7902) | 0,1181 (lag1 0,7513; lag2 0,3994; lag4 −0,0559) |
| Ξ lag-3 (receta art. 92) | — | 0,1216 reproducido; **0,1203 publicado** (lag1 0,7836; lag2 0,4351; lag4 −0,1090) |
| ACF lags 6/12/18/24 | monótona, sin ciclo | −0,179 / +0,4915 / −0,1956 / +0,323 (ciclo anual) |
| DFT top-5 | 8553,6 / 1710,7 / 1069,2 / 712,8 / 534,6 d | **368,3 d (1,0)** / 1841,6 (0,327) / 7366,5 (0,246, artefacto) / 263,1 (0,14) / 184,2 (0,083) |
| Periodo dominante (regla §3) | NO (2.º rasgo 0,988) | **SÍ: 368,3 d** (2.º rasgo 0,327 < 0,50) |
| T_esc | 243,52 d (e-folding, lag 8) | **368,32 d (periodo anual)** |
| τ_corr e-folding (control) | lag 8 = 243,52 d | lag 3 = 91,32 d |
| τ_int (control) | 190,70 d | 53,84 d |
| c (D2 = 90/T_esc) | 0,3696 | **0,2444** |
| c (D1 = T_esc/90, control) | 2,7058 | 4,0925 |
| K_i(A) D2 (Ξ publicado 0,1203) | 0,1585 | **0,0182** (rango por receta 0,0178–0,0184) |
| K_i(A) D1 (Ξ 0,1203) | 0,5921 (en banda) | **0,2818 (fuera de banda)** |
| K_i(A) 2√2 (Ξ 0,1203) | 0,5961 (en banda) | **0,2025 (fuera de banda)** |
| Formas 1/2 con c D2 | 3,8–51,9 (absurdo) | 34,02 (absurdo, igual) |
| Controles c D2 | τ_int 190,70 d → K_i no listado | τ_int 53,84 d → c 1,6715 → K_i 0,1226; e-folding 91,32 d → c 0,9855 → K_i 0,0729 |
| Test nulo (n=10000, semilla 20261202) | p = 0,0, percentil 100,0 | **p = 0,0641, percentil 93,6** (no supera p < 0,01) |
| AIS (p_BIC = 1) | A_X 0,776 nats; Ξ_cand_exp 0,329; Ξ_cand_obs 0,00118 | A_X **0,4158** nats; Ξ_cand_exp **0,3620**; Ξ_cand_obs **0,00150** |
| AIS sensibilidad p = 8 | Ξ_cand_exp 0,041 | Ξ_cand_exp **0,0457** |
| Ξ_cand_exp / Ξ_proxy | 0,46 | **3,01** |
| K_i exploratorio (Ξ_cand_exp + c D2) | 0,0748 | **0,0545** |
| D1 en banda | 3/4 sistemas | **2/4** (CO₂ 0,6159; SILSO 0,6180 saturado) |
| Δ A↔B (D2) | 65,5 % / 96,7 % / 95,1 % | **sin cambio** |
| Veredicto global | desacuerdo A↔B no se cierra | **sin cambio, ahora sobre datos reales en los cuatro sistemas** |

### 2.1 Corrección de dos manchas en el JSON v2.0 (2026-12-05, antes de subir)

La verificación independiente del JSON v2.0 encontró dos manchas que no tocan ningún valor medido; se corrigieron en el propio JSON (diff: solo 4 líneas) y el resto del archivo queda byte-idéntico:

- **CO₂, etiquetas de fecha:** `primera_fecha` "1959-00" → "1959-08"; `ultima_fecha` "2026-800" → "2026-04". El rango correcto (ago 1959–abr 2026, 801 meses) está en `verificacion_tres_series_pve01_2026-12-05.md` §1.2. Solo las etiquetas; los valores no se tocan. (Mismo defecto declarado de la v1.0.)
- **GRACE, controles lag 1/lag 2:** `Xi_lag1_control` 0.7906 → 0.7836; `Xi_lag2_control` 0.4338 → 0.4351. Los valores viejos eran los publicados del art. 92; los nuevos son los recomputados con la receta canónica del protocolo v2.0 §5.2 (lag 1 calendario 0.7836293048816858; lag 2 0.4351070795487708; script `q_verify_grace_v2.py`). `Xi_lag4_control_publicado` (−0.1111) se queda: es el valor publicado y lleva su etiqueta.
- **Re-verificación tras el arreglo:** los cuatro Ξ quedan idénticos (GRACE 0.1203 publicado; CO₂ 0.7909293571725949; SILSO 0.8690753540921478; Óbidos lag-90 0.08382099941324521 — recomputados desde los crudos, diffs ≤6e-16) y el resto del JSON no cambia.
- **Nuevo sha256 del JSON:** `cb9f10e9a1c296a142004f9f8661ba28bb5df9d6a50e0a894cd35453d14c6b59` (antes `1723113c604a6eb1df9e358682b4ca10c84f9a9d2f79acfaada11d7a7ad86537`; tamaño 61.188 B, un byte menos que los 61.189 B originales porque "2026-800" → "2026-04" acorta un carácter). La lista de subida lleva el sha nuevo.

## 3. Qué archivos toca la corrección

**Rehechos en este trabajo (v2.0, archivos nuevos; los v1.0 quedan enterrados, sin tocar):**

| Archivo nuevo (v2.0) | Reemplaza (v1.0, enterrado) |
|---|---|
| `sondeo-vivo-2026-11-24/libro_investigacion/pve01_nuevo_protocolo_v2_2026-12-05.md` | `pve01_nuevo_protocolo_2026-12-02.md` (sha256 `04ed389e…`) |
| `sondeo-vivo-2026-11-24/libro_investigacion/pve01_resultados_v2_2026-12-05.json` | `pve01_resultados_2026-12-02.json` (sha256 `cb8a7a55…`) |
| `sondeo-vivo-2026-11-24/libro_investigacion/trabajo_real_pve01_v2_2026-12-05.md` | `trabajo_real_pve01_2026-12-04.md` (sha256 `d8e8ac21…`) |
| `sondeo-vivo-2026-11-24/libro_investigacion/pve01_registro_correccion_grace_2026-12-05.md` (esta nota) | — (documento nuevo) |

**Portan el número erróneo y NO se rehicieron en este trabajo (historia; su corrección es versión futura o decisión de Jardinero — ver mapa §10.1/§10.5):** claims C-142/C-143/C-158/C-178/C-187 en `memoria/anexo-vi/claims.jsonl` y sus 45 copias/respaldos; `g09_estado_final.md`; `c_definicion.md`; `c20_definicion.md`; `evidence/C-141, C-156, C-176, C-179, C-186, C-201`; `mapa_horizonte_pve01_2026-12-02.md` (GRACE EN BANDA 0,596127 → FUERA 0,2025); `pve01_adenda_c2sqrt2_2026-12-02.md` (2√2 cae fuera de la región en banda c ≥ 11,82); `pve01_manifiesto_variables_temporales_2026-12-04.md` + `.json` (n 281 → 242, fuente al txt oficial — el manifiesto está CONGELADO; su addendum en curso lo escribe otro coordinador); `pve01_ejecutar.py` y `pve01_ejecucion_manifiesto_2026-12-02.json` (test de regresión 0,7100 → 0,1203); `ruta_a_c2sqrt2_2026-12-02/`; `libro_pve01_nuevo_protocolo_validacion_2026-12-02.md`; `pve01_github_rastros_2026-12-02.md`; `verificacion_grace_v4.md`; `verificacion_serie2_v4.md`; `auditoria_primeros_principios_v4.md`; `serie2_oni_v4.py`; `escritura_academica_91_97_2026-12-01.md`; `pve_01_implementado.md`; `c20_periodo.py`; `pve_01_asintota.md`; `pve_01_resultado_ciclo35.md`; `pve01_drive_frente/dl/g09_resultados_xi.json`; `g09_tabla_c_nodo.md` (2 copias); `ESTADO.md`; `MIU_ESTADO_CONSOLIDADO_2026-11-11.md`; `TABLA_FISICA.md`; `f7_evidencia.txt`; `revision_tecnologias_coherencia_2026-12-01.md`; `evidence/conversation_c896_archivo.md`; 14× `manifiesto_tejido_r1x.json` (rondas 11–24); `q143_gemelo_digital_cruce_corpus_2026-11-27.md`; `tejido_tanda_8_2026-11-26.md`; `sondeo_tanda3_otras_areas_2026-11-30.md`; `pve_01.py` (código que lee el JSON; en v2.0 debe leer el txt oficial con receta por pares en meses calendario); `tau_corr_articulo92.py` + `tau_corr_articulo92_resultados.json` (cierre F1 0,3696/0,1586 sobre el JSON); `92_v3_aparcado.md` (borrador, no publicado); `libro_v121_auditoria_pve01_2026-12-02.md`; `pve01_parcial.md`; `trabajo_real_pve01/` (criterio L73, `ejecutar_parte2.py` T_esc 243,52 hardcodeado, `verificar_diagnosticos.py` ruta JSON, `resultados_parte2_2026-12-04.json` y `resultados_parte2b_p_ampliado_2026-12-04.json` entradas GRACE; `auditoria_B_medicion_independiente.md` y `verificacion_coordinador_parte1.md` reproducen el Ξ viejo).

**Limpios (0 huellas; nada que rehacer por el cruce):** libro v13.4 (`MIU-v13.4-ES.tex` y `.md` — re-verificado 2026-12-05: 0 coincidencias con `GRACE`, 0,7100, 0,5961, 0,1585, 0,3696, 243,52; **ninguna frase cambia**); texto publicado del artículo 92 (serie v3, Zenodo 24754149 — §2.1 entero sobre el oficial, Ξ = 0,1203); `pve01_tabla22_revisada_BORRADOR_2026-12-04.md`; auditorías A, C, D; `verificacion_grace_v4.py` + resultados; `f3_validacion_grace.json`; `f3_pipeline.py`.

## 4. Qué queda como historia enterrada (NO se edita)

- Protocolo v1.0 `pve01_nuevo_protocolo_2026-12-02.md` (37.278 B, sha256 `04ed389e290387ee4ee7b6942b216a2a1e6ebd54f6f74d38af2a42abb8d58187`).
- Resultados v1.0 `pve01_resultados_2026-12-02.json` (42.752 B, sha256 `cb8a7a555c91b007d04fb77c2b7309efaf372c6138e8614c5fe97b146015f50a`).
- Informe del trabajo real v1 `trabajo_real_pve01_2026-12-04.md` (27.594 B, sha256 `d8e8ac2170978c913cc6924a5b9a61e2982dcde419262a9ce81254174edc5218`) y todo `trabajo_real_pve01/` en su estado v1.0.
- El JSON sintético mismo `memoria/anexo-vi/hidden_files/drive_ciclo34/grace_tn14_v3.json` (173.456 B, sha256 `c05fd00f68b5b9b1239028dc01d607649a45d89e4173dc930ca038f2fb854329`): es el dato, no se borra ni se corrige; queda como evidencia de lo que se midió en la v1.0.
- Todos los portadores listados en §3 que no se rehicieron: quedan como historia congelada hasta que Jardinero ordene su versión futura.

## 5. Fusión en el addendum del manifiesto

Esta nota se fusiona en el addendum del manifiesto de variables temporales cuando este aterrice. El addendum lo escribe otro coordinador; NO se toca en este trabajo. Lo que la fusión debe llevar de esta nota: la tabla viejo-vs-nuevo de §2, la lista de archivos rehechos y enterrados de §3–§4, y la regla de procedencia (protocolo v2.0 §1.5). El manifiesto de variables en sí está CONGELADO y no se toca.

## Lista de subida — SIN SUBIR, pendiente de la palabra de Jardinero

**Nada de lo de abajo se ha subido.** Destinos propuestos, con precedente:

- **Drive — carpeta exterior miu-ecosistema, ID `1kVmoDN7KnwKSgcvVweFDWr1Q_diNGMZt`** (precedente: ahí se archivaron M1/M2/P106).
- **GitHub — `Jaime393/FranBot`, vía conector del chat** (precedente: publicaciones del conector en ese repo; cada escritura pide aprobación en tarjeta).

| Archivo | Tamaño | sha256 | Destino propuesto |
|---|---|---|---|
| `sondeo-vivo-2026-11-24/libro_investigacion/pve01_nuevo_protocolo_v2_2026-12-05.md` | 50.238 B | `e725199cdb2d2c665f507799c316521e29d35070545cab1c629462740b627975` | Drive + GitHub |
| `sondeo-vivo-2026-11-24/libro_investigacion/pve01_resultados_v2_2026-12-05.json` | 61.188 B | `cb9f10e9a1c296a142004f9f8661ba28bb5df9d6a50e0a894cd35453d14c6b59` | Drive + GitHub |
| `sondeo-vivo-2026-11-24/libro_investigacion/trabajo_real_pve01_v2_2026-12-05.md` | 35.979 B | `61ad233e1430f9b29eccdfc18c249bb067fb1398500b0a0ffbd53aa06c98ee59` | Drive + GitHub |
| `sondeo-vivo-2026-11-24/libro_investigacion/pve01_registro_correccion_grace_2026-12-05.md` (esta nota) | 12.795 B (*) | `88b4cae25d43cfd5a70442f0597ada47adb8d0a54f948415b1b54d4cc2e32f38` (*) | Drive + GitHub |

Rutas base `~/workspace/` en todos los casos. La subida se ejecuta solo con la palabra de Jardinero, y después de su verificación de los archivos v2.0.

(*) El tamaño y el sha256 de esta nota corresponden a su contenido antes de rellenar esta fila (un archivo no puede autocontener su propio sha256: al escribirlo, el sha cambia). El sha256 definitivo de la nota se toma en el momento de la subida y debe coincidir con el archivo que se sube.

ρ(x) > 0.
