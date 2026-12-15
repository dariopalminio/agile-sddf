---
alwaysApply: false
type: design
id: STORY-227
slug: STORY-227-story-implement-compacto-design
title: "Design: story-implement compacto"
status: PLAN
substatus: IN-PROGRESS
parent: EPIC-034-compactar-skills-criticos-y-reportes
story: STORY-227
created: 2026-12-12
updated: 2026-12-12
related:
  - STORY-227-story-implement-compacto
  - EPIC-034-compactar-skills-criticos-y-reportes
  - STORY-223-guia-de-redaccion-lean-de-skills-y-reportes
  - STORY-226-story-implement-tasks-compacto-e-implement-report-ejecutivo
---

<!-- Referencias -->
[[STORY-227-story-implement-compacto]] · [[EPIC-034-compactar-skills-criticos-y-reportes]] · [[STORY-223-guia-de-redaccion-lean-de-skills-y-reportes]] · [[STORY-226-story-implement-tasks-compacto-e-implement-report-ejecutivo]]

## Context

Compacta `skills/story-implement/SKILL.md` (AC-1) y vuelve ejecutivo el `implement-report.md` de la vía TDD (AC-3), sin cambiar conducta ni contratos con los subagentes (Regla-1, Regla-2, AC-2, AC-4, AC-5). Es `kind: chore`.

Estado verificado en el filesystem (2026-12-12):

- `SKILL.md`: 1355 líneas, 93 374 bytes, LF (`i/lf w/lf`). Meta de AC-1: ≤ 65 361 bytes (−28 013). Tiene `triggers:` (l. 7-17); la `description` mide 303 caracteres. Último cambio: `2868f691`.
- Bytes por bloque (los mayores): `## Manejo de errores` 8 969 (45 filas); `Procedimiento — Consolidación de alcance` 7 091, de ellos ~2 400 de ejemplos (l. 181-205); Paso 4 6 015; Paso 10 5 138; esqueleto y reglas del reporte en 11b 5 345; Paso 9 4 046; Objetivo con «Qué hace / Qué NO hace» 4 043; 0c.3 4 433; Paso 6b 3 923; 11e 3 661; `## Arquitectura de delegación` 2 682; Posicionamiento 1 898; `## Salida` 1 717.
- Repeticiones: el bloque de contexto de los subagentes se escribe tres veces (Pasos 4, 9 y 10) y el bundle cuatro (Pasos 3, 4-e2e, 9 y 10); el contrato `results.json` y la propagación de los campos de rework se repiten en 0c.3 y en Arquitectura de delegación; la vía `kind: docs` se explica en siete lugares.
- Ningún subagente lee el bundle por nombre: `skill-test-evals` y `skill-master` (generadores de este repo) reciben el bloque de contexto. El contrato vive solo en este `SKILL.md` y en `evals.json` (54 casos).
- `implement-report.md` de la vía TDD archivados (n = 13, el último del 2026-10-07): mediana de 103 líneas y 8 512 bytes, máximo 233 líneas y 20 367 bytes. 9 de 13 añaden secciones no previstas en 11b (`Verificación`, `Desviaciones respecto a design.md`, `Archivos`, `Pendiente`, rondas de review…). La tabla de corrección copia `Acción requerida` de `fix-directives.md`; `## DoD IMPLEMENT` lista todos los criterios.
- STORY-226 está en `PLAN/DONE` (`verdict: APPROVED`) sin implementar: AC-3 toma su criterio de I-3 e I-4 de su `design.md` (Regla-2 y AC-2 de su historia), como prevé story.md § Notas.

Alcance: AC-1 a AC-5, Regla-1 a Regla-3, CNF-1 y CNF-2. Fuera: lo de story.md § Fuera de alcance, `README.md` (sus líneas 59, 62 y 86 siguen siendo ciertas) y el hueco previo de `story-code-review` Paso 2c (CR-002).

## Inventario de anclas

Lo que no esté en esta tabla puede reescribirse o eliminarse (guía lean de STORY-223). Las líneas de `evals.json` son las del inicio de cada caso.

