---
alwaysApply: false
type: design
id: STORY-228
slug: STORY-228-story-code-review-compacto-y-code-review-report-ejecutivo-design
title: "Design: story-code-review compacto y code-review-report ejecutivo"
status: PLAN
substatus: IN-PROGRESS
parent: EPIC-034-compactar-skills-criticos-y-reportes
story: STORY-228
created: 2026-12-12
updated: 2026-12-12
related:
  - STORY-228-story-code-review-compacto-y-code-review-report-ejecutivo
  - EPIC-034-compactar-skills-criticos-y-reportes
  - STORY-223-guia-de-redaccion-lean-de-skills-y-reportes
  - STORY-229-revisores-de-story-code-review-compactos
---

<!-- Referencias -->
[[STORY-228-story-code-review-compacto-y-code-review-report-ejecutivo]] · [[EPIC-034-compactar-skills-criticos-y-reportes]] · [[STORY-223-guia-de-redaccion-lean-de-skills-y-reportes]] · [[STORY-229-revisores-de-story-code-review-compactos]]

## Context

Compacta `skills/story-code-review/SKILL.md` (AC-1, AC-2) y vuelve ejecutivo `code-review-report.md` (AC-3), sin cambiar estados, mensajes, flags, veredictos ni la conducta del árbitro (Regla-1, AC-4). Es `kind: chore`.

Estado verificado en el filesystem (2026-12-12):

- `SKILL.md`: 980 líneas, 84 243 bytes, LF (`i/lf w/lf`). Meta de AC-1: ≤ 58 970 bytes (−25 273). Tiene `triggers:` (l. 10-16) y la `description` mide 399 caracteres. Último cambio: `0fb09069`.
- Bytes por bloque (los mayores): 5b 7 883; 4c.1 7 040; `### Manejo de errores` 6 097 (27 filas); Paso 7 5 367 (dos bloques de consola casi iguales); 4a.5 5 161; 3b 4 167; 4f 3 742; 4a.2 2 856; 3c 2 560; 4a.4 2 461; `## Entrada` 2 439; 4a.3 2 321; `## Objetivo` con «Qué hace / Qué NO hace» 2 275; Posicionamiento 1 752; 5c 1 686; `## Salida` 1 501.
- Repeticiones: los tres «Principio compartido» de 3b repiten secciones que ya llevan, idénticas, los cuatro `agents/*.agent.md`; `## Entrada`, `## Modos de ejecución`, `## Precondiciones` y Posicionamiento repiten la tabla de estados y el Paso 1; el Paso 7 escribe dos veces el mismo cuadro; `## Salida` repite los Pasos 4f, 5 y 5c.
- Variables que se registran y nadie lee: `$IMPL_TASKS`, `$TESTCASES_DATA`, `$TESTCASES_SUMMARY`, `$TESTCASES_PROGRESS` (Pasos 2c y 2e).
- La fila `Entorno inválido (preflight)` de `## Manejo de errores` no tiene paso que la emita: el Paso 0 no invoca `/skill-preflight`.
- `assets/code-review-report-template.md`: 87 líneas, 1 647 bytes, 11 encabezados de nivel 2 y 3, 8 separadores `---` y dos comentarios en la sección DoD. El Paso 5b no dice cómo llenar `{{NEXT_ACTION}}` (CR-002).
- `code-review-report.md` archivados (108; mediana de la épica 9 437 B): 103-143 líneas. El volumen está en las celdas: descripciones y recomendaciones de varias frases con texto de los artefactos copiado, la tabla DoD completa aunque todo pase y la lista de ubicaciones PREEXISTENTE repetida en `Hallazgos preexistentes` y en las tablas.
- Consumidores de `code-review-report.md`: el valor `based-on: code-review-report.md` de `fix-directives.md` (lo leen `story-implement` y `story-implement-tasks` para la línea `Origen: /story-code-review (code-review-report.md)`), el `verdict` del frontmatter (`scripts/verify-validation-contract.js`, `docs/guides/sddf-commands-pipeline.md:260-262`) y la existencia del informe anterior en el Paso 4a.5. Ningún skill lee sus tablas.

Alcance: AC-1 a AC-4, Regla-1 a Regla-3, CNF-1 y CNF-2. Fuera: lo de story.md § Fuera de alcance, `README.md` del skill (sigue siendo cierto) y `examples/` (CR-003).

## Inventario de anclas

Lo que no esté en esta tabla puede reescribirse o eliminarse (guía lean de STORY-223). Las líneas de `evals.json` son las del inicio de cada caso.

