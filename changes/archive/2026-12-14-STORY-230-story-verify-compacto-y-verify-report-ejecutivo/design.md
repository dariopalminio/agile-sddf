---
alwaysApply: false
type: design
id: STORY-230
slug: STORY-230-story-verify-compacto-y-verify-report-ejecutivo-design
title: "Design: story-verify compacto y verify-report ejecutivo"
status: PLAN
substatus: IN-PROGRESS
parent: EPIC-034-compactar-skills-criticos-y-reportes
story: STORY-230
created: 2026-12-12
updated: 2026-12-12
related:
  - STORY-230-story-verify-compacto-y-verify-report-ejecutivo
  - EPIC-034-compactar-skills-criticos-y-reportes
  - STORY-223-guia-de-redaccion-lean-de-skills-y-reportes
  - STORY-228-story-code-review-compacto-y-code-review-report-ejecutivo
  - STORY-229-revisores-de-story-code-review-compactos
---

<!-- Referencias -->
[[STORY-230-story-verify-compacto-y-verify-report-ejecutivo]] · [[EPIC-034-compactar-skills-criticos-y-reportes]] · [[STORY-223-guia-de-redaccion-lean-de-skills-y-reportes]] · [[STORY-228-story-code-review-compacto-y-code-review-report-ejecutivo]] · [[STORY-229-revisores-de-story-code-review-compactos]]

## Context

Compacta `skills/story-verify/SKILL.md` y `agents/qa-engineer.agent.md` (AC-1) y vuelve ejecutivo `verify-report.md` (AC-2, AC-3), sin cambiar estados, mensajes, flags, veredictos ni el rework (Regla-2). Es `kind: chore`.

Estado verificado en el filesystem (2026-12-12):

- `SKILL.md`: 735 líneas, 46 789 bytes, LF (`i/lf w/lf`). Meta de AC-1: ≤ 32 752 bytes (−14 037) y < 500 líneas. Tiene `triggers:` (l. 8-13); la `description` mide 278 caracteres y no cambia. Último cambio: `f9bbfdf6`.
- Bytes por bloque (los mayores): 6h 5 346; Paso 6 por modos 6 045 (manual 1 784 con un JSON de ejemplo); 6c 3 047 (tabla de 30 placeholders); 7a + 7b 4 392 (la línea de reparación del plan y las de siguiente paso se escriben tres veces: 6c, 7a y 7b); bloque ADR-0024 2 607; comandos de `tasks.md` 2 580; 6e 2 122; Paso 5 1 737 (cuatro subencabezados para una lista de precedencia); Paso 4 1 788; Posicionamiento, Entrada, Dependencias y Modos 3 202; `## Salida` 1 314.
- Numeración: `### Paso 7` contiene `#### 6a`-`6h` y `### Paso 8` contiene `#### 7a`-`7b`. «el Paso 7» de 6c y del bloque de comandos nombra a la vez el reporte y el resumen.
- `$TEST_OUTPUT` guarda la salida completa de cada runner y ninguna sección del reporte la usa; `--verbose` la muestra en consola.
- `agents/qa-engineer.agent.md`: 116 líneas, 4 700 bytes, LF. Meta: ≤ 3 290 bytes (−1 410). Declara `output: .tmp/story-verify/qa-output.json` y lee `.tmp/story-verify/qa-input.json`, pero el skill escribe y lee `.tmp/story-verify/{story_id}/` (CR-002). El modo `e2e-assessment` no lo invoca ningún paso del skill (CR-003). «Criterios de Calidad para los Findings» repite el paso 4 y remite a una tabla de severidades que el agente no recibe.
- `assets/verify-report-template.md`: 87 líneas, 1 753 bytes. Secciones sin lector: `## Test Scope` (cinco casillas; rendimiento y seguridad siempre `[ ]`), `## Coverage Analysis` (repite la fila `Coverage`), `## Sign-off` (repite findings y cobertura) y `## Severity Definitions` (tabla fija). `## Summary` repite en 4 filas `story`, `date`, `mode` y `dod_version` del frontmatter. No hay un lugar para registrar cada comando con su exit code.
- `verify-report.md` archivados (66; mediana 5 597 B): 103-128 líneas. El volumen está en las secciones fijas, en la tabla DoD con la salida resumida en la evidencia y en salida de evals pegada a mano en el historial.
- Consumidores de `verify-report.md`: `epic-validate` lee solo `verdict` (`skills/epic-validate/SKILL.md:47`, `:119`, `:229`); `story-delivery` no lo lee (`:199`); `story-implement` y `story-implement-tasks` solo reconocen `based-on: verify-report.md` de `fix-directives.md` y nunca leen el reporte. El propio skill relee el reporte anterior (6a, 6f): frontmatter, filas `Total Tests`, `Passed` y `Failed` de `## Summary`, encabezados `### [SEVERITY]` de `## Findings` y `## Historial de Ejecuciones Anteriores`.

