---
alwaysApply: false
type: tasks
id: STORY-206
slug: STORY-206-implementacion-y-verificacion-de-historias-docs-sin-tdd-tasks
title: "Tasks: Implementación y verificación de historias docs sin TDD"
status: PLAN
substatus: IN-PROGRESS
parent: null
story: STORY-206
design: STORY-206
created: 2026-11-29
updated: 2026-11-29
related:
  - STORY-206-implementacion-y-verificacion-de-historias-docs-sin-tdd
---

<!-- Referencias -->
[[STORY-206-implementacion-y-verificacion-de-historias-docs-sin-tdd]]

Los comandos se ejecutan desde `REPO_ROOT` y no modifican archivos. «Contrato N» remite a la tabla «Contratos de
verificación» de `design.md`; «D-N», a sus decisiones. Esta historia se implementa después de STORY-205, cuya
gramática de la línea `Verificación:` (D-3) es su contrato de entrada.

## 1. Superficie de cambio (CR-002)

- [x] T001 Proponer al PO añadir `skills/story-implement-tasks/README.md`, `skills/story-implement/README.md` y `skills/story-verify/README.md` a la línea `Archivos de cambio` de `story.md` (autoría manual; 13 archivos, 3 `SKILL.md`, bajo el umbral de ADR-0024) y aplicarlo solo con su confirmación. Sin confirmación, T013 no se ejecuta y se registra como omitida. CR-001 no tiene tarea: lo valida SMOKE-4 en `/epic-validate`. Verificación: `grep -F "**Archivos de cambio:**" changes/STORY-206-*/story.md | grep -o "/README.md" | wc -l` → 3 si el PO confirma. // CR-002

## 2. Evals primero (CNF-1)

- [x] T002 [P] En `skills/story-implement-tasks/evals/evals.json`, añadir TC-015 (vía ligera aprobada, AC-1), TC-016 (comando de T002 fallido, AC-5), TC-017 (T003 fuera del límite, AC-4) y TC-018 (`kind: feat` con líneas `Verificación:`, CNF-2), con el escenario en `input` y los `contains`/`not_contains` de la tabla de D-12, y subir `version` a `1.5.0`. Cada `description` empieza por `[STORY-206 <AC-n | CNF-2>]`. Verificación: `node -e` que carga el JSON y comprueba `version === '1.5.0'` y los ids TC-001…TC-018 → código 0. // AC-1, AC-4, AC-5, CNF-1, CNF-2
- [x] T003 [P] En `skills/story-implement/evals/evals.json`, añadir TC-054 (`kind: docs` delegado sin fase RED, AC-2) y TC-055 (`kind: feat` con el ciclo TDD completo, CNF-2) con los `contains`/`not_contains` de D-12, y subir `version` a `1.8.0`. Verificación: `node -e` que comprueba `version === '1.8.0'` y los ids TC-001…TC-055 → código 0. // AC-2, CNF-1, CNF-2
- [x] T004 [P] En `skills/story-verify/evals/evals.json`, añadir TC-012 (`kind: docs` con los comandos en verde, AC-1), TC-013 (comando de T002 fallido, AC-3) y TC-014 (`kind: feat`, CNF-2) con `input_path`, el escenario en `input` y los `contains`/`not_contains` de D-12, y subir `version` a `1.4.0`. Verificación: `node -e` que comprueba `version === '1.4.0'` y los ids TC-001…TC-014 → código 0. // AC-1, AC-3, CNF-1, CNF-2

## 3. `/story-implement-tasks`

