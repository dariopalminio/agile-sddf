---
alwaysApply: false
type: design
id: STORY-203
slug: STORY-203-tamano-de-historia-conciliado-con-el-costo-de-la-epica-design
title: "Design: Tamaño de historia conciliado con el costo de la épica"
status: PLAN
substatus: IN-PROGRESS
parent: null
story: STORY-203
created: 2026-11-28
updated: 2026-11-29
related:
  - STORY-203-tamano-de-historia-conciliado-con-el-costo-de-la-epica
  - STORY-207-tipo-docs-en-la-plantilla-el-dominio-y-las-guias
---

<!-- Referencias -->
[[STORY-203-tamano-de-historia-conciliado-con-el-costo-de-la-epica]] · [[desglose-por-costo-total-y-tipo-docs]] · [[validation-contract-policy]]

## Context

ADR-0024 («Tamaño de historia: conteo de S, umbral y conciliación») ya fijó qué hay que hacer. Esta historia lo lleva a
los tres skills del ciclo SPECIFY que deciden el tamaño. El diseño solo resuelve **dónde** y **con qué forma literal**
entra cada regla en cada `SKILL.md`, y no reabre el umbral ni las vías.

Estado actual verificado en el filesystem:

| Punto | Ubicación | Qué hace hoy |
|---|---|---|
| Rúbrica de S | `skills/story-evaluation/SKILL.md:309-319` | «cantidad de escenarios Gherkin (incluyendo filas de Scenario Outline)»; la fila de score 1 tiene como señal de alerta «Tablas con ≥ 4 filas» |
| Regla crítica 2 | `skills/story-evaluation/SKILL.md:136` | S = 1 sin otra dimensión crítica → fila 3 «antes que cualquier fila de score» |
| Tabla de veredicto | `skills/story-evaluation/SKILL.md:145-152` | fila 3: S – Small = 1 → `SPLIT` |
| Plantilla del reporte | `skills/story-evaluation/assets/evaluation-output-template.md:55-64` | `## Resultado Final` con `**S – Small:** {S} / 5` |
| Disparo del split | `skills/story-specify/SKILL.md:205` | `SPLIT`, o `NEEDS-REFINEMENT` con `**S – Small:** 1 / 5` en `## Resultado Final` |
| Anti-patrón over-splitting | `skills/story-split/SKILL.md:90` | sin criterio operativo |
| Validación del corte | `skills/story-split/SKILL.md:333-349` (Paso 7) | solo INVEST por historia resultante; `--dry-run` se detiene ahí |
| Línea `Tamaño (ADR-0024)` | `docs/templates/story-template.md` y `skills/story-creation/assets/story-template.md` | **no existe aún**: la añade STORY-207 (PLAN/DONE, sin implementar), con la anotación `<!-- línea opcional · escritor: autoría manual -->` (`changes/STORY-207-…/design.md:112`) |
| Requisitos | `docs/requirements/functional/FR-031-…md:17-23`, `FR-032-…md`, `FR-034-…md` | describen la tabla de veredicto, el split y la orquestación sin conciliación |

Restricciones que condicionan el diseño:

- **G-03** (`docs/policies/validation-contract-policy.md`): vocabulario cerrado `APPROVED | NEEDS-REFINEMENT | SPLIT`
  para `story-evaluation`; `scripts/verify-validation-contract.js` lo comprueba sobre
  `evaluation-output-template.md` y prohíbe `APROBADA`, `Aprobada` y `review-status` en `skills/` y `docs/` (L-1 a L-3).
- **Principio 11** (evals primero) y **principio 14** (`npm run test:eval` manual) de `docs/constitution.md`.
- **Principio 13** (escritor único): la línea `Tamaño (ADR-0024)` tiene como escritores la autoría manual y, tras esta
  historia, `story-split` (solo la forma `excepción C-<n>`).
- `scripts/verify-eval-inventory.js` exige `cases[]` no vacío e IDs `TC-NNN` únicos en cada `evals.json`.

## Goals / Non-Goals

**Goals:**

- `/story-evaluation` concilia `S – Small = 1` por umbral, excepción documentada o decisión del PO, conserva el score de
  S y deja la evidencia en `finvest-evaluation-report.md`. // satisface: AC-1, AC-2
- La rúbrica de S cuenta un Esquema con `Ejemplos` como un escenario. // satisface: AC-4
- `/story-split` evalúa C-1 a C-4 sobre su corte antes de escribir y, con confirmación, registra la excepción en vez de
  dividir. // satisface: AC-3
- `/story-specify` no invoca `/story-split` cuando el reporte registra una conciliación. // satisface: AC-1
- La plantilla nombra `story-split` como escritor de la línea `Tamaño (ADR-0024)`, en las dos copias. // satisface: AC-3, CNF-3
- FR-031, FR-032 y FR-034 describen el comportamiento nuevo. // satisface: AC-1, AC-3, AC-4

**Non-Goals:**

