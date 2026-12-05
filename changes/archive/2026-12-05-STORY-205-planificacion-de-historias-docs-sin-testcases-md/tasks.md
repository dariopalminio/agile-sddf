---
alwaysApply: false
type: tasks
id: STORY-205
slug: STORY-205-planificacion-de-historias-docs-sin-testcases-md-tasks
title: "Tasks: Planificación de historias docs sin testcases.md"
status: PLAN
substatus: IN-PROGRESS
parent: null
story: STORY-205
design: STORY-205
created: 2026-11-29
updated: 2026-11-29
related:
  - STORY-205-planificacion-de-historias-docs-sin-testcases-md
---

<!-- Referencias -->
[[STORY-205-planificacion-de-historias-docs-sin-testcases-md]]

Los comandos se ejecutan desde `REPO_ROOT` y no modifican archivos. «Contrato N» remite a la tabla «Contratos de
verificación» de `design.md`.

## 1. Superficie de cambio (CR-001)

- [x] T001 Proponer al PO añadir `skills/story-analyze/assets/analyze-report-template.md` y `skills/story-plan/README.md` a la línea `Archivos de cambio` de `story.md` (autoría manual; 12 archivos, 3 `SKILL.md`, bajo el umbral de ADR-0024) y aplicarlo solo con su confirmación. Sin confirmación, T008 y T015 no se ejecutan y se registran como omitidas. Verificación: `grep -c -E "analyze-report-template.md|story-plan/README.md" changes/STORY-205-*/story.md` → `1` si el PO confirma. // CR-001

## 2. Evals primero (CNF-1)

- [x] T002 [P] En `skills/story-plan/evals/evals.json`, añadir TC-011 (`kind: docs`, sin flags, `APPROVED`), TC-012 (`kind: docs` con `--only-testcases`), TC-013 (`kind: feat` que cambia `skills/<skill>/SKILL.md`) y TC-014 (`kind: chore` que solo cambia `docs/guides/`), con `input.context`, los `contains`/`not_contains` y `story_status_after` de la tabla de D-9, y subir `version` a `1.3.0`. Cada `description` empieza por `[STORY-205 AC-<n>]` o `[STORY-205 Regla-1]`. Verificación: `node -e` que carga el JSON y comprueba `version === '1.3.0'` y los ids TC-001…TC-014 → código `0`. // AC-1, AC-3, CNF-1
- [x] T003 [P] En `skills/story-tasking/evals/evals.json`, añadir TC-006 (`kind: docs`, `design.md` que modifica `docs/guides/a.md` y `docs/guides/b.md`) con los `contains`/`not_contains` de D-9 y subir `version` a `1.1.0`. Verificación: `node -e` que comprueba `version === '1.1.0'` y los ids TC-001…TC-006 → código `0`. // AC-1, CNF-1
- [x] T004 [P] En `skills/story-analyze/evals/evals.json`, añadir TC-008 (`docs` aprobada sin `testcases.md`), TC-009 (`docs` con T002 sin `Verificación:`), TC-010 (`feat` con tareas sin `Verificación:`) y TC-011 (`docs` sin `tasks.md`) con los `contains`/`not_contains` y `story_status_after` de D-9, y subir `version` a `1.3.0`. Verificación: `node -e` que comprueba `version === '1.3.0'` y los ids TC-001…TC-011 → código `0`. // AC-1, AC-2, CNF-1

## 3. `/story-plan`