| Ancla | Familia | Lector (archivo:línea) |
|---|---|---|
| `## DoD aplicable` que nombra solo `docs/guardrails/dod-story-implement.md`, sin `dod-story-checklist` | Test | `test/dod-story.test.js:554-582` (E2E-002) |
| `<!-- SDDF-FIXED-LAYOUT: v1 -->` y bloque hasta el siguiente encabezado con `REPO_ROOT`, `changes/`, `docs/templates/`, `docs/guardrails/`; ningún token legado ni «invoca/ejecuta `/skill-preflight`» | Gate | `scripts/verify-fixed-layout.js:18-20`, `:71-77` |
| Rutas de configuración entre comillas invertidas que existan en la plantilla: `implement.test_generators`, `implement.code_generators`, `implement.e2e_context`, `guardrails.dod.story.implement`, `verify.{type}` | Gate | `scripts/verify-config-contract.js:104-160` |
| Sin `APROBADA`, `Aprobada`, `review-status` ni `approved` tras `` ` ``, `:` o `=` | Gate | `scripts/verify-validation-contract.js:188-205` |
| Contrato `red-phase-status.json`: `story_id`, `generators_invoked`, `generators_skipped`, `files_generated`, `files_modified`, `red_confirmed`, `rework_round`, `rework_evidence` (`ok`/`warning`/`error`/`n/a`), `timestamp` | Eval / Contrato | `evals.json:7` (TC-001), `:685` (TC-011), `:1904`-`:2334` (TC-023 a TC-026), `:2466` (TC-027), `:3279` (TC-033) |
| Contrato `cycle-status.json`: `story_id`, `red_confirmed`, `green_confirmed`, `refactor_confirmed`, `files_generated`, `files_modified`, `dod_bloqueado`, `final_status`, `rework_round`, `out_of_scope_files`, `timestamp` | Eval / Contrato | `evals.json:135` (TC-004), `:553` (TC-010) |
| Contrato `results.json`: `status` (`ok`/`error`), `message`, `files_generated`, `files_modified`; rutas `.tmp/story-implement/{story_id}/{tipo}/`, `…/green/{layer}/`, `…/refactor/{layer}/` | Contrato | Regla-2; `evals.json:2193` (TC-025) |
| Claves de bundle y bloque de contexto: `story_id`, `testcases_path`, `story_path`, `design_path`, `e2e_context` (`framework`, `base_path`, `features_path`, `steps_path`, `pages_path`, `support_path`), `phase`, `layer`, `test_files`, `rework_round`, `fix_directives_path`, `whitelist`; línea `Salida esperada en results.json: status, message, files_generated, files_modified`; los párrafos `Instrucción de rework (RED): …` e `Instrucción de rework (GREEN/REFACTOR): …` literales | Eval / Contrato | `evals.json:553` (TC-010: `rework_round: 2`, `fix_directives_path`, `whitelist`), `:685` (TC-011: `rework_round: null`, sin `Instrucción de rework`), `:1459` (TC-019: `whitelist: []`) |
| `[INFO] Modo de ejecución: interactive` / `auto`; `¿Continuar con la Fase GREEN? (s/n)`, `¿Continuar con la Fase REFACTOR? (s/n)`, `🛑 Ciclo TDD pausado por el usuario tras Fase RED` / `GREEN` | Eval | `evals.json:349` (TC-007), `:421` (TC-008), `:494` (TC-009) |
| Rechazo de 0c.2 completo: `❌ La historia {story_id} no está en un estado válido para implementar`, `Estado actual: status: {status} / substatus: {substatus}`, las tres líneas `· PLAN/DONE`, `· IMPLEMENT/TODO`, `· IMPLEMENT/IN-PROGRESS`, `/story-plan {story_id}`; frontmatter sin status ⇒ `SPECIFY / TODO`; ausentes `🚀 Iniciando implementación`, `invocando`, `red-phase-status.json` | Eval | `evals.json:775` (TC-012), `:844` (TC-013), `:4362` (TC-046), `:4431` (TC-047), `:4960` (TC-053); `story.md:68-74` (AC-5) |
| Bloque de inicio de 0c.4: `🚀 Iniciando implementación para:`, `Estado: {…} ✓  → IMPLEMENT/IN-PROGRESS` (dos espacios), `Modo: 🔁 Modo rework (ronda {N}) — {H} hallazgo(s) bloqueante(s), {W} archivo(s) en lista blanca` / `Modo: ciclo TDD completo`, `Origen: /story-code-review (code-review-report.md)`, `Origen: /story-verify (verify-report.md) — tras /story-code-review, vuelve a pasar /story-verify`, `Origen: desconocido` | Eval | `evals.json:553` (TC-010), `:908`-`:1045` (TC-014, TC-015), `:4279` (TC-045), `:4538` (TC-048), `:5093` (TC-055) |
| Reglas y avisos de 0c.3: ronda por defecto 1 sin escribir `round`; `[WARN] fix-directives.md sin based-on reconocible — origen del rework desconocido`; `[WARN] fix-directives.md sin lista blanca — los generators recibirán whitelist vacía`; `[WARN] fix-directives.md sin tabla de hallazgos legible — continuando con 0 hallazgo(s)`; `[WARN] story.md está en IMPLEMENT/TODO sin fix-directives.md — se continúa sin modo rework (la única señal de rework es fix-directives.md)`; parseo de la lista blanca con nota (`solo lectura`); solo `fix-directives.md` activa el rework, nunca `verify-report.md` | Eval | `evals.json:1143`-`:1459` (TC-016 a TC-019), `:1675` (TC-021), `:4655`-`:4841` (TC-049 a TC-051) |
| Mensajes de los Pasos 1-3 y 8: `❌ sddf.config.yaml no encontrado`, `[WARN] No hay test_generators configurados …`, `[WARN] Sin skill declarado para tipo '<tipo>' …`, `❌ Skill '<nombre>' declarado en sddf.config.yaml no encontrado en $CLI_ROOT/skills/`, `[WARN] Skill '<nombre>' no encontrado — omitiendo tipo '<tipo>'`, `⚠️ testcases.md no encontrado — generando pruebas desde story.md y design.md`, `❌ Artefactos de especificación insuficientes (falta story.md y/o design.md)`, los de code_generators | Eval | `evals.json:57` (TC-002), `:94` (TC-003), `:1770` (TC-022) |
| `Resolución del comando de prueba`: fuente `verify.{type}`, tabla de clasificación con los motivos `tipo sin configurar en verify`, `required: false`, `command: manual`, `sin command ni command_template`, `plantilla sin archivos de prueba`; `{{test_file_path}}`; `[WARN] sddf.config.yaml declara defaults.{type}.command (esquema anterior): muévelo a verify.{type}`; `[WARN] Tipo '{tipo}' no ejecutado en {fase} — {motivo}` | Eval | `evals.json:3753`-`:4200` (TC-038 a TC-044) |
| Mensajes de RED, GREEN y REFACTOR: `✅ Tests en estado rojo (fallan correctamente) — tipo: {tipo}`, `⚠️ Los tests PASAN sin implementación …`, `✅ Fase GREEN exitosa — tipo: {tipo} (tests pasan)`, `✅ testcases.md — {count} caso(s) de tipo {PREFIX} marcados como [x]` / `[!]`, `⚠️ testcases.md — casos de tipo {PREFIX} sin marcar: tipo no ejecutado`, `❌ Fase GREEN fallida: …`, `✅ Fase REFACTOR sin regresiones — tipo: {tipo}`, `⚠️ Fase REFACTOR introdujo regresiones: {N} tests que pasaban ahora fallan` con `Tests regresados:`; prefijos `UT`, `CT`, `IT`, `API`, `E2E`, `EV`, `ST` | Eval | `evals.json:7`, `:222`, `:275` (TC-001, TC-005, TC-006), `:3753`, `:4200` (TC-038, TC-044) |
| Paso 6b y Paso 7: `❌ fix-directives.md sin tabla "Instrucciones de corrección" legible — …`, `❌ Rework sin evidencia: … requirements-coverage (#N, #M)`, `⚠️ Rework sin tests nuevos: … dimensiones presentes: {lista} — continuando con la Fase GREEN`, sin mensaje de «dimensión desconocida»; los tres `❌ Precondición RED no cumplida: …`, `[INFO] Precondición RED verificada — …` | Eval | `evals.json:1904`-`:2569` (TC-023 a TC-028), `:4655` (TC-049) |
| Consolidación de alcance: `[WARN] Sin control de versiones — el alcance se evalúa solo con el autoinforme de los generators`, `⚠️ Archivos modificados fuera de la lista blanca ({fase}):`, `   · {archivo}  ← {origen}`, `¿Aceptar estos cambios fuera de la lista blanca? (s/n)`, `🛑 Ciclo TDD detenido en Fase {fase}: cambios fuera de la lista blanca rechazados por el usuario` con `git diff --` / `git checkout --`, `[WARN] {N} archivo(s) fuera de la lista blanca en Fase {fase} — registrados en implement-report.md`; origen `{skill}` (RED) o `{skill}/{capa}` (p. ej. `skill-master/monolithic`); exclusión de entradas `solo lectura`; sin `git status` fuera de rework | Eval | `evals.json:2677`-`:3545` (TC-029 a TC-035) |
| Reporte, modo rework: encabezado `## Ciclo de corrección — ronda {N}`; subsección `### Archivos fuera de lista blanca` siempre en rework, con `\| Fase \| Archivo \| Origen \| Resolución \|`, filas `\| GREEN \| README.md \| skill-master/monolithic \| confirmado (interactivo) \|` / `registrado (--auto)` o `Ninguno`; `**Archivos nuevos:**` con viñetas `- {ruta} ({fase}, {origen})` o `Ninguno`; estado `⚠️ sin evidencia`; ninguna de las dos secciones fuera de rework | Eval / Consumidor | `evals.json:1561` (TC-020), `:2819`-`:3385` (TC-030 a TC-034); `story-code-review/SKILL.md:709`, `story-verify/SKILL.md:608` |
| `## Resumen` y `## Ciclo TDD` del reporte (D-7 de 11a los cita) | Consumidor | Paso 11a del propio skill |
| 11d: `[INFO] epic.md actualizado: [{story_id}] marcado como completado`, sección por `clave: historias`, token exacto `**{story_id}**` en línea de nivel superior, `omitiendo actualización`, aviso `/memory-system migrate --from=epic-template-v1` | Eval | `evals.json:3669`, `:3711` (TC-036, TC-037) |
| Resumen final de 11e: `── Ciclo TDD completado automáticamente (--auto) ──`, `✅ Fase RED:`, `✅ Fase GREEN:`, `✅ Fase REFACTOR:`, `✅ Ciclo TDD completado`, `🔁 Modo rework (ronda {N})`, `⚠️ {N} archivo(s) fuera de la lista blanca — ver implement-report.md › Archivos fuera de lista blanca`, `→ Ejecuta /story-code-review {story_id}`, `→ Resuelve los criterios DoD ❌ y re-ejecuta /story-implement {story_id}`, `⚠️ story.md permanece en IMPLEMENT/IN-PROGRESS por criterios DoD con ❌ …` | Eval | `evals.json:135` (TC-004), `:349`, `:421` (TC-007, TC-008) |
| Vía `kind: docs` de 0c.1b: `ℹ️ kind: docs (ADR-0024): vía ligera sin fase RED ni pruebas generadas — se delega en /story-implement-tasks <story_id>`, `→ Vía ligera completada por /story-implement-tasks — ver <$STORY_DIR>/implement-report.md`, mención de «Verificación por tarea» | Eval / Consumidor | `evals.json:5030`, `:5093` (TC-054, TC-055); `story-implement-tasks/SKILL.md` (compone esta vía) |
| Numeración: Paso 0, 0b, 0c, 0c.1, 0c.1b, 0c.2, 0c.3, 0c.4, 1-5, 6, 6b, 7, 8, 9, 9b, 10, 11, 11a-11e; `Pause-1`, `Pause-2`; `Procedimiento — Consolidación de alcance`, `Lectura de dimensiones`, `Resolución del comando de prueba`, `Validación post-escritura — Omisiones inválidas`; `$WHITELIST` en 0c.3 | Consumidor | `story-verify/SKILL.md:624` (0c.3), `docs/decisions/ADR-0022-workflows-sin-estados-buffer.md:106` (Paso 6b), remisiones internas |
| Variables de estado (`$STORY_DIR`, `$EXEC_MODE`, `$REWORK_MODE`, `$REWORK_ROUND`, `$WHITELIST`, `$WHITELIST_PATHS`, `$OUT_OF_SCOPE_LOG`, `$NEW_FILES_LOG`, `$TEST_RUNS`, `$RED_*`, `$GREEN_*`, `$REFACTOR_*`, `$DOD_BLOQUEADO`) y el resto de mensajes literales de los pasos y de `## Manejo de errores` | Conducta (Regla-1) | Remisiones internas del skill |

## Componentes Afectados

| # | Componente | Acción | Ubicación | Satisface |
|---|---|---|---|---|
| C-1 | Contrato del skill compactado | modificar | `skills/story-implement/SKILL.md` | AC-1, AC-2, AC-4, AC-5, Regla-1, Regla-2 |
| C-2 | Contrato de implement-report.md de la vía TDD (Paso 11b de C-1) | modificar | `skills/story-implement/SKILL.md` › `#### 11b` | AC-3, AC-4, Regla-3 |

Se reutilizan sin cambios `scripts/run-evals.js` (`--only`) y `scripts/cli.js install`. `README.md` no cambia.

## Interfaces

### I-1 — Frontmatter de C-1 // satisface: AC-1

Solo `name` y `description` con el escalar `>-`. La descripción actual (303 caracteres, con «story-implement», «implementar con TDD», «ciclo TDD historia» y «ciclo TDD completo») se conserva; se elimina `triggers:`.

### I-2 — Estructura de C-1 // satisface: AC-1, AC-5, Regla-1

Orden: `# Skill: /story-implement` → `## Objetivo` (≤ 5 líneas) → `## Parámetros` → `## DoD aplicable` (literal) → `## Reglas` → `## Flujo de ejecución` (Paso 0 a 11e con su numeración) → `## Manejo de errores` → `## Salida`.

- `## Parámetros`: una tabla con `{story_id}`, `--auto` y los artefactos de entrada con su obligatoriedad (`story.md` y `design.md` obligatorios; `testcases.md` fuente canónica si existe; `fix-directives.md` opcional, solo lectura; `sddf.config.yaml`). Sustituye a Posicionamiento.
- `## Reglas`: tabla de estados (tres de entrada, las transiciones de 0c.4 y 11c, rechazo del resto); reglas TDD, una por línea (pruebas primero; nueva funcionalidad no rompe tests; refactor puede ajustar tests sin cambiar los AC; DoD-ERRORs bloquean `IMPLEMENT/DONE`); `tasks.md` no guía el ciclo TDD, solo la vía `docs`; las reglas de rework son deterministas; luego las subsecciones `### Procedimiento — Consolidación de alcance (solo rework)` e `### Contrato con los subagentes` (I-3).
- Se eliminan «Qué hace / Qué NO hace», Posicionamiento, Filosofía, la nota «Concepto fundamental» de `## Flujo de ejecución` (pasa a una línea de Reglas y otra del Paso 4) y `## Arquitectura de delegación` (pasa a I-3).
- Consolidación de alcance: se conservan snapshots, «Sin control de versiones», delta, conjuntos, `Rutas permitidas`, fuera de alcance, origen y las tres ramas con sus bloques literales; se eliminan los ejemplos de las l. 181-205 (la exclusión `solo lectura` queda en la regla de `Rutas permitidas`).
- Paso 0: bloque literal. Paso 0b: tres líneas.
- 0c.2: se elimina el pseudocódigo de la precondición (la tabla de estados de Reglas lo sustituye); el bloque de rechazo queda literal y los ejemplos pasan a una línea (`SPECIFY/TODO` para frontmatter sin status).
- 0c.3: la tabla de variables se conserva con las celdas en una línea; «Propagación a los subagentes» se reduce a una remisión a I-3.
- 0c.1b: única explicación de la vía `docs`; en Manejo de errores y en Salida queda una línea cada uno.
- Pasos 3, 4, 9 y 10: remiten a I-3 para bundle y bloque de contexto; conservan sus mensajes, sus acumuladores (`$RED_FILES_*`, `$GREEN_*`, `$REFACTOR_*`) y la llamada a la Consolidación de alcance. La restricción de omisiones del Paso 4 queda como las tres condiciones válidas y una línea con los cinco motivos inválidos.
- Pasos 5, 6, 6b, 7, 8, 9b, Pause-1, Pause-2, 11a, 11c, 11d y 11e: una instrucción por línea; mensajes y bloques literales intactos; los dos formatos del resumen de 11e se conservan.
- `## Manejo de errores`: las 45 filas con su mensaje literal; la columna Acción en ≤ 12 palabras.
- `## Salida`: una línea por artefacto, sin repetir los pasos.

### I-3 — Contrato con los subagentes (en C-1) // satisface: AC-2, Regla-2

Una subsección de `## Reglas` que sustituye a la Arquitectura de delegación, a los cuatro bundles y a los tres bloques de contexto:

| Fase | Campos del bundle y del bloque de contexto | Escribe en |
|---|---|---|
| RED (Paso 4) | `story_id`, `testcases_path`, `story_path`, `design_path`, `rework_round`, `fix_directives_path`, `whitelist`; más `e2e_context` (`framework`, `base_path`, `features_path`, `steps_path`, `pages_path`, `support_path`, o `null`) solo para el tipo `e2e` | `.tmp/story-implement/{story_id}/{tipo}/results.json` |
| GREEN (Paso 9) / REFACTOR (Paso 10) | `story_id`, `phase`, `layer`, `test_files`, `story_path`, `design_path`, `rework_round`, `fix_directives_path`, `whitelist` | `.tmp/story-implement/{story_id}/green/{layer}/results.json` / `…/refactor/{layer}/results.json` |

- Invocación (ADR-0002): `Read` del `SKILL.md` del generador → `Agent` con `subagent_type: general-purpose` y prompt = SKILL.md íntegro + bloque de contexto → `results.json` en `.tmp/` → `Read` de resultados. Nunca se pasa el contexto heredado.
- Bloque de contexto: una plantilla literal con `Contexto de invocación:` y una línea `- <campo>: <valor>` por campo de la fila de su fase, más la línea `- Salida esperada en results.json: status, message, files_generated, files_modified`, que va siempre.
- Los tres campos de rework van siempre: valores de 0c.3 en rework y `null` fuera; `whitelist` es `[]` si la sección faltaba o no tiene viñetas.
- Solo con `$REWORK_MODE = true`, el bloque añade su párrafo literal: `Instrucción de rework (RED): …` en RED e `Instrucción de rework (GREEN/REFACTOR): …` en GREEN y REFACTOR, con el texto actual sin cambios.
- `results.json`: `{status: "ok"|"error", message?, files_generated, files_modified?}`; ausente ⇒ `[]`. En rework el orquestador lo une al delta de `git status --porcelain`.
- `red-phase-status.json` (Paso 6) y `cycle-status.json` (11e) conservan sus bloques JSON y campos del inventario, sin cambios.

### I-4 — Contrato de implement-report.md de la vía TDD (C-2) // satisface: AC-3, AC-4, Regla-3

El Paso 11b abre con la línea `<!-- Presupuesto: ≤ 100 líneas. Remitir por ID (#n, AC-n, TC-NN); no copiar fix-directives.md, story.md, design.md ni testcases.md; no pegar salida de comandos. -->` seguida de esta tabla, que sustituye al esqueleto actual. Secciones en este orden; solo estas:

| Sección | Condición | Forma |
|---|---|---|
| Frontmatter | siempre | `type: implement-report`, `id`, `story`, `created`, `updated` (sin cambios) |
| `# Reporte de Implementación: <story_title>` | siempre | una línea, sin el comentario de presupuesto |
| `## Resumen` | siempre | tabla `Métrica · Valor` con las 5 filas actuales (tres «Fase … confirmada» con `sí`/`no`/`no ejecutada` y los dos conteos de archivos) |
| `## Ciclo TDD` | siempre | tabla `Fase · Estado · Detalle` con las 3 filas y las reglas actuales de Detalle: un fragmento por tipo con exit code o `no ejecutado — {motivo}` |
| `## Ciclo de corrección — ronda {N}` | `$REWORK_MODE = true` | línea `- **Origen:** \`fix-directives.md\` (max-severity: {sev}) — {H} hallazgo(s) bloqueante(s)`; tabla `\| # \| Archivo:Línea \| Dimensión \| Archivos tocados \| Estado \|`, una fila por hallazgo, sin copiar `Acción requerida`; Estado `✓ aplicado` / `⚠️ sin evidencia`, nunca `❌`; línea `**Lista blanca recibida:**` con las rutas entre comillas invertidas separadas por ` · `, `(solo lectura)` tras las que lo indican en su nota, o `(vacía)` |
| `### Archivos fuera de lista blanca` | `$REWORK_MODE = true`, aunque no haya entradas | tabla `\| Fase \| Archivo \| Origen \| Resolución \|` o `Ninguno`; línea en blanco; `**Archivos nuevos:**` con viñetas `- {ruta} ({fase}, {origen})` o `Ninguno` (sin cambios) |
| `## DoD IMPLEMENT` | siempre | `**Resumen:** <N_ok>/<Total> criterios ✓` y tabla `Criterio · Estado · Observación` solo con filas `⚠️`/`❌`, observación en una línea; sin DoD, el aviso de `## DoD aplicable` en una línea |
| `## Notas` | opcional | ≤ 5 viñetas de una línea: desviaciones del diseño y comandos ejecutados como `` `<comando>` → exit <N>, <resultado en una línea> `` |

Reglas de redacción, en `## Reglas` y en el Paso 11b:

1. Presupuesto ≤ 100 líneas. Si el borrador lo supera, se acortan `## Notas` y las observaciones del DoD; nunca se omite una fila de hallazgo, de archivo fuera de lista ni de archivo nuevo.
2. Remitir a hallazgos por `#`, a criterios por `AC-n` y a casos por `TC-NN`; no copiar texto de `fix-directives.md`, `story.md`, `design.md` ni `testcases.md`.
3. Detallar solo fases fallidas o no ejecutadas, hallazgos sin evidencia y criterios DoD `⚠️`/`❌`; lo superado, en el conteo de su sección.
4. No pegar la salida de los comandos: comando, exit code y una línea de resultado.
5. No añadir secciones fuera de esta tabla ni copiar sus comentarios. Se elimina la cita final «Los tests deben ejecutarse manualmente…»: `## Ciclo TDD` ya registra qué se ejecutó.

## Flujos Clave

**Implementación:**

1. Medir la línea base de C-1: `git ls-files --eol`, `wc -c`, `wc -l`.
2. Reescribir el Paso 11b según I-4 (C-2).
3. Escribir `### Contrato con los subagentes` (I-3) y reducir los Pasos 3, 4, 9 y 10 a remisiones.
4. Compactar el resto de C-1 (I-1, I-2) sin tocar los literales del inventario.
5. Comprobar inventario y medir (V-1 a V-5).
6. Ejecutar `npm test` y `npm run verify:repository`.
7. Reinstalar: `node scripts/cli.js install --target claude-code --force` y `--target github-copilot --force`.
8. Correr los evals de CNF-1 que elija el humano (V-6, V-7).

**Rechazo (AC-5):** `story.md` en `PLAN/IN-PROGRESS` → 0c.1b no aplica (otro `kind`) → 0c.2 → bloque `❌ La historia {story_id} no está en un estado válido para implementar` con `Estado actual: status: PLAN / substatus: IN-PROGRESS`, los tres estados admitidos y `/story-plan {story_id}` → fin sin escribir `story.md` ni `.tmp/` y sin subagentes. Mismo bloque y misma fila de `## Manejo de errores`.

**Rework (AC-4):** `IMPLEMENT/TODO` + `fix-directives.md` → 0c.3 (ronda, lista blanca, hallazgos) → 0c.4 → RED, GREEN y REFACTOR con los campos de rework de I-3 y la Consolidación de alcance al cerrar cada fase → 6b → 11b escribe `## Ciclo de corrección — ronda {N}` y `### Archivos fuera de lista blanca` según I-4 → 11c.

## Puntos de Variación y Fallos

| Situación | Comportamiento | Satisface |
|---|---|---|
| Rework con muchos hallazgos o archivos nuevos | Las filas no se omiten; se acortan Notas y observaciones del DoD (I-4.1) | AC-3, AC-4 |
| Un generador nuevo necesita otro campo | Se añade a la fila de su fase en I-3 y al inventario | AC-2 |
| STORY-226 cambia su criterio antes de cerrar | I-4 se alinea en la implementación; el presupuesto es el mismo número para los dos escritores (CS-5) | AC-3, Regla-3 |
| `story-code-review` o `story-verify` cambian el encabezado de ronda | Fuera de esta historia; el encabezado queda literal y V-3 lo comprueba | AC-4 |
| C-1 queda por encima de 65 361 bytes | Recortar texto fuera del inventario (filas de Acción, notas de los pasos); nunca un ancla | AC-1 |

## Decisions

### D-01 — Mismo presupuesto que STORY-226: 100 líneas // satisface: AC-3, Regla-3

Elegida: ≤ 100 líneas. Sin rework el reporte ocupa ~45 líneas; con rework suma ~16 más una por hallazgo, archivo fuera de lista y archivo nuevo, y no admite omitir filas.
- Alternativa: 80 líneas — Descartada porque un rework de 10 hallazgos y 10 archivos nuevos llega a ~90 sin poder recortar filas.
- Alternativa: base más N líneas por hallazgo — Descartada porque R-1 de STORY-223 pide un número único y CS-5 trata los dos escritores con el mismo criterio.

### D-02 — Un único contrato con los subagentes // satisface: AC-1, AC-2, Regla-2

Elegida: la subsección I-3 con una tabla de campos por fase y una plantilla del bloque de contexto; los pasos remiten a ella.
- Alternativa: conservar los cuatro bundles y los tres bloques — Descartada porque son ~6 000 bytes de texto casi idéntico y la meta de AC-1 no se alcanza sin tocarlos.
- Alternativa: mover el contrato a `references/` — Descartada porque story.md lo deja para la épica siguiente.

### D-03 — Tabla de corrección sin `Acción requerida` y lista blanca en una línea // satisface: AC-3, AC-4

Elegida: la tabla conserva `#`, `Archivo:Línea` (de él sale `Archivos tocados`), `Dimensión` (la lee 6b) y `Estado`; la lista blanca pasa a una línea de rutas.
- Alternativa: conservar la tabla y la lista actuales — Descartada porque copian `fix-directives.md` (R-2).
- Alternativa: solo el conteo de hallazgos — Descartada porque se pierde el estado por hallazgo que lee el siguiente `story-code-review`.

### D-04 — DoD con conteo y solo filas ⚠️/❌ // satisface: AC-3

Elegida: `**Resumen:**` y solo los criterios no cumplidos, como D-05 de STORY-226. El resumen de consola de 11e no cambia (Regla-1).
- Alternativa: tabla completa — Descartada porque detalla lo que pasa (R-3).
- Alternativa: solo el conteo — Descartada porque AC-3 sigue el criterio de STORY-226, que detalla los incumplidos.

### D-05 — Eliminar los ejemplos de la Consolidación de alcance // satisface: AC-1, Regla-1

Elegida: las reglas quedan; se eliminan los ~2 400 bytes de ejemplos (guía lean: «ejemplos que repiten una regla»). Los literales que miden TC-029 a TC-035 se forman con las plantillas `{fase}`, `{archivo}`, `{origen}` y la fila de I-4.
- Alternativa: conservar el ejemplo de `solo lectura` — Descartada porque la regla de `Rutas permitidas` ya nombra la exclusión.
- Alternativa: conservar todos — Descartada porque son el mayor bloque redundante del procedimiento.

### D-06 — Verificar con comprobaciones estáticas y evals, sin fixture ejecutado // satisface: AC-2 a AC-5, CNF-1

Elegida: `grep`/`diff` del inventario y los contratos JSON (V-2 a V-5) y los evals que elija el humano (V-6). Los casos TC-046 (AC-5), TC-010 y TC-030 a TC-032 (AC-4) y TC-004 y TC-008 (AC-2) ya ejercen esta conducta.
- Alternativa: fixture `PLAN/DONE` en `changes/` como D-06 de STORY-226 — Descartada porque la vía TDD invoca `skill-test-evals` y `skill-master` como subagentes, que escribirían en `skills/` del repositorio real.
- Alternativa: un caso nuevo con `sandbox` en `evals.json` — Descartada porque añade un caso caro de mantener para una medición que SMOKE-3 ya exige (CR-001).

### D-07 — Comprobaciones efímeras, sin test nuevo // satisface: AC-1

Elegida: `wc`, `grep`, `diff`, `git diff` y una línea de `node` en el scratchpad, con el resultado en verify-report.md.
- Alternativa: un test en `test/` — Descartada porque AC-1 y CS-6 prohíben cambiar `test/`.
- Alternativa: un script en `scripts/` — Descartada porque es la épica del CLI determinista.

## Decisiones de Complejidad Justificada

Sin abstracciones nuevas: un archivo Markdown. I-3 es la única estructura añadida y sustituye a siete bloques repetidos. Estimación de AC-1: Objetivo, Posicionamiento, Filosofía y `triggers:` −5 500 B; Arquitectura y Pasos 3, 4, 9 y 10 con I-3 −11 000; Consolidación de alcance −3 200; 11b −2 300; Manejo de errores −2 900; 0c −3 100; resto de pasos −6 500 ⇒ −34 500 B, ~59 000 B en total (meta: ≤ 65 361).

## Contratos de Verificación

| # | Criterio | Método | AC |
|---|---|---|---|
| V-1 | Tamaño de C-1 | `git ls-files --eol` = `i/lf w/lf`; `wc -c` ≤ 65 361; tabla antes / después / variación de bytes y líneas | AC-1 |
| V-2 | Frontmatter de C-1 | `grep -c '^triggers:'` = 0; `description` ≤ 350 caracteres con `node`; las cuatro frases de I-1 presentes | AC-1 |
| V-3 | Anclas | `grep -F` de cada literal del inventario: todos presentes; encabezados de la numeración presentes; `grep -cE 'invoca[^.]*skill-preflight'` = 0; bloque de rechazo de 0c.2 y bloque de inicio de 0c.4 idénticos a la línea base (`git diff`) | AC-1, AC-4, AC-5, Regla-1 |
| V-4 | Contratos con los subagentes | Por cada clave de los bloques JSON de `red-phase-status.json` y `cycle-status.json` de la línea base (`git show HEAD:…`), `grep -F '"<clave>"'` en C-1; cada campo de I-3 presente en su fila; los dos párrafos `Instrucción de rework` y la línea `Salida esperada …` idénticos a la línea base | AC-2, Regla-2 |
| V-5 | Contrato del reporte | 11b contiene la línea de presupuesto de I-4; las secciones de I-4 en su orden; `## Ciclo de corrección — ronda {N}`, `### Archivos fuera de lista blanca`, `\| Fase \| Archivo \| Origen \| Resolución \|`, `**Archivos nuevos:**` y `⚠️ sin evidencia` presentes; `Acción requerida` ausente de la tabla de corrección | AC-3, AC-4, Regla-3 |
| V-6 | Evals | `npm run test:eval -- story-implement --only <casos>` con un camino feliz (p. ej. TC-008 o TC-030) y un error (p. ej. TC-046); resultado en verify-report.md | AC-2, AC-4, AC-5, CNF-1 |
| V-7 | Reporte más corto | Si el humano incluye TC-030 o TC-032 en V-6, `wc -l` y `wc -c` del `implement-report.md` que muestre la salida: ≤ 100 líneas y < 11 047 B, anotado como simulado (ver CR-001) | AC-3, CNF-2 |
| V-8 | Sin regresión | `npm test` y `npm run verify:repository` con exit 0; `git diff --stat -- test/ skills/story-implement/evals/evals.json` vacío | AC-1 |
| V-9 | Codificación | C-1 en UTF-8 sin BOM ni U+FEFF (comprobación por bytes con `node`) | — |

## Risks / Trade-offs

- [El recorte borra un ancla no inventariada] → V-6 y V-8 lo detectan; se restaura el literal.
- [Remitir a I-3 hace que el modelo omita un campo del bloque de contexto] → la plantilla lista cada campo por fase; V-6 con TC-010 o TC-011 comprueba `rework_round`, `fix_directives_path` y `whitelist`.
- [El modelo sigue añadiendo secciones libres al reporte] → I-4.5 y V-5; si V-7 falla, se ajusta la regla, no el presupuesto.
- [La línea base de reportes TDD es antigua (n = 13, hasta 2026-10-07)] → CNF-2 compara con la mediana de la épica (11 047 B), por encima de la de esos 13 (8 512 B).

## Registro de Cambios (CR)

### CR-001
- **Tipo**: dependencia
- **Descripción**: CNF-2 y AC-3 piden medir un reporte escrito con el skill compactado. Una ejecución real de la vía TDD en este repo invoca `skill-test-evals` y `skill-master`, que escriben en `skills/` (D-06); los evals corren en modo solo lectura y simulan el reporte. La medición real es la de SMOKE-3, que ejecuta `/story-implement` sobre una historia `PLAN/DONE` con los siete skills reinstalados.
- **Documento afectado**: story.md (CNF-2)
- **Acción requerida**: verify-report.md registra V-7 como simulado, o «no medido» si el humano no elige TC-030 ni TC-032. La medición definitiva queda en SMOKE-3 (`/epic-validate`).

### CR-002
- **Tipo**: dependencia
- **Descripción**: `story-code-review` Paso 2c extrae de `implement-report.md` la «lista de archivos generados por tarea», que el reporte de la vía TDD no tiene fuera de rework (ADR-0022:219 ya lo registra). Añadirla cambiaría el contrato del reporte, y Regla-1 lo prohíbe.
- **Documento afectado**: story.md
- **Acción requerida**: ninguna para implementar. Queda como mejora fuera de EPIC-034.