Alcance: AC-1 a AC-3, Regla-1 a Regla-3, CNF-1 y CNF-2. Fuera: lo de story.md § Fuera de alcance, `README.md`, `examples/` y `evals/eval-mode-detection.md`.

## Inventario de anclas

Lo que no esté en esta tabla puede reescribirse o eliminarse (guía lean de STORY-223). Las líneas de `evals.json` son las del inicio de cada caso.

| Ancla | Familia | Lector (archivo:línea) |
|---|---|---|
| `## DoD aplicable` que nombra solo `docs/guardrails/dod-story-verify.md`; sin `dod-story-checklist` | Test | `test/dod-story.test.js:554-582` (E2E-002) |
| `assets/fix-directives-template.md` idéntica byte a byte a `docs/templates/fix-directives-template.md` (no se toca) | Test | `test/fix-directives-template.test.js:17-41` |
| `<!-- SDDF-FIXED-LAYOUT: v1 -->` y su bloque con `REPO_ROOT`, `changes/`, `docs/templates/`, `docs/guardrails/`; ninguna frase «invoca/ejecuta `/skill-preflight`» | Gate | `scripts/verify-fixed-layout.js:17-18`, `:71-80` |
| Plantilla: `## Veredicto` primera sección tras el título, solo comentarios entre ambos, primera línea `**Veredicto:**`; un único `verdict`; sin `APROBADA`, `Aprobada`, `review-status` ni `approved` tras `` ` ``, `:` o `=` | Gate | `scripts/verify-validation-contract.js:16`, `:144-205` |
| Rutas de configuración entre comillas invertidas (`guardrails.dod.story.verify`, `defaults.delivery-model`, `verify.e2e-regression`, `verify.e2e-sanity`) | Gate | `scripts/verify-config-contract.js:104-160` |
| Inicio y rechazo: `🚀 Iniciando verificación para: {story_id}`, `Estado válido: {status}/{substatus} ✓`; el bloque de 1d con `no está en un estado válido para VERIFY`, `Estado actual:`, `story-verify requiere`, `CODE-REVIEW/DONE`, `IMPLEMENT/DONE`, `VERIFY/BLOCKED`, sin la palabra `manual` | Eval | `evals.json:7` (TC-001), `:43` (TC-002) |
| Modo: `🔍 Modo de ejecución detectado: {$MODO}` y `Framework:`; los valores `config-driven`, `delegado`, `automatico-e2e`, `automatico-unit`, `manual`, `qa-engineer` | Eval | `evals.json:7`-`:165` (TC-001 a TC-006), `evals/eval-mode-detection.md:15`-`:140` |
| Veredicto: motivos literales de 6e (`Sin criterios DoD VERIFY fallidos…`, `… defecto(s) CRITICAL o HIGH abierto(s).`, `… no ejecutable(s) en el entorno.`); `Veredicto: <V>`; `📄 Reporte: … (verdict: <V>)` | Eval | `evals.json:7`, `:111`, `:148`, `:165` (TC-001, TC-004 a TC-006) |
| Cierre: `📋 Estado story.md: VERIFY/DONE ✓`, `→ Siguiente paso: /story-delivery {story_id}`, `IMPLEMENT/TODO`, `VERIFY/BLOCKED`, `→ Ejecuta /story-implement {story_id}`, `Alternativa (tasks.md presente): /story-implement-tasks {story_id}` solo con `$TASKS_EXISTS = true`; sin `Ronda de corrección` | Eval | `evals.json:7`, `:111`, `:148`, `:212` (TC-008) |
| `fix-directives.md`: `📋 Fix directives: <ruta>/fix-directives.md (ronda <N>)`, `based-on: verify-report.md`, `round`, `verify-defect`, `max-severity`, filas de 6h.2 (`<ruta del DoD>:<línea>`, `Haz pasar: <tests fallidos>`), lista blanca `` - `<ruta>` (hallazgo #N, #M) `` y la línea `Vacía: ningún defecto…`; solo CRITICAL/HIGH y DoD `❌`; deduplicación de criterio | Eval / Consumidor | `evals.json:239` (TC-009), `:336` (TC-010), `:388` (TC-011); `story-implement/SKILL.md:332`, `story-implement-tasks/SKILL.md:450` |
| Regla de ronda de 6h.1: la línea `Regla de ronda (ADR-0025; el mismo texto en …)` y los puntos 1 a 3, literales | Consumidor | `skills/story-code-review/SKILL.md` 4f.1 (V-3 de STORY-228) |
| Numeración `6a`-`6h`, `6h.1`-`6h.3`, `7a`, `7b` | Consumidor | `docs/templates/fix-directives-template.md:35`, `:45` (`story-verify (6h.2)`) |
| Bloque `<!-- ADR-0024: texto común (story-implement-tasks, story-verify) -->` … `<!-- /ADR-0024: texto común -->`, byte a byte | Consumidor | `skills/story-implement-tasks/SKILL.md:142-157` |
| `kind: docs`: `## Comandos de verificación`, `<ok>/<total>`, `ℹ️ No aplica — kind: <kind>`, la línea de consola ` Comandos de verificación: <ok>/<total> ✓ (kind: docs)` solo con docs; `sin línea Verificación: válida`, `Comando de verificación de <ID> sin el resultado esperado`, `Comando de verificación de <ID> ausente o inválido`, `Location` = `…/tasks.md:<línea>`; `Reparación del plan requerida`, `autor del plan`, `/story-analyze {story_id} → /story-fix-plan {story_id}`, `PLAN/DONE`; sin `/story-tasking {story_id}` como ruta de salida | Eval | `evals.json:426`-`:705` (TC-012 a TC-016) |
| Reporte anterior (6a, 6f): claves `verdict`, `date`, `mode` del frontmatter; filas `Total Tests`, `Passed`, `Failed` de `## Summary`; `### [SEVERITY] <title>` en `## Findings`; `## Historial de Ejecuciones Anteriores`; entrada `### Ejecución {N} — {date}` con `**Veredicto emitido**` | Consumidor | Pasos 6a y 6f del propio skill; equivalencias de §5 de `docs/policies/validation-contract-policy.md` |
| Frontmatter de la plantilla (`type`, `id`, `slug`, `title`, `story`, `verdict`, `date`, `mode`, `dod_version`, `created`, `updated`) | Consumidor | `skills/epic-validate/SKILL.md:47`, `:229`; 6f |
| Variables de estado vivas (`$STORY_KIND`, `$DELIVERY_MODEL`, `$TEST_EXECUTION_LIST`, `$CONFIG_VERIFY_FOUND`, `$MODO`, `$BLOCKED_EXECUTIONS`, `$VERIF_*`, `$PLAN_REPAIR_TASKS`, `$DOD_*`, `$N_CRITICAL_HIGH`, `$VERDICT`, `$HISTORY_CONTENT`, `$PREV_ROUND`, `$ROUND`, `$MAX_SEVERITY`, `$TOTAL_BLOCKING`, `$TASKS_EXISTS`) y los demás mensajes literales | Conducta (Regla-2) | Remisiones internas del skill |
| Agente: contrato JSON de `qa-input.json` (`story_id`, `story_title`, `mode`, `scenarios[]`, `dod_criteria[]`) y `qa-output.json` (`scenario_results[]` con `scenario_id`, `title`, `status` `PASS`/`FAIL`/`SKIP`/`BLOCKED`, `observations`; `findings[]` con `severity`, `title`, `location`, `steps_to_reproduce`, `expected`, `actual`, `fix`, `scenario_id`); `BLOCKED` sin finding y con motivo obligatorio | Contrato | Paso 6 › Modo: manual, puntos 2, 4 y 5; `evals.json:165` (TC-006) |

