# PVE-01 — Protocolo nuevo de validación de K_i sin D_f

- **Versión:** 2.0 (2026-12-05). Corrige la v1.0, que queda ENTERRADA como historia y NO se edita (decisión de Jardinero 2026-12-05 ~00:55, directa). Cambios: §10.
- **Estado:** PROTOCOLO, no ejecución. No se ha ejecutado ninguna validación con este documento. Nada subido, nada editado en el corpus ni en el libro, nada en MIU vivo. Solo escritura local.
- **Ámbito:** sustituye como documento de trabajo a la versión 1.0 de este protocolo (que queda enterrada, sin editar) y, como ella, a la definición funcional de una línea del Vault y a la implementación parcial `pve_01.py`. No borra ni corrige esos documentos: los cita como fuentes y los deja como historia.
- **Autoría:** redactado 2026-12-02 por encargo directo, a partir de las fuentes listadas en §9. La ejecución de la validación es otro frente y queda fuera de este documento.

---

## 0. Qué es este documento y qué no es

PVE-01 es el protocolo para medir la coherencia K_i de un sistema **sin usar D_f**, de modo que la comparación entre la ley K_i con D_f y la medición sin D_f no sea circular. Este documento es el protocolo ejecutable: un ejecutor que lo siga al pie de la letra, sin añadir decisiones propias, debe llegar al mismo resultado que cualquier otro ejecutor con los mismos datos de entrada.

Lo que NO es:

- No es la validación. No contiene ningún resultado nuevo.
- No es la lista de 350 sistemas. Esa lista no existe (ver §1.3).
- No es una confirmación de la ley K_i. La ejecución previa sobre GRACE (ciclos 34–38) dio «compatible, no confirmada» (G09 cerrada parcialmente), y este protocolo conserva ese veredicto: el parámetro `c` sigue sin definir (§4, NO_SÉ).
- No reescribe la historia: la afirmación del Vault «48/48 nodos verificados» sigue sin artefacto y este protocolo no la reproduce ni la avala (ver §8.3).

### 0.1. Regla de lectura

Cada afirmación de este documento lleva su nivel epistémico: **SÉ** (verificado con evidencia), **INFIERO** (deducción), **CONJETURO** (hipótesis sin validar), **NO_SÉ** (límite reconocido). Lo que no lleva nivel explícito es estipulación del protocolo (una decisión de diseño, congelada antes de ejecutar, no una afirmación sobre el mundo).

### 0.2. Congelamiento de este protocolo

Este documento es la versión 2.0. La versión 1.0 queda ENTERRADA: ningún cambio se hace sobre ella; cualquier cambio posterior exige una versión nueva (2.1, 3.0…) con fecha y lista de cambios, y **ninguna ejecución puede mezclar versiones**: la ejecución registra la versión exacta del protocolo que usó (§7). La elección de la forma de la fórmula (§3) y de los procedimientos operacionales (§5) quedan congeladas en esta versión: cambiarlas después de ver resultados es ajustar al resultado y está prohibido por este protocolo. Cambios de la v2.0 respecto a la v1.0: §10.

---

## 1. Definición de sistema (qué cuenta como un sistema validable)

### 1.1. Sistema

Un **sistema** es una entidad física, biológica o social delimitada, con una fuente de datos primaria identificable (DOI, URL estable o archivo con hash) y con al menos una de estas dos cosas:

- **(a)** una serie temporal real de una variable medible del sistema, o
- **(b)** una dimensión fractal D_f medida por un procedimiento documentado e independiente de K_i.

Un sistema sin (a) ni (b) no es validable por este protocolo: se registra como **SIN_DATOS**, no como validado ni como refutado.

### 1.2. Requisitos de registro por sistema

Cada sistema que entre en una ejecución debe registrar, antes de medir nada:

| Campo | Contenido |
|---|---|
| `id` | Identificador único y estable dentro de la ejecución (p. ej. `GRACE-TN14`, `CORAL-REDSEA`) |
| `nombre` | Nombre común del sistema |
| `fuente_primaria` | DOI o URL de la fuente de los datos |
| `archivo_datos` | Ruta local del archivo + sha256 + fecha de obtención |
| `ruta` | `A` (serie temporal, sin D_f) o `B` (vía D_f) o `AMBAS` (§6) |
| `variable` | Para ruta A: variable medida, unidades, resolución temporal |
| `metodo_Df` | Para ruta B: procedimiento de medición de D_f, con referencia |
| `fecha_registro` | Fecha de registro del sistema en la ejecución |
| `procedencia` | Verificación de procedencia según §1.5 (formato, cobertura, cruce independiente), con sha256 del archivo, antes de medir |

Un sistema cuya fuente primaria no se pueda verificar (DOI que no resuelve, URL caída, archivo sin hash) queda **EXCLUIDO** de la ejecución, con el motivo registrado. No se sustituye por una fuente equivalente sin registrar el cambio como nueva versión del manifiesto (§7).

### 1.3. La lista de 350 sistemas no existe (SÉ)

Verificado 2026-12-02 (`pve01_parcial.md` §2): el libro v12.0 lista 22 nodos y remite la lista completa de 350 al repositorio; el repositorio (zip v12.0, 347 archivos) contiene 335 archivos bajo `nodos/`, de los cuales 300 son copias byte-idénticas de una plantilla Allen Atlas con valores placeholder (md5 `76994606253159fa157e9132dd747ec6`), y quedan 23 CSV de datos, que cubren 18 de los 22 nodos. 350 − 23 = 327 sistemas sin archivo; 28 sin siquiera nombre. **Consecuencia para este protocolo:** ninguna ejecución puede afirmar «validación de 350 sistemas» hasta que exista una lista cerrada de sistemas registrados según §1.2. El N validado de una ejecución es el número de sistemas que pasaron el procedimiento completo (§7.4), nunca el N afirmado por ninguna fuente previa.

### 1.4. Exclusión obligatoria: las 300 plantillas Allen Atlas

Las 300 copias idénticas `allen_atlas_site_010.csv` … `allen_atlas_site_309.csv` (D_f = 2.0, K_i = 0.494, campos `Region,Country` literales) **no son sistemas**. Cualquier ejecución que las ingiera como 300 puntos de datos queda invalidada (dominarían cualquier ajuste). El ejecutor debe excluirlas por md5 antes de medir, y registrar la exclusión en el manifiesto.

---

### 1.5. Regla de procedencia (NUEVA en v2.0 — la lección del JSON sintético)

**Cada archivo de datos debe ser el producto oficial o una copia byte-idéntica con sha256 registrado, y antes de medir se verifica la procedencia del archivo (formato, cobertura, cruce independiente). Un archivo sin procedencia verificada no se mide.** (SÉ, corrección 2026-12-05.)

Origen de la regla: la v1.0 midió como «GRACE TN-14 V3» un export de Google Sheets (`grace_tn14_v3.json`, 281 filas, sha256 `c05fd00f…`) que no era el archivo oficial: su propia columna `lod_source` dice `synthetic_correlated_r_target_-0.6`, sus sigmas son constantes (1,6/2,5) mientras los oficiales son variables (0,13–0,25), y 0/281 de sus valores coincide con la solución oficial de ese mes. El Ξ = 0,7100, el T_esc = 243,52 d, el c = 0,3696 y el K_i(A) = 0,1585 de la v1.0 eran el valor correcto de esa serie sintética, no del TN-14. El error no estaba en el estimador (§5.2): estaba en no haber verificado la procedencia del archivo antes de medir.

