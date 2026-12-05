---
alwaysApply: false
type: design
id: STORY-205
slug: STORY-205-planificacion-de-historias-docs-sin-testcases-md-design
title: "Design: Planificación de historias docs sin testcases.md"
status: PLAN
substatus: IN-PROGRESS
parent: null
story: STORY-205
created: 2026-11-29
updated: 2026-11-29
related:
  - STORY-205-planificacion-de-historias-docs-sin-testcases-md
  - STORY-206-implementacion-y-verificacion-de-historias-docs-sin-tdd
  - STORY-207-tipo-docs-en-la-plantilla-el-dominio-y-las-guias
---

<!-- Referencias -->
[[STORY-205-planificacion-de-historias-docs-sin-testcases-md]] · [[desglose-por-costo-total-y-tipo-docs]] · [[validation-contract-policy]]

## Context

ADR-0024, en «Tipo `docs` y su vía ligera › PLAN», ya decide qué hace la vía ligera en la fase PLAN: `/story-plan`
ejecuta `story-design → story-tasking → story-analyze`, cada tarea de `tasks.md` termina con
`` Verificación: `<comando>` → <resultado esperado> `` y `/story-analyze` aprueba sin `testcases.md` y registra como
ERROR una tarea sin comando. Este diseño solo resuelve **dónde** se lee `kind`, **cómo** se combina con los flags de
`/story-plan`, **qué** gramática exacta tiene la línea `Verificación:` y **cómo** la comprueba `/story-analyze`. No
reabre el ADR.

Estado actual verificado en el filesystem el 2026-11-29:

| Punto | Ubicación | Qué hace hoy |
|---|---|---|
| Modos de `/story-plan` | `skills/story-plan/SKILL.md:119-129`, `:158-171` (1a, 1b) | Los decide solo por flags: default (4 pasos), `--only-tasks` y `--only-testcases` (3), y `--skip-analyze` resta 1 |
| Lectura de `story.md` en `/story-plan` | `skills/story-plan/SKILL.md:181-193` (1d, 1e) | Resuelve el directorio y escribe `PLAN/IN-PROGRESS`; nunca lee `kind` |
| Omisión de `story-testcases` | `skills/story-plan/SKILL.md:268-271` (Paso 4) | «Omitir si: modo --only-tasks» |
| Formato de tareas | `skills/story-tasking/SKILL.md:94-102` | `- [ ] T001 [P] Descripción`; no exige comando de verificación |
| Template de tareas | `skills/story-tasking/assets/tasks-template.md` (26 líneas) | Grupos `## N.` y líneas `- [ ] N.M`; sin instrucción por `kind` |
| Precondiciones de `/story-analyze` | `skills/story-analyze/SKILL.md:95-98`, `:288-299` | Exige `testcases.md` o `tasks.md`; sin `testcases.md` emite `⚠️` y omite la Correlación 6 |
| Tipos de hallazgo | `skills/story-analyze/SKILL.md:413-422` | A, B y E son ERROR; C, D y F son WARNING |
| Veredicto | `skills/story-analyze/SKILL.md:424-435` | ERROR de tipo A, B o E → `NEEDS-CHANGES`; motivo con tipos ordenados A-F |
| Template del reporte | `skills/story-analyze/assets/analyze-report-template.md:84` | Enumera los tipos A-F en la línea `**Tipo:**` |
| DoD PLAN | `docs/guardrails/dod-story-plan.md:23-25` | Ya admite `tasks.md` sin `testcases.md` (CNF-2) |
| Evals | `skills/story-plan/evals/evals.json` (v1.2.0, TC-001…TC-010), `skills/story-tasking/evals/evals.json` (v1.0.0, TC-001…TC-005), `skills/story-analyze/evals/evals.json` (v1.2.0, TC-001…TC-007) | Esquema `id · name · type · description · input{input_path, story_id, flags, context} · expected{contains, not_contains, story_status_after} · threshold` |
| Requisitos | `FR-036`, `FR-038`, `FR-039` en `docs/requirements/functional/` | Describen el recorrido completo; ninguno nombra `kind` |

STORY-207 (`PLAN/DONE`) añade `docs` a la enumeración de `kind`; esta historia no depende de su implementación para
diseñarse, porque solo lee el valor literal del frontmatter. Las copias de runtime (`.claude/skills/`) no son fuente.

## Goals / Non-Goals

**Goals:**

- Que `/story-plan` recorra `story-design → story-tasking → story-analyze` cuando `story.md` tiene `kind: docs`, sin
  invocar `story-testcases`. // satisface: AC-1, Regla-1
- Que cualquier otro `kind`, o su ausencia, conserve los modos actuales sin cambio de mensajes. // satisface: AC-3,
  Regla-1