- Valor de veredicto nuevo o quitar la fila 3 (ADR-0024, «Alternativas»).
- Cambiar el umbral, las rúbricas de F, I, N, V, E, T, los pesos o las filas 1, 2, 4, 5 y 6 de la tabla (CNF-2).
- Proponer fusiones al generar historias (STORY-202) ni DES-01 en `/epic-analyze`.
- Editar los reportes históricos de STORY-190 y STORY-191.
- Cambiar `/story-refine`: no lee ni escribe la línea `Tamaño (ADR-0024)`.

## Decisions

### D-1 — Forma literal de la conciliación en el reporte // satisface: AC-1, AC-2 (Regla-1, Regla-2)

Una sola línea, en `## Resultado Final`, **inmediatamente después** de `**S – Small:** {S} / 5`, y solo cuando S = 1 y
aplica una vía:

| Vía | Línea literal |
|---|---|
| Umbral | `**Conciliación de tamaño (ADR-0024):** umbral — <n> SKILL.md y <m> archivos de cambio` |
| Excepción documentada | `**Conciliación de tamaño (ADR-0024):** excepción C-<k> — <motivo>` |
| Decisión del PO | `**Conciliación de tamaño (ADR-0024):** decisión del PO — <motivo>` |

- `<n>` cuenta las rutas de la línea `Archivos de cambio` cuyo nombre de archivo es `SKILL.md`; `<m>` cuenta todas sus
  rutas salvo los archivos índice (`docs/index.md`, `docs/decisions/README.md`, `CHANGELOG.md`). Con la historia de
  esta propia historia: `umbral — 3 SKILL.md y 12 archivos de cambio`, la evidencia de la fila 1 de AC-1.
- `<motivo>` es el texto entre `— ` y ` (<YYYY-MM-DD>)` de la línea de `story.md`, sin la fecha.
- Sin vía aplicable no se escribe ninguna línea `Conciliación de tamaño` (AC-2).
- La línea se escribe aunque el veredicto lo decida la fila 2 (S = 1 junto con otra dimensión = 1): así
  `/story-specify` sabe que el tamaño ya está conciliado (ver D-5). Solo cambia el veredicto cuando aplicaría la fila 3.

**Alternativas rechazadas:**
- *Línea en `## Veredicto`*: mezcla el motivo de la fila ganadora con un dato de la dimensión S; `## Veredicto` tiene una
  sola línea por contrato (Paso 5, ítem 8).
- *Clave de frontmatter `size-conciliation:`*: amplía el frontmatter del reporte para un dato que solo lee
  `/story-specify`; ADR-0024 fija «una línea» y la ubicación del dato junto a `S – Small` es la que lee hoy
  `skills/story-specify/SKILL.md:205`.
- *Sección `## Conciliación de tamaño` propia*: una sección para una línea opcional; más ruido en el reporte.

### D-2 — Detección de las líneas de `story.md` // satisface: AC-1, AC-2 (Regla-1)

`/story-evaluation` lee, solo dentro de la sección que empieza por `## 🔗 Notas adicionales`, las líneas de lista que
empiezan por:

- `- **Archivos de cambio:**` → rutas = cada fragmento entre backticks de la línea.
- `- **Tamaño (ADR-0024):** excepción C-<k> — <motivo> (<YYYY-MM-DD>)`, con `<k>` ∈ {1, 2, 3, 4}.
- `- **Tamaño (ADR-0024):** decisión del PO — <motivo> (<YYYY-MM-DD>)`.

Reglas:

1. Las rutas citadas fuera de la línea `Archivos de cambio` no cuentan (ADR-0024: son contexto).
2. Una línea `Tamaño (ADR-0024)` que no cumple ninguna de las dos formas fijas (p. ej. `excepción C-5` o sin fecha) no
   concilia; se menciona en los comentarios de S como `⚠️ Línea Tamaño (ADR-0024) con forma no válida: <línea>`.
3. Con texto libre (sin archivo) la detección se aplica igual sobre el texto recibido.

**Alternativas rechazadas:**
- *Buscar en todo el documento*: daría falsos positivos con las citas de ADR-0024 en el contexto (como en esta misma
  historia, cuyo «Quiero» la nombra).
- *Aceptar formas aproximadas*: la forma fija es lo que hace la vía determinista y verificable con grep.

### D-3 — Orden de las vías y umbral // satisface: AC-1, AC-2 (Regla-1)

Con S = 1, `/story-evaluation` evalúa en este orden y registra la **primera** que aplica:

1. **Umbral:** existe la línea `Archivos de cambio` y `<n> ≤ 5` y `<m> ≤ 20`. Sin la línea, la vía no aplica (Regla-1).
2. **Excepción documentada:** línea `Tamaño (ADR-0024): excepción C-<k>` válida.
3. **Decisión del PO:** línea `Tamaño (ADR-0024): decisión del PO` válida; aplica también por encima del umbral.

ADR-0024 cuenta solo los cambios de complejidad local o estructural, pero la línea `Archivos de cambio` no declara
complejidad. `/story-evaluation` cuenta **todas** las rutas no índice como local o estructural: es una cota superior,
así que la vía del umbral nunca concilia una historia que de verdad lo supera. Una historia que lo supera solo por
cambios mecánicos usa la excepción o la decisión del PO.