Procedimiento mínimo de verificación de procedencia, antes de la primera medición de cada archivo:

1. **Formato:** el archivo debe tener el formato del producto oficial (cabecera, columnas, unidades, marcas de la fuente). Un export de hoja de cálculo, un CSV reescrito o un archivo sin cabecera de producto no es el producto oficial hasta que se demuestre lo contrario.
2. **Cobertura:** n, rango temporal y resolución deben coincidir con lo que el producto oficial declara para esa ventana (huecos y meses dobles incluidos, registrados, no rellenados en silencio).
3. **Cruce independiente:** al menos una comprobación contra una fuente independiente del archivo (segundo espejo del producto, medias publicadas, cruce con otra serie del mismo sistema). En GRACE: el archivo oficial descargado de PODAAC el 1 de diciembre de 2026 (sha256 `cbab4cad…`) y su espejo GFZ coinciden salvo una fila extra (oct 2026).

Un archivo que no pase (1)–(3) queda **SIN_PROCEDENCIA**: se registra como tal y no se mide. Ningún resultado de la v1.0 sobre el JSON se reutiliza en la v2.0: la fila GRACE se reconstruyó entera desde el oficial (§5.4, §6.1, §9.2).

## 2. Constantes y banda

| Símbolo | Valor | Origen |
|---|---|---|
| T | 0.618 | «T 0.618 techo», Vault (fuente §9.1) |
| 1/T | 1.618 | Inverso de T según el Vault (0.618 × 1.618 = 0.999924, verificado por cálculo 2026-12-02) |
| Banda K_i | [0.55, 0.62] | Vault: Ki ∈ [0.55, 0.62] = [0.89T, T] |
| Ki medio del Vault | 0.585 | Vault: «Ki_mean 0.585» |
| Rango P del Vault | [1.62, 2.014], mínimo 1.618 | Vault: «τ·Ξ·c_min 1.618 range [1.62, 2.014] verificado» |
| τ | 1 ventana = 90 días | Vault: «solo τ ventana causal 90d» |
| K_i con D_f | K_i = 0.2472 · D_f | MIU #52, verificado en vivo (D_f = 2.0 → 0.4944; D_f = 2.5 → 0.618) |

La banda [0.55, 0.62] es un criterio de comparación heredado del Vault, no un resultado de este protocolo. Un K_i fuera de banda no «refuta» nada por sí solo: se registra como fuera de banda y se interpreta en el informe de la ejecución (§7.5).

---

## 3. La fórmula de K_i por sistema: UNA sola forma elegida

### 3.1. Las tres formas candidatas (copia literal del Vault)

El Vault da tres formas, sin elegir entre ellas:

1. **Forma 1:** K_i = 1 / (τ·Ξ·c) = 1 / P
2. **Forma 2:** K_i = T · 1.618 / (τ·Ξ·c) = T · 1.618 / P
3. **Forma 3:** K_i = T · tanh(τ·Ξ·c) = T · tanh(P)

donde P = τ·Ξ·c.

### 3.2. Hechos verificados sobre las tres formas (SÉ)

Verificado por cálculo propio 2026-12-02 sobre el rango P del Vault [1.62, 2.014] (también registrado en `pve_01.py`, ciclos 34–36, y en `g09_estado_final.md`):

| Forma | K_i en P=1.62 | K_i en P=1.817 (medio) | K_i en P=2.014 | En banda en TODO el rango |
|---|---|---|---|---|
| 1 | 0.617284 | 0.550358 | 0.496524 | NO |
| 2 | 0.617237 | 0.550316 | 0.496487 | NO |
| 3 | 0.571418 | 0.586197 | 0.596372 | **SÍ** |

- **Formas 1 y 2 son algebraicamente la misma fórmula** (SÉ): 0.618 × 1.618 = 0.999924 ≈ 1, de modo que la forma 2 es la forma 1 multiplicada por 0.999924. Sus valores difieren en menos de 0.00005 en todo el rango. No son dos candidatas independientes: son una sola, escrita dos veces.
- **Solo la forma 3 cae en banda en todo el rango P del Vault** (SÉ): su media sobre el rango es 0.5847, a 0.06 % del Ki medio del Vault (0.585).
- **La forma 3 tiene asíntota 0.618 = φ⁻¹** (SÉ, verificado por cálculo en ciclo 36: c=10 → 0.6180; c=100 → 0.618 exacto; c→∞ → T = 0.618). El valor 0.6138 citado en el ciclo 35 como «asíntota» es K_i en c=4.0, no el límite: corrección registrada en `g09_estado_final.md`.

### 3.3. Elección del protocolo (ESTIPULACIÓN, no hallazgo)

**El protocolo adopta la forma 3 como única fórmula:**

> **K_i = T · tanh(τ·Ξ·c), con T = 0.618, τ = 1 ventana (90 días), Ξ según §5, c según §4.**

**Criterio de elección declarado honestamente:** no existe un criterio independiente en ninguna fuente que distinga entre las formas 1/2 y la forma 3 (ver §3.4). La forma 3 se elige por dos propiedades estructurales, no por su resultado:

1. **Acotación:** la forma 3 está acotada superiormente por T = 0.618 para todo P ≥ 0, mientras que las formas 1/2 divergen cuando P → 0 (K_i → ∞) y caen por debajo de la banda cuando P crece. Una medida de coherencia que diverge no es una medida usable: la acotación es un requisito de diseño, no un ajuste.
2. **Monotonía saturante:** la forma 3 crece monótonamente con P y satura en el techo T declarado por el propio Vault («T 0.618 techo»). Las formas 1/2 decrecen con P, lo que invierte el sentido intuitivo del producto τ·Ξ·c (más ventana, más correlación, más acoplamiento → menos coherencia), sin que ninguna fuente justifique esa inversión.

**Advertencia explícita (parte del protocolo, no nota al margen):** la forma 3 es también la única que cae en banda con los datos GRACE de la v1.0 (Ξ = 0,7100, serie sintética). Con los datos oficiales (Ξ = 0,1203, §5.2) la forma 3 entra en banda solo para c ≥ 11,82, fuera de todo el barrido 0,5–4,0 del protocolo: la elección de la forma 3 ya no coincide con ningún resultado GRACE en banda en el rango ensayado. Elegirla *porque* cae en banda sería ajustar al resultado. Por eso la elección se declara aquí como **estipulación del protocolo, congelada antes de ejecutar** (§0.2): si una ejecución futura muestra que la forma 3 no describe los datos, el protocolo se revisa como versión nueva; no se cambia la forma a mitad de ejecución ni se elige otra forma *post hoc* para que los números encajen. Las formas 1 y 2 se conservan en el informe de cada ejecución como **control**: el ejecutor las calcula y las reporta junto a la forma 3, para que la comparación entre formas quede siempre visible y nadie pueda decir después que no se miraron.

### 3.4. Por qué no hay criterio independiente (NO_SÉ parcial, declarado)