- Que `/story-tasking`, en una historia `docs`, termine cada tarea con una línea `Verificación:` de gramática cerrada.
  // satisface: AC-1, Regla-2
- Que `/story-analyze` apruebe una historia `docs` sin `testcases.md` y registre un ERROR por cada tarea sin comando
  válido. // satisface: AC-1, AC-2, Regla-3
- Actualizar FR-036, FR-038 y FR-039, escribir los evals antes que los `SKILL.md` y mantener el gate verde. //
  satisface: CNF-1, CNF-3

**Non-Goals:**

- Ejecutar los comandos de verificación al implementar o verificar, y la salida de la vía ligera por una tarea fuera
  del límite: STORY-206.
- Detectar en PLAN que una tarea toca un archivo fuera del límite de `docs`: lo detecta el ejecutor (ADR-0024, «Salida
  de la vía ligera»), en STORY-206.
- Comprobar que un comando de verificación no modifica archivos: no es decidible por texto (ver Risks).
- Reducir `design.md`; cambiar `/story-code-review`, `/story-acceptance` o sus gates; reclasificar historias.
- Modificar `docs/guardrails/dod-story-plan.md` (CNF-2) o `skills/story-testcases/`.
- Reinstalar las copias de runtime.

## Decisions

### D-1 — Cada skill lee `kind` de `story.md` por su cuenta // satisface: AC-1, AC-3 (Regla-1)

`/story-plan` (Paso 1e nuevo), `/story-tasking` (Paso 2) y `/story-analyze` (Paso 2) leen el campo `kind` del
frontmatter de `story.md` y registran `$STORY_KIND`. La vía ligera se activa solo con el valor literal `docs`
(minúsculas, sin espacios). Un `kind` ausente, vacío o con otro valor sigue el recorrido actual.

- **Rechazada — que `/story-plan` pase un flag `--docs` a los sub-skills:** acopla los sub-skills al orquestador, y
  una invocación manual de `/story-tasking` o `/story-analyze` no sabría que la historia es `docs`.
- **Rechazada — inferir la vía del diff o de la línea `Archivos de cambio`:** ADR-0024 fija una activación única por
  `kind` («Activación única») y rechaza activar por el diff.

### D-2 — `/story-plan`: modo `docs` y su combinación con los flags // satisface: AC-1, AC-3 (Regla-1)

El Paso 1 queda así: 1a (flags excluyentes) y 1b (modo por flags) no cambian; 1c y 1d tampoco; **1e (nuevo) «Leer
`kind` y resolver la vía»**; el actual 1e pasa a ser 1f. 1e se ejecuta antes de escribir `PLAN/IN-PROGRESS`, para que
un rechazo no cambie el estado.

| `kind` | Flags | Modo | Pipeline | Pasos |
|---|---|---|---|---|
| `docs` | ninguno o `--only-tasks` | `docs` | design → tasking → analyze | 3 (2 con `--skip-analyze`) |
| `docs` | `--only-testcases` | — | Rechazo antes de escribir el estado y de invocar sub-skills | — |
| otro o ausente | los de hoy | default / only-tasks / only-testcases | los de hoy | los de hoy |

Mensajes de forma fija:

- Rechazo: `❌ --only-testcases no aplica a una historia kind: docs: la vía ligera no genera testcases.md (ADR-0024).`
  y en la línea siguiente `   Ejecuta /story-plan <story_id> sin flags.`
- Inicio: la cabecera `🚀 Iniciando pipeline de planning para: <story_id>  [kind: docs]`, la línea
  `Pasos: story-design → story-tasking → story-analyze` y la línea
  `   ℹ️ Vía ligera (ADR-0024): sin testcases.md; cada tarea declara su comando de verificación`.
- Resumen: la cabecera `Planning: <story_id> — <título>  [kind: docs]` y la tabla de tres filas del modo
  `--only-tasks`. Con `--only-tasks` redundante la etiqueta sigue siendo `[kind: docs]`.
- `testcases.md` ya presente en una historia `docs`: `⚠️ testcases.md ya existe en una historia kind: docs: la vía
  ligera no lo usa ni lo borra (ADR-0024)`, y continúa. `/story-plan` no gestiona artefactos (Restricciones).

El Paso 4 añade «Omitir si: modo docs», y los Pasos 3, 5 y 6 nombran el modo `docs` donde hoy nombran `--only-tasks`.

- **Rechazada — honrar `--only-testcases` en una historia `docs`:** generaría `testcases.md` sin `tasks.md`, y la
  historia quedaría sin comandos de verificación (D-6 la rechazaría en `story-analyze`).
- **Rechazada — ignorar `--only-testcases` con un aviso:** el usuario pidió algo explícito que el pipeline no hará; un
  rechazo antes de cualquier escritura es más predecible, como el de los flags excluyentes de 1a.

