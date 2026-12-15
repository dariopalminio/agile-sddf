---
alwaysApply: false
type: design
id: STORY-226
slug: STORY-226-story-implement-tasks-compacto-e-implement-report-ejecutivo-design
title: "Design: story-implement-tasks compacto e implement-report ejecutivo"
status: PLAN
substatus: IN-PROGRESS
parent: EPIC-034-compactar-skills-criticos-y-reportes
story: STORY-226
created: 2026-12-12
updated: 2026-12-12
related:
  - STORY-226-story-implement-tasks-compacto-e-implement-report-ejecutivo
  - EPIC-034-compactar-skills-criticos-y-reportes
  - STORY-223-guia-de-redaccion-lean-de-skills-y-reportes
  - STORY-227-story-implement-compacto
---

<!-- Referencias -->
[[STORY-226-story-implement-tasks-compacto-e-implement-report-ejecutivo]] · [[EPIC-034-compactar-skills-criticos-y-reportes]] · [[STORY-223-guia-de-redaccion-lean-de-skills-y-reportes]] · [[STORY-227-story-implement-compacto]]

## Context

Compacta `skills/story-implement-tasks/SKILL.md` (AC-1) y vuelve ejecutivo el `implement-report.md` que escribe (AC-2, AC-3), sin cambiar conducta (Regla-1, AC-4). Es `kind: chore`.

Estado verificado en el filesystem (2026-12-12):

- `SKILL.md`: 994 líneas, 58 509 bytes, LF (`i/lf w/lf`). Meta de AC-1: ≤ 40 956 bytes. Tiene `triggers:` (l. 8-17); la `description` mide 262 caracteres. Último cambio: `2868f691`.
- Redundancias medidas (bytes): Objetivo, Posicionamiento, Entrada, Precondiciones, Dependencias y Modos (l. 20-133) suman ~5 500 y repiten Parámetros, el Paso 1d y el Ciclo de vida. El esqueleto del reporte del Paso 4a ocupa ~5 000; 4d y 4f repiten la nota condicional de 4a. `### Manejo de errores` (4 184) tiene cuatro filas antes del separador `|---|`, por lo que la tabla no se renderiza, y una fila «Entorno inválido (preflight)» que ningún paso emite.
- El reporte no tiene plantilla en `assets/`: su forma vive en el Paso 4a. Ningún gate lo valida (`story-implement-tasks` no está en `REPORT_TEMPLATES` de `scripts/verify-validation-contract.js`).
- `implement-report.md` archivados desde 2026-11-01 (n = 77): mediana de 144 líneas y 11 047 bytes, p90 de 170, máximo de 231. Su «Tabla de Estado por Tarea» copia la descripción de cada tarea (STORY-219: 29 filas, 13 251 B). 52 reportes añaden secciones no previstas por el Paso 4a (`Pruebas ejecutadas` 21, `Decisiones de implementación` 5, `Verificación` 5, y otras 40 variantes).
- Consumidores de `implement-report.md`: `story-code-review` (Paso 2c: archivos por tarea y tareas completadas o bloqueadas; Paso 4f.1: encabezado de ronda), `story-verify` (Paso 6h.1: encabezado de ronda) y `story-implement`, que compone este skill con `kind: docs` y remite a «Verificación por tarea».
- El bloque `<!-- ADR-0024: texto común -->` (l. 142-157) es idéntico byte a byte al de `skills/story-verify/SKILL.md:116-131`.
- `examples/output/implement-report*.md` usa el formato actual; ningún eval ni gate lo lee. Queda fuera, como en STORY-224 y STORY-225.

Alcance: AC-1 a AC-4, Regla-1 a Regla-3, CNF-1 y CNF-2. Fuera: lo de story.md § Fuera de alcance y `examples/`.

## Inventario de anclas

Lo que no esté en esta tabla puede reescribirse o eliminarse (guía lean de STORY-223).