**Alternativas rechazadas:**
- *Que `/story-evaluation` clasifique la complejidad de cada ruta*: inferencia no determinista desde el texto de la
  historia, y ADR-0024 prohíbe inferir superficie.
- *Orden PO → excepción → umbral*: la evidencia automática (conteos) es más útil para auditar que el motivo humano, y
  el orden del ADR es umbral, excepción, PO.

### D-4 — Aplicación en el Paso 3 y el Paso 4 de `/story-evaluation` // satisface: AC-1, AC-2 (Regla-2)

- **Regla crítica 2** (Paso 3) pasa a: «Si S – Small = 1 y ninguna otra dimensión INVEST = 1, aplica la fila 3 del
  Paso 4 antes que cualquier fila de score, salvo que el tamaño esté conciliado (Paso 3b): entonces la fila 3 no aplica
  y el veredicto sale de las filas 4 a 6».
- **Paso 3b nuevo — Conciliar el tamaño (ADR-0024):** se ejecuta solo si S = 1. Aplica D-2 y D-3 y fija
  `conciliacion = <vía> — <evidencia>` o vacío.
- **Tabla del Paso 4:** la condición de la fila 3 pasa a «S – Small = 1 sin conciliación de tamaño (Paso 3b)». Las
  demás filas y la columna de veredictos no cambian (G-03, CNF-2). No se añade fila nueva.
- **Paso 5:** ítem nuevo «Si `conciliacion` no está vacía, escribir su línea (D-1) tras `**S – Small:** 1 / 5` en
  `## Resultado Final`; la recomendación de S en «Comentarios» cita la vía y no propone dividir».
- El score de S se conserva: `**S – Small:** 1 / 5` y el `INVEST_Score` lo incluyen.

**Alternativas rechazadas:**
- *Subir S a 2 cuando hay conciliación*: es lo que hicieron a mano STORY-187/188/193; ADR-0024 exige conservar el score.
- *Fila 3b en la tabla con veredicto `APPROVED`*: salta las filas 4-6 y aprobaría una historia con FINVEST < 4.0.

### D-5 — Rúbrica de S: Esquemas como un escenario // satisface: AC-4 (Regla-3)

En `#### S – Small (Tamaño)`:

- La frase de señal primaria pasa a: «Usar como señal primaria el número de escenarios Gherkin. Un Esquema del escenario
  con `Ejemplos` cuenta como **un** escenario; sus filas son datos. Cada escenario con su propio `Cuando` cuenta como
  uno. Los pasos se cuentan una vez por escenario, no por fila».
- La cabecera `N° escenarios / filas Ejemplos` pasa a `N° escenarios`.
- La señal de alerta de la fila de score 1 pierde «Tablas con ≥ 4 filas» y queda `` `Y` anidados ``.
- Regla nueva bajo la tabla: «Una tabla de `Ejemplos` con ≥ 4 filas baja S **un nivel como máximo** respecto del que dan
  los escenarios, y nunca lleva S a 1 por sí sola».

Con AC-4: 3 escenarios → nivel 3; la tabla de 6 filas puede bajarlo a 2; nunca a 1.

**Alternativas rechazadas:**
- *Contar filas con peso 0,5*: inventa una aritmética que el ADR no fija.
- *Ignorar las filas del todo*: el ADR mantiene la tabla grande como señal de alerta.

### D-6 — `/story-specify`: no invocar el split con conciliación // satisface: AC-1 (Regla-5)

- **Paso 3, ítem 2:** extrae además `Conciliación de tamaño`: la línea `**Conciliación de tamaño (ADR-0024):**` de
  `## Resultado Final`, si existe.
- **Paso 4:** la condición de entrada pasa a «Si el veredicto es `SPLIT`, o es `NEEDS-REFINEMENT` y `## Resultado Final`
  contiene `**S – Small:** 1 / 5` **sin** la línea `**Conciliación de tamaño (ADR-0024):**`». Con la línea, no se
  invoca `/story-split`, se muestra `ℹ️ Tamaño conciliado (ADR-0024): <vía> — <evidencia>; no se invoca story-split.` y
  se sigue al Paso 5A si el veredicto no es `APPROVED`.
- **Paso 4, rama nueva:** si `/story-split` informa `excepción C-<k> registrada` (D-7), la historia vuelve al Paso 3 una
  vez para re-evaluarse; la re-evaluación encuentra la excepción y concilia, así que no hay bucle.
- **Paso 5B:** el rol `product-owner` no escribe ni edita la línea `Tamaño (ADR-0024)`; si propone conservar la historia
  entera, se lo dice al PO, que la escribe a mano (Regla-5).

**Alternativas rechazadas:**
- *Leer `story.md` en lugar del reporte*: duplicaría en `/story-specify` la lógica de D-2/D-3; el reporte es la fuente
  única del resultado de la evaluación.