## Componentes Afectados

| # | Componente | Acción | Ubicación | Satisface |
|---|---|---|---|---|
| C-1 | Contrato del skill compactado | modificar | `skills/story-verify/SKILL.md` | AC-1, AC-3, Regla-2 |
| C-2 | Contrato de `verify-report.md` (Pasos 6 y 6b-6f de C-1) | modificar | `skills/story-verify/SKILL.md` | AC-2, AC-3, Regla-1, Regla-3 |
| C-3 | Plantilla del reporte | modificar | `skills/story-verify/assets/verify-report-template.md` | AC-2, Regla-1, Regla-3 |
| C-4 | Agente QA compactado | modificar | `skills/story-verify/agents/qa-engineer.agent.md` | AC-1 |

Sin cambios: `assets/fix-directives-template.md`, `evals/`, `examples/`, `README.md`, `scripts/` y `test/`. Se reutilizan `scripts/run-evals.js` (`--only`) y `scripts/cli.js install`.

## Interfaces

### I-1 — Estructura de C-1 // satisface: AC-1, Regla-2

Frontmatter: solo `name` y `description` (la actual, 278 caracteres); se elimina `triggers:`.

Orden: `# Skill: /story-verify` → `## Objetivo` (≤ 4 líneas) → `## Parámetros` → `## DoD aplicable` (literal) → `## Reglas` (con `### Comandos de verificación (kind: docs, ADR-0024)`) → `## Flujo de ejecución` (`### Paso 0` a `### Paso 8`, encabezados y numeración de subpasos actuales) → `## Salida`.