| Ancla | Familia | Lector (archivo:línea) |
|---|---|---|
| `## DoD aplicable` que nombra solo `docs/guardrails/dod-story-implement.md`, sin `dod-story-checklist` | Test | `test/dod-story.test.js:554-582` (E2E-002) |
| `<!-- SDDF-FIXED-LAYOUT: v1 -->` y bloque hasta el siguiente encabezado con `REPO_ROOT`, `changes/`, `docs/templates/`, `docs/guardrails/` | Gate | `scripts/verify-fixed-layout.js:17-18`, `:140-146` |
| Ningún token legado ni frase de preflight automático: nunca «invoca/ejecuta `/skill-preflight`» | Gate | `scripts/verify-fixed-layout.js:19`, `:71-77`, `:186` |
| `guardrails.dod.story.implement` entre comillas invertidas, ruta existente en la plantilla de configuración | Gate | `scripts/verify-config-contract.js:104-160` |
| Sin `APROBADA`, `Aprobada`, `review-status` ni `approved` tras `` ` ``, `:` o `=` | Gate | `scripts/verify-validation-contract.js:188-205` |
| `IMPLEMENT/TODO ✓  → IMPLEMENT/IN-PROGRESS` (dos espacios), `Correcciones de fix-directives.md (ronda 1)`, `💻 corregido: <ruta>`, `Estado story.md: IMPLEMENT/DONE`, `implement-report.md` | Eval | `evals.json:7-55` (TC-001) |
| `aplicado en pre-paso 2f`, `[x] Implementar fix-directives.md`; ausentes `[~] Implementar fix-directives.md` y `(ronda 2)` | Eval | `evals.json:56-103` (TC-002) |
| `ℹ️  No hay tareas pendientes en tasks.md — todas están completadas.` (dos espacios) y `Tareas completadas: <N_completadas>` | Eval | `evals.json:104-137` (TC-003) |
| `fix-directives.md no encontrado en`, `[~]`, `Tareas Bloqueadas`; ausente `❌ Error fatal` | Eval | `evals.json:138-176` (TC-004) |
| `⚠️ archivo no encontrado: <ruta>`, `(ronda <N>)` con `round` leído | Eval | `evals.json:177-230` (TC-005) |
| Ronda 1 por defecto; ausentes `(ronda 0)`, `round: 1`, `fix-directives.md (actualizado)` | Eval | `evals.json:231-280` (TC-006) |
| `PLAN/DONE ✓` en el bloque de inicio | Eval | `evals.json:281-312` (TC-007) |
| Rechazo completo del Paso 1d (`❌ La historia <story_id> no está en un estado válido para implementar.`, las tres líneas `· PLAN/DONE`, `· IMPLEMENT/TODO`, `· IMPLEMENT/IN-PROGRESS`, `/story-plan`); ausentes `🚀 Iniciando implementación`, `→ implementando`, `✓ completado`, `Reporte generado` | Eval | `evals.json:313-347` (TC-008), `:554-605` (TC-013) |
| `Reporte generado` (línea `📄 Reporte generado: <ruta>/implement-report.md`) | Eval | `evals.json:348-382` (TC-009), `:512-553` (TC-012) |
| `[WARN] fix-directives.md sin based-on reconocible — origen del rework desconocido`, `Origen: desconocido` | Eval | `evals.json:383-454` (TC-010) |
| `Origen: /story-verify (verify-report.md) — tras /story-code-review, vuelve a pasar /story-verify` | Eval | `evals.json:455-511` (TC-011) |
| `[WARN] story.md está en IMPLEMENT/TODO sin fix-directives.md — se continúa sin modo rework (la única señal de rework es fix-directives.md)` | Eval | `evals.json:512-553` (TC-012) |
| `Vía: ligera (kind: docs, ADR-0024)`, `## Verificación por tarea`, `Tarea \| Comando \| Esperado \| Obtenido \| Estado`; ausentes `📝 test:` y `Nota sobre los Tests Generados` con docs sin salida | Eval | `evals.json:606-666` (TC-015) |
| `❌`, `- [ ] T002`, `Transición a IMPLEMENT/DONE bloqueada`; ausente `📋 Estado story.md: IMPLEMENT/DONE` | Eval | `evals.json:667-726` (TC-016) |
| Aviso fijo `⚠️ [T003] cambia skills/<skill>/SKILL.md, fuera del límite de kind: docs (ADR-0024) — …`, `[T003]   📝 test:` (tres espacios), `## Salida de la vía ligera` | Eval | `evals.json:727-786` (TC-017) |
| `📝 test:` en recorrido TDD; sin `## Verificación por tarea` ni `Vía: ligera` con otro kind | Eval | `evals.json:787-845` (TC-018) |
| Encabezado `## Correcciones de fix-directives.md (ronda N)` | Consumidor | `story-code-review/SKILL.md:709`, `story-verify/SKILL.md:608` |
| `## Tabla de Estado por Tarea` con ID, estado y archivos generados por tarea | Consumidor | `story-code-review/SKILL.md:283-288` (Paso 2c), `agents/*-reviewer.agent.md` |
| `## Verificación por tarea` y su tabla | Consumidor | `story-implement/SKILL.md:54` |
| «pre-paso 2f» | Consumidor | `docs/decisions/ADR-0008-rework-sin-estado-propio.md:91` |
| Bloque `<!-- ADR-0024: texto común … -->` … `<!-- /ADR-0024: texto común -->`, idéntico al de `story-verify` | Consumidor | `story-verify/SKILL.md:116-131` |
| Numeración Paso 0-4, 1a-1d, 2a-2g, 3.0, 3a, 3a.1, 3a.2, 3b, 3c, 3c.L, 3c.V, 3d, 3e, 4a-4g, TDD-1 a TDD-3; todos los mensajes literales de los Pasos 1-4, de `### Manejo de errores` y del resumen final | Conducta (Regla-1) | Remisiones internas del skill |