- *Que `/story-specify` escriba la decisión del PO tras preguntar*: viola Regla-5 y el escritor único de la línea.

### D-7 — `/story-split`: Paso 7b «Criterios de costo (ADR-0024)» // satisface: AC-3 (Regla-4)

Paso nuevo entre el Paso 7 (INVEST) y el Paso 8 (guardar). La línea del `--dry-run` sale del Paso 7 y pasa al final del
Paso 7b, para que el plan previsualizado incluya el resultado.

1. **Superficie del corte:** reparte las rutas de la línea `Archivos de cambio` de la historia original entre las
   historias resultantes y clasifica la complejidad de cada ruta en cada parte (`mecánica | local | estructural`, tabla
   de ADR-0024). Sin la línea, C-1 y la cláusula de archivo de C-3 no se evalúan y el plan lo dice:
   `ℹ️ Sin línea «Archivos de cambio»: C-1 y C-3 (archivo único) no se evalúan.`
2. **Evaluación** de cada criterio sobre el corte:

   | Criterio | Se viola si |
   |---|---|
   | C-1 | dos historias resultantes comparten un archivo no índice con complejidad local o estructural en ambas, y la fusionada no supera el umbral |
   | C-2 | una parte entregada sola deja un estado que ninguna versión publicada tendría, o necesita un andamiaje que retira una hermana |
   | C-3 | una parte solo tiene cambios mecánicos, o tiene ≤ 2 ACs y un único archivo no índice |
   | C-4 | piezas de Markdown que verifica un mismo comando quedan en partes distintas |

3. **Sin violaciones:** continúa al Paso 8 sin cambios de comportamiento.
4. **Con violaciones:** no escribe nada y muestra la propuesta con forma fija:

   ```
   ⚠️ El corte propuesto viola C-<k> (ADR-0024): <motivo>
   Propuesta: no dividir <STORY-NNN> y registrar la excepción en story.md.
     (s) Sí — no dividir y registrar «Tamaño (ADR-0024): excepción C-<k>»
     (d) Dividir igualmente
     (c) Cancelar sin cambios
   ```

   Con varios criterios violados se nombra el primero en orden C-1 → C-4 y se listan los demás en `<motivo>`.
   - `s`: añade al final de `## 🔗 Notas adicionales` de `story.md` la línea
     `- **Tamaño (ADR-0024):** excepción C-<k> — <motivo> (<YYYY-MM-DD>)` y actualiza `updated:`. No crea directorios
     `STORY-*`, no renombra el original y no cambia `status`/`substatus`. Informa `✓ excepción C-<k> registrada`.
   - `d`: continúa al Paso 8 como hoy.
   - `c`: termina sin escribir.
5. La pregunta se hace también cuando lo invoca un orquestador (`/story-specify` corre en la misma sesión interactiva).
   Sin humano que responda, no escribe nada e informa `⚠️ Propuesta de no dividir (C-<k>) sin confirmar — no se escribió
   ningún archivo`.
6. Con `--dry-run`, muestra la propuesta y se detiene sin preguntar ni escribir.

Además, el anti-patrón «Over-splitting» (`skills/story-split/SKILL.md:90`) remite al Paso 7b, y «Qué NO hace» añade
«Dividir un corte que viola C-1 a C-4 de ADR-0024 sin confirmación humana».

**Alternativas rechazadas:**
- *Evaluar C-1 a C-4 antes de elegir patrón (Paso 4)*: los criterios se aplican a un corte concreto; sin corte no hay
  superficies que comparar.
- *Registrar la excepción sin preguntar*: ADR-0024 y Regla-4 exigen confirmación humana.
- *Escribir la excepción en `finvest-evaluation-report.md`*: el reporte lo reescribe cada evaluación (Paso 6.4); el
  dato tiene que vivir en `story.md`.
- *Incluir C-5*: es un aviso de épica, no un criterio de corte (ADR-0024).

### D-8 — Plantilla de historia: anotación del escritor // satisface: AC-3, CNF-3

En las dos copias, la anotación de la línea `Tamaño (ADR-0024)` que deja STORY-207 pasa de
`<!-- línea opcional · escritor: autoría manual -->` a
`<!-- línea opcional · escritor: autoría manual · story-split (solo «excepción C-<n>», con confirmación humana) -->`.
Se edita `docs/templates/story-template.md` y se copia por bytes a `skills/story-creation/assets/story-template.md`
(mismo procedimiento que D-3 de STORY-207); `git diff --no-index` entre ambas debe quedar vacío.

**Alternativas rechazadas:**
- *Dos líneas separadas por forma*: ADR-0024 fija una línea con dos formas.
- *Editar cada copia a mano*: riesgo de divergencia (CNF-3).

### D-9 — Plantilla del reporte FINVEST // satisface: AC-1, AC-2