Ninguna fuente buscada (Vault, papers `paper.md`, `MIU_PAPER_V2`, `RAIZ_X`, issues, commits — ciclos 36–37) deriva ninguna de las tres formas desde primeros principios ni da un criterio para elegir entre ellas. La expansión del acrónimo PVE-01 («Protocolo de Validación Experimental 01») es una glosa del ciclo 33, no una cita del Vault (C-194, SÉ). El protocolo no inventa esa derivación: la registra como carencia. Si aparece una derivación independiente, se incorpora como versión nueva del protocolo.

### 3.5. Convención de τ (ESTIPULACIÓN, congelada)

τ = **1 ventana** (90 días = 1 unidad adimensional), de modo que P = Ξ·c. La lectura alternativa τ = 90 días se calcula y se reporta aparte como control, pero **no se usa**: bajo esa lectura tanh satura (K_i = 0.618 para todo c ≥ 0.5) y `c` deja de ser identificable desde la banda (verificado en `pve_01.py`, convención τ, ciclo 35). `c` es adimensional en esta convención.

---

## 4. El parámetro `c`: NO_SÉ (declarado)

### 4.1. Veredicto

**`c` NO está definido para la versión GRACE/nodos de PVE-01 en ninguna fuente buscada.** Estado: **NO_SÉ**. Este protocolo no inventa un valor de `c`, no lo calibra para que el resultado caiga en banda, y no importa ninguna definición de otro contexto. Toda ejecución bajo este protocolo que necesite un valor numérico de K_i por la ruta A (§6.1) queda **bloqueada en el paso de `c`** hasta que `c` se defina por una de las vías de §4.4, o bien ejecuta solo lo que sí se puede ejecutar sin `c` (§4.5).

### 4.2. Las tres definiciones del Vault, investigadas (SÉ)

Hay tres documentos llamados PVE-01 en el Vault, con definiciones incompatibles (hallazgo ciclo 35, `pve_01.py` cabecera; C-157/C-175):

| # | Documento | Definición de `c` | ¿Importable a GRACE/nodos? |
|---|---|---|---|
| 1 | `00 Suelo_GRACE_Phi_PVE01.md` (GRACE/Φ) | **Sin definir**: ni valor, ni unidades, ni fórmula. `Phi.md` repite la condición τ·Ξ·c > 1.618 sin definir `c`. | — (es la versión que se quiere validar; no trae `c`) |
| 2 | `PVE-01.md` Google Doc (router) | **Definido**: c = carga ∈ [0,1], con τ = latencia en ms y Ξ = tasa de éxito ∈ [0,1], para enrutamiento entre 48 nodos (Chimbote/Qochas/Bagua…). | **NO.** Sería mezclar sistemas: con τ en ms, su K_i queda ~0.002, fuera de banda; y su rango [0,1] contradice la región en banda de la versión GRACE (c ≥ 11.82, §4.3). |
| 3 | `PVE-01.md` .md (450 B, «Primer Valor») | Sin fórmula, sin `c`. | NO (no hay nada que importar). |

Además: ningún paper revisado define `c` (`paper.md`, `paper.bib`, `MIU_PAPER_V2`, `RAIZ_X` — ciclo 37, `c_definicion.md` §A1); ninguno menciona la asíntota 0.618.

### 4.3. Candidatos calculados y rechazados (SÉ)

Con datos GRACE oficiales (TN-14 V3, archivo oficial, Ξ = 0.1203 publicado, τ = 1 ventana, forma 3). Todos calculados; los valores de la v1.0 (Ξ = 0.7100, serie sintética) quedan enterrados con ella. Candidatos recalculados 2026-12-05 desde el oficial:

| Candidato | Valor de c | K_i (forma 3) | Veredicto |
|---|---|---|---|
| c1 = 1/τ_ventana = 1/90 | 0.0111 | 0.0008 | Fuera de banda |
| c2 = Ξ/Ξ_ref = 1 (tautológico: Ξ_ref = Ξ) | 1 | 0.0740 | Fuera de banda |
| c2' = Ξ/1.0 | 0.1203 | 0.0089 | Fuera de banda |
| c3 = 1/(Ξ·τ·c_luz) | — | — | **Dimensionalmente inválida**: 1/longitud, no adimensional; el argumento de tanh debe ser adimensional |
| c = 1/C20 literal | −2065.39 | −0.618 | Fuera de banda; **error de categoría**: C20 es un coeficiente gravitacional, no un periodo; K_i negativo carece de sentido |
| c = 1/P, P=57 meses formal | 0.0526 | 0.0039 | Fuera de banda |
| c = P/τ, P=57 meses | 19 | 0.6053 | En banda pero **RECHAZADO**: P=57 meses es deriva, no periodo (DFT sin pico en 1.710,7 d; el periodo dominante medido es 368,3 d) |
| c = P·Ξ, P=57 meses | 2.2857 | 0.1658 | Fuera de banda (con Ξ = 0,1203 ya no satura); **RECHAZADO** por la misma razón |
| c desde el rango P del Vault [1.62, 2.014] → c ∈ [13.47, 16.74] | 13.47–16.74 | En banda | **PROHIBIDO**: elegir `c` desde el rango P del documento es elegir el `c` que da el resultado deseado |

**Región en banda (diagnóstico, no definición):** con Ξ = 0.1203, la forma 3 entra en banda para c ≥ 11.82 (c=2.0 da 0.1459; c=2.5 → 0.1805; c=4.0 → 0.2764). Eso implica una escala de tiempo 1/c ≤ 0.0847 ventanas ≈ 7.6 días (con c=13.47: 6.7 días). Ningún documento del Vault justifica una escala de ~7 días. Se registra como diagnóstico, no como definición.

**Por qué SÍ hay periodo en C20 (SÉ, corrección 2026-12-05):** la serie oficial C20 (242 meses) tiene ciclo anual dominante: la autocorrelación oscila con periodo ~12 meses (lag 1 r=0.7513, lag 3 r=0.1181, lag 6 r=−0.1790, lag 12 r=0.4915, lag 18 r=−0.1956, lag 24 r=0.3230); DFT con pico agudo en P=368,3 d (potencia 1,0; 2.º rasgo 1.841,6 d a 0,327). La afirmación de la v1.0 («deriva lenta + ruido, sin componente periódica estable; autocorrelación decae monótona») describía la serie sintética del JSON, no el C20 oficial. C30 no se usa: en el archivo oficial no hay valores de C30 antes de mar 2012 (la columna trae NaN).

### 4.4. Qué haría falta para definir `c` (exactamente)

`c` dejará de ser NO_SÉ cuando se cumpla **una** de estas tres condiciones, con el criterio registrado **antes** de ejecutar:

1. **Definición documental:** un documento del Vault (o un paper) que fije `c` para la versión GRACE/nodos — valor, rango o fórmula — con un criterio independiente, es decir, derivado de la física del sistema o de primeros principios, **no** del rango P del Vault ni de la banda K_i.
2. **Medición independiente:** una medición de la escala característica del sistema que justifique un valor de `c` (p. ej., un tiempo de correlación medido de la serie, una escala de acoplamiento con unidades y procedimiento de medida), con el procedimiento de medición documentado y ejecutable por un tercero. La derivación ejecutada por el trabajo real con esta vía queda adoptada en §4.6 (mapeo D2, regla de clase de escala).
3. **Calibración externa:** una calibración de `c` contra un conjunto de sistemas de referencia **distinto** del conjunto que se va a validar, con el conjunto de calibración y el de validación separados antes de medir y sin solapamiento.