- [x] T005 En `skills/story-plan/SKILL.md`, Paso 1: insertar `#### 1e. Leer kind y resolver la vía` tras 1d, con la lectura de `kind` de D-1, la tabla de D-2, el rechazo de `--only-testcases` antes de escribir el estado y el aviso de `testcases.md` sobrante; renombrar el actual 1e a `#### 1f. Actualizar frontmatter a PLAN/IN-PROGRESS`, y en 1b añadir que el modo `docs` tiene 3 pasos (2 con `--skip-analyze`). Depende de T002. Verificación: contrato 2 → ≥ `1` y `grep -c -F "#### 1f. Actualizar frontmatter a PLAN/IN-PROGRESS" skills/story-plan/SKILL.md` → `1`. // AC-1, AC-3, Regla-1
- [x] T006 En `skills/story-plan/SKILL.md`, 1f: añadir el bloque «Modo kind: docs» de inicio con la cabecera `[kind: docs]`, la línea `Pasos:` y la línea `ℹ️ Vía ligera (ADR-0024)…` de D-2. Paso 4: cambiar «Omitir si» a `Omitir si: modo --only-tasks o modo docs`. Paso 5: el indicador `[3/3]` también en el modo `docs`. Paso 6: el bloque de resumen «Modo kind: docs» con tres filas. Depende de T005. Verificación: contratos 1 → ≥ `2` y 3 → `1`. // AC-1
- [x] T007 En `skills/story-plan/SKILL.md`: fila `| Docs | *(ninguno)*, con kind: docs | design → tasking → analyze | 3 |` en «Modos de ejecución», el modo `docs` en «Objetivo» y en «Posicionamiento» (`story-testcases` omitido también con `kind: docs`), una regla en «Restricciones / Reglas» (la vía ligera solo con `kind: docs`), la fila del rechazo en «Manejo de errores» y `testcases.md` omitido con `kind: docs` en «Salida». Depende de T006. Verificación: contrato 4 → `3` y `grep -c -F "con kind: docs" skills/story-plan/SKILL.md` → ≥ `2`. // AC-1, AC-3
- [x] T008 [P] En `skills/story-plan/README.md`, aplicar D-10: fila `Docs` en «Modos de ejecución» y `testcases.md` no generado con `kind: docs` en «Artefactos generados». Depende de T001 (confirmación) y T007. Verificación: `grep -c -F "con kind: docs" skills/story-plan/README.md` → ≥ `2`. // AC-1

## 4. `/story-tasking`

- [x] T009 En `skills/story-tasking/SKILL.md`: Paso 2, extraer `$STORY_KIND` del frontmatter (D-1); «Restricciones / Reglas», dos filas `docs` en la tabla de formato con la forma de D-3, la tabla de las cuatro formas de `<esperado>` (`<N>`, `≥ <N>`, `código <N>`, `"<texto>"`) y las tres reglas de D-4 (una línea por tarea, sin tareas de pruebas, `evals.json` ni fixtures, y una tarea con `npm run verify:repository` → `código 0`). Depende de T003. Verificación: contratos 5 (sobre `SKILL.md`) → ≥ `1` y 6 → ≥ `1`. // AC-1, Regla-2
- [x] T010 En `skills/story-tasking/SKILL.md`: Paso 5f, la autocomprobación de D-4 con el patrón de D-3 antes de guardar; Paso 8, la línea `· <N> tareas con comando de verificación (kind: docs)`. Depende de T009. Verificación: `grep -c -F "tareas con comando de verificación (kind: docs)" skills/story-tasking/SKILL.md` → `1`. // AC-1, Regla-2
- [x] T011 [P] En `skills/story-tasking/assets/tasks-template.md`, añadir tras los grupos el comentario HTML de D-4. Depende de T003. Verificación: contrato 5 (sobre el template) → `1`. // AC-1

## 5. `/story-analyze`