- `## Parámetros`: tabla `Parámetro · Efecto` (`{story_id}` / `--story`, `{story_path}`, `--mode manual`, `--mode auto`, `--dry-run`, `--verbose`) y tabla `Artefacto · Uso · Paso` (story.md, DoD, `sddf.config.yaml`, archivos de configuración de tests, `.tmp/story-verify/{story_id}/`, plantilla del reporte, plantilla de `fix-directives.md` con su semilla, `fix-directives.md` e `implement-report.md` de la ronda previa, `tasks.md` con docs). Sustituye a `## Entrada`, `## Dependencias` y `## Modos de ejecución`.
- `## Reglas`: tabla de estados `Entrada admitida · Al iniciar · APPROVED · NEEDS-CHANGES · BLOCKED`; una línea por regla (escribe solo `verify-report.md`, `fix-directives.md` y el frontmatter de `story.md`; no genera tests, no revisa código, no despliega; DoD leído en runtime; manual interactivo y automático sin confirmación; UTF-8 sin BOM; reglas del reporte de I-3). Después, el bloque ADR-0024 byte a byte y su línea de consecuencia.
- Se eliminan Posicionamiento, «Restricciones» duplicadas (`NO modifique` / `NO genere`) y la nota de encoding en tres líneas.
- Paso 0: bloque literal más la línea de `CLI_ROOT`.
- Paso 1: 1a-1c en una instrucción por línea con sus dos mensajes `❌` literales; 1d con la condición en tres viñetas y los bloques de rechazo e inicio literales.
- Pasos 2 y 3: mensajes literales; la simulación de `--dry-run` se dice una sola vez, en el Paso 2.
- Paso 4: los cinco puntos actuales en una línea cada uno, con las rutas de configuración literales.
- Paso 5: tabla `Precedencia · Modo · Señal · Variable` en lugar de los cuatro subencabezados; override y mensaje literales.
- Paso 6: la definición de bloqueo una vez; tabla `Modo · Comando · Origen del bloqueo` para config-driven, automatico-unit, automatico-e2e y delegado (comandos actuales); reglas propias en una línea (`command_template`, mapeo E2E a AC, progreso cada 15 s); modo manual en cinco pasos sin el JSON de ejemplo (I-4 nombra los campos). Cada ejecución registra una fila de `$COMMAND_ROWS` (I-2) en lugar de `$TEST_OUTPUT`; `--verbose` solo muestra la salida en consola.
- Comandos de `tasks.md`: la «Ruta de reparación del plan» queda como única fuente; 6c, 6d, 6h.3 y 7b remiten a ella con su texto literal de salida.
- 6c: tabla solo con los placeholders de C-3 (I-3).
- 6d: formato compacto de I-3; reglas docs literales.
- 6e, 6f, 6g: reglas, precedencia y motivos literales.
- 6h: 6h.1 literal; 6h.2 tabla y reglas literales; 6h.3 resolución de plantilla y mensajes literales.
- Paso 8: 7a fija el estado y emite su línea de veredicto (`⚠️ Veredicto: NEEDS-CHANGES — …` / `⛔ Veredicto: BLOCKED — …`); 7b un solo cuadro con una tabla `Condición · Línea` que emite cada línea de cierre una vez (D-05).
- `## Salida`: tabla `Artefacto · Condición` y los tres estados finales, una línea cada uno.

### I-2 — Registro de comandos ejecutados // satisface: AC-2, AC-3, Regla-1

`$COMMAND_ROWS`: una fila por comando ejecutado en el Paso 6 (suites de config-driven, runner unitario o E2E, skill delegado), en orden de ejecución: `{n, tipo, comando, exit, resumen}`.

| Campo | Valor |
|---|---|
| `tipo` | Tipo de `verify` (`unit`, `e2e-regression`, …), el framework detectado o el skill delegado |
| `comando` | El comando tal como se ejecutó, entre backticks, con `\|` escapado |
| `exit` | Código de salida; `—` si no pudo iniciarse |
| `resumen` | Una línea ≤ 80 caracteres: conteo del runner (`648/648 pasados`); con fallos, `<K> fallidos: <IDs de prueba, hasta 5>` y `+<resto>`; con bloqueo, `no ejecutable: <motivo>` |

Nunca se copia la salida del comando. Los comandos de `tasks.md` (docs) siguen en su propia tabla ADR-0024 y no se repiten aquí. En modo manual la sección dice `ℹ️ Sin comandos: modo manual (qa-engineer)`.

### I-3 — Contrato de verify-report.md (C-2 y C-3) // satisface: AC-2, AC-3, Regla-1, Regla-3