| Ancla | Familia | Lector (archivo:línea) |
|---|---|---|
| Encabezados exactos `#### 4a.3. Verificar la evidencia de los hallazgos bloqueantes` y `#### 4a.4. Fusionar hallazgos repetidos entre revisores`, en orden 4a.3 < 4a.4 < `#### 4b.`; literales `no verificado`, `Reportado por:`, `$FINDINGS`, `Fallo:`, `## Evidencia de hallazgos bloqueantes` | Test | `test/story-code-review-evidence-dedup.test.js:96-105` |
| Una línea que empieza por ``- Sección `### Seguridad (Security-Reviewer)` `` con `$FINDINGS` y `**Fuentes de checklist:**`, sin «contenido de la sección "Hallazgos" de `security-report.md`» | Test | `test/story-code-review-evidence-dedup.test.js:107-114` |
| `low-ledger.js`, `code-review-lows.json`, `{{LOW_NOISE_STATUS}}`, `Tope de Minor`, `arrastre no comprobado`, `Control de ruido de LOW`; el comando `low-ledger.js record --repo-root <REPO_ROOT> --lows … --out <$STORY_DIR>/code-review-lows.json` en una línea; `#### 5c. Registrar los LOW de esta ronda`; una línea con «informe anterior … sin … code-review-lows.json»; sin `git show` ni `git diff --name-only` | Test | `test/story-code-review-low-noise.test.js:275-284` |
| `PREEXISTENTE`, `🟣 PREEXISTENTE (`, `touched-lines.js`, `{{PREEXISTING_STATUS}}`, `#### 4a.2.` | Test | `test/story-code-review-preexisting.test.js:307-314` |
| `$REVIEW_PATH` | Test | `test/story-code-review-review-md.test.js:59-60` |
| `## Parámetros` seguido de `## Precondiciones`, con una viñeta que empieza por ``- `--sequential` — ``; `#### 1a. Argumentos aceptados` (hasta `#### 1b.`) con `` `$LAUNCH_MODE = sequential` `` y `` `$LAUNCH_MODE = parallel` ``; entre `### Paso 3 — ` y `### Paso 4 — `: `Agentes lanzados en paralelo`, `Agentes lanzados en secuencia (--sequential)`, `Tech-Lead-Reviewer → Product-Owner-Reviewer → Integration-Reviewer → Security-Reviewer`, `Una sola delegación por mensaje`, `Cada revisor se lanza una sola vez por ejecución`, `no reintentar`, `No leer los informes parciales`, `[1/4]` a `[4/4]`; entre `### Manejo de errores` y `## Salida`, una fila que empieza por ``| Revisor que falla o devuelve el control sin informe con `--sequential` `` | Test | `test/story-code-review-sequential.test.js:25-56` |
| `#### 4c.1.` con el rótulo «Criterios conocidos» seguido, antes de cualquier encabezado, de su tabla: criterio (texto del DoD), cobertura `revisor`/`propia`, revisor; las cinco filas actuales sin cambios | Test | `test/dod-story-code-review.test.js:53-120` |
| `## DoD aplicable` que nombra solo `docs/guardrails/dod-story-code-review.md`; sin `dod-story-checklist` en el archivo | Test | `test/dod-story.test.js:554-582` (E2E-002) |
| `docs/guardrails/gr-*security*.md`; ninguna ruta `.tmp/story-code-review/<rol>-report.md` sin `{story_id}/`; sin `docs/policies/*security-checklist` | Test | `test/story-code-review-paths.test.js:40-65` |
| Plantilla: claves de frontmatter `type`, `story`, `title`, `verdict`, `date`, `max-severity`, `reviewers` en ese orden, `verdict: {{VERDICT}}`, `max-severity: {{MAX_SEVERITY}}`, sin `PREEXIST*` ni `LOW_NOISE_STATUS`; filas `\| Hallazgos preexistentes \| {{PREEXISTING_STATUS}} \|` y `\| Control de LOW \| {{LOW_NOISE_STATUS}} \|` antes de `\| Fecha \|`; `{{REVIEW_STATUS}}`; los 11 encabezados de nivel 2 y 3 en su orden, de `## Veredicto` a `## Cumplimiento DoD — Fase CODE-REVIEW` | Test | `test/story-code-review-low-noise.test.js:286-292`, `test/story-code-review-preexisting.test.js:316-324`, `test/story-code-review-review-md.test.js:21-33`, `:76-81` |
| `<!-- SDDF-FIXED-LAYOUT: v1 -->` y su bloque con `REPO_ROOT`, `changes/`, `docs/templates/`, `docs/guardrails/`; ninguna frase «invoca/ejecuta `/skill-preflight`» | Gate | `scripts/verify-fixed-layout.js:17-18`, `:71-80` |
| Plantilla: `## Veredicto` primera sección tras el título, solo comentarios entre ambos, y primera línea `**Veredicto:**`; un único `verdict`; sin `APROBADA`, `Aprobada`, `review-status` ni `approved` tras `` ` ``, `:` o `=` en el skill | Gate | `scripts/verify-validation-contract.js:144-205` |
| Rutas de configuración entre comillas invertidas: solo las que existen en la plantilla de `sddf.config.yaml` | Gate | `scripts/verify-config-contract.js:104-160` |
| Mensajes de consola: `📄 Reporte generado: <ruta>/code-review-report.md (verdict: <VERDICT>)`, `✅ Revisión aprobada — historia lista para verificación final`, `⚠️  Revisión completada con hallazgos críticos`, `→ Ejecuta /story-implement <story_id>` y la línea de alternativa con `/story-implement-tasks` solo si `$TASKS_EXISTS = true`, `📋 Fix directives: <ruta>/fix-directives.md (ronda <N>)`, `📋 Estado story.md: CODE-REVIEW/DONE ✓`, `🗑️  fix-directives.md eliminado (revisión anterior superada)`, `🔍 <Iniciando \| Reanudando> revisión de código para:` | Eval | `evals.json:7` (TC-001), `:46` (TC-002), `:320`-`:653` (TC-009 a TC-016), `:767`-`:816` (TC-019 a TC-021), `:2401` (TC-048) |
| Rechazos: el bloque de 1d con `Estado actual: status: <valor> / substatus: <valor>` y `Estados admitidos: IMPLEMENT/DONE o CODE-REVIEW/IN-PROGRESS.`; el bloque de 1c con `❌ Artefactos requeridos no encontrados en:` y `Faltantes:` | Eval | `evals.json:100` (TC-003), `:129` (TC-004), `:653` (TC-016), `:839` (TC-022) |
| Contenido del reporte: `**Veredicto:**` con los motivos `Sin hallazgos bloqueantes (severidad máxima: …)`, `<N> hallazgo(s) bloqueante(s) (severidad máxima: …)` y `Revisión incompleta: …`; `## Veredicto`, `## Resumen`, `## Hallazgos por dimensión`, `## Cumplimiento DoD`; `Guía de revisión`, `sin guía de revisión`, `excluido`, `No reportar`; `Hallazgos preexistentes`, `🟣 PREEXISTENTE (<sev>)`, `clasificación PREEXISTENTE no aplicada`, `rama principal`; prefijos `**[bloqueante]**` y `**[no verificado — falta Archivo:Línea]**` / `falta escenario de fallo`; `Reportado por:` (y nunca `fusionado` sin fusión); `**Fuentes de checklist:**`; `<K> LOW omitidos por el tope`, `tope <N>`, `REVIEW.md sin tope declarado`, `sin REVIEW.md`, `<M> LOW arrastrado(s)`; `ℹ️ Nota informativa` / `⚠️ Nota informativa` con `/story-split`; DoD `<N>/<Total> criterios ✓`, `Cubierto por <Revisor>`, `Ya reportado por`, `DoD-CODE-REVIEW`, `<$DOD_PATH>:<línea>`, `tasks.md:<línea>`, `story.md: falta <campo>`; la primera frase de la descripción de cada hallazgo (`N+1`, `Dependencia nueva`, `nombre de variable poco descriptivo`) | Eval | `evals.json:7`-`:2275` (TC-001, TC-002, TC-005 a TC-008, TC-017, TC-018, TC-025 a TC-046) |
| `fix-directives.md`: `round: <N>`, `based-on: code-review-report.md`, tabla `Instrucciones de corrección` con `Hallazgo` y `Acción requerida` completos, lista blanca con `(hallazgo #N)`; regla de ronda con las fuentes `round` e `implement-report.md` (`## Ciclo de corrección — ronda N`, `## Correcciones de fix-directives.md (ronda N)`) | Eval / Consumidor | `evals.json:46`, `:320`-`:601`, `:2346` (TC-047), `:2401` (TC-048); `story-implement/SKILL.md:332`, `story-implement-tasks/SKILL.md:450` |
| Regla de ronda de 4f.1, puntos 1 a 3, con «el mismo texto en `story-code-review` y `story-verify`» | Consumidor | `skills/story-verify/SKILL.md:604-611` |
| Numeración: Pasos 0-7, 1a-1e, 2a-2e, 2d.1, 2d.2, 3a-3c, 4a, 4a.1-4a.5, 4b, 4c, 4c.1, 4c.2, 4d-4h, 5a-5c; los rótulos `[NEEDS-CHANGES]` / `[APPROVED]` de 4e-4h | Consumidor | `scripts/touched-lines.js:17` (4a.2), `scripts/low-ledger.js:17` (4a.5), `docs/decisions/ADR-0008-rework-sin-estado-propio.md:90` (4f, 4g, 7), `docs/decisions/ADR-0021-guia-de-revision-review-md.md:182` (2c), remisiones internas |
| Bloque de contexto de 3b: `$STORY_ID`, `$STORY_DIR`, `$REPO_PATH`, `$CONSTITUTION_PATH`, `$DOD_PATH`, `$IMPL_REPORT_AVAILABLE`, `$TESTCASES_AVAILABLE`, `$IMPL_FILES`, `$REVIEW_PATH`; salidas `.tmp/story-code-review/{story_id}/<rol>-report.md`; frontmatter de informe válido (`status`, `max-severity`, `checklist-sources`, `rules-evaluated`) | Contrato | `agents/*.agent.md` («Contexto recibido del orquestador», `output:`) |
| Variables de estado vivas (`$LAUNCH_MODE`, `$REVIEW_ENTRY`, `$REVIEWERS_BLOCKED`, `$REVIEW_EXCLUDED`, `$PREEXISTING*`, `$UNVERIFIED_COUNT`, `$MERGED_COUNT`, `$LOW_CAP*`, `$CARRYOVER_*`, `$LOW_OMITTED`, `$MAX_SEVERITY`, `$VERDICT`, `$DOD_*`, `$RULES_*`, `$CHANGE_SIZE_NOTE`, `$WHITELIST`, `$PREV_ROUND`, `$ROUND`, `$TASKS_EXISTS`) y los demás mensajes literales de los pasos y de `### Manejo de errores` | Conducta (Regla-1) | Remisiones internas del skill |