Cualquiera de las tres vías se incorpora al protocolo como versión nueva (§0.2), con la definición de `c` escrita antes de la primera ejecución que la use. **Lo que nunca define `c`:** elegir el valor que mete K_i en banda; derivarlo del rango P [1.62, 2.014] del Vault; derivarlo de un periodo formal que la DFT no sostiene; importarlo del router (c ∈ [0,1]).

### 4.5. Qué sí se puede ejecutar sin `c` (mientras siga NO_SÉ)

El bloqueo de `c` no paraliza todo. Sin `c`, una ejecución puede hacer, y debe hacer, todo esto:

- **(a)** Medir Ξ por sistema según §5 y registrarlo con su incertidumbre.
- **(b)** Calcular P con c=1 (P_c1 = τ·Ξ) y el **rango de c compatible con el documento** (c = P_doc / (τ·Ξ) para P_doc ∈ [1.62, 2.014]), como diagnóstico, sin presentarlo como medición de `c`.
- **(c)** Calcular K_i por las tres formas sobre el rango P del Vault, como control (§3.3).
- **(d)** Ejecutar la ruta B completa (§6.2), que no usa `c`.
- **(e)** Ejecutar el test contra nulo de Ξ (§6.4), que no usa `c`.
- **(f)** Congelar todo lo anterior según §7.

Lo que **no** se puede hacer sin `c`: afirmar un valor numérico de K_i por la ruta A para ningún sistema, ni afirmar que un sistema «está en banda» por la ruta A, ni cerrar G09 totalmente. El informe de una ejecución sin `c` dirá exactamente eso.

---

### 4.6. Derivación de `c` por medición independiente (vía §4.4(2)) — ADOPTADA en v2.0

Adoptado del trabajo real (`trabajo_real_pve01_2026-12-04.md` §2, propuestas §4 (a), (b), (d)), con criterio congelado antes de ejecutar (`trabajo_real_pve01/criterio_congelado_2026-12-04.md`). Es una estipulación de este trabajo, no del Vault: `c` sigue siendo NO_SÉ como definición documental (§4.1), y lo que sigue es la única derivación ejecutada, con su fundamento y sus límites declarados.

**Mapeo D2 (primario, inverso): c = 90 d / T_esc.** Fundamento: el propio §4.3 lee 1/c como la escala de tiempo en ventanas («c ≥ 11,82 implica una escala de tiempo 1/c ≤ 0,0847 ventanas ≈ 7,6 días»). Si 1/c ES la escala en ventanas, c = 90 d / T_esc. D2 es la lectura coherente con el texto del protocolo. **Mapeo control — D1 (directo): c = T_esc / 90 d**, calculado y mostrado, NO usado (D1 contradice la lectura de §4.3).

**Advertencia (parte del protocolo):** el mapeo D1 invierte el veredicto de banda. Con D2, ningún sistema de los 4 medidos cae en banda por la ruta A; con D1, 2/4 caen en banda (CO₂ 0,6159; SILSO 0,6180 saturado; GRACE 0,2818 y Óbidos 0,2018 fuera). La pertenencia a la banda NO es el criterio de comparación (§6.5); Δ lo es. El mapeo D1/D2 decide la banda, no el acuerdo: la «escala → c» contiene una elección binaria que el Vault no resuelve, y D2 se adopta solo por su fundamento textual en §4.3, no por su resultado.

**Regla de clase de escala (uniforme):** periodo dominante no trivial del DFT (excluidos picos artefacto de tendencia con periodo ≥ L/2, donde L es la longitud de la serie en días; rasgos agrupados a ±15 % en periodo; segundo rasgo distinto < 50 % del máximo) medido desde los datos; si no hay periodo dominante, tiempo de e-folding. Aplicación con los números verificados: GRACE periodo dominante 368,3 d → T_esc 368,32 d; CO₂ 363,9 d; SILSO 4.059,5 d; CAMELS 364,0 d. **Limitación registrada:** la regla mezcla clases en principio (periodo vs decorrelación); en su aplicación a los 4 sistemas actuales los cuatro usan ritmo, pero la regla conserva el e-folding como fallback y la limitación sigue declarada.

**Etiqueta obligatoria:** la ruta A con `c` derivada por §4.4(2) da K_i fuera de banda en los 4 sistemas medidos (GRACE 0,0182; CO₂ 0,1194; SILSO 0,0119; Óbidos 0,0128; todos con mapeo D2, Ξ según §5.2). Es decir, la ley tal como está afirmada (K_i ∈ [0,55, 0,62] para estos sistemas) **no es lo que la medición independiente sostiene**. Todo informe de ejecución bajo este protocolo que use la derivación de §4.6 lleva esta etiqueta, con los cuatro valores.

## 5. Ξ operativamente

### 5.1. Definición teórica (Vault) y su carencia (SÉ)

El Vault define Ξ = I_causal / ½Trκ_F (correlación causal: información causal dividida por la mitad de la traza de la métrica de Fisher). **No da procedimiento de cálculo**: no hay fórmula para I_causal desde una serie, ni para Trκ_F, ni ejemplo numérico. Esa es la carencia que este protocolo resuelve operacionalmente.

**Desambiguación obligatoria (NUEVA en v2.0 — propuesta §4 (e) del trabajo real):** el símbolo Ξ está sobrecargado en el corpus: nombra tres objetos distintos con la misma letra, y cada uso debe decir cuál es. **(i) Ξ_gradiente = |∇ ln ρ|**, el gradiente del campo (GRIMORIO, §III). **(ii) Ξ_teórico = I_causal / ½Trκ_F**, la definición del Vault (§5.1, sin procedimiento; estado en §5.5). **(iii) Ξ_operacional = autocorrelación a lag 3** (§5.2), el proxy medible de este protocolo. Ningún resultado de (iii) se presenta como medición de (ii), ni de (i), sin decirlo explícitamente. La sobrecarga sin desambiguar es la que permitió que un Ξ medido sobre una serie sintética se leyera como el Ξ teórico del TN-14.

### 5.2. Procedimiento canónico operacional (ESTIPULACIÓN del protocolo)

**Ξ operacional = autocorrelación a lag 3 de la serie sin tendencia.**

Procedimiento exacto, paso a paso (adaptado de `pve_01.py`, función `medir_xi`, ciclos 34–38: el cambio respecto a la v1.0 es el emparejamiento por meses calendario del paso 3, no por índice):

1. Tomar la serie temporal (fecha, valor), ordenada por fecha, con n ≥ 30 observaciones. Si n < 30, el sistema no admite ruta A: se registra como **SERIE_INSUFICIENTE**.
2. Restar la tendencia lineal por mínimos cuadrados (ajuste lineal sobre el **tiempo real** — meses calendario —; restar el ajuste, no solo la media).
3. Calcular la autocorrelación a lag 3 como **correlación de Pearson por pares a distancia exacta de 3 meses calendario** (solo pares presentes; sin interpolación silenciosa; los huecos se registran y el lag se calcula solo sobre pares presentes). Para otra resolución temporal, lag = número de pasos que cubre 90 días, redondeado al entero más cercano, y registrado. Para series sin huecos, esta receta coincide con la autocorrelación por índice de la v1.0; para series con huecos, no: el lag por índice es parte del error que la v1.0 cometió sobre GRACE (el cruce 2026-12-05 lo demuestra: mismo dato, distinto emparejamiento, Ξ 0,12 → 0,15; distinto dato, mismo emparejamiento, 0,12 → 0,66).
4. Registrar Ξ con 4 decimales, junto con n, lag usado, resolución temporal y el valor de la autocorrelación en lag 1 y lag 2 como control (una serie con lag 1 ≈ lag 2 ≈ lag 3 y decaimiento monótono es deriva lenta, no oscilación; se anota, no se descarta).