En `evaluation-output-template.md`, tras `**S – Small:** {S} / 5`, se añade `{conciliacion_tamano}` con el comentario
`<!-- Solo con S = 1 y una vía de ADR-0024 aplicable (Paso 3b): línea «**Conciliación de tamaño (ADR-0024):** …»; si no,
retirar este marcador y el comentario. -->`. El frontmatter y `verdict: {APPROVED | NEEDS-REFINEMENT | SPLIT}` no
cambian (G-03; `verify-validation-contract.js` sigue verde).

### D-10 — Requisitos funcionales // satisface: AC-1, AC-3, AC-4

Una frase SHALL por requisito, en su `## Descripción`, y `updated:` a la fecha de implementación:

- **FR-031:** la fila S = 1 → `SPLIT` aplica «salvo conciliación de tamaño (ADR-0024: umbral, excepción documentada o
  decisión del PO), que conserva el score de S, la registra en el reporte y deja el veredicto a las filas siguientes»; y
  «un Esquema del escenario con `Ejemplos` cuenta como un escenario».
- **FR-032:** «SHALL evaluar C-1 a C-4 de ADR-0024 sobre el corte antes de escribir y, si alguno se viola, proponer no
  dividir; con confirmación humana registra la excepción en `story.md` sin crear historias».
- **FR-034:** «SHALL NOT invocar la división cuando el reporte FINVEST registra una conciliación de tamaño».

### D-11 — Evals primero // satisface: CNF-1, AC-1 a AC-4

Los casos se añaden a los `evals.json` antes de tocar cada `SKILL.md`, siguiendo el esquema existente (`id`, `name`,
`type`, `description`, `input`, `expected.contains`, `expected.not_contains`, `threshold: 0.9`). Se sube la versión
menor de cada manifiesto.

| Skill | Caso | Tipo | Entrada (resumen) | `contains` | `not_contains` | AC |
|---|---|---|---|---|---|---|
| story-evaluation | TC-012 | happy-path | 7 escenarios (S = 1), línea `Archivos de cambio` con 3 `SKILL.md` y 12 rutas, sin `Tamaño` | `**Conciliación de tamaño (ADR-0024):** umbral — 3 SKILL.md y 12 archivos de cambio`, `**S – Small:** 1 / 5` | `` **Veredicto:** `SPLIT` `` | AC-1 |
| story-evaluation | TC-013 | happy-path | 7 escenarios (S = 1), línea `Tamaño (ADR-0024): decisión del PO — conserva la reagrupación (2026-11-28)`, sin `Archivos de cambio` | `**Conciliación de tamaño (ADR-0024):** decisión del PO — conserva la reagrupación`, `**S – Small:** 1 / 5` | `` **Veredicto:** `SPLIT` `` | AC-1 |
| story-evaluation | TC-014 | edge-case | 7 escenarios (S = 1), sin ninguna de las dos líneas, resto INVEST ≥ 2 | `` **Veredicto:** `SPLIT` `` | `Conciliación de tamaño` | AC-2 |
| story-evaluation | TC-015 | edge-case | 2 escenarios independientes + 1 Esquema con 6 filas de `Ejemplos` | `3 escenarios` | `**S – Small:** 1 / 5`, `8 escenarios` | AC-4 |
| story-split | TC-004 | edge-case | historia con `Archivos de cambio` cuyo corte deja dos hermanas con cambios locales en el mismo `skills/<skill>/SKILL.md`; el usuario responde `s` | `C-1`, `Tamaño (ADR-0024):** excepción C-1`, `✓ excepción C-1 registrada` | `Archivos generados`, `← nuevo` | AC-3 |
| story-split | TC-005 | edge-case | corte cuyas partes no comparten archivos de cambio | `← nuevo` | `excepción C-` | Regla-4 (no sobre-disparar) |
| story-specify | TC-010 | edge-case | reporte `NEEDS-REFINEMENT` con `**S – Small:** 1 / 5` y `**Conciliación de tamaño (ADR-0024):** umbral — …` | `Tamaño conciliado (ADR-0024)`, `no se invoca story-split` | `▶ Invocando story-split` | AC-1 |
| story-specify | TC-011 | edge-case | historia con `Tamaño (ADR-0024): decisión del PO — …`; la evaluación concilia por decisión del PO | `decisión del PO`, `no se invoca story-split` | `▶ Invocando story-split`, `historias derivadas` | AC-1 |

`TC-004` de story-evaluation (7 escenarios distintos, sin líneas) y `TC-009` de story-specify (I = 1 y S = 1, sin
conciliación) siguen verdes sin cambios: son la regresión de AC-2 y del camino actual.

## Componentes afectados