## Componentes Afectados

| # | Componente | Acción | Ubicación | Satisface |
|---|---|---|---|---|
| C-1 | Contrato del skill compactado | modificar | `skills/story-implement-tasks/SKILL.md` | AC-1, AC-4, Regla-1 |
| C-2 | Contrato de implement-report.md (Paso 4a de C-1) | modificar | `skills/story-implement-tasks/SKILL.md` › `#### 4a.` | AC-2, AC-3, Regla-2, Regla-3 |
| C-3 | Descripción del reporte en el README | modificar (una línea) | `skills/story-implement-tasks/README.md:53` | AC-2 |

Se reutilizan sin cambios `scripts/run-evals.js` (`--only`) y `scripts/cli.js install`.

## Interfaces

### I-1 — Frontmatter de C-1 // satisface: AC-1

Solo `name` y `description`. La descripción actual (262 caracteres, con «story-implement-tasks», «implementar historia», «codificar historia», «TDD historia» e «implementar tareas») se conserva; se elimina `triggers:`.

### I-2 — Estructura de C-1 // satisface: AC-1, AC-4, Regla-1

Orden: `## Objetivo` (≤ 5 líneas) → `## Parámetros` → `## DoD aplicable` (literal) → `## Reglas` → `## Flujo de ejecución` (Paso 0-4 con su numeración) → `### Manejo de errores` → `## Salida`.

- `## Parámetros`: una tabla con `{story_id}`, `{story_path}`, modos manual y Agent, y artefactos de entrada con su obligatoriedad (`story.md`, `design.md`, `tasks.md` obligatorios; `fix-directives.md` opcional, solo lectura).
- `## Reglas`: una tabla de estados (los tres admitidos y las dos transiciones, sustituye a Precondiciones y Ciclo de vida); las reglas de comportamiento, una por línea; la subsección `### Vía ligera (kind: docs, ADR-0024)` con el texto común byte a byte, el clasificador del límite, la salida y el aviso fijo; las reglas de I-4.
- Se eliminan Posicionamiento, Qué hace / Qué NO hace, Entrada, Precondiciones, Dependencias y Modos de ejecución; sus datos pasan a Objetivo, Parámetros o Reglas.
- Paso 1d: se elimina el pseudocódigo de la precondición; el bloque de rechazo y el de inicio quedan literales.
- Pasos 2a y 2b: una línea cada uno, sin los bloques de ejemplo de la tabla interna.
- Paso 2c: los cuatro párrafos del gate (sin pendientes, `docs`, `fix-directives.md`, `IMPLEMENT/TODO`) se funden en una tabla `Condición · Camino`; los mensajes quedan literales.
- Paso 3c: el pseudocódigo de la tarea legada pasa a una tabla de tres filas; la nota D-3 se reduce a una línea («el literal solo evita procesar como TDD las líneas legadas; nunca reaplica correcciones»).
- Pasos 4d y 4f: una línea cada uno que remite a I-3.
- `### Manejo de errores`: separador en la segunda línea; se elimina la fila «Entorno inválido (preflight)» (D-07); las demás filas conservan su mensaje literal.
- `## Salida`: lista de artefactos de una línea cada uno y los bloques literales del resumen al usuario; los tres finales alternativos se mantienen.