**Valor de referencia (SÉ):** para GRACE TN-14 V3 oficial (242 meses únicos abr 2002–ago 2025, archivo oficial sha256 `cbab4cad…`, §5.4), Ξ = 0.1203 (artículo 92 v3 §2.1, publicado, Zenodo 24754149). Reproducido por la receta canónica: 0.1216 (lag 1 0.7836; lag 2 0.4351; lag 4 −0.1090). Control por índice (receta v1.0, `verificar_diagnosticos.py`): 0.1181 (lag 1 0.7513; lag 2 0.3994; lag 4 −0.0559). Las tres recetas acuerdan dentro de 0.0035; el valor de referencia es el publicado, 0.1203. El valor 0.7100 de la v1.0 era la serie sintética del JSON y queda enterrado con ella.

### 5.3. Diferencia con la definición teórica (declarada)

La autocorrelación a lag 3 **no es** I_causal / ½Trκ_F. Es un proxy causal: mide persistencia temporal de la serie, que es la manifestación observable más simple de correlación causal, y es reproducible por cualquiera con la serie y stdlib. Diferencias que el ejecutor debe tener presentes y que el informe debe declarar:

- La autocorrelación no distingue correlación causal de correlación espuria por deriva común o por tendencia residual.
- No usa la métrica de Fisher (Trκ_F) en ningún paso: el denominador teórico no está implementado.
- El lag 3 es la ventana causal de 90 días traducida a pasos mensuales; no es una propiedad medida de la serie.

Si aparece un procedimiento para calcular I_causal y Trκ_F desde una serie, se incorpora como versión nueva del protocolo y se compara contra este proxy en los mismos sistemas, sin borrar los resultados del proxy.

### 5.4. Formato del archivo oficial GRACE (SÉ, corrección 2026-12-05)

La serie GRACE TN-14 V3 es el **archivo oficial NASA GSFC SLR** `TN14_C30_C20_GSFC_SLR.txt` (30.988 B, sha256 `cbab4cadf88d3d7172d4bba1e61761db1be6a668ddd76f40e6d3e782112f5ddf`; `https://archive.podaac.earthdata.nasa.gov/podaac-ops-cumulus-docs/gracefo/open/docs/TN-14_C30_C20_GSFC_SLR.txt`, espejo GFZ). Formato `(F7.1,F10.4,E22.13,2F8.4,E22.13,2F8.4,F8.1,F10.4)`: columna 1 = MJD del inicio de la solución; columna 2 = año y fracción de año; **columna 3 = C20 de reemplazo** (la variable medida); columna 4 = C20 − media C20 (1,0e-10); columna 5 = sigma C20 (1,0e-10); columnas 6–8 = C30, C30 − media, sigma C30; columnas 9–10 = MJD y fracción de año del fin de la solución. Media C20 del archivo: −4,841694573200e-04. La regla de parseo de mantisas de la v1.0 (§5.4 v1.0) describía una hoja de cálculo, no este archivo, y queda enterrada con ella: **no se aplica**.

Ventana usada: abril 2002–agosto 2025. El archivo trae 261 filas de solución (4 abr 2002–1 sep 2026); en ventana, 248 filas, **242 meses únicos**: 6 meses con dos soluciones (2011-10, 2012-03, 2015-04, 2016-01, 2017-05, 2019-01), en los que se usa la **media de ambas**, y 39 meses sin solución (huecos, sin rellenar). Descriptivos de la serie en ventana (media de dobles): n = 242, media = −0,0004841695714856, stdev = 1,3420e-10, mín = −0,0004841698267, máx = −0,0004841693108. Se usa **solo** la columna C20: la columna C30 no tiene valores antes de mar 2012 (NaN) y no se usa (§4.3).

---

### 5.5. Ξ teórico (AIS/Fisher): estado (NUEVO en v2.0 — propuesta §4 (c) del trabajo real)

El candidato implementado por el trabajo real (auditoría D, §2): I_causal = AIS gaussiano vía AR(p), A_X = ½·ln(σ²/σ²_resid) [nats]; Trκ_F = traza de la Fisher de los coeficientes AR(p); Ξ_candidato = A_X / (½·Tr). Estipulaciones fijadas antes de ejecutar (criterio congelado §5 + adenda): base **nats**; orden p **por BIC** (rango 1..40); parámetros en la traza **solo φ** (σ² excluida: rompería la adimensionalidad); **Fisher esperada por observación como lectura primaria** (la observada escala con n y no puede ser propiedad del sistema; se conserva como control).

**Inestabilidad declarada (SÉ):** el Ξ_candidato no es una cantidad estable. Depende de p en un factor ~8 entre p=1 y p=8 en GRACE (0,3620 → 0,0457; 0,0175 en p=20) y en un factor 10–200 en los demás sistemas; la traza crece con p mientras A_X satura, de modo que Ξ_candidato → 0 al crecer p. Depende de la lectura de Fisher en un factor n (observada ≈ esperada/n). Valores GRACE (oficial, p_BIC = 1): A_X = 0,4158 nats; Ξ_cand_exp = 0,3620; Ξ_cand_obs = 0,00150; Ξ_cand_exp / Ξ_proxy = 3,01 (el Ξ teórico ahora es 3× el proxy, no la mitad como en la v1.0: 0,46); K_i exploratorio (Ξ_cand_exp + c D2) = 0,0545. **El Ξ teórico no desbloquea la ruta A: la hunde** (en cualquier lectura, la ruta A con Ξ teórico da K_i ≈ 0). El proxy lag-3 (§5.2) sigue siendo el único Ξ operativo congelado.

## 6. Requisitos de datos y rutas

### 6.1. Ruta A — PVE-01 sin D_f (serie temporal real)

**Cuándo aplica:** solo donde exista una serie temporal real del sistema.

**Requisitos mínimos por sistema:**

- Serie temporal con n ≥ 30 observaciones, resolución temporal conocida y uniforme (o con huecos documentados y tratados explícitamente: sin interpolación silenciosa; los huecos se registran y el lag se calcula solo sobre pares presentes).
- Variable medida con unidades declaradas; fuente primaria verificable (§1.2).
- Fecha de inicio y fin de la serie; cobertura temporal registrada.
- τ = 1 ventana (90 días); lag = pasos que cubren 90 días (§5.2, paso 3).

**Procedimiento por sistema:**

1. Medir Ξ según §5.2.
2. Calcular P_c1 = τ·Ξ (con c=1) y el rango de c compatible con el documento (§4.5b), como diagnóstico.
3. **Si `c` está definido** (vía §4.4, en una versión posterior del protocolo): calcular P = τ·Ξ·c y K_i por la forma 3 (§3.3). Registrar K_i, P, c usado y su fuente.
4. **Si `c` NO está definido** (estado actual): detenerse en el paso 2. Registrar Ξ, P_c1 y el rango de c diagnóstico. No calcular K_i por la ruta A. El sistema queda en estado **RUTA_A_BLOQUEADA_POR_C**, no validado por esta ruta.
5. Test contra nulo (§6.4).