## Componentes Afectados

| # | Componente | Acción | Ubicación | Satisface |
|---|---|---|---|---|
| C-1 | Contrato del skill compactado | modificar | `skills/story-code-review/SKILL.md` | AC-1, AC-2, AC-4, Regla-1, Regla-2 |
| C-2 | Contrato de `code-review-report.md` (Paso 5b de C-1) | modificar | `skills/story-code-review/SKILL.md` › `#### 5b.` | AC-3, Regla-3 |
| C-3 | Plantilla del reporte | modificar | `skills/story-code-review/assets/code-review-report-template.md` | AC-3, Regla-3 |
| C-4 | Caso de eval de la forma del reporte (TC-051) | añadir | `skills/story-code-review/evals/evals.json` | AC-3 |

Sin cambios: `agents/` (STORY-229), `assets/fix-directives-template.md` (Non-goal; su test exige que sea idéntica a la central), `scripts/`, los casos existentes de `evals/evals.json` (se añade solo TC-051, rework ronda 1 aprobado por el humano el 2026-12-13), `examples/`, `README.md` y `test/`. Se reutilizan `scripts/run-evals.js` (`--only`) y `scripts/cli.js install`.

## Interfaces

### I-1 — Frontmatter de C-1 // satisface: AC-1, AC-2, Regla-2