**Plantilla (C-3).** Frontmatter sin cambios. Tras el título, la línea `<!-- Presupuesto: ≤ 100 líneas sin contar ## Historial de Ejecuciones Anteriores. Una línea por comando con su exit code y un resumen; no pegar salida de comandos; remitir por ID (AC-n, T-NN, TC-NN); detallar solo hallazgos, bloqueos y criterios no cumplidos. -->`. Secciones, solo estas y en este orden:

| Sección | Contenido |
|---|---|
| `## Veredicto` | Sin cambios: `**Veredicto:** \`{verdict}\` — {verdict_reason}` y `{verdict_details}` |
| `## Summary` | Tabla `Metric · Value` con `Total Tests`, `Passed`, `Failed`, `Skipped`, `Coverage` y `Comandos de verificación`; sin `Story`, `Date`, `Mode` ni `DoD Version` (están en el frontmatter) |
| `## Comandos ejecutados` | `{executed_commands}`: tabla `# · Tipo · Comando · Exit · Resumen` con `$COMMAND_ROWS` (I-2) |
| `## Comandos de verificación` | `{verification_commands}`, sin cambios |
| `## Findings` | `{findings_by_severity}` o `> Sin defectos encontrados en esta ejecución.` |
| `## DoD VERIFY Criteria` | Tabla `# · Criterio · Estado · Evidencia` con todos los criterios, evidencia en una línea que remite a la fila de `## Comandos ejecutados` (`#2 exit 1: 2 fallidos: test_login_ok, test_logout`) o a la sección; y `**Resumen DoD**: {dod_passed}/{dod_total} criterios ✓` |
| `## Recommendations` | `{recommendations}`: ≤ 3 líneas; con `$PLAN_REPAIR_TASKS`, primera línea `Reparación del plan requerida` según la ruta única |
| `## Historial de Ejecuciones Anteriores` | `{history}`, sin cambios |

Se eliminan `## Test Scope`, `## Coverage Analysis`, `## Sign-off`, `## Severity Definitions` y sus placeholders (`{unit_tests_check}` … `{security_tests_check}`, `{coverage_analysis}`, `{sign_off_*}`, `{story_id}` y `{date}` de la tabla). La estructura mínima integrada de 6b se ajusta a estas secciones.

**Finding (6d)**, encabezado más cuatro líneas:

| Línea | Forma |
|---|---|
| 1 | `### [{SEVERITY}] {title}` |
| 2 | `- **Location**: {location}` |
| 3 | `- **Steps to Reproduce**: {pasos en una línea, separados por «; »; con prueba automática, el comando y su exit code}` |
| 4 | `- **Expected**: {expected} · **Actual**: {actual}` |
| 5 | `- **Fix**: {fix}` |

Se elimina `**Impact**`: ningún paso ni consumidor lo lee. 6h.2 sigue leyendo `title`, `Location`, `Expected`, `Actual` y `Fix`; 6f sigue contando `### [SEVERITY]`.

**Prueba que falla (AC-3).** Un comando con exit distinto de 0 y resultados no crea un `### [HIGH]` nuevo: el fallo se detalla en su fila de `## Comandos ejecutados` (exit y pruebas que fallan) y en la evidencia de la fila `❌` del criterio DoD de pruebas, que 6h.2 convierte en la fila `verify-defect` de `fix-directives.md`, como hoy (CR-001).

Reglas de redacción, en `## Reglas` y en 6c:

1. Presupuesto ≤ 100 líneas sin contar el historial. Si el borrador lo supera, se acortan evidencias y recomendaciones; nunca se omite un finding, una fila de comando, una fila DoD ni una línea de bloqueo.
2. Remitir por `AC-n`, `T-NN`, `TC-NN` y `#n`; no copiar texto de `story.md`, `design.md`, `tasks.md` ni `testcases.md`.
3. No pegar salida de comandos en ninguna sección, tampoco con `--verbose`.
4. No copiar al reporte los comentarios de la plantilla ni añadir secciones fuera de ella. El historial anterior se conserva tal cual.

### I-4 — Estructura de C-4 // satisface: AC-1

- Frontmatter: `name`, `description` en ≤ 2 líneas (subagente de `story-verify`, no invocar directamente), `role`, `output: .tmp/story-verify/{story_id}/qa-output.json` (CR-002).
- Cuerpo: misión en una línea; entrada `.tmp/story-verify/{story_id}/qa-input.json` con sus campos en una línea; `## Modo Manual` con el cuadro de escenario literal y los pasos 3-5 en una línea cada uno (FAIL pide descripción, pasos, esperado/actual y severidad → `findings[]`; BLOCKED pide motivo obligatorio → `observations`, sin finding); el esquema de `qa-output.json` en un bloque JSON compacto con los campos de la fila «Agente» del inventario; `## Modo E2E Assessment` en ≤ 3 líneas (CR-003); `## Reglas`, una por línea, incluidas las severidades en una línea (CRITICAL: seguridad, pérdida de datos, caída; HIGH: funcionalidad principal rota; MEDIUM: parcial con alternativa; LOW: menor o cosmético) y la duda hacia arriba. Se elimina «Criterios de Calidad para los Findings» (repite el paso 4).