### I-3 — Contrato de implement-report.md (C-2) // satisface: AC-2, AC-3, Regla-2, Regla-3

El Paso 4a abre con la línea `<!-- Presupuesto: ≤ 100 líneas. Remitir por ID (T-NN, AC-n, C-n); no copiar tasks.md, story.md ni design.md; no pegar salida de comandos. -->` seguida de esta tabla, que sustituye al esqueleto actual. Secciones en este orden; solo estas:

| Sección | Condición | Forma |
|---|---|---|
| Frontmatter | siempre | `type: implement-report`, `id`, `slug`, `title`, `story`, `created`, `updated` |
| `# Reporte de Implementación: <story_title>` | siempre | una línea, sin el comentario de presupuesto |
| `## Resumen` | siempre | tabla `Métrica · Valor` con las 6 filas actuales (Historia, Total de tareas, Tareas completadas, Tareas bloqueadas, Tareas omitidas (ya completadas antes), Fecha de implementación) y la línea `**Estado:**` con sus dos valores actuales; sin prosa |
| `## Tabla de Estado por Tarea` | siempre | `\| ID \| Estado \| Archivos generados \|`, una fila por tarea en el orden de `tasks.md`. Estado: `✓ completado`, `✓ completado (ejecución anterior)`, `⚠️ requiere aclaración` o `pendiente` (tarea `[ ]` tras verificación fallida). Archivos: rutas entre backticks separadas por `, `, o `—` |
| `## Verificación por tarea` | solo `kind: docs` | tabla actual `\| Tarea \| Comando \| Esperado \| Obtenido \| Estado \|`, una fila por tarea; obtenido según la regla 5 del texto común; `**Cobertura por criterio:**` y `**Resultado:**` como hoy |
| `## Salida de la vía ligera` | `docs` con salida o heredada | las 4 viñetas actuales y el aviso fijo |
| `## Correcciones de fix-directives.md (ronda <N>)` | `$FIX_DIRECTIVES_APPLIED = true` | tabla `# · Archivo:Línea · Severidad · Resultado`, una fila por fila de `fix-directives.md`, sin copiar `Hallazgo`; `**Archivos corregidos:**` y `**Hallazgos omitidos por archivo inexistente:**` |
| `## Tareas Bloqueadas` | hay tareas `[~]` | tabla `Tarea · Razón del bloqueo · Acción recomendada`, una línea por fila |
| `## Cumplimiento DoD — Fase IMPLEMENT` | siempre | `**Resumen:** <N_ok>/<Total> criterios ✓` y tabla `# · Criterio · Estado · Evidencia / Justificación` solo con filas `⚠️`/`❌`; sin DoD, el aviso actual de dos líneas |
| `## Nota sobre los Tests Generados` | recorrido TDD (otro `kind`, o `docs` con salida o heredada) | dos líneas: `Los tests generados deben ejecutarse manualmente con el runner del proyecto.` y `Este skill genera el código pero no ejecuta ni verifica que los tests pasen.` |
| Oración de vía ligera, sin título | `docs` sin salida ni herencia | literal actual: `Vía ligera (kind: docs, ADR-0024): no se generaron tests; la evidencia es la tabla «Verificación por tarea».` |
| `⚠️ Checklist de épica no actualizado: <razón>` | 4c no actualizó la épica | una línea |
| `## Notas` | opcional | ≤ 5 viñetas de una línea: desviaciones del plan y comandos ejecutados como `` `<comando>` → exit <N>, <resultado en una línea> `` |