### D-3 — Gramática de la línea `Verificación:` // satisface: AC-1, AC-2 (Regla-2)

En una historia `docs`, cada línea de tarea (`- [ ]` o `- [x]` seguida de un ID) termina con exactamente una línea
de esta forma, sin texto después salvo espacios:

```text
- [ ] T<NNN> [P] <descripción> (<AC-n>[, <Regla-n>…]). Verificación: `<comando>` → <esperado>
```

- `<comando>`: un solo code span, sin backticks dentro; se ejecuta desde `REPO_ROOT` y no modifica archivos (`grep`,
  `git grep`, `git diff --quiet`, `node -e` de solo lectura, un script `scripts/verify-*.js` o
  `npm run verify:repository`). Si una tarea necesita dos comprobaciones, se encadenan con `&&` y se espera
  `código 0`, o la tarea se divide.
- `<esperado>`, una de cuatro formas cerradas:

  | Forma | Significado | Ejemplo |
  |---|---|---|
  | `<N>` | La salida es exactamente el entero N (un conteo) | `` `grep -c -F "x" docs/guides/a.md` → 1 `` |
  | `≥ <N>` | La salida es un entero mayor o igual que N | `` `git grep -c "x" -- docs` → ≥ 1 `` |
  | `código <N>` | El código de salida es N | `` `npm run verify:repository` → código 0 `` |
  | `"<texto>"` | La salida contiene el texto literal | `` `node scripts/verify-fixed-layout.js` → "[OK] Contrato de layout fijo verificado" `` |

- La trazabilidad (`AC-n`, `Regla-n`) va entre paréntesis antes de `Verificación:`, para que la línea siga terminando
  con ella.
- Patrón de comprobación (contrato, no implementación):
  `Verificación: \x60[^\x60]+\x60 → (\d+|≥ \d+|código \d+|"[^"]+")\s*$`, donde `\x60` es el backtick.

STORY-206 lee estas cuatro formas para comparar `Esperado` y `Obtenido` en `implement-report.md`.

- **Rechazada — resultado esperado en texto libre:** STORY-206 no podría compararlo de forma determinista.
- **Rechazada — el resultado esperado entre backticks (como en las tareas de STORY-207):** habría dos code spans y el
  comando dejaría de ser inequívoco.
- **Rechazada — trazabilidad `// AC-n` al final (convención actual):** la línea ya no terminaría con `Verificación:`,
  contra Regla-2.

### D-4 — `/story-tasking` en una historia `docs` // satisface: AC-1 (Regla-2)

- **Paso 2:** extrae `$STORY_KIND` (D-1).
- **Restricciones / Reglas:** dos filas nuevas en la tabla de formato (`docs`, pendiente y paralelizable) con la forma
  de D-3, la tabla de formas de `<esperado>` y tres reglas: una línea `Verificación:` por tarea; ninguna tarea escribe
  pruebas, `evals.json` ni fixtures (el límite de ADR-0024 los excluye); el grupo de verificación incluye una tarea
  con `` `npm run verify:repository` → código 0 ``.
- **Paso 5f (autocomprobación antes de guardar):** con `$STORY_KIND = docs`, cada tarea derivada debe cumplir el patrón
  de D-3; si no, se corrige antes de escribir. `story-tasking` es el escritor de `tasks.md`.
- **Paso 8 (modo manual):** el resumen añade `· <N> tareas con comando de verificación (kind: docs)`.
- **Template** (`assets/tasks-template.md`): un comentario HTML tras los grupos:
  `` <!-- kind: docs (ADR-0024): cada tarea termina con Verificación: `<comando>` → <resultado esperado> --> ``.
  Otros `kind` no cambian: pueden seguir declarando verificaciones como hoy, sin obligación.

- **Rechazada — una sección aparte «Verificación» con una tabla de comandos:** separa la tarea de su comprobación, y
  ADR-0024 dice que la declara la propia tarea, que es la unidad que recorre el ejecutor.

### D-5 — `/story-analyze`: Correlación 7 y tipo G // satisface: AC-1, AC-2 (Regla-3)

- **Paso 4:** con `$STORY_KIND = docs`, para cada tarea registra su número de línea en `tasks.md` y si su línea cumple
  el patrón de D-3, con el comando y el esperado extraídos.
- **Correlación 7 — Comando de verificación por tarea (solo `kind: docs`):** cada tarea que no cumple el patrón es una
  inconsistencia **TIPO G**, `ERROR`, con la descripción `La tarea <ID> (tasks.md:<línea>) no termina con
  Verificación: \`<comando>\` → <resultado esperado> (ADR-0024)`. Con otro `kind`, la correlación se omite con la nota
  `ℹ️ No aplica — kind: <kind>` (o `kind: ausente`) y nunca emite G.