Solo `name` y `description` con el escalar `>-`; se elimina `triggers:`. Descripción (340 caracteres, sin `<` ni `>`):

> Genera code-review-report.md con el veredicto de cuatro revisores (código, requisitos, integración, seguridad), en paralelo o en secuencia con --sequential. Usar tras story-implement como quality gate antes de Done. Invocar para "code review", "revisar código", "story-code-review", "quality gate post-implement" o "validar implementación".

### I-2 — Estructura de C-1 // satisface: AC-1, AC-4, Regla-1

Orden: `# Skill: /story-code-review` → `## Objetivo` (≤ 4 líneas) → `## Parámetros` → `## Precondiciones` → `## DoD aplicable` (literal) → `## Reglas` → `## Flujo de ejecución` (Pasos 0 a 7 con su numeración) → `### Manejo de errores` → `## Salida`.

- `## Parámetros`: viñetas de `{story_id}`, `{story_path}`, `--single-agent` y `--sequential` (la de `--sequential` en una línea: qué cambia, para qué runtimes y que con `--single-agent` no tiene efecto); después, una tabla `Artefacto · Uso` con una fila por entrada: `story.md` y `design.md` requeridos; `implement-report.md`, `testcases.md`, `tasks.md`, `constitution.md`, DoD, `REVIEW.md`, `code-review-lows.json` e informe anterior opcionales, con el paso que los usa. Sustituye a `## Entrada` y a `## Modos de ejecución` (manual / Agent queda en una línea de Reglas).
- `## Precondiciones`: dos líneas (estados admitidos; `story.md` y `design.md` presentes).
- `## Reglas`: la tabla de estados actual más la fila `BLOCKED (Paso 6) · IMPLEMENT · DONE`; una línea por regla: idempotencia de `.tmp/`; no se modifica código ni se escribe en `tasks.md`; ningún ejecutor se invoca solo; motores `scripts/touched-lines.js` y `scripts/low-ledger.js` (Node ≥ 18; sin ellos, degradación de 4a.2 y 4a.5); `REPO_ROOT` y `CLI_ROOT` separados; UTF-8 sin BOM; reglas de redacción del reporte (I-4).
- Se eliminan «Qué hace / Qué NO hace», Posicionamiento, `## Entrada`, `## Modos de ejecución` y `## Dependencias` (sus datos pasan a Parámetros y Reglas).
- Paso 0: bloque literal más la línea de `CLI_ROOT`.
- Paso 1: bloques de rechazo y de inicio literales; prosa en una instrucción por línea.
- Paso 2: 2a y 2b en una línea cada uno; 2c registra solo `$IMPL_FILES`; 2e solo lee los conteos por tipo para `{{TESTCASES_STATUS}}` y el resumen de carga; se eliminan `$IMPL_TASKS`, `$TESTCASES_DATA`, `$TESTCASES_SUMMARY` y `$TESTCASES_PROGRESS`. 2d, 2d.1 y 2d.2 conservan sus avisos, la precedencia y sus variables. El bloque `📋 Contexto cargado:` queda literal.
- 3b: la nota de mecanismo en una línea (ADR-0002); el bloque de contexto como lista de las nueve variables; los cuatro agentes en una tabla `Agente · Archivo · Salida` (la fila de Security conserva el orden de fuentes y `docs/guardrails/gr-*security*.md`); los tres «Principio compartido» pasan a una línea que nombra las secciones idénticas de los agentes, incluida `## Evidencia de hallazgos bloqueantes`, y remite a 4a.3.
- 3c, 4a-4a.5, 4b, 4c, 4c.1 (tabla «Criterios conocidos» intacta y antes de cualquier encabezado), 4c.2, 4d-4h y 5c: reglas, comandos, contratos JSON de los motores, reglas de duda y mensajes intactos; prosa en una instrucción por línea, sin repetir lo que dice otro paso. Se eliminan los ejemplos de 4a.4 y la justificación histórica (NF-2, referencias a STORY-NNN).
- 4f.1: los puntos 1 a 3 de la regla de ronda, literales (anclados a `story-verify`); la nota de continuidad de `round`, en una línea.
- Paso 7: un solo cuadro de consola con las filas comunes y las condicionales marcadas (`DoD CODE-REVIEW` y la ronda, solo con `NEEDS-CHANGES`; `📦 Tamaño de cambio`, solo con nota), seguido de una tabla `Veredicto · Líneas de cierre` con los textos literales de cada veredicto (I-3).
- `### Manejo de errores`: las filas con mensaje o conducta propia, con su mensaje literal y la columna Acción en ≤ 12 palabras; se elimina la fila `Entorno inválido (preflight)` (D-06).
- `## Salida`: tabla `Artefacto · Condición` en una línea por fila y los tres estados finales.