## Flujos Clave

**Implementación:**

1. Medir la línea base de C-1, C-3 y C-4: `git ls-files --eol`, `wc -c`, `wc -l`.
2. Reescribir C-3 según I-3.
3. Reescribir 6b-6d y el registro de `$COMMAND_ROWS` del Paso 6 según I-2 e I-3.
4. Reescribir el Paso 8 según D-05 y la cabecera según I-1.
5. Compactar el resto de C-1 sin tocar los literales del inventario.
6. Compactar C-4 según I-4.
7. Comprobar inventario y medir (V-1 a V-5).
8. Ejecutar `npm test` y `npm run verify:repository`.
9. Reinstalar: `node scripts/cli.js install --target claude-code --force` y `--target github-copilot --force`, antes del `/story-verify` de esta historia (V-7, CR-004).
10. Correr los evals de CNF-1 que elija el humano (V-6).

**Aprobación (AC-2):** `CODE-REVIEW/DONE` → 1d → Paso 2 `VERIFY/IN-PROGRESS` → Pasos 3-5 → Paso 6 llena `$COMMAND_ROWS` → 6a-6g escriben el reporte de I-3 → 7a `VERIFY/DONE` → 7b.

**Prueba que falla (AC-3):** runner con exit 1 y 2 fallidos → fila de `$COMMAND_ROWS` con `exit 1` y los IDs → criterio DoD de pruebas `❌` con esa evidencia → 6e `NEEDS-CHANGES` (mismo motivo) → 6h fila `verify-defect` con `Haz pasar: <tests>` → 7a `IMPLEMENT/TODO` → 7b con `→ Ejecuta /story-implement`.

## Puntos de Variación y Fallos

| Situación | Comportamiento | Satisface |
|---|---|---|
| El runner no da conteos legibles | `resumen` = `sin conteo del runner`; el exit decide junto a las reglas de bloqueo actuales | AC-2 |
| Más de 5 pruebas fallan | Se listan 5 IDs y `+<resto>`; `Haz pasar:` de 6h.2 sigue nombrando todas | AC-3 |
| El historial copiado es largo (evals pegados a mano) | No cuenta para el presupuesto y se conserva tal cual (idempotencia) | AC-2, Regla-2 |
| Reporte anterior con el formato viejo | 6a y 6f leen las mismas filas `Total Tests`, `Passed`, `Failed`, que se conservan; lo demás da `N/A` | Regla-2 |
| C-1 queda por encima de 32 752 bytes | Recortar prosa fuera del inventario (Paso 6 por modos, Paso 4); nunca un ancla | AC-1 |
| STORY-228 cambia su regla de ronda | La de 6h.1 queda literal; V-3 la compara con `story-code-review/SKILL.md` | Regla-2 |

## Decisions

### D-01 — Presupuesto de 100 líneas sin contar el historial // satisface: AC-2, Regla-3

Elegida: ≤ 100 líneas, como los demás reportes de la épica, sin contar `## Historial de Ejecuciones Anteriores`. El esqueleto de I-3 ocupa ~60 líneas sin findings.
- Alternativa: contar el historial — Descartada porque crece en cada ejecución y guarda texto que el skill debe conservar tal cual.
- Alternativa: 60 líneas — Descartada porque cuatro findings y seis comandos la superan sin poder omitir filas.

### D-02 — Una sección nueva `## Comandos ejecutados` // satisface: AC-2, Regla-1

Elegida: una tabla de una fila por comando con exit y resumen (I-2), en el lugar de `## Test Scope`.
- Alternativa: poner exit y resumen solo en la evidencia DoD — Descartada porque un comando puede no estar ligado a un criterio y la fila se repetiría en varios.
- Alternativa: reutilizar `## Comandos de verificación` — Descartada porque es la tabla ADR-0024 de docs y TC-014 exige `No aplica — kind: feat` fuera de docs.

### D-03 — La prueba que falla no crea un finding nuevo // satisface: AC-3, Regla-2

Elegida: el fallo se detalla en la fila del comando y en la evidencia del criterio DoD `❌` (CR-001).
- Alternativa: un `### [HIGH]` por comando fallido — Descartada porque añade una fila a `fix-directives.md` (TC-010 exige una) y cambia `{n_critical_high}` del motivo.
- Alternativa: copiar las últimas líneas de la salida — Descartada por Regla-1.