### I-4 — Reglas de redacción de implement-report.md en C-1 // satisface: AC-2, Regla-2

Van en `## Reglas` y en el Paso 4a:

1. Presupuesto ≤ 100 líneas. Si el borrador lo supera, se acortan `## Notas` y las evidencias del DoD; nunca se omite una fila de tarea, de verificación ni de corrección.
2. Remitir a las tareas por ID; no copiar su descripción de `tasks.md` ni los AC de `story.md`.
3. Detallar solo tareas bloqueadas o pendientes, verificaciones fallidas y criterios DoD `⚠️`/`❌`; lo superado, en el conteo de su sección y en `## Resumen`.
4. No pegar la salida de los comandos: comando, exit code y una línea de resultado.
5. No añadir secciones fuera de I-3 ni copiar sus comentarios.

## Flujos Clave

**Implementación:**

1. Medir la línea base de C-1: `git ls-files --eol`, `wc -c`, `wc -l`.
2. Reescribir el Paso 4a según I-3 e I-4 (C-2) y la línea 53 de C-3.
3. Compactar el resto de C-1 (I-1, I-2) sin tocar los literales del inventario.
4. Comprobar inventario y medir (V-1 a V-4).
5. Ejecutar `npm test` y `npm run verify:repository`.
6. Reinstalar: `node scripts/cli.js install --target claude-code --force` y `--target github-copilot --force`.
7. Fixtures efímeros de D-06 (V-5 a V-8), uno cada vez; borrarlos al terminar.
8. Correr los evals de CNF-1 que elija el humano (V-9).

**Rechazo (AC-4):** `story.md` en `PLAN/IN-PROGRESS` → Paso 1d → bloque `❌ La historia <story_id> no está en un estado válido para implementar.` con los tres estados y `/story-plan` → fin sin escribir `story.md`, `tasks.md` ni `implement-report.md`. Mismo bloque y misma fila de `### Manejo de errores`.

## Puntos de Variación y Fallos

| Situación | Comportamiento | Satisface |
|---|---|---|
| Historia con más de 20 tareas (aviso de 2d) | Las filas de tarea no se omiten; se acortan Notas y evidencias (I-4.1) | AC-2 |
| Varias rondas de rework | Solo la ronda actual (`$FIX_ROUND`); el reporte se sobrescribe, como hoy | AC-2, Regla-1 |
| Un consumidor nuevo lee otra sección | Se añade a I-3 y al inventario | AC-2 |
| `story-verify` compacta su copia del texto común | Ambas copias siguen idénticas (lo comprueba V-3) | AC-3, Regla-3 |
| C-1 queda por encima de 40 956 bytes | Recortar texto fuera del inventario; nunca un ancla | AC-1 |

## Decisions

### D-01 — Presupuesto de 100 líneas para implement-report.md // satisface: AC-2

Elegida: 100 líneas (69 % de la mediana, 144). La parte fija ocupa ~32 líneas, más una por tarea (dos con `docs`): STORY-219, con 29 tareas, cabría en ~75.
- Alternativa: 80 líneas — Descartada porque una historia `docs` de 20 tareas con rework no cabría sin omitir filas.
- Alternativa: base más N líneas por tarea — Descartada porque R-1 de STORY-223 pide un número único.

### D-02 — Contrato del reporte en el Paso 4a, sin plantilla en assets/ // satisface: AC-1, AC-2

Elegida: una tabla de secciones en el Paso 4a (I-3), en lugar del esqueleto Markdown actual.
- Alternativa: mover el esqueleto a `assets/implement-report-template.md` — Descartada porque mueve bytes en lugar de quitarlos, añade una lectura y un archivo que instalar.
- Alternativa: plantilla común en `docs/templates/` con `story-implement` — Descartada porque acopla esta historia con STORY-227, que aplica el criterio por su cuenta (su Regla-3).

### D-03 — Tabla de Estado por Tarea con ID, Estado y Archivos // satisface: AC-2, Regla-2