- [x] T012 En `skills/story-analyze/SKILL.md`: Paso 2, extraer `$STORY_KIND`; Paso 4, con `docs`, registrar por tarea su línea en `tasks.md`, si cumple el patrón de D-3 y su comando y esperado; Paso 4b y gate de exclusión, las tres situaciones de D-6 (aviso `ℹ️ kind: docs — testcases.md no aplica (ADR-0024)`, aviso de `testcases.md` sobrante y rechazo sin `tasks.md`); y las filas correspondientes en «Precondiciones», «Restricciones / Reglas» y «Manejo de errores». Depende de T004. Verificación: `grep -c -F "una historia kind: docs requiere tasks.md" skills/story-analyze/SKILL.md` → ≥ `1` y `grep -c -F "kind: docs — testcases.md no aplica" skills/story-analyze/SKILL.md` → ≥ `1`. // AC-1, Regla-3
- [x] T013 En `skills/story-analyze/SKILL.md`, Paso 6: añadir `#### Correlación 7 — Comando de verificación por tarea` (D-5, con la descripción de forma fija y la nota `ℹ️ No aplica — kind: <kind>` fuera de `docs`); la nota `No aplica — kind: docs (ADR-0024)` en la Correlación 6; la fila `| G | Tarea sin comando de verificación (kind: docs) | ERROR |`; la fila 1 del Veredicto con el tipo G, y el orden A-G del motivo. Depende de T012. Verificación: contratos 7 → `1` y 8 (`Correlación 7`) → ≥ `2`. // AC-2, Regla-3
- [x] T014 En `skills/story-analyze/SKILL.md`: Paso 8, los bullets del Resumen ejecutivo, de la sección `## Comando de Verificación por Tarea` y de la nota de «Vía de implementación» (D-6, D-7); Paso 10, la línea `Verificación tareas:`; y el template de fallback con la fila del Resumen ejecutivo, la sección nueva y `G` en la línea `**Tipo:**`. Depende de T013. Verificación: contrato 9 (sobre `SKILL.md`) → `1` y `grep -c -F "Verificación tareas:" skills/story-analyze/SKILL.md` → ≥ `1`. // AC-1, AC-2
- [x] T015 [P] En `skills/story-analyze/assets/analyze-report-template.md`, aplicar D-7: fila del Resumen ejecutivo, sección `## Comando de Verificación por Tarea` tras «Cobertura Diseño → Tareas» y `G: tarea sin comando de verificación (kind: docs)` en la línea `**Tipo:**`. Depende de T001 (confirmación) y T013. Verificación: contrato 9 (sobre el template) → `1` y `grep -c -F "G: tarea sin comando de verificación" skills/story-analyze/assets/analyze-report-template.md` → `1`. // AC-1, AC-2

## 6. Requisitos (CS-6)

- [x] T016 [P] En `docs/requirements/functional/FR-039-orquestacion-de-la-fase-de-planning.md`, añadir el párrafo de D-8, `STORY-205 · EPIC-031` en `Fuente` y `updated: <fecha>`. Depende de T007. Verificación: `grep -c "kind: docs" docs/requirements/functional/FR-039-*.md` → ≥ `1`. // AC-1, AC-3
- [x] T017 [P] En `docs/requirements/functional/FR-036-descomposicion-en-tareas-atomicas.md`, aplicar lo mismo con su párrafo de D-8. Depende de T010. Verificación: `grep -c "kind: docs" docs/requirements/functional/FR-036-*.md` → ≥ `1`. // AC-1
- [x] T018 [P] En `docs/requirements/functional/FR-038-analisis-transversal-de-coherencia-gate-del-dod.md`, aplicar lo mismo con su párrafo de D-8. Depende de T014. Verificación: `grep -c "kind: docs" docs/requirements/functional/FR-038-*.md` → ≥ `1`. // AC-1, AC-2

## 7. Verificación

- [x] T019 [P] Comprobar que el DoD PLAN no cambió (contrato 11): `git diff --quiet -- docs/guardrails/dod-story-plan.md` → código `0`. // CNF-2
- [x] T020 [P] Comprobar que ningún archivo modificado de «Componentes afectados» contiene U+FEFF ni BOM (`node -e` que lee cada ruta y busca el carácter por su código, contrato 14) → código `0`. Depende de T002…T018. // CNF-3
- [x] T021 Ejecutar `npm test` y `npm run verify:repository` (contrato 15) → código `0`. Depende de T002…T018. // CNF-3
- [x] T022 Pedir al humano que ejecute `npm run test:eval -- story-plan`, `npm run test:eval -- story-tasking` y `npm run test:eval -- story-analyze` (principio 14) y registrar en `implement-report.md` el resultado de TC-011…TC-014, TC-006 y TC-008…TC-011 (contrato 13). Depende de T021. // AC-1, AC-2, AC-3, CNF-1
- [x] T023 Ejecutar `graphify update .` para actualizar el grafo tras los cambios (contrato 16) → código `0`. Depende de T002…T018. // CNF-3