### D-04 — DoD con todas sus filas, evidencia en una línea // satisface: AC-2

Elegida: se conservan todas las filas, con evidencia que remite a `#n` de `## Comandos ejecutados`. El criterio 4 de `dod-story-verify.md` exige citar en el reporte la evidencia de cada caso `[ ]`, y el DoD tiene pocos criterios.
- Alternativa: solo filas `❌`/`⚠️`, como STORY-228 — Descartada porque pierde la evidencia que pide ese criterio.
- Alternativa: evidencia libre — Descartada porque es donde hoy se pega la salida resumida.

### D-05 — Cada línea de cierre se emite una vez // satisface: AC-1, Regla-2

Elegida: 7a emite solo su línea de veredicto; 7b emite el cuadro y una tabla `Condición · Línea` con las líneas actuales (estado, `📋 Fix directives:`, reparación del plan, `→ Ejecuta`, alternativa, `→ Siguiente paso`, cierre). Hoy `📋 Fix directives:` y `→ Ejecuta` salen dos o tres veces.
- Alternativa: conservar 7a y 7b como están — Descartada porque repiten ~1 500 bytes y las mismas líneas en consola.
- Alternativa: describir el cierre en prosa — Descartada porque pierde los literales que miden los evals.

### D-06 — Numeración y encabezados actuales // satisface: AC-1, Regla-2

Elegida: se conservan `### Paso 7`/`#### 6a`-`6h` y `### Paso 8`/`#### 7a`-`7b`; las remisiones internas ambiguas («el Paso 7») pasan a nombrar el subpaso (`6c`, `7b`).
- Alternativa: renumerar — Descartada porque `fix-directives-template.md` y su copia semilla (test byte a byte) citan `story-verify (6h.2)`.
- Alternativa: dejar las remisiones ambiguas — Descartada porque el modelo puede confundir reporte y resumen.

### D-07 — Alinear la ruta del agente a `{story_id}` // satisface: AC-1

Elegida: `output:` y la entrada del agente pasan a `.tmp/story-verify/{story_id}/`, la ruta que el skill escribe y lee (CR-002).
- Alternativa: dejar la ruta del agente — Descartada porque el subagente escribe donde dice `output:` y el skill leería un archivo ausente.
- Alternativa: quitar `{story_id}` del skill — Descartada porque dos verificaciones simultáneas (WIP 2) pisarían el canal.

### D-08 — Medir el reporte con la verificación real de esta historia // satisface: AC-2, CNF-2

Elegida: reinstalar el skill antes de `/story-verify STORY-230`; su `verify-report.md` es la medición de V-7 (como D-07 de STORY-228).
- Alternativa: medir la salida simulada de los evals — Descartada porque los evals corren en modo solo lectura.
- Alternativa: esperar a SMOKE-3 — Descartada porque la medición está disponible antes.

### D-09 — Comprobaciones efímeras, sin test nuevo // satisface: AC-1

Elegida: `wc`, `grep -F`, `git diff`, `diff` y una línea de `node` en el scratchpad, con el resultado en verify-report.md.
- Alternativa: un test en `test/` — Descartada porque AC-1 y CS-6 prohíben cambiar `test/`.
- Alternativa: un script en `scripts/` — Descartada porque es la épica del CLI determinista.

## Decisiones de Complejidad Justificada

Sin abstracciones nuevas: tres archivos Markdown. `$COMMAND_ROWS` sustituye a `$TEST_OUTPUT`, que nadie leía. Estimación de AC-1: frontmatter, Objetivo, Posicionamiento, Entrada, Dependencias, Modos y Restricciones −3 600 B; Paso 1 −1 000; Pasos 2-4 −1 200; Paso 5 −800; Paso 6 por modos −2 500; comandos de `tasks.md` −800; 6a-6c −1 900; 6d-6f −1 100; 6h −1 300; 7a-7b −1 800; Salida −800 ⇒ −16 800 B, ~30 000 B y ~430 líneas (meta: ≤ 32 752 y < 500). C-4: frontmatter −250, introducción −200, JSON −350, E2E −200, criterios de calidad −400, reglas −150 ⇒ ~3 150 B (meta: ≤ 3 290).

## Contratos de Verificación