Elegida: se quita la columna `Descripción`; se mantienen todas las tareas y la columna de archivos que lee `story-code-review`. Se nombra el estado `pendiente`, que hoy no está definido para una tarea `docs` con verificación fallida.
- Alternativa: listar solo tareas no completadas — Descartada porque AC-2 pide cada tarea y `story-code-review` lee los archivos por tarea.
- Alternativa: descripción truncada — Descartada porque sigue copiando `tasks.md`.

### D-04 — Secciones cerradas y `## Notas` opcional // satisface: AC-2

Elegida: solo las secciones de I-3, más `## Notas` (≤ 5 viñetas) para desviaciones y comandos ejecutados. Sustituye a las 40 variantes improvisadas medidas.
- Alternativa: prohibir toda sección extra — Descartada porque las desviaciones sirven a `story-code-review` y acabarían como prosa en `## Resumen`.
- Alternativa: permitir secciones libres — Descartada porque es la fuente principal de variación de tamaño.

### D-05 — DoD con conteo y solo filas ⚠️/❌ // satisface: AC-2, Regla-2

Elegida: la línea `**Resumen:**` actual y solo los criterios no cumplidos. Igual que STORY-225 para `analyze.md`.
- Alternativa: tabla completa — Descartada porque detalla lo que pasa (R-3).
- Alternativa: solo el conteo — Descartada porque AC-2 pide detallar los criterios incumplidos.

### D-06 — Verificar AC-2 a AC-4 con fixtures efímeros en changes/ // satisface: AC-2, AC-3, AC-4, CNF-2

Elegida: tres historias sintéticas, creadas y borradas una a una tras reinstalar el skill, con `parent: EPIC-999-fixture` para que 4c no toque EPIC-034:
- F-1 `changes/STORY-990-fixture-tdd/` (`kind: chore`, `PLAN/DONE`): T001 y T002 crean una función y su test dentro del propio directorio; T003 nombra un componente ausente de su `design.md` (→ `[~]`).
- F-2 `changes/STORY-991-fixture-docs/` (`kind: docs`, `PLAN/DONE`): T001 y T002 editan `notas.md` del propio directorio, con `Verificación: \`grep -c '<texto>' <ruta>\` → 1`.
- F-3: F-1 recreado en `PLAN/IN-PROGRESS`.
- Alternativa: implementar una copia de una historia archivada — Descartada porque sus tareas reescribirían archivos reales del repositorio.
- Alternativa: medir solo el reporte de esta historia — Descartada porque lo escribe el skill original, cargado al iniciar la sesión.

### D-07 — Retirar la fila «Entorno inválido (preflight)» // satisface: AC-1, Regla-1

Elegida: se elimina; el Paso 0 dice que el skill no invoca `/skill-preflight`, así que ningún paso emite `✗ Entorno inválido`. No cambia la conducta.
- Alternativa: conservarla — Descartada porque documenta un error inalcanzable.
- Alternativa: reescribirla como aviso — Descartada porque añadiría conducta.

### D-08 — Comprobaciones efímeras, sin test nuevo // satisface: AC-1 a AC-4

Elegida: `wc`, `grep`, `diff`, hashes y una línea de `node` en el scratchpad, con el resultado en verify-report.md.
- Alternativa: un test en `test/` — Descartada porque AC-1 y CS-6 prohíben cambiar `test/`.
- Alternativa: un script en `scripts/` — Descartada porque es la épica del CLI determinista.

## Decisiones de Complejidad Justificada

Sin abstracciones nuevas: dos archivos Markdown. La tabla de I-3 fija secciones, condición y forma en una vista y sustituye al esqueleto con comentarios, que el modelo copiaba al reporte. Estimación de AC-1: Objetivo a Modos −4 200 B, Paso 4 −7 500, Paso 2 −4 100, Paso 3 −3 200, resto −5 000 ⇒ ~34 500 B.

## Contratos de Verificación