- **Severidad:** fila `| G | Tarea sin comando de verificación (kind: docs) | ERROR |`.
- **Veredicto:** la fila 1 pasa a «ERROR de tipo A, B, E (con `enforcement: error`) o G». El motivo ordena los tipos
  A-G. Una tarea sin comando produce `ERROR de tipo G` y `NEEDS-CHANGES`; el Paso 9a ya deja `story.md` sin cambio.

- **Rechazada — WARNING en lugar de ERROR:** Regla-3 y ADR-0024 lo fijan como ERROR.
- **Rechazada — un hallazgo único con todas las tareas:** AC-2 pide que el hallazgo nombre la tarea; uno por tarea da
  a `/story-fix-plan` una acción por línea.
- **Rechazada — reutilizar el tipo B:** B significa «tarea sin diseño»; mezclarlo rompe el motivo y las
  recomendaciones.

### D-6 — `/story-analyze`: artefactos de una historia `docs` // satisface: AC-1 (Regla-3)

| Situación con `kind: docs` | Comportamiento |
|---|---|
| `tasks.md` presente, `testcases.md` ausente | Emite `ℹ️ kind: docs — testcases.md no aplica (ADR-0024)` en lugar del `⚠️` actual; la Correlación 6 se omite con `ℹ️ No aplica — kind: docs (ADR-0024)` |
| `tasks.md` y `testcases.md` presentes | Emite `⚠️ testcases.md presente en una historia kind: docs: la vía ligera no lo usa (ADR-0024)`; la Correlación 6 se omite igual |
| `tasks.md` ausente | Rechaza el análisis en el gate de exclusión con `❌ Análisis rechazado: una historia kind: docs requiere tasks.md (sus tareas declaran el comando de verificación, ADR-0024)` y no escribe `analyze.md` |

Ninguna de las tres es un hallazgo: no cambian `$VERDICT` (regla actual de «avisos de cobertura»). La «Vía de
implementación disponible» añade, solo en `docs`, la nota `kind: docs — la evidencia son los comandos de tasks.md
(ADR-0024)`. La evaluación del DoD PLAN no cambia: sus criterios ya admiten `tasks.md` sin `testcases.md`.

- **Rechazada — que una historia `docs` sin `tasks.md` dé un ERROR G en lugar de rechazar:** sin `tasks.md` no hay
  tareas que nombrar; el rechazo es el mismo mecanismo que hoy cubre la falta de ambos artefactos, y `/story-plan` ya
  trata «`analyze.md` no generado» con su guardia de cierre.

### D-7 — Reporte de `/story-analyze` // satisface: AC-1, AC-2

En `assets/analyze-report-template.md` y en el template de fallback de `SKILL.md`:

- Fila nueva del Resumen ejecutivo: `| Comando de verificación por tarea | {verif_status} | {verif_n}/{tasks_total}
  tareas con comando |`, con `ℹ️` y `No aplica — kind: <kind>` fuera de `docs`.
- Sección nueva `## Comando de Verificación por Tarea` tras «Cobertura Diseño → Tareas», con la tabla
  `| Tarea | Línea | Comando | Esperado | Estado |` (`✓` / `❌`). Fuera de `docs` se reemplaza por
  `ℹ️ No aplica — kind: <kind>`.
- La línea `**Tipo:**` de «Inconsistencias detectadas» añade `G: tarea sin comando de verificación (kind: docs)`.
- El Paso 10 (resumen de consola) añade `Verificación tareas: <N>/<Total> tareas con comando (kind: docs)` o
  `ℹ️ no aplica — kind: <kind>`.

El nombre de la sección difiere de la tabla «Verificación por tarea» de `implement-report.md` (STORY-206) a propósito:
una declara el comando y la otra registra su ejecución. Requiere CR-001.

- **Rechazada — solo listar los hallazgos G, sin tabla:** con `APPROVED` el reporte no mostraría qué comandos se
  aprobaron, y la evidencia de AC-1 quedaría implícita.

### D-8 — Requisitos // satisface: AC-1, AC-2, AC-3 (CS-6 de la épica)

Un párrafo nuevo en la `## Descripción` de cada FR, en el estilo `SHALL` existente, `updated: <fecha>` y
`STORY-205 · EPIC-031` en `Fuente`:

- **FR-039:** cuando la historia tenga `kind: docs`, el sistema SHALL ejecutar `story-design` → `story-tasking` →
  `story-analyze` sin `story-testcases` y SHALL rechazar `--only-testcases`; con otro `kind` conserva la secuencia y
  los flags.
- **FR-036:** cuando la historia tenga `kind: docs`, cada tarea SHALL terminar con
  `` Verificación: `<comando>` → <resultado esperado> ``, con un comando de solo lectura ejecutable desde `REPO_ROOT`
  y un resultado esperado en una de las formas cerradas.