| Componente | Acción | Ubicación | AC |
|---|---|---|---|
| Rúbrica de S | modificar | `skills/story-evaluation/SKILL.md` § «S – Small» | AC-4 |
| Regla crítica 2, Paso 3b nuevo, fila 3, Paso 5 | modificar | `skills/story-evaluation/SKILL.md` Pasos 3-5 | AC-1, AC-2 |
| Marcador `{conciliacion_tamano}` | modificar | `skills/story-evaluation/assets/evaluation-output-template.md` | AC-1, AC-2 |
| Casos TC-012 a TC-015 | modificar | `skills/story-evaluation/evals/evals.json` | AC-1, AC-2, AC-4 |
| Paso 7b, anti-patrón, «Qué NO hace» | modificar | `skills/story-split/SKILL.md` | AC-3 |
| Casos TC-004, TC-005 | modificar | `skills/story-split/evals/evals.json` | AC-3 |
| Pasos 3, 4 y 5B | modificar | `skills/story-specify/SKILL.md` | AC-1 |
| Casos TC-010, TC-011 | modificar | `skills/story-specify/evals/evals.json` | AC-1 |
| Anotación `escritor:` de `Tamaño (ADR-0024)` | modificar | `docs/templates/story-template.md`, `skills/story-creation/assets/story-template.md` | AC-3, CNF-3 |
| Descripción | modificar | `docs/requirements/functional/FR-031-…md`, `FR-032-…md`, `FR-034-…md` | AC-1, AC-3, AC-4 |

Reutilización (P3): la tabla de complejidad, el umbral y C-1 a C-4 se citan de ADR-0024, no se redefinen; la
lectura de `## Resultado Final` reutiliza la que ya hace `/story-specify` en su Paso 4; la copia por bytes de la
plantilla reutiliza el procedimiento de STORY-207.

## Interfaces

| Interfaz | Contrato | AC |
|---|---|---|
| `story.md` → `/story-evaluation` | Líneas `- **Archivos de cambio:**` y `- **Tamaño (ADR-0024):**` dentro de `## 🔗 Notas adicionales`, con las formas fijas de ADR-0024 (D-2) | AC-1, AC-2 |
| `/story-evaluation` → `finvest-evaluation-report.md` | `verdict` ∈ {APPROVED, NEEDS-REFINEMENT, SPLIT}; en `## Resultado Final`, `**S – Small:** <S> / 5` y, opcional, `**Conciliación de tamaño (ADR-0024):** <vía> — <evidencia>` (D-1) | AC-1, AC-2 |
| `finvest-evaluation-report.md` → `/story-specify` | Invoca `/story-split` solo con `SPLIT`, o `NEEDS-REFINEMENT` + `S – Small: 1 / 5`, y sin línea de conciliación (D-6) | AC-1 |
| `/story-split` → `story.md` | Con confirmación `s`: añade `- **Tamaño (ADR-0024):** excepción C-<k> — <motivo> (<YYYY-MM-DD>)` y `updated:`; nada más (D-7) | AC-3 |
| `/story-split` → `/story-specify` | Resultado `✓ excepción C-<k> registrada` → re-evaluación única (D-6) | AC-1, AC-3 |

## Esquema de datos

Sin esquema nuevo: las líneas de `story.md` y del reporte son las de ADR-0024 y D-1. Ningún frontmatter cambia.

## Flujos clave

### F-1 — Conciliación por umbral en `/story-specify` // AC-1 (fila «umbral»)

1. `/story-specify` → Paso 3 → `/story-evaluation`: S = 1 por 7 escenarios.
2. Paso 3b: línea `Archivos de cambio` con 3 `SKILL.md` y 12 rutas → vía umbral.
3. Fila 3 no aplica → filas 4-6 deciden (`APPROVED` o `NEEDS-REFINEMENT`); el reporte conserva `**S – Small:** 1 / 5` y
   escribe la línea de conciliación.
4. `/story-specify` Paso 4: hay línea de conciliación → `ℹ️ Tamaño conciliado …` → no invoca `/story-split`.

### F-2 — Conciliación por decisión del PO // AC-1 (fila «decisión del PO»)

Igual a F-1, pero sin `Archivos de cambio`: el umbral no aplica, no hay excepción y la línea `decisión del PO` concilia
con `<motivo>` como evidencia.

### F-3 — Sin vía // AC-2

S = 1, sin líneas → Paso 3b vacío → fila 3 → `SPLIT`, sin línea de conciliación → `/story-specify` invoca
`/story-split` como hoy.

### F-4 — Split que viola C-1 // AC-3

`/story-split` → Paso 7: el corte pasa INVEST → Paso 7b: dos partes con cambios locales en el mismo `SKILL.md` → C-1
violado → propuesta → `s` → línea `excepción C-1` en `story.md`, sin directorios nuevos. Si lo invocó
`/story-specify`, re-evalúa: el Paso 3b encuentra la excepción y concilia.

### F-5 — Esquema con filas // AC-4

3 escenarios → nivel 3; tabla de 6 filas → baja a 2 como máximo; S = 2 → el Paso 3b no se ejecuta.

### Degradación (P7)

- Línea `Tamaño` con forma inválida → no concilia, aviso en comentarios de S; el veredicto es el de hoy (`SPLIT`), que es
  el lado seguro.
- `/story-split` sin humano que confirme → no escribe nada (D-7.5).
- `/story-split` sin línea `Archivos de cambio` → evalúa solo C-2, C-3 (solo cambios mecánicos) y C-4, y lo informa.
- Plantilla sin la línea `Tamaño` (STORY-207 sin implementar) → la tarea de plantilla no tiene qué editar; ver Riesgos.