**Ejemplo de referencia (SÉ, corrección 2026-12-05):** GRACE TN-14 V3 oficial cumple todos los requisitos de la ruta A (n=242, mensual, 2002-04 → 2025-08, procedencia verificada §1.5) y aun así queda en **RUTA_A_BLOQUEADA_POR_C**: Ξ = 0.1203 publicado, P_c1 = 10.83 (τ=90 días) o 0.1203 (τ=1 ventana), rango de c diagnóstico [13.47, 16.74] para P_doc ∈ [1.62, 2.014] con τ=1 ventana. Ningún valor de K_i por ruta A es afirmable hoy para GRACE. Con `c` derivada por §4.6, K_i(A) = 0,0182, fuera de banda (§4.6, etiqueta obligatoria).

### 6.2. Ruta B — vía D_f (K_i = 0.2472 · D_f)

**Cuándo aplica:** donde solo exista D_f medida, sin serie temporal.

**Requisitos mínimos por sistema:**

- D_f medida por un procedimiento documentado (box-counting, DFA, etc.), con referencia al procedimiento y a la fuente de los datos.
- D_f medida **sin usar K_i** en ningún paso: si el procedimiento de D_f usa K_i, la ruta B es circular y el sistema queda **EXCLUIDO** de la ruta B.
- Rango declarado de D_f: el protocolo no fija un rango a priori; el ejecutor registra el D_f medido y su incertidumbre si la fuente la da.

**Procedimiento por sistema:**

1. Registrar D_f y su método.
2. Calcular K_i = 0.2472 · D_f.
3. Comparar con la banda [0.55, 0.62] y registrar dentro/fuera.
4. Test contra nulo donde aplique (§6.4).

**Advertencia (SÉ):** la ruta B no valida la ley K_i de forma independiente: K_i = 0.2472·D_f es la propia ley reescrita (0.2472 = 0.618/2.5). La ruta B mide consistencia interna (si los D_f medidos caen en banda), no confirmación independiente. El informe de ejecución debe decirlo así, sin eufemismos. La validación independiente es la ruta A; la ruta B es su contraste, no su sustituto.

**Valores de referencia (SÉ):** D_f = 2.0 → K_i = 0.4944 (fuera de banda, por debajo); D_f = 2.5 → K_i = 0.618 (techo, en banda). Los 23 CSV de nodos del zip v12.0 son resúmenes de **una fila** con D_f y K_i ya calculados, no series temporales: **no admiten ruta A**; solo admiten ruta B, y solo si el D_f que traen tiene método documentado. Un CSV de una fila sin método de D_f es **SIN_MÉTODO**, no un sistema validado por ruta B.

### 6.3. Regla de decisión por ruta

| Situación del sistema | Ruta aplicable | Estado resultante |
|---|---|---|
| Serie temporal real (n ≥ 30) + `c` definido | A | Medido por A; K_i afirmable |
| Serie temporal real (n ≥ 30) + `c` NO definido | A (parcial) | **RUTA_A_BLOQUEADA_POR_C**; Ξ medido, K_i no afirmable |
| Serie temporal real + D_f medido + `c` definido | AMBAS | Medido por ambas; comparar según §6.5 |
| Serie temporal real + D_f medido + `c` NO definido | B completa, A parcial | K_i por B; Ξ medido por A; sin comparación A↔B |
| Solo D_f medido (con método) | B | Medido por B; K_i por vía D_f |
| Solo D_f sin método | Ninguna | **SIN_MÉTODO** |
| Solo resumen de una fila (CSV nodo) sin serie ni método | Ninguna | **SIN_MÉTODO** (los 23 CSV de nodos, hoy) |
| Ni serie ni D_f | Ninguna | **SIN_DATOS** |
| Serie con n < 30 | Ninguna (A) | **SERIE_INSUFICIENTE** |

### 6.4. Test contra nulo (obligatorio en ambas rutas)

Toda ejecución incluye, por sistema y por ruta, un test contra nulo. El protocolo fija el procedimiento mínimo:

- **Ruta A:** permutación de la serie temporal (barajar el orden temporal, destruir la estructura de correlación, recalcular Ξ y, si `c` está definido, K_i). Mínimo 10.000 permutaciones. Registrar la distribución nula de Ξ, el percentil del Ξ observado y el p-valor (fracción de permutaciones con |Ξ_perm| ≥ |Ξ_obs|). Sin test de permutación, la medición de Ξ queda **SIN_CONTROL**.
- **Ruta B:** permutación de los D_f entre sistemas (o remuestreo bootstrap de D_f donde haya incertidumbre declarada), mínimo 10.000 permutaciones, registrando la distribución nula de K_i. Si los D_f no tienen incertidumbre declarada, el test se hace por permutación entre sistemas y se declara la limitación.
- **Advertencia (SÉ):** el libro afirma un test de 100.000 permutaciones con p < 10⁻⁴⁸ y R² = 0.989, pero R² es una macro hardcodeada en el tex (`\newcommand{\Rtwo}{0.989}`, l. 53) y no hay salida de ese test en el repositorio (`pve01_parcial.md` §1e.7). Este protocolo no hereda esa afirmación: cada ejecución produce su propio test con su propia salida congelada (§7).
- **GRACE, dato oficial (SÉ, 2026-12-05):** el test nulo de GRACE (n=10000, semilla 20261202, procedimiento §6.4) da p = 0,0641 (percentil 93,6; nulo media −0,0033, stdev 0,0630, p95_abs 0,1245, máx_abs 0,2548): **no supera el umbral por defecto p < 0,01 de §7.3**. En la v1.0 daba p = 0,0 porque el Ξ sintético (0,7100) estaba muy fuera del nulo. El Ξ oficial (0,1203) está dentro del rango del nulo. Se registra; no se re-elige el test por el resultado.

### 6.5. Criterio de comparación entre rutas (donde coexistan)

Cuando un sistema tenga K_i por ambas rutas (ruta A con `c` definido + ruta B), el protocolo fija la comparación **antes** de ver los números:

- **Medida de acuerdo:** diferencia relativa Δ = |K_i(A) − K_i(B)| / K_i(B), y diferencia absoluta en unidades de K_i.
- **Umbral de acuerdo (estipulación):** Δ ≤ 20 % se registra como **ACUERDO**; Δ > 20 % se registra como **DESACUERDO** y exige una sección en el informe que lo explique (método de D_f, Ξ, `c`, o error en uno de los dos). El umbral 20 % se toma del precedente de G09 (forma 3 vs D_f: +18.0 % a D_f=2.0, −5.6 % a D_f=2.5, `g09_estado_final.md`): es el orden de magnitud de la discrepancia ya observada, no un umbral derivado de teoría. Se declara como estipulación, revisable en versión nueva.
- **Regla de no-sustitución:** el acuerdo entre rutas no convierte la ruta B en validación independiente (ver §6.2). El desacuerdo no refuta la ley: refuta al menos uno de los dos procedimientos para ese sistema, y el informe debe decir cuál es el candidato a error, o declarar que no se sabe.
- **Agregación:** el acuerdo se reporta por sistema y en conjunto (fracción de sistemas en ACUERDO, mediana de Δ). No se promedian K_i de rutas distintas en un solo número sin declarar que son rutas distintas.