### I-3 — Resumen final de consola (Paso 7 de C-1) // satisface: AC-1, AC-4, Regla-1

| Veredicto | Líneas de cierre (literales actuales) |
|---|---|
| `APPROVED` | `📄 Reporte: <ruta>/code-review-report.md` · `📋 Estado:  <story_id> → CODE-REVIEW/DONE` · línea `📋 DoD CODE-REVIEW:` · `✅ Revisión aprobada — historia lista para verificación final` |
| `NEEDS-CHANGES` | `📋 Fix directives: <ruta>/fix-directives.md (ronda <N>)` · `📄 Reporte:` · `📋 Estado:         <story_id> → IMPLEMENT/TODO` · línea DoD · `⚠️  Revisión completada con hallazgos críticos` · `<N> hallazgo(s) de severidad HIGH o MEDIUM requieren corrección.` · `Consulta fix-directives.md para las instrucciones de corrección.` · `🔁 Ronda de corrección: <N>` · `→ Ejecuta /story-implement {story_id}` · alternativa `/story-implement-tasks` solo si `$TASKS_EXISTS = true` |
| `BLOCKED` | `Veredicto: BLOCKED`, revisores de `$REVIEWERS_BLOCKED`, `story.md → IMPLEMENT/DONE` y `/story-code-review <story_id>`, sin instrucciones de corrección |

El cuadro común conserva sus filas (`Calidad de Código`, `Cobertura de Requisitos`, `Integración y Arquitectura`, `🔒 Seguridad`, `Cobertura testcases.md`) y las líneas `Severidad máxima:`, `LOW omitidos:`, `Preexistentes:` y `Veredicto:`.

### I-4 — Contrato de code-review-report.md (C-2 y C-3) // satisface: AC-3, Regla-3

**Plantilla (C-3).** Se conservan frontmatter, título, los 11 encabezados en su orden, la tabla `## Resumen` con sus 9 filas y todos los placeholders. Cambios: la línea `<!-- Presupuesto: ≤ 100 líneas. Una línea por hallazgo; citar el código por Archivo:Línea; remitir por ID (AC-n, TC-NN, #n); no copiar story.md, design.md, testcases.md ni los informes parciales; no pegar salida de comandos. -->` justo después del título; se eliminan los 8 separadores `---` del cuerpo y los dos comentarios de la sección DoD (su regla pasa a 5b).

**Reglas de 5b (C-2)**, por sección, en el orden de la plantilla:

| Sección | Forma |
|---|---|
| Frontmatter, `## Veredicto` | Sin cambios: motivos literales de `{{VERDICT_REASON}}`. `{{DECISION_RATIONALE}}`: ≤ 2 frases más las frases fijas de PREEXISTENTE, `no verificado` y fusión, que no cambian |
| `## Resumen` | Las 9 filas. `{{PREEXISTING_STATUS}}` con `applied` y N > 0: `🟣 <N> hallazgo(s) PREEXISTENTE (base: <$PREEXISTING_BASE>) — no cuentan para max-severity ni para fix-directives.md`, sin la lista de ubicaciones (ya están en las tablas con su `🟣`). `{{REVIEW_STATUS}}` conserva la lista de excluidos por «No reportar»: es el único lugar donde aparecen |
| Tablas de hallazgos por dimensión y de cobertura de `testcases.md` | Columnas del informe parcial. **Una fila por hallazgo, en una línea**: `Archivo:Línea` (o la ubicación entre paréntesis de la primera celda); `Descripción` = prefijo de estado + la primera frase de la descripción del revisor, literal + ` Fallo: <escenario>` si es `HIGH`/`MEDIUM` + `Reportado por: …` si es fusionado; `Recomendación` = su primera frase; `Regla` (Security) = el identificador o `archivo:línea` de la regla, sin citar su texto. Sin bloques de código, saltos de línea, `<br>` ni texto copiado de artefactos. Prefijos, `🟣 PREEXISTENTE (<sev>)`, filas de vacío, informe no disponible, nota de LOW omitidos y `**Fuentes de checklist:**`, sin cambios |
| `### Nota de Tamaño de Cambio` | `$CHANGE_SIZE_NOTE` o vacía, sin cambios |
| `## Siguiente acción` | `{{NEXT_ACTION}}` en una línea: `APPROVED` → `/story-verify <story_id>`; `NEEDS-CHANGES` → `/story-implement <story_id>` (o `/story-implement-tasks <story_id>` si `$TASKS_EXISTS = true`) con `fix-directives.md` ronda `<N>`; `BLOCKED` → repetir `/story-code-review <story_id>` cuando los revisores de `$REVIEWERS_BLOCKED` puedan informar |
| `## Cumplimiento DoD — Fase CODE-REVIEW` | `**Resumen:** <N>/<Total> criterios ✓` y la tabla `\| # \| Criterio \| Estado \| Severidad \| Evidencia \|` **solo** con filas `❌`/`⚠️`, evidencia en una línea (`Cubierto por …`, `Ya reportado por …`, `Revisor sin informe válido`, `tasks.md:<línea>`, `story.md: falta <campo>`). Sin DoD, el aviso actual en una línea |

Reglas de redacción, en `## Reglas` y en 5b:

1. Presupuesto ≤ 100 líneas. Si el borrador lo supera, se acortan `{{DECISION_RATIONALE}}` y las recomendaciones; nunca se omite una fila `HIGH`/`MEDIUM`, `LOW` visible, PREEXISTENTE ni DoD `❌`/`⚠️`.
2. Remitir por `Archivo:Línea`, `AC-n`, `TC-NN` y `#n`; no copiar código ni texto de `story.md`, `design.md`, `testcases.md` o los informes parciales más allá de la primera frase de cada hallazgo.
3. Detallar solo hallazgos y criterios DoD no cumplidos; lo que pasa, en el conteo de su sección.
4. No copiar al reporte los comentarios de la plantilla ni añadir secciones fuera de ella.

`fix-directives.md` no cambia: sus columnas `Hallazgo` y `Acción requerida` siguen llevando la descripción consolidada completa desde `$FINDINGS` (4f.2); el recorte de 5b solo afecta al reporte.

## Flujos Clave

**Implementación:**

1. Medir la línea base de C-1 y C-3: `git ls-files --eol`, `wc -c`, `wc -l`.
2. Reescribir C-3 y el Paso 5b según I-4.
3. Reescribir el Paso 7 según I-3 y la cabecera según I-1 e I-2.
4. Compactar el resto de C-1 sin tocar los literales del inventario.
5. Comprobar inventario y medir (V-1 a V-5).
6. Ejecutar `npm test` y `npm run verify:repository`.
7. Reinstalar: `node scripts/cli.js install --target claude-code --force` y `--target github-copilot --force`, antes de `/story-code-review` de esta historia (V-7).
8. Correr los evals de CNF-1 que elija el humano (V-6).

**Aprobación (AC-3):** `IMPLEMENT/DONE` → 1e → Paso 2 → 3c (paralelo o secuencial) → árbitro 4a-4c.1 → 4h → 5b escribe el reporte según I-4 → 5c → Paso 6 `CODE-REVIEW/DONE` → cuadro de I-3.

**Rework (AC-4):** hallazgo `bloqueante` (4a.3) → 4c `NEEDS-CHANGES` → 4e lista blanca → 4f.1 ronda → 4f.2 `fix-directives.md` desde la plantilla común, con `Hallazgo` y `Acción requerida` completos → 4g `IMPLEMENT/TODO` → 5b reporte con la fila recortada y `**[bloqueante]**` → cuadro de I-3 con `→ Ejecuta /story-implement`.

## Puntos de Variación y Fallos

| Situación | Comportamiento | Satisface |
|---|---|---|
| Un revisor escribe una descripción sin punto o muy larga | La primera frase llega hasta el primer `. ` o al final; el reporte no la parafrasea | AC-3 |
| Revisión con muchos `HIGH`/`MEDIUM` | Las filas no se omiten; se acortan razón y recomendaciones (I-4.1) | AC-3, AC-4 |
| STORY-229 cambia las columnas de un informe parcial | 5b toma las columnas del informe parcial, no una lista fija | AC-3 |
| STORY-230 compacta `story-verify` | La regla de ronda queda literal aquí; V-3 la compara con `story-verify/SKILL.md` | AC-4 |
| C-1 queda por encima de 58 970 bytes | Recortar prosa fuera del inventario (Acción de errores, notas de 4a.x); nunca un ancla | AC-1 |
| Motores o `node` ausentes | Degradación actual de 4a.2, 4a.5 y 5c, sin cambios | Regla-1 |