- [x] T005 En `skills/story-implement-tasks/SKILL.md`, «Restricciones / Reglas»: añadir `### Vía ligera (kind: docs, ADR-0024)` con la activación solo por el literal `docs` (D-1), el texto común de D-2 entre los marcadores `<!-- ADR-0024: texto común (story-implement-tasks, story-verify) -->` y `<!-- /ADR-0024: texto común -->` (lectura, ejecución, tabla de comparación, no ejecutable y registro), el clasificador del límite (D-5) y el aviso de salida de forma fija (D-6). En «Reglas de comportamiento», la excepción del desmarcado `[x]` → `[ ]` de la re-comprobación (D-4) y que un ejecutor nunca escribe `kind`. Depende de T002. Verificación: contrato 1 → 1 y `grep -c -F "<!-- ADR-0024: texto común (story-implement-tasks, story-verify) -->" skills/story-implement-tasks/SKILL.md` → 1. // AC-1, AC-4, AC-5, Regla-2, Regla-4
- [x] T006 En `skills/story-implement-tasks/SKILL.md`: Paso 1d, registrar `$STORY_KIND` y añadir la línea `Vía: ligera (kind: docs, ADR-0024) — …` al bloque de inicio solo con `docs` (D-3); Paso 2c, extraer el comando y el esperado de cada tarea (D-2, regla 1) y la herencia de `## Salida de la vía ligera` de un `implement-report.md` anterior con su mensaje `ℹ️` (D-6). Depende de T005. Verificación: `grep -c -F "Vía: ligera (kind: docs, ADR-0024)" skills/story-implement-tasks/SKILL.md` → ≥ 1 y `grep -c -F "Salida de la vía ligera heredada de implement-report.md" skills/story-implement-tasks/SKILL.md` → ≥ 1. // AC-1, AC-4
- [x] T007 En `skills/story-implement-tasks/SKILL.md`, Paso 3: añadir los subpasos `#### 3.0 Re-comprobación de tareas completadas (kind: docs)` (D-4, también con `N_pendientes = 0`), `#### 3a.1 Límite de kind: docs — detección previa` y `#### 3a.2 Límite de kind: docs — detección posterior` (D-5, con las instantáneas de `git status --porcelain` y el `[WARN]` sin `git`), `#### 3c.L Aplicar la tarea por la vía ligera (kind: docs)` y `#### 3c.V Ejecutar el comando de verificación (kind: docs)` (D-3, con sus líneas de consola); en 3d, `[x]` solo con `✓` y la tarea `❌` en `[ ]` y en `$VERIF_FALLIDAS`; las tareas con `$VIA = completa` siguen TDD-1…TDD-3 y luego 3c.V; la fila de una tarea `[~]`. Depende de T006. Verificación: contrato 3 → 5. // AC-1, AC-4, AC-5, Regla-1, Regla-2, Regla-4
- [x] T008 En `skills/story-implement-tasks/SKILL.md`, Paso 4 y cierre: en 4a, las secciones `## Verificación por tarea` (tabla de 5 columnas, `**Cobertura por criterio:**` y `**Resultado:**`) y `## Salida de la vía ligera` (4 viñetas), la nota de la vía ligera en lugar de «Nota sobre los Tests Generados» y la columna `Archivos generados` (D-7); en 4g, la evidencia del DoD en la vía ligera; en 4b, el gate `$VERIF_BLOQUEADA` y su mensaje (D-3); en 4d, 4e y 4f, las condiciones de las secciones y de la nota; en «Resumen para el usuario», la línea `🔎 Verificación por tarea: <N_ok>/<N> ✓`; y las filas nuevas de «Manejo de errores» (sin `git`, comando no ejecutable, tarea sin `Verificación:` válida, salida del límite) y de «Salida». Actualizar «Objetivo», «Qué hace» y «Qué NO hace» (ejecuta comandos de verificación de solo lectura con `kind: docs`). Depende de T007. Verificación: contratos 2 → ≥ 1, 4 → ≥ 1 y 5 → ≥ 1. // AC-1, AC-4, AC-5, Regla-2, Regla-4

## 4. `/story-implement`

- [x] T009 En `skills/story-implement/SKILL.md`: insertar `#### 0c.1b — Vía ligera (kind: docs)` entre 0c.1 y 0c.2 con la lectura de `kind` (D-1), el mensaje `ℹ️ kind: docs (ADR-0024): vía ligera sin fase RED ni pruebas generadas — se delega en /story-implement-tasks <story_id>`, la invocación del skill en la misma sesión (modo Agent con `--auto`, manual sin él), lo que no ejecuta ni escribe y la línea de cierre (D-8); actualizar «Qué hace este skill», «Posicionamiento», la nota sobre `tasks.md` del Paso 3, «Arquitectura de delegación», «Manejo de errores» y «Salida». Depende de T003. Verificación: contrato 7 → 1 y ≥ 1. // AC-2, Regla-1

## 5. `/story-verify`