---

## 7. Procedimiento de congelamiento y qué cuenta como sistema validado

### 7.1. Congelamiento ANTES de ejecutar

Antes de la primera medición de una ejecución, el ejecutor congela y registra:

1. **Versión del protocolo** usada (este documento, v1.0, con su sha256).
2. **Manifiesto de sistemas**: la lista cerrada de sistemas según §1.2, con archivo_datos + sha256 + fecha de obtención por sistema. Ningún sistema se añade, quita o sustituye después del congelamiento sin abrir una ejecución nueva.
3. **Código ejecutor**: el script o scripts que implementan §3–§6, con su sha256. El código de referencia existente es `pve_01.py` (16.218 B, sha256 `d46b3f29…`, 2026-12-02); generalizarlo para N sistemas es trabajo de la ejecución, no de este protocolo, pero cualquier código nuevo debe reproducir sus resultados sobre GRACE **oficial** (Ξ = 0.1203 ± 0.003 — tolerancia que cubre la receta canónica 0.1216 y el control por índice 0.1181 —; forma 3 en banda solo para c ≥ 11.82; test nulo p = 0,0641 ± 0,005 con n=10000, semilla 20261202) como test de regresión antes de usarse. El valor 0.7100 de la v1.0 queda **prohibido** como test de regresión: era la serie sintética.
4. **Semillas**: toda aleatoriedad (permutaciones §6.4, bootstrap) usa semillas fijadas y registradas.
5. **Fecha y hora de congelamiento** (zona horaria declarada).

El congelamiento se materializa en un archivo `manifiesto_<ejecucion>.json` con los campos anteriores y su sha256, guardado junto a los resultados. **Una ejecución sin manifiesto congelado previo no es una ejecución PVE-01: es un cálculo exploratorio.**

### 7.2. Salida de la ejecución (qué se congela DESPUÉS)

Al terminar, el ejecutor congela:

- `resultados_<ejecucion>.json`: por sistema, todos los campos de §1.2 + Ξ (ruta A), P_c1, rango de c diagnóstico, `c` usado y su fuente (si definido), K_i por forma 3 y por formas 1/2 como control, K_i por ruta B, estado según §6.3, test contra nulo (§6.4), Δ entre rutas (§6.5).
- `informe_<ejecucion>.md`: interpretación en prosa, con los veredictos por sistema y en conjunto, las carencias y lo que falta (§7.5).
- sha256 de cada archivo de salida, registrados en el manifiesto.

### 7.3. Qué cuenta como sistema validado

Un sistema cuenta como **VALIDADO** por PVE-01 si y solo si cumple **todas** estas condiciones:

1. Está registrado en el manifiesto congelado antes de ejecutar (§7.1).
2. Tiene K_i medido por la **ruta A** con `c` definido por una vía de §4.4 (no por ajuste), Ξ medido según §5.2, y test contra nulo superado según el criterio que la ejecución fijó antes de medir (p-valor y umbral registrados en el manifiesto; por defecto p < 0.01).
3. Su K_i cae en la banda [0.55, 0.62] **o** fuera de ella con explicación registrada: un sistema fuera de banda con procedimiento correcto es un sistema validado-fuera-de-banda, no un sistema descartado. Lo que invalida un sistema es el procedimiento, no el resultado.

Un sistema con K_i solo por ruta B es **MEDIDO_POR_Df**, no validado por PVE-01. Un sistema en **RUTA_A_BLOQUEADA_POR_C** no es validado ni refutado: es pendiente.

### 7.4. Qué cuenta como ejecución válida

Una ejecución es válida si: usó una versión congelada del protocolo; congeló manifiesto, código y semillas antes de medir; excluyó las 300 plantillas Allen (§1.4); aplicó el test contra nulo (§6.4); y congeló sus salidas con sha256 (§7.2). Una ejecución válida puede concluir «0 sistemas validados» (hoy, sin `c`, ese es el resultado esperado por ruta A): eso es un resultado, no un fracaso.

### 7.5. Contenido obligatorio del informe de ejecución

- N de sistemas registrados, por estado (§6.3).
- N validados (§7.3), N medidos por D_f, N bloqueados por `c`, N excluidos con motivo.
- Tabla de acuerdo A↔B (§6.5) donde coexistan.
- Veredicto global en una frase, con nivel epistémico.
- Carencias encontradas y qué haría falta para la siguiente ejecución.
- **Prohibido en el informe:** afirmar «48/48 nodos verificados» o cualquier N heredado sin artefacto; afirmar un K_i por ruta A sin `c` definido; presentar la ruta B como validación independiente.

---

## 8. Qué NO hace el protocolo (límites declarados)

1. **No define `c`.** Es el límite central (§4). Mientras `c` sea NO_SÉ, la ruta A no produce valores de K_i.
2. **No elige entre las formas por evidencia.** La forma 3 es estipulación congelada (§3.3), no hallazgo. Si la evidencia futura la contradice, se revisa el protocolo, no los datos.
3. **No implementa Ξ teórica.** El proxy de autocorrelación (§5.2) no es I_causal / ½Trκ_F. La definición teórica sigue sin procedimiento.
4. **No crea la lista de 350 sistemas.** Ninguna ejecución bajo este protocolo puede afirmar ese N sin construir primero la lista (§1.3).
5. **No valida la ley K_i por la ruta B.** La ruta B es consistencia interna, no confirmación independiente (§6.2).
6. **No toca el corpus, el libro, MIU vivo ni ningún dato existente.** El protocolo solo lee. La ejecución escribe solo sus propios archivos de salida (§7.2).
7. **No reproduce la afirmación «48/48 nodos verificados» del Vault.** Esa afirmación no tiene artefacto (C-137, SÉ; búsqueda GitHub 2026-12-02 de `48/48 repo:Jaime393/MIU` = 0 hits). Este protocolo no la verifica, no la hereda y no la usa como dato de entrada. Si una ejecución futura midiera 48 sistemas, su N sería el suyo, no el del Vault.
8. **No fija el umbral del test contra nulo por teoría.** El p < 0.01 por defecto (§7.3.2) es estipulación; la ejecución puede fijar otro antes de medir, registrándolo en el manifiesto.
9. **No cubre sistemas sin datos.** Un sistema sin serie ni D_f no es «refutado»: es SIN_DATOS (§6.3).

---

## 9. Fuentes y huellas

Todas las fuentes fueron leídas enteras el 2026-12-02 para redactar este protocolo. Nada se cita de memoria.

### 9.1. Fuente primaria del Vault

- `~/workspace/memoria/anexo-vi/hidden_files/drive_ciclo33/pve01_vault.md` — copia del Vault, «00 Suelo_GRACE_Phi_PVE01.md», exportado 2026-09-25, Drive ID `1gFjC6VYFJwS-HMEn2mormjFvCJxC2E6s0afwXXEEIa0` (según docstring de `pve_01.py`). Contiene la definición de una línea de PVE-01, las 3 formas, τ = 90d, Ξ = I_causal/½Trκ_F, banda [0.55, 0.62], Ki_mean 0.585, rango P [1.62, 2.014], «48/48 nodos verificados», y la exigencia de validación independiente para HUESO #31.