| # | Criterio | Método | AC |
|---|---|---|---|
| V-1 | Tamaños | `git ls-files --eol` = `i/lf w/lf`; C-1 `wc -c` ≤ 32 752 y `wc -l` < 500; C-4 `wc -c` ≤ 3 290; tabla antes / después / variación de C-1, C-3 y C-4 | AC-1 |
| V-2 | Frontmatter de C-1 | `grep -c '^triggers:'` = 0; `description` ≤ 350 caracteres con `node` | AC-1 |
| V-3 | Anclas | `grep -F` de cada literal del inventario: todos presentes; bloque ADR-0024 idéntico a `story-implement-tasks/SKILL.md` (`diff`); regla de ronda idéntica a `story-code-review/SKILL.md` (`diff`); bloques de rechazo e inicio de 1d idénticos a la línea base (`git diff`) | AC-1, Regla-2 |
| V-4 | Plantilla | Línea de presupuesto tras el título; las 8 secciones de I-3 en orden y ninguna otra; frontmatter sin cambios; `npm run verify:validation-contract` con exit 0 | AC-2, Regla-3 |
| V-5 | Reglas del reporte | C-1 contiene I-2, el formato de finding de I-3, D-03 y las cuatro reglas de redacción; `$TEST_OUTPUT` ausente; 6e y 6h.2 sin cambios de regla (`git diff`) | AC-2, AC-3, Regla-1 |
| V-6 | Evals | `npm run test:eval -- story-verify --only <casos>` con un camino feliz (p. ej. TC-001 o TC-012), un error (p. ej. TC-002 o TC-005) y una prueba que falla (TC-004 o TC-010); resultado en verify-report.md | AC-3, CNF-1 |
| V-7 | Reporte real | `wc -l` sin el historial y `wc -c` del `verify-report.md` de STORY-230, escrito con el skill reinstalado: ≤ 100 líneas, < 5 597 B, `## Veredicto` primera sección, una fila por comando con exit y sin salida pegada | AC-2, CNF-2 |
| V-8 | Sin regresión | `npm test` y `npm run verify:repository` con exit 0; `git diff --stat -- test/ skills/story-verify/evals/ skills/story-verify/assets/fix-directives-template.md` vacío | AC-1 |
| V-9 | Codificación | C-1, C-3 y C-4 en UTF-8 sin BOM ni U+FEFF (comprobación por bytes con `node`) | — |

## Risks / Trade-offs

- [El recorte borra un ancla no inventariada] → V-6 y V-8 lo detectan; se restaura el literal.
- [Un resumen de una línea no basta para diagnosticar] → `--verbose` muestra la salida en consola y el comando de la fila la reproduce.
- [El modelo copia la salida en la evidencia DoD] → regla 3 de I-3 en `## Reglas` y en 6c; V-7 lo comprueba.
- [Un único cierre en 7b mezcla líneas de dos veredictos] → la tabla asigna cada línea a su condición; V-6 con TC-001 y TC-004 lo comprueba.
- [STORY-228 y esta historia tocan la regla de ronda] → queda literal en ambas; V-3 las compara.

## Registro de Cambios (CR)

### CR-001
- **Tipo**: ambigüedad
- **Descripción**: AC-3 pide detallar el fallo «como hallazgo». Si fuera un `### [HIGH]` nuevo, `fix-directives.md` tendría dos filas en TC-010 (exige una) y cambiaría el motivo del veredicto (Regla-2). Se detalla en la fila del comando y en la fila `❌` del criterio DoD de pruebas, que ya es la fila `verify-defect` de `fix-directives.md` (D-03).
- **Documento afectado**: story.md (AC-3)
- **Acción requerida**: ninguna obligatoria; si el PO lo prefiere, precisar AC-3 como «detalla el fallo en la fila del comando y en el criterio DoD incumplido».

### CR-002
- **Tipo**: dependencia
- **Descripción**: el agente declara `.tmp/story-verify/qa-output.json` y el skill lee `.tmp/story-verify/{story_id}/qa-output.json`. Se alinea el agente (D-07).
- **Documento afectado**: design.md
- **Acción requerida**: ninguna en story.md; se implementa con I-4.

### CR-003
- **Tipo**: reutilización
- **Descripción**: el modo `e2e-assessment` del agente no lo invoca ningún paso del skill; `README.md` lo menciona. Se conserva compactado para no dejar falso el README.
- **Documento afectado**: ninguno
- **Acción requerida**: ninguna en esta historia; retirarlo o conectarlo queda fuera de EPIC-034.

### CR-004
- **Tipo**: dependencia
- **Descripción**: AC-2 y CNF-2 se miden con el `verify-report.md` que escribe el skill compactado. Esta historia lo obtiene en su propio `/story-verify` si las copias de `.claude/skills/` y `.github/skills/` se reinstalan antes de esa verificación (D-08), y no al cerrar la historia como dice story.md § Notas.
- **Documento afectado**: story.md (Notas)
- **Acción requerida**: tasks.md ordena la reinstalación como última tarea de implementación; verify-report.md registra V-7.