- [x] T010 En `skills/story-verify/SKILL.md`: copiar sin cambios el bloque del texto común de T005, con sus dos marcadores, en una subsección nueva `### Comandos de verificación (kind: docs, ADR-0024)` tras «Restricciones / Reglas», con la consecuencia propia de la regla 4 (bloqueo); Paso 1d, registrar `$STORY_KIND`; «Objetivo», nombrar los comandos de `tasks.md` como evidencia con `kind: docs`. Depende de T004 y T005. Verificación: contrato 6 → código 0. // AC-1, AC-3, Regla-3
- [x] T011 En `skills/story-verify/SKILL.md`: Paso 6, el subpaso «Comandos de verificación de `tasks.md` (solo `kind: docs`)» en todos los modos, con `$VERIF_ROWS`, `$VERIF_OK` y `$VERIF_TOTAL`, `--dry-run` sin ejecución, la falta de `tasks.md` y el comando no ejecutable como bloqueos (D-9); 6b, la estructura mínima integrada con la sección nueva; 6c, los placeholders `{verification_commands}` y `{verif_summary}`; 6d, los defectos `[HIGH]` de una fila `❌` por resultado (`Location` `<ID> (tasks.md:<línea>)`) y por falta de comando (`Location` con la ruta de `tasks.md`); 6e, la evaluación del criterio DoD sobre `testcases.md` en `docs`; 7b, la línea ` Comandos de verificación: <ok>/<total> ✓ (kind: docs)`; y «Restricciones / Reglas» y «Salida». Depende de T010. Verificación: contrato 8 → ≥ 1 y ≥ 1. // AC-1, AC-3, Regla-3
- [x] T012 [P] En `skills/story-verify/assets/verify-report-template.md`, aplicar D-10: la fila `| Comandos de verificación | {verif_summary} |` al final de `## Summary` y la sección `## Comandos de verificación` con `{verification_commands}` entre `## Test Scope` y `## Findings`. Depende de T004. Verificación: contrato 9 → 1 y 1. // AC-1, AC-3

## 6. READMEs (CR-002)

- [x] T013 [P] Aplicar D-13 en `skills/story-implement-tasks/README.md`, `skills/story-implement/README.md` y `skills/story-verify/README.md`: una viñeta o una fila con la vía ligera de `kind: docs` donde cada uno describe el TDD, la fase RED o los modos de verificación. Depende de T001 (confirmación), T008, T009 y T011. Verificación: `grep -c "kind: docs" skills/story-implement-tasks/README.md skills/story-implement/README.md skills/story-verify/README.md` → ≥ 1 en cada uno. // AC-1, AC-2

## 7. Requisitos (CS-6)

- [x] T014 [P] En `docs/requirements/functional/FR-042-implementacion-tarea-por-tarea.md`, añadir el párrafo de D-11, `STORY-206 · EPIC-031` en `Fuente` y `updated: <fecha>`. Depende de T008. Verificación: `grep -c "kind: docs" docs/requirements/functional/FR-042-*.md` → ≥ 1. // AC-1, AC-4, AC-5
- [x] T015 [P] En `docs/requirements/functional/FR-040-implementacion-guiada-por-tdd.md`, aplicar lo mismo con su párrafo de D-11. Depende de T009. Verificación: `grep -c "kind: docs" docs/requirements/functional/FR-040-*.md` → ≥ 1. // AC-2
- [x] T016 [P] En `docs/requirements/functional/FR-044-verificacion-por-ejecucion-de-pruebas-fase-verify.md`, aplicar lo mismo con su párrafo de D-11. Depende de T011. Verificación: `grep -c "kind: docs" docs/requirements/functional/FR-044-*.md` → ≥ 1. // AC-1, AC-3

## 8. Verificación

- [x] T017 [P] Comprobar que el texto común de D-2 es idéntico en los dos skills (contrato 6): `node -e` que extrae el bloque entre marcadores de `skills/story-implement-tasks/SKILL.md` y `skills/story-verify/SKILL.md` y falla si difieren o falta alguno → código 0. Depende de T010. // AC-1, AC-3, AC-5
- [x] T018 [P] Comprobar que los evals escritos tienen las versiones y los ids nuevos (contrato 11): `node -e` sobre los tres `evals.json` → código 0. Depende de T002…T004. // CNF-1
- [x] T019 [P] Comprobar que `story-code-review`, `story-acceptance` y el DoD no cambiaron (contrato 13): `git diff --quiet -- skills/story-code-review skills/story-acceptance docs/guardrails` → código 0. // Non-Goals
- [x] T020 [P] Comprobar que ningún archivo modificado de «Componentes afectados» contiene U+FEFF ni BOM (`node -e` que lee cada ruta y busca el carácter por su código, contrato 14) → código 0. Depende de T002…T016. // CNF-3
- [x] T021 Ejecutar `npm test` y `npm run verify:repository` (contrato 15) → código 0. Depende de T002…T016. // CNF-3
- [x] T023 Ejecutar `graphify update .` para actualizar el grafo tras los cambios (contrato 16) → código 0. Depende de T002…T016. // CNF-3
<!--
- [ ] T022 Pedir al humano que ejecute `npm run test:eval -- story-implement-tasks`, `npm run test:eval -- story-implement` y `npm run test:eval -- story-verify` (principio 14) y registrar en `implement-report.md` el resultado de TC-015…TC-018, TC-054…TC-055 y TC-012…TC-014, y de los casos actuales (contrato 12). Depende de T021. // AC-1…AC-5, CNF-1, CNF-2 (esta tarea no es bloquenta para IMPLEMENT/DONE, solo para verificación y registro de resultados)
-->