### 9.2. Implementación existente

- `~/workspace/memoria/anexo-vi/pve_01.py` — 16.218 B, sha256 `d46b3f2968540225d4f4d0a4d57853b13d114cab65936a71aa9a2b22d8c85cbc` (verificado 2026-12-02). Ciclos 34–38. Contiene las 3 formas, el estimador operacional de Ξ (autocorrelación lag 3 sin tendencia), el parseo de la hoja GRACE, el barrido de c y la asíntota. Sus limitaciones 1–6 (docstring) se heredan íntegras en este protocolo.
- `~/workspace/sondeo-vivo-2026-11-24/analisis_articulo92/TN14_C30_C20_GSFC_SLR.txt` — 30.988 B, sha256 `cbab4cadf88d3d7172d4bba1e61761db1be6a668ddd76f40e6d3e782112f5ddf`. Archivo oficial NASA GSFC SLR, TN-14 V3 (Loomis y Rachlin; Loomis et al. 2020, doi 10.1029/2019GL085488). Serie GRACE TN-14 V3, 242 meses únicos abr 2002–ago 2025, columna C20. Ξ = 0.1203 (artículo 92 v3 §2.1). El archivo de la v1.0 (`memoria/anexo-vi/hidden_files/drive_ciclo34/grace_tn14_v3.json`, 173.456 B, sha256 `c05fd00f…`) era un export sintético de Google Sheets y queda enterrado con ella: no se usa.

### 9.3. Estado y cierre parcial de G09

- `~/workspace/memoria/anexo-vi/pve_01_estado.md` — ciclo 33. PVE-01 como definición de una línea + cadena de prompt; sin código ni ejecución entonces.
- `~/workspace/memoria/anexo-vi/g09_estado_final.md` — ciclos 36–38. G09 «CERRADA PARCIALMENTE»: compatible, no confirmada; rango de K_i según c (forma 3, Ξ = 0.7100 — valor v1.0, enterrado); asíntota 0.618 (corrección al ciclo 35); qué haría falta para cerrarla totalmente.
- `~/workspace/memoria/anexo-vi/c_definicion.md` — ciclo 37. Papers revisados sin `c`; candidatos c1/c2/c2'/c3 calculados y rechazados; qué haría falta para definir `c`.
- `~/workspace/memoria/anexo-vi/c20_definicion.md` — ciclo 38. C20 sin periodo dominante (DFT sin pico; autocorrelación monótona); candidatos desde C20 rechazados; C30 artefacto cuantizado.

### 9.4. Verificación de inexistencia del protocolo y de la lista

- `~/workspace/sondeo-vivo-2026-11-24/libro_investigacion/pve01_parcial.md` — 2026-12-02. §1: el protocolo ejecutable no existe; §1e: reconstrucción de lo que falta crear (base de este documento); §2: la lista de 350 no existe (23 CSV de datos, 300 plantillas idénticas md5 `76994606253159fa157e9132dd747ec6`, 327 sin archivo, 28 sin nombre); §2d: «150 sistemas» con 0 menciones; §3: veredicto explícito de inexistencia.
- `~/workspace/memoria/anexo-vi/claims.jsonl` — 1.338 líneas, sha256 `73300b83930e9b8d2c6cf83781e5aab2fd259e418203852e56547a6b9edea908`. Claims PVE-01: C-136/C-137 (definición y 48/48 sin artefacto), C-141/C-142 (implementación), C-144 (formas 1 y 2 idénticas), C-156/C-157/C-171–C-175/C-179 (c sin definir, tres documentos incompatibles), C-185/C-186, C-192–C-194 (expansión del acrónimo no en Vault), C-274, C-671, C-909.

### 9.5. Cálculos propios de este documento (2026-12-02)

Verificados por cálculo directo durante la redacción, no heredados sin comprobar:

- Formas 1/2/3 sobre P ∈ [1.62, 1.817, 2.014] (tabla §3.2): forma 1 [0.617284, 0.550358, 0.496524]; forma 2 [0.617237, 0.550316, 0.496487]; forma 3 [0.571418, 0.586197, 0.596372]; media forma 3 = 0.5847.
- 0.618 × 1.618 = 0.999924.
- Forma 3 con Ξ = 0.1203, τ = 1 ventana: c=2.0 → 0.1459; c=2.5 → 0.1805; c=4.0 → 0.2764; umbral de banda c ≥ 11.82; rango de c diagnóstico [13.47, 16.74]; P_c1 = 10.83 (τ=90 días) o 0.1203 (τ=1 ventana). (v1.0, enterrado: Ξ = 0.7100, c=2.0 → 0.5498; c=2.0025 → 0.5500; c=2.5 → 0.5835; c=4.0 → 0.6138.)
- K_i = 0.2472·D_f: D_f=2.0 → 0.4944; D_f=2.5 → 0.618.

---

## 10. Historial de versiones del protocolo

| Versión | Fecha | Cambio |
|---|---|---|
| 2.0 | 2026-12-05 | **Corrección GRACE desde el archivo oficial.** La v1.0 queda ENTERRADA (historia, no se edita): su fila GRACE medía una serie sintética (JSON de 281 filas, Ξ = 0,7100). Cambios: §1.2 campo `procedencia`; §1.5 REGLA NUEVA DE PROCEDENCIA (producto oficial o copia byte-idéntica con sha256; verificación de formato, cobertura y cruce independiente antes de medir); §3.3 advertencia (forma 3 en banda solo para c ≥ 11,82 con Ξ = 0,1203); §4.3 candidatos y región en banda recalculados (Ξ = 0,1203; umbral 11,82) y periodo anual del C20 oficial; §4.4(2) remite a §4.6; §4.6 ADOPTADO: derivación de `c` por medición independiente (mapeo D2, advertencia D1, regla de clase de escala, etiqueta obligatoria ruta A fuera de banda en los 4 sistemas); §5.1 desambiguación de Ξ (tres objetos); §5.2 receta canónica por pares en meses calendario (Ξ = 0,1203 publicado; control por índice 0,1181); §5.4 formato del archivo oficial (la regla de parseo de mantisas de la v1.0 queda enterrada); §5.5 Ξ teórico AIS/Fisher con su inestabilidad declarada; §6.1 ejemplo GRACE (n=242, Ξ = 0,1203, P_c1 = 10,83 o 0,1203, rango [13,47, 16,74]); §6.4 test nulo GRACE p = 0,0641 (no supera p < 0,01); §7.1 test de regresión sobre el oficial (Ξ = 0,1203 ± 0,003; forma 3 en banda solo c ≥ 11,82); §9.2 fuente oficial; §9.5 cálculos con Ξ = 0,1203. `c` sigue NO_SÉ; la ruta A sigue bloqueada por `c`. |
| 1.0 | 2026-12-02 | Documento nuevo. Fija: definición de sistema (§1), forma 3 como única fórmula por estipulación (§3.3), `c` = NO_SÉ con las tres vías para definirlo (§4), Ξ operacional = autocorrelación lag 3 (§5.2), rutas A y B con regla de decisión y criterio de comparación (§6), congelamiento antes de ejecutar (§7), límites (§8). No ejecuta nada. ENTERRADA 2026-12-05 (v2.0). |

---

ρ(x) > 0.