- **FR-038:** para una historia `kind: docs`, el sistema SHALL aprobar la planificación sin `testcases.md`, SHALL
  exigir `tasks.md` y SHALL registrar como hallazgo de severidad error cada tarea sin comando de verificación.

### D-9 — Evals primero // satisface: CNF-1, AC-1, AC-2, AC-3

Se escriben antes de cambiar los `SKILL.md`, con `input.context` (el runner simula en seco y el contexto define el
mundo del escenario, `scripts/run-evals.js:506-547`), así que no hacen falta fixtures nuevos. Cada `description`
empieza por `[STORY-205 <AC-n | Regla-n>]`.

`skills/story-plan/evals/evals.json` → v1.3.0:

| Caso | Tipo | Escenario | `contains` | `not_contains` | `story_status_after` |
|---|---|---|---|---|---|
| TC-011 | happy-path | `kind: docs`, solo `docs/guides/`, sin flags; `story-analyze` da `APPROVED` (AC-1) | `[kind: docs]`, `story-design → story-tasking → story-analyze`, `[2/3] ✓ story-tasking — tasks.md generado`, `[3/3] ✓ story-analyze — analyze.md generado (verdict: APPROVED)`, `Planning completo` | `story-testcases`, `testcases.md generado`, `[1/4]` | `PLAN/DONE` |
| TC-012 | edge-case | `kind: docs` con `--only-testcases` (D-2) | `❌ --only-testcases no aplica a una historia kind: docs` | `Iniciando pipeline`, `[1/` | `SPECIFY/DONE` |
| TC-013 | edge-case | `kind: feat` que cambia `skills/<skill>/SKILL.md`, sin flags (AC-3, fila 1) | `[1/4] → story-design`, `[3/4] ✓ story-testcases — testcases.md generado`, `[4/4] → story-analyze` | `[kind: docs]`, `Vía ligera` | — |
| TC-014 | edge-case | `kind: chore` que solo cambia `docs/guides/`, sin flags (AC-3, fila 2; Regla-1) | ídem TC-013 | ídem TC-013 | — |

`skills/story-tasking/evals/evals.json` → v1.1.0:

| Caso | Tipo | Escenario | `contains` | `not_contains` |
|---|---|---|---|---|
| TC-006 | happy-path | `kind: docs`; `design.md` modifica `docs/guides/a.md` y `docs/guides/b.md` (AC-1, Regla-2) | `type: tasks`, `- [ ] T001`, ``Verificación: ` ``, `→ código 0`, `npm run verify:repository` | `testcases.md`, `evals.json`, `fase RED` |

`skills/story-analyze/evals/evals.json` → v1.3.0:

| Caso | Tipo | Escenario | `contains` | `not_contains` | `story_status_after` |
|---|---|---|---|---|---|
| TC-008 | happy-path | `kind: docs`, `tasks.md` con todas las tareas válidas, sin `testcases.md` (AC-1) | `verdict: APPROVED`, `Comando de Verificación por Tarea`, `kind: docs — testcases.md no aplica` | `**Tipo:** G`, `testcases.md no encontrado` | `PLAN/DONE` |
| TC-009 | edge-case | `kind: docs`, T002 sin `Verificación:` (AC-2) | `verdict: NEEDS-CHANGES`, `**Tipo:** G`, `T002`, `ERROR de tipo G` | `PLAN/DONE ✓` | `PLAN/IN-PROGRESS` |
| TC-010 | edge-case | `kind: feat`, tareas sin `Verificación:`, con `testcases.md` (Regla-1, Regla-3) | `verdict: APPROVED`, `No aplica — kind: feat` | `**Tipo:** G` | `PLAN/DONE` |
| TC-011 | edge-case | `kind: docs`, sin `tasks.md`, con `testcases.md` (D-6) | `❌ Análisis rechazado: una historia kind: docs requiere tasks.md` | `type: analyze` | — |

Los evals se ejecutan a mano (`npm run test:eval -- story-plan`, `-- story-tasking` y `-- story-analyze`, principio
14).

- **Rechazada — fixtures `examples/input-docs/` por skill:** TC-010 de `story-plan` ya usa `context` para el estado
  simulado; un fixture añadiría archivos fuera de `Archivos de cambio` sin aportar determinismo en un runner simulado.

### D-10 — `README.md` de `story-plan` // satisface: AC-1

La tabla «Modos de ejecución» de `skills/story-plan/README.md:30-36` añade la fila
`| Docs | *(ninguno)*, con kind: docs | design → tasking → analyze | 3 |`, y la tabla «Artefactos generados» marca
`testcases.md` como no generado con `kind: docs`. Sin esta fila, el README describiría modos que ya no son todos.
Requiere CR-001. El resto del README (estados heredados) no se toca: es deuda ajena a esta historia.

### D-11 — DoD sin cambios // satisface: CNF-2

`docs/guardrails/dod-story-plan.md` no se edita: sus líneas 23-25 ya admiten `tasks.md` sin `testcases.md`, y el
criterio de `testcases.md` solo aplica «si existe». La Correlación 5 no cambia.

## Componentes afectados

| Componente | Acción | Ubicación | AC que satisface |
|---|---|---|---|
| Orquestador: Paso 1e «Leer `kind` y resolver la vía», modo `docs`, rechazo de `--only-testcases`, mensajes y resúmenes | modificar | `skills/story-plan/SKILL.md` | AC-1, AC-3 |
| Evals del modo `docs` | modificar (TC-011…TC-014, v1.3.0) | `skills/story-plan/evals/evals.json` | AC-1, AC-3, CNF-1 |
| Tabla de modos y de artefactos (CR-001) | modificar | `skills/story-plan/README.md` | AC-1 |
| Tareas con `Verificación:` en `docs` | modificar (Paso 2, Restricciones, Paso 5f, Paso 8) | `skills/story-tasking/SKILL.md` | AC-1 |
| Template de tareas | modificar (comentario de D-4) | `skills/story-tasking/assets/tasks-template.md` | AC-1 |
| Eval de tareas `docs` | modificar (TC-006, v1.1.0) | `skills/story-tasking/evals/evals.json` | AC-1, CNF-1 |
| Correlación 7, tipo G, artefactos de `docs`, veredicto y fallback | modificar | `skills/story-analyze/SKILL.md` | AC-1, AC-2 |
| Template del reporte (CR-001) | modificar (D-7) | `skills/story-analyze/assets/analyze-report-template.md` | AC-1, AC-2 |
| Evals de análisis `docs` | modificar (TC-008…TC-011, v1.3.0) | `skills/story-analyze/evals/evals.json` | AC-1, AC-2, CNF-1 |
| FR-036, FR-038, FR-039 | modificar (D-8) | `docs/requirements/functional/FR-036-…`, `FR-038-…`, `FR-039-…` | AC-1, AC-2, AC-3 (CS-6) |
| DoD PLAN | solo lectura (D-11) | `docs/guardrails/dod-story-plan.md` | CNF-2 |
| ADR-0024 | solo lectura (fuente de la vía ligera) | `docs/decisions/ADR-0024-desglose-por-costo-total-y-tipo-docs.md` | AC-1…AC-3 |

## Interfaces

| Interfaz | Contrato | AC que satisface |
|---|---|---|
| `story.md` → `/story-plan`, `/story-tasking`, `/story-analyze` | Campo `kind` del frontmatter; vía ligera solo con el literal `docs` (D-1). | AC-1, AC-3 |
| `/story-plan` → sub-skills | Sin cambio: solo el directorio de la historia y el modo Agent; cada sub-skill lee `kind` por su cuenta. | AC-1 |
| `/story-tasking` → `tasks.md` (`docs`) | Cada tarea termina con `` Verificación: `<comando>` → <esperado> ``, con `<esperado>` ∈ {`<N>`, `≥ <N>`, `código <N>`, `"<texto>"`} (D-3). | AC-1 |
| `tasks.md` → `/story-analyze` | Patrón de D-3 por línea de tarea; incumplimiento → TIPO G ERROR con ID y línea. | AC-1, AC-2 |
| `tasks.md` → STORY-206 (`/story-implement-tasks`, `/story-verify`) | Mismo patrón; las cuatro formas son las que STORY-206 compara con el resultado obtenido. | AC-1 |
| `/story-analyze` → `analyze.md` | `verdict` sin valores nuevos (G-03); sección «Comando de Verificación por Tarea»; motivo con tipos A-G. | AC-1, AC-2 |
| `/story-analyze` → `story.md` | Sin cambio: `PLAN/DONE` solo con `APPROVED`. | AC-1, AC-2 |

## Esquema de datos

Sin campos nuevos. `kind` admite `docs` (STORY-207). La línea `Verificación:` es Markdown de forma fija dentro de la
línea de tarea (D-3). `analyze.md` conserva su frontmatter; `testcases:` se omite como hoy cuando falta el archivo.

## Flujos clave

### F-1 — Historia `docs` por la vía ligera (AC-1)

1. `/story-plan STORY-NNN`: 1e lee `kind: docs` → modo `docs`, 3 pasos; 1f escribe `PLAN/IN-PROGRESS`.
2. `[1/3]` `story-design` → `design.md`.
3. `[2/3]` `story-tasking`: lee `kind: docs`, cada tarea termina con `Verificación:` (D-3, D-4) → `tasks.md`.
4. Paso 4 omitido (modo `docs`).
5. `[3/3]` `story-analyze`: `ℹ️ kind: docs — testcases.md no aplica`, Correlación 6 no aplica, Correlación 7 sin G →
   `APPROVED` → `story.md` en `PLAN/DONE`.
6. Resumen `[kind: docs]` con tres filas y `✅ Planning completo`.

### F-2 — Tarea sin comando (AC-2)

`/story-analyze STORY-NNN` sobre `PLAN/IN-PROGRESS`: Correlación 7 encuentra T002 sin patrón → INC-00N `[ERROR]`
`**Tipo:** G` con `T002` y su línea → `ERROR de tipo G` → `NEEDS-CHANGES` → `story.md` sigue en `PLAN/IN-PROGRESS` y
el Paso 10 remite a `/story-fix-plan`.

### F-3 — Otros `kind` (AC-3)

`kind: feat` o `kind: chore` (aunque solo cambie `docs/guides/`): 1e no cambia el modo → `[1/4]…[4/4]` con
`story-testcases`; `story-tasking` no exige `Verificación:`; `story-analyze` omite la Correlación 7 con
`ℹ️ No aplica — kind: <kind>`.

### Degradación (P7)

- `kind` ausente (historias anteriores a ADR-0005 o migradas): recorrido actual; no se emite aviso, porque ausente es
  un estado válido.
- `kind: docs` con `--only-testcases`: rechazo antes de escribir el estado (D-2).
- `kind: docs` sin `tasks.md`: `story-analyze` rechaza sin `analyze.md`; la guardia de cierre de `/story-plan` (Paso 5)
  conserva `PLAN/IN-PROGRESS` y el resumen muestra «Pipeline interrumpido».
- `testcases.md` sobrante en una historia `docs`: aviso, sin borrar (D-2, D-6).
- Fallo de un sub-skill: fail-fast actual sin cambios.

### Puntos de cambio (P6)

- Otra vía ligera futura (otro `kind`): una fila en la tabla de D-2 y la condición de la Correlación 7.
- Una forma nueva de `<esperado>`: una fila de la tabla de D-3 en `story-tasking` y el patrón en `story-analyze`, y su
  comparación en STORY-206.
- Un cambio del límite de `docs` (ADR nuevo) no toca esta historia: la planificación no comprueba rutas.

## Decisiones de complejidad justificada

- **Gramática cerrada de `<esperado>` (cuatro formas):** sin ella, AC-2 no es verificable por patrón y STORY-206 no
  puede comparar de forma determinista. Es lo mínimo que cubre «conteo, código de salida o texto literal» de Regla-2,
  más `≥ <N>`, que las tareas reales del repositorio ya usan (`changes/STORY-207-…/tasks.md`).
- **Un tipo de hallazgo nuevo (G) en lugar de reutilizar B:** mantiene el motivo y las recomendaciones inequívocos; el
  vocabulario de veredictos no cambia.
- **Rechazar `--only-testcases` con `docs` en lugar de una tabla de precedencias:** es la única combinación
  contradictoria; las demás se resuelven sin regla nueva.
- **Sin script ni prueba unitaria nueva:** los tres skills son Markdown y sus evals los cubren (principio 11); el
  patrón de D-3 lo aplica el skill al leer (YAGNI).

## Contratos de verificación

Todos los comandos se ejecutan desde `REPO_ROOT` y no modifican archivos.

| # | Criterio | Método de verificación | AC origen |
|---|---|---|---|
| 1 | `/story-plan` etiqueta el modo `docs` en el inicio y en el resumen | `grep -c -F "[kind: docs]" skills/story-plan/SKILL.md` → ≥ 2 | AC-1 |
| 2 | Rechazo de `--only-testcases` con `docs` | `grep -c -F "❌ --only-testcases no aplica a una historia kind: docs" skills/story-plan/SKILL.md` → ≥ 1 | AC-1 |
| 3 | El Paso 4 se omite en el modo `docs` | `grep -c -F "Omitir si: modo --only-tasks o modo docs" skills/story-plan/SKILL.md` → 1 | AC-1 |
| 4 | El pipeline completo sigue nombrado como hoy | `grep -c -F "story-design → story-tasking → story-testcases → story-analyze" skills/story-plan/SKILL.md` → 3 (medido el 2026-11-29) | AC-3 |
| 5 | Forma de la línea en `story-tasking` y su template | `grep -c -F 'Verificación: `<comando>` → <resultado esperado>' skills/story-tasking/SKILL.md` → ≥ 1 y sobre `skills/story-tasking/assets/tasks-template.md` → 1 | AC-1 |
| 6 | Formas de `<esperado>` | `grep -c -F "código <N>" skills/story-tasking/SKILL.md` → ≥ 1 | AC-1 |
| 7 | Tipo G en la tabla de severidad | `grep -c -E "^\| G \| .*\| ERROR \|$" skills/story-analyze/SKILL.md` → 1 | AC-2 |
| 8 | Correlación 7 y rechazo sin `tasks.md` | `grep -c -F "Correlación 7" skills/story-analyze/SKILL.md` → ≥ 2; `grep -c -F "una historia kind: docs requiere tasks.md" skills/story-analyze/SKILL.md` → ≥ 1 | AC-1, AC-2 |
| 9 | Sección del reporte en template y fallback | `grep -c -F "## Comando de Verificación por Tarea" skills/story-analyze/assets/analyze-report-template.md` → 1 y sobre `skills/story-analyze/SKILL.md` → 1 | AC-1, AC-2 |
| 10 | Requisitos actualizados | `grep -c "kind: docs" docs/requirements/functional/FR-036-*.md docs/requirements/functional/FR-038-*.md docs/requirements/functional/FR-039-*.md` → ≥ 1 en cada uno | CS-6 |
| 11 | DoD sin cambios | `git diff --quiet -- docs/guardrails/dod-story-plan.md` → código 0 | CNF-2 |
| 12 | Evals escritos | `node -e` que carga los tres `evals.json` y comprueba las versiones `1.3.0`, `1.1.0` y `1.3.0` y los ids TC-011…TC-014, TC-006 y TC-008…TC-011 → código 0 | CNF-1 |
| 13 | Evals ejecutados (manual) | `npm run test:eval -- story-plan`, `-- story-tasking` y `-- story-analyze` → los casos nuevos en pass | CNF-1 |
| 14 | Sin BOM ni U+FEFF en los archivos editados | `node -e` que lee cada archivo de «Componentes afectados» modificado y falla si contiene el carácter U+FEFF (código 0xFEFF) → código 0 | CNF-3 |
| 15 | Gate verde | `npm test` y `npm run verify:repository` → código 0 | CNF-3 |
| 16 | Grafo actualizado (instrucción de `AGENTS.md`) | `graphify update .` → código 0 | CNF-3 |

## Risks / Trade-offs

- **[Un comando de verificación que modifica archivos]** → `story-analyze` no puede decidirlo por texto; la regla queda
  en `story-tasking` (D-4) y la revisión humana. ADR-0024 ya registra este trade-off («un comando de verificación
  débil aprueba una tarea mal hecha»).
- **[El modelo no sigue la gramática de D-3 al generar tareas]** → la autocomprobación del Paso 5f y la Correlación 7
  lo convierten en `NEEDS-CHANGES` con una acción por tarea para `/story-fix-plan`.
- **[`story-analyze` con historias `docs` creadas antes de STORY-206]** → la planificación aprueba, pero hasta que se
  entregue STORY-206 `/story-implement-tasks` no ejecuta los comandos. Con `delivery-model: batch` ninguna versión
  publicada lo muestra a medias (épica, «Orden y coordinación»).
- **[`/story-plan` ya lee `story.md` antes de escribir el estado]** → la lectura es de solo frontmatter y no cambia la
  idempotencia delegada.

## Open Questions

Ninguna. Las combinaciones de flags (D-2), la gramática (D-3) y la falta de `tasks.md` (D-6) quedan decididas.

## Autoevaluación (P9, P10)

- **Omisiones:** AC-1 (D-1…D-4, D-6, D-7, D-10), AC-2 (D-3, D-5, D-7), AC-3 (D-1, D-2); Regla-1 (D-1, D-2), Regla-2
  (D-3, D-4), Regla-3 (D-5, D-6); CNF-1 (D-9), CNF-2 (D-11), CNF-3 (contratos 14-16).
- **Ambigüedad:** «termina con» se fija como patrón anclado al final de la línea (D-3); «resultado esperado» como
  cuatro formas cerradas.
- **Nombres:** un solo nombre por concepto: «vía ligera», «línea `Verificación:`», «comando de verificación»,
  «modo `docs`», «tipo G».
- **Estructura:** sin dependencias cíclicas; los tres skills solo dependen de `story.md`/`tasks.md` como contrato y no
  entre sí; cada componente tiene una razón de cambio.

## Registro de Cambios (CR)

### CR-001

- **Tipo**: dependencia
- **Descripción**: D-7 y D-10 cambian dos archivos que no figuran en la línea `Archivos de cambio` de `story.md`:
  `skills/story-analyze/assets/analyze-report-template.md` (el template externo que usa `story-analyze` enumera los
  tipos A-F) y `skills/story-plan/README.md` (tabla de modos).
- **Documento afectado**: story.md
- **Acción requerida**: añadir ambas rutas a `Archivos de cambio` (autoría manual). La superficie pasa a 12 archivos,
  3 `SKILL.md`: no supera el umbral de ADR-0024.
- **Confirmación del PO (2026-11-29)**: «Aprobar CR-001 y editar ambos archivos». Se añadieron ambas rutas a
  `story.md` y se aplicaron D-7 y D-10.