### Puntos de cambio (P6)

- El umbral (5 `SKILL.md`, 20 archivos) se cita una sola vez en el Paso 3b, con referencia a ADR-0024: un ADR nuevo lo
  cambia en un único lugar.
- La lista de archivos índice se cita una vez en el Paso 3b.
- Los criterios C-1 a C-4 se citan de ADR-0024 en una tabla del Paso 7b.

## Decisiones de complejidad justificada

- **Paso 3b separado** en lugar de un párrafo dentro del Paso 4: la conciliación lee `story.md`, el Paso 4 solo aplica
  una tabla; mezclarlos haría que el Paso 4 dependa del archivo de entrada.
- **Re-evaluación única en `/story-specify` tras la excepción**: sin ella, el reporte quedaría con `SPLIT` desactualizado
  y la historia pasaría al refinamiento por un motivo ya resuelto. Una sola vuelta basta porque la segunda evaluación
  concilia.
- **Cota superior de complejidad en el umbral (D-3)**: más simple que clasificar y nunca concilia de más.
- No se crea script ni prueba unitaria: los tres skills son Markdown y su prueba son los evals (principio 11).

## Contratos de verificación

| # | Criterio | Método | AC |
|---|---|---|---|
| 1 | Fila 3 condicionada y sin fila nueva | `grep -c -F "S – Small = 1 sin conciliación de tamaño" skills/story-evaluation/SKILL.md` → ≥ 1; la tabla del Paso 4 sigue con 6 filas | AC-1, AC-2 |
| 2 | Paso 3b presente con las tres vías | `grep -c -F "### Paso 3b — Conciliar el tamaño (ADR-0024)" skills/story-evaluation/SKILL.md` → `1` | AC-1 |
| 3 | Marcador en la plantilla del reporte | `grep -c -F "{conciliacion_tamano}" skills/story-evaluation/assets/evaluation-output-template.md` → `1` | AC-1 |
| 4 | Rúbrica de S sin contar filas | `grep -c -F "incluyendo filas de Scenario Outline" skills/story-evaluation/SKILL.md` → `0` | AC-4 |
| 5 | `/story-specify` excluye la conciliación | `grep -c -F "Conciliación de tamaño (ADR-0024)" skills/story-specify/SKILL.md` → ≥ 1 | AC-1 |
| 6 | Paso 7b en `/story-split` | `grep -c -F "### Paso 7b — Criterios de costo (ADR-0024)" skills/story-split/SKILL.md` → `1` | AC-3 |
| 7 | Plantillas idénticas con el escritor nuevo | `git diff --no-index --quiet docs/templates/story-template.md skills/story-creation/assets/story-template.md` → código 0; `grep -c -F "story-split (solo «excepción C-<n>»" docs/templates/story-template.md` → `1` | CNF-3 |
| 8 | Evals nuevos | `node -e` sobre los tres `evals.json` → existen TC-012…TC-015, TC-004/TC-005 y TC-010/TC-011 | CNF-1 |
| 9 | Gate | `npm test` y `npm run verify:repository` → código 0 | CNF-4 |
| 10 | Comportamiento | `npm run test:eval -- story-evaluation`, `-- story-split`, `-- story-specify` (manual, principio 14) | AC-1 a AC-4 |

## Risks / Trade-offs

- **[Dependencia de STORY-207]** La línea `Tamaño (ADR-0024)` aún no está en la plantilla (STORY-207 en PLAN/DONE). →
  La implementación de esta historia empieza después de que STORY-207 entregue la plantilla; la primera tarea lo
  comprueba con grep y, si falta, se detiene en lugar de crear la línea (su escritor es STORY-207).
- **[Cota superior del umbral]** Una historia grande con muchos cambios mecánicos no concilia por umbral. → Usa la
  excepción o la decisión del PO; es el lado seguro.
- **[Juicio en C-1 a C-4]** `/story-split` clasifica complejidad y evalúa C-2 con criterio. → Siempre con confirmación
  humana y nombrando el criterio y el motivo; nunca escribe sin `s`.
- **[Palabras prohibidas L-1/L-2]** El texto nuevo no puede usar «Aprobada»/«APROBADA». → Redactar con «aprueba» o
  `APPROVED`; el gate lo detecta.
- **[Ruido en evals]** Los evals de texto libre dependen de la redacción del modelo. → `contains` sobre líneas literales
  de forma fija (D-1, D-6, D-7), no sobre prosa.

## Open Questions

Ninguna: el umbral, las vías, las formas literales y los criterios vienen de ADR-0024, y los puntos que el ADR no fija
(ubicación de la línea en el reporte, cómputo de complejidad en el umbral, confirmación en modo orquestado,
re-evaluación tras la excepción) se deciden en D-1, D-3, D-7 y D-6.

## Autoevaluación (P9, P10)