| # | Criterio | Método | AC |
|---|---|---|---|
| V-1 | Tamaño de C-1 | `git ls-files --eol` = `i/lf w/lf`; `wc -c` ≤ 40 956 | AC-1 |
| V-2 | Frontmatter de C-1 | `grep -c '^triggers:'` = 0; `description` ≤ 350 caracteres con `node`; las cinco frases de I-1 presentes | AC-1 |
| V-3 | Anclas | `grep -F` de cada literal del inventario: todos presentes; los encabezados de la numeración presentes; `grep -cE 'invoca[^.]*skill-preflight'` = 0; `diff` del bloque ADR-0024 con `story-verify` vacío; bloque de rechazo de 1d idéntico a la línea base (`git diff`) | AC-1, AC-4, Regla-1 |
| V-4 | Sin regresión | `npm test` y `npm run verify:repository` con exit 0; `git diff --stat -- test/` vacío; en `skills/story-implement-tasks/evals/evals.json`, solo altas (TC-019, ronda 1 de code review: `git diff` sin líneas `-`) | AC-1 |
| V-5 | Reporte ejecutivo (F-1) | `wc -l` ≤ 100; `## Tabla de Estado por Tarea` con 3 filas `\| T00n \|` y 3 columnas; `grep -cF` de la descripción de cada tarea = 0; `## Tareas Bloqueadas` con T003; DoD con `**Resumen:**` y sin filas `✓`; `## Correcciones…` ausente; ningún `##` fuera de I-3; `grep -c '<!--'` = 0 | AC-2, Regla-2 |
| V-6 | Vía ligera (F-2) | `## Verificación por tarea` con la cabecera de 5 columnas y 2 filas; cada obtenido en una línea ≤ 80 caracteres; la oración de vía ligera presente y `Nota sobre los Tests Generados` ausente | AC-3, Regla-3 |
| V-7 | Rechazo intacto (F-3) | La salida contiene `no está en un estado válido para implementar`, los tres estados y `/story-plan`; hashes de `story.md` y `tasks.md` iguales antes y después; sin `implement-report.md` | AC-4, Regla-1 |
| V-8 | Reporte más corto | `wc -c` de los reportes de F-1 y F-2 < 11 047 (ver CR-001) | CNF-2 |
| V-9 | Evals | `npm run test:eval -- story-implement-tasks --only <casos>` con un camino feliz (p. ej. TC-007 o TC-015) y un error (TC-008); resultado en verify-report.md | CNF-1 |
| V-10 | Codificación | C-1 y C-3 en UTF-8 sin BOM ni U+FEFF (comprobación por bytes con `node`) | — |

## Risks / Trade-offs

- [El recorte borra un ancla no inventariada] → V-4 y V-9 lo detectan; se restaura el literal.
- [`examples/output/implement-report.md` queda con el formato anterior] → ningún eval ni gate lo lee; fuera de alcance.
- [El modelo sigue añadiendo secciones libres] → I-4.5 y V-5 lo comprueban; si falla, se ajusta la regla, no el presupuesto.
- [Los fixtures dejan rastro] → se crean y borran uno a uno; `git status --short -- changes/` lo confirma.

## Registro de Cambios (CR)

### CR-001
- **Tipo**: dependencia
- **Descripción**: CNF-2 compara con la mediana (11 047 B) «un» reporte escrito con el skill compactado. Los de F-1 y F-2 cumplen por construcción (3 y 2 tareas), así que no prueban la reducción en una historia real. La medición representativa es la primera historia de EPIC-034 implementada tras reinstalar el skill, que también exige SMOKE-3.
- **Documento afectado**: story.md (CNF-2)
- **Acción requerida**: verify-report.md registra V-8 indicando que es un fixture. El reporte de la siguiente historia implementada con `/story-implement-tasks` se mide en SMOKE-3.

### CR-002
- **Tipo**: ambigüedad
- **Descripción**: el rechazo del Paso 1d dice `story-implement requiere uno de los siguientes estados:`, con el nombre del otro skill. AC-4 y Regla-1 exigen el mismo mensaje, así que se conserva.
- **Documento afectado**: story.md
- **Acción requerida**: ninguna para implementar. Corregir el nombre queda para un bug fuera de EPIC-034.