## Decisions

### D-01 — Presupuesto de 100 líneas, como los otros reportes de la épica // satisface: AC-3, Regla-3

Elegida: ≤ 100 líneas. El esqueleto sin separadores ocupa ~75 líneas sin hallazgos; con el tope de 5 `LOW` por revisor quedan ~25 líneas para hallazgos y filas DoD no cumplidas.
- Alternativa: 80 líneas — Descartada porque una revisión con 20 `LOW` visibles y varios bloqueantes la supera sin poder omitir filas.
- Alternativa: base más N líneas por hallazgo — Descartada porque R-1 de la guía pide un número único.

### D-02 — Recortar la celda, no parafrasearla // satisface: AC-3, Regla-1

Elegida: la primera frase literal del revisor más `Fallo:` y `Reportado por:`. Los evals buscan palabras de esas frases (`N+1`, `Dependencia nueva`) y el árbitro no reescribe la evidencia de otro.
- Alternativa: resumen libre del árbitro — Descartada porque puede perder los literales de los evals y cambiar el sentido del hallazgo.
- Alternativa: celdas completas — Descartada porque son el volumen de los reportes archivados (R-2).

### D-03 — DoD con conteo y solo filas ❌/⚠️ // satisface: AC-3

Elegida: `**Resumen:**` y los criterios no cumplidos, como D-04 de STORY-227 y D-05 de STORY-226. TC-038 busca `5/5 criterios ✓` y TC-039 a TC-041 buscan filas `❌`, que se conservan.
- Alternativa: tabla completa — Descartada porque detalla lo que pasa (R-3).
- Alternativa: solo el conteo — Descartada porque se pierden `Cubierto por` y `Ya reportado por`, que leen TC-039 a TC-041.

### D-04 — `Hallazgos preexistentes` sin lista de ubicaciones // satisface: AC-3

Elegida: el conteo y la base; las ubicaciones quedan en las tablas con su `🟣 PREEXISTENTE (<sev>)`, que busca TC-030.
- Alternativa: conservar la lista — Descartada porque repite cada ubicación dos veces.
- Alternativa: sacar los PREEXISTENTE de las tablas — Descartada porque cambia la regla de 5b y el literal de TC-030.

### D-05 — Un solo cuadro de consola en el Paso 7 // satisface: AC-1, Regla-1

Elegida: filas comunes una vez y las líneas de cierre por veredicto en una tabla (I-3), con sus textos literales.
- Alternativa: conservar los dos cuadros — Descartada porque repiten ~2 500 bytes.
- Alternativa: describir el cuadro en prosa — Descartada porque pierde los literales que miden los evals.

### D-06 — Eliminar lo que no tiene lector ni efecto // satisface: AC-1

Elegida: se eliminan `$IMPL_TASKS`, `$TESTCASES_DATA`, `$TESTCASES_SUMMARY`, `$TESTCASES_PROGRESS`, los ejemplos de 4a.4 y la fila `Entorno inválido (preflight)`, que ningún paso emite. `Entorno inválido` solo figura en `not_contains`.
- Alternativa: conservarlos — Descartada porque no cambian la conducta (guía lean: ejemplos que repiten una regla).
- Alternativa: reconectar la fila a un preflight — Descartada porque contradice el Paso 0 y `verify-fixed-layout.js`.

### D-07 — Medir el reporte con la revisión real de esta historia // satisface: AC-3, CNF-2

Elegida: reinstalar el skill antes de `/story-code-review STORY-228`; su `code-review-report.md` es la medición de V-7. A diferencia de `story-implement`, los revisores solo escriben en `.tmp/` y en el directorio de la historia.
- Alternativa: medir solo la salida simulada de los evals — Descartada porque los evals corren en modo solo lectura.
- Alternativa: esperar a SMOKE-3 — Descartada porque la medición está disponible antes y SMOKE-3 la repite en otra historia.

### D-08 — Comprobaciones efímeras, sin test nuevo // satisface: AC-1

Elegida: `wc`, `grep -F`, `git diff` y una línea de `node` en el scratchpad, con el resultado en verify-report.md.
- Alternativa: un test en `test/` — Descartada porque AC-1 y CS-6 prohíben cambiar `test/`.
- Alternativa: un script en `scripts/` — Descartada porque es la épica del CLI determinista.

## Decisiones de Complejidad Justificada

Sin abstracciones nuevas: dos archivos Markdown. I-3 e I-4 son tablas que sustituyen a bloques repetidos. Estimación de AC-1: frontmatter, Objetivo, Posicionamiento, Entrada, Modos y Dependencias −6 000 B; 5b −3 400; Paso 7 −2 700; 4c.1 −2 000; Manejo de errores −2 000; 3b y 3c −2 000; 4a-4a.5 −2 700; 4f-4h −1 200; Paso 2 −1 500; Paso 1 −800; Salida, 4c.2, 4b, 4c y 4d −2 400 ⇒ −26 700 B, ~57 500 B en total (meta: ≤ 58 970).