- **Omisiones:** los 4 ACs y las 5 Reglas tienen decisión (AC-1: D-1/D-2/D-3/D-4/D-6; AC-2: D-3/D-4; AC-3: D-7/D-8;
  AC-4: D-5); los 4 CNF, en D-11, D-5, D-8 y Contratos #9.
- **Ambigüedad:** cada línea nueva tiene forma literal; la única decisión con criterio (C-1 a C-4) exige confirmación.
- **Nombres:** «conciliación de tamaño», «vía», «excepción C-<k>», «decisión del PO» y «archivos de cambio» son los de
  ADR-0024 y la historia, sin sinónimos.
- **Estructura:** sin ciclos: `story.md` → `story-evaluation` → reporte → `story-specify` → `story-split` → `story.md`
  se cierra solo por la re-evaluación única, acotada. Cada paso nuevo tiene una responsabilidad (3b concilia, 7b evalúa
  el corte, Paso 4 de specify decide invocar).

## Registro de Cambios (CR)

### CR-001

- **Tipo**: dependencia
- **Descripción**: la anotación `escritor:` que AC-3/CNF-3 piden ampliar la crea STORY-207, que está en PLAN/DONE sin
  implementar; la historia la declara como dependencia, pero no fija el orden de implementación.
- **Documento afectado**: tasks.md
- **Acción requerida**: implementar STORY-203 después de STORY-207 (o al menos después de su tarea de plantilla); la
  primera tarea de `tasks.md` verifica la precondición.

### CR-002

- **Tipo**: decisión de implementación
- **Descripción**: cuatro ajustes que D-6, D-7, D-11 y la verificación de T017 no preveían:
  1. **TC-011 de story-specify:** `not_contains` usa `dividida en historias derivadas` en lugar de
     `historias derivadas`. El resumen final del Paso 7 de `/story-specify` siempre escribe `Historias derivadas
     creadas: [lista]`, aunque la lista esté vacía, así que el literal de D-11 haría fallar el caso con un
     comportamiento correcto. `dividida en historias derivadas` es la nota que el Paso 2 pone a una historia dividida.
  2. **Aviso de conciliación en `/story-specify`:** `ℹ️ Tamaño conciliado (ADR-0024): …; no se invoca story-split.` se
     muestra en el resumen del Paso 3 con cualquier veredicto, no solo en el Paso 4. Con la conciliación, el veredicto
     puede ser `APPROVED`, y esa rama del Paso 3 pasa a la historia siguiente sin llegar al Paso 4. El Paso 4 remite al
     aviso ya mostrado.
  3. **`/story-split` con texto libre:** con la opción `s` y una entrada de tipo A no hay `story.md` que escribir; el
     Paso 7b muestra la línea para que el autor la copie a mano. «Modos de ejecución» exceptúa del modo automático la
     confirmación del Paso 7b (D-7.5).
  4. **Comando de T017:** `git diff -U0 -- skills/story-evaluation/SKILL.md | grep -c -E "^[-+]\| [12456] \|"` da `2`,
     no `0`. La fila de score 1 de la rúbrica de S (`| 1 | Épica / Demasiado grande | …`), que D-5 cambia, también
     coincide con la expresión. CNF-2 se comprobó sobre la sección del Paso 4: sus filas 1, 2, 4, 5 y 6 no cambian, y
     todos los fragmentos del diff caen en «Qué hace», los Pasos 3 a 5 y la rúbrica de S.
- **Documento afectado**: design.md (D-6, D-7, D-11) y tasks.md (T017)
- **Acción requerida**: ninguna. Aplicada en `skills/story-specify/SKILL.md`, `skills/story-specify/evals/evals.json` y
  `skills/story-split/SKILL.md` el 2026-11-29.

### CR-003

- **Tipo**: componente no previsto (rework de `/story-code-review`, ronda 1)
- **Descripción**: D-5 cambia la rúbrica de S, pero «Componentes afectados» no incluía el ejemplo de referencia que
  puntuaba S con el conteo retirado. El Caso B de `skills/story-evaluation/examples/example-rechazar.md` daba S = 1 por
  contar las 6 filas de `Ejemplos` como escenarios. Con D-5 son 3 escenarios (nivel 3), que la tabla baja a 2. El
  veredicto sigue siendo `NEEDS-REFINEMENT` por la fila 2, ahora con I, E = 1. `INVEST_Score` sube de 1.67 a 1.83,
  `FINVEST Score` de 3.1 a 3.2, y el veto cuenta 2 dimensiones con score 1, no 3.
- **Documento afectado**: design.md («Componentes afectados»)
- **Acción requerida**: ninguna. Aplicada el 2026-11-29 en `skills/story-evaluation/examples/example-rechazar.md` y, con
  aprobación humana (fuera de la lista blanca de `fix-directives.md`), en `skills/story-evaluation/SKILL.md` (lista de
  ejemplos: «fila 2: I, E = 1») y en `description` y `context` de TC-008 de `skills/story-evaluation/evals/evals.json`
  (S = 2). TC-008 conserva `id`, `name`, `contains` y `not_contains`, y `version` no cambia, porque esta historia ya la
  subió a 1.3.0.