## Contratos de Verificación

| # | Criterio | Método | AC |
|---|---|---|---|
| V-1 | Tamaño de C-1 | `git ls-files --eol` = `i/lf w/lf`; `wc -c` ≤ 58 970; tabla antes / después / variación de bytes y líneas de C-1 y C-3 | AC-1 |
| V-2 | Frontmatter de C-1 | `grep -c '^triggers:'` = 0; `description` ≤ 350 caracteres con `node`; las cinco frases de AC-2 presentes | AC-1, AC-2 |
| V-3 | Anclas | `grep -F` de cada literal del inventario: todos presentes; encabezados de la numeración presentes; los puntos 1 a 3 de la regla de ronda idénticos a `story-verify/SKILL.md` (`diff`); bloques de rechazo de 1c y 1d idénticos a la línea base (`git diff`) | AC-1, AC-4, Regla-1 |
| V-4 | Plantilla | La línea de presupuesto tras el título; los 11 encabezados en orden; frontmatter y filas `Hallazgos preexistentes` y `Control de LOW` sin cambios; `npm run verify:validation-contract` con exit 0 | AC-3, Regla-3 |
| V-5 | Reglas del reporte | 5b contiene las reglas de I-4: una línea por hallazgo, primera frase literal, DoD solo `❌`/`⚠️`, `{{NEXT_ACTION}}`; 4f.2 sigue tomando `Hallazgo` y `Acción requerida` de `$FINDINGS` | AC-3, AC-4 |
| V-6 | Evals | `npm run test:eval -- story-code-review --only <casos>` con un camino feliz (p. ej. TC-001 o TC-049), un error (p. ej. TC-003 o TC-016) y un rework (p. ej. TC-002 o TC-035); resultado en verify-report.md | AC-3, AC-4, CNF-1 |
| V-7 | Reporte real | `wc -l` y `wc -c` del `code-review-report.md` de STORY-228, escrito con el skill reinstalado: ≤ 100 líneas, < 9 437 B, `## Veredicto` primera sección, cada fila de hallazgo en una línea | AC-3, CNF-2 |
| V-8 | Sin regresión | `npm test` y `npm run verify:repository` con exit 0; `git diff --stat -- test/ skills/story-code-review/assets/fix-directives-template.md` vacío y `evals.json` con los casos TC-001 a TC-050 sin cambios y solo TC-051 añadido (AC-3) | AC-1, AC-3, AC-4 |
| V-9 | Codificación | C-1 y C-3 en UTF-8 sin BOM ni U+FEFF (comprobación por bytes con `node`) | — |

## Risks / Trade-offs

- [El recorte borra un ancla no inventariada] → V-6 y V-8 lo detectan; se restaura el literal.
- [La primera frase de un hallazgo no basta para entenderlo] → `fix-directives.md` conserva el texto completo y la acción; el reporte cita `Archivo:Línea`.
- [Un único cuadro de consola hace que el modelo mezcle líneas de dos veredictos] → la tabla de I-3 asigna cada línea de cierre a un veredicto; V-6 con TC-001 y TC-002 lo comprueba.
- [STORY-229 o STORY-230 tocan textos compartidos] → las secciones idénticas de los agentes no viven en C-1; la regla de ronda se compara con `story-verify` en V-3.
- [La revisión de esta historia da pocos hallazgos y V-7 mide un caso favorable] → SMOKE-3 repite la medición sobre otra historia.

## Registro de Cambios (CR)

### CR-001
- **Tipo**: dependencia
- **Descripción**: AC-3 y CNF-2 se miden con el `code-review-report.md` que escribe el skill compactado. Esta historia lo obtiene en su propio `/story-code-review` si las copias de `.claude/skills/` y `.github/skills/` se reinstalan al terminar la implementación, antes de la revisión (D-07), y no al cerrar la historia como dice story.md § Notas.
- **Documento afectado**: story.md (Notas)
- **Acción requerida**: tasks.md ordena la reinstalación como última tarea de implementación; verify-report.md registra V-7.

### CR-002
- **Tipo**: ambigüedad
- **Descripción**: la plantilla tiene `{{NEXT_ACTION}}` en `## Siguiente acción`, pero el Paso 5b no dice cómo llenarlo. I-4 lo define en una línea con el comando que ya muestra el Paso 7.
- **Documento afectado**: design.md
- **Acción requerida**: ninguna en story.md; se implementa con I-4.

### CR-003
- **Tipo**: dependencia
- **Descripción**: `examples/example-approved/code-review-report.md` conserva el formato anterior. Ni el skill ni los tests leen su forma (`story-code-review-evidence-dedup.test.js` solo revisa filas `HIGH`/`MEDIUM` de los ejemplos).
- **Documento afectado**: ninguno
- **Acción requerida**: ninguna en esta historia; actualizarlo queda como mejora fuera de EPIC-034.
