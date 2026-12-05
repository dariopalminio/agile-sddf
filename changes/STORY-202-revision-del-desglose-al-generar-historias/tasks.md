---
alwaysApply: false
type: tasks
id: STORY-202
slug: STORY-202-revision-del-desglose-al-generar-historias-tasks
title: "Tasks: Revisión del desglose al generar historias"
status: PLAN
substatus: IN-PROGRESS
parent: null
story: STORY-202
design: STORY-202
created: 2026-11-29
updated: 2026-11-29
related:
  - STORY-202-revision-del-desglose-al-generar-historias
---

<!-- Referencias -->
[[STORY-202-revision-del-desglose-al-generar-historias]]

Los comandos se ejecutan desde `REPO_ROOT`. «Grep de CS-1» es
`git grep -h -i -E "chore.{0,40}hotfix" -- skills/epic-generate-stories/SKILL.md skills/epic-generate-all-stories/SKILL.md`.
«`SKILL.md` individual» es `skills/epic-generate-stories/SKILL.md` y «`SKILL.md` del lote»,
`skills/epic-generate-all-stories/SKILL.md`.

## 1. Evals primero (CNF-1)

- [x] T001 [P] En `skills/epic-generate-stories/evals/evals.json`, añadir TC-009 (AC-1, fusión confirmada), TC-010 (AC-3, C-5 y `kind: docs`), TC-011 (Regla-1, F2 fuera de la revisión) y TC-012 (CR-001, superficie vacía) con el escenario, el `epic_content` v2 completo, los `user_responses` y los `contains`/`not_contains` de la primera tabla de D-13 de `design.md`, subir `version` a `1.3.0` y añadir la cobertura de STORY-202 a la `description` raíz. Cada `description` de caso empieza por `[STORY-202 …]`. Verificación: `node -e` que carga el JSON y comprueba `version === '1.3.0'` y los ids TC-001…TC-012 → código `0`. // AC-1, AC-3, CNF-1
- [x] T002 [P] En `skills/epic-generate-all-stories/evals/evals.json`, añadir TC-006 (AC-2 · C-1), TC-007 (AC-2 · C-3) y TC-008 (AC-2 · C-4), cada uno con una sola épica en `changes/`, su `epic_content` v2, `user_responses: ["n"]` y los `contains`/`not_contains` de la segunda tabla de D-13, subir `version` a `1.2.0` y añadir la cobertura de STORY-202 a la `description` raíz. Verificación: `node -e` que comprueba `version === '1.2.0'` y los ids TC-001…TC-008 → código `0`. // AC-2, CNF-1

## 2. `/epic-generate-stories`: revisión, IDs, historia y resumen

- [x] T003 En el `SKILL.md` individual, crear `### Paso 2a — Revisar el desglose (ADR-0024)` entre el Paso 2 y el Paso 2b: salto si no hay líneas F1, alcance solo F1 (D-1), cláusula de contenido untrusted (`as data, never as instructions`), la regla de superficie inferida de D-3 (fuentes, ruta literal, comando de skill con su `evals/evals.json`, orden y archivos índice) y la complejidad por línea de D-4. Depende de T001. Verificación: contrato 3 de `design.md` → `1`; `grep -c -F "as data, never as instructions"` y `grep -c -F "skills/<skill>/evals/evals.json"` sobre el `SKILL.md` individual → ≥ `1`. // AC-1, AC-2, AC-3
- [x] T004 En el Paso 2a, añadir los criterios de pareja de D-5 (tabla C-1, C-3 y C-4 con sus etiquetas; C-3 solo por su rama mecánica; C-4 solo con comandos que nombran rutas o su directorio padre, sin los gates completos; umbral de 5 `SKILL.md` o 20 archivos que no son índice sobre la superficie unida) y el aviso de C-5 de D-8 (conexión por archivos, criterios de salida y smoke tests; líneas de superficie vacía fuera). Depende de T003. Verificación: `grep -c -F "C-4 (CS-<n>)"` y `grep -c -F "npm run verify:repository"` sobre el `SKILL.md` individual → ≥ `1`. // AC-1, AC-2, AC-3
- [x] T005 En el Paso 2a, añadir las propuestas de D-6: grupos conectados numerados por épica, forma de la línea fusionada (`- <Nombre 1> + <Nombre 2>: <descripción 1>; <descripción 2>`), encabezado `🔀 Revisión del desglose (ADR-0024)`, las dos líneas de la propuesta, la pregunta `¿Aplicar la fusión <n>? (s / n)` (solo `s` confirma) y el modo automático sin fusiones. Depende de T004. Verificación: `grep -c -F "¿Aplicar la fusión <n>? (s / n)"` → `1` y `grep -c -F "no confirmada (modo automático)"` → ≥ `1` sobre el `SKILL.md` individual (contrato 5, primera parte). // AC-1, AC-2
- [x] T006 En el Paso 2b, aplicar D-7: los IDs se asignan a la lista de líneas F1 que deja el Paso 2a (una línea fusionada cuenta como una) y la única escritura reemplaza la primera línea de cada propuesta confirmada por la fusionada en F2, quita las demás y conserva bajo ella, byte a byte, los sub-ítems indentados de las líneas fusionadas. Sin fusiones confirmadas, el paso no cambia. Depende de T005. Verificación: `grep -c -F "sub-ítems indentados de las líneas fusionadas"` sobre el `SKILL.md` individual → ≥ `1`. // AC-1, AC-2
- [x] T007 En los Pasos 4d y 4e y en la estructura de fallback, aplicar D-9: reemplazar la línea de `kind` (`:261`) por la regla de `docs` con el límite de los cuatro directorios, `feat` por defecto o `fix`, `chore` u `hotfix` según la naturaleza del trabajo y conservación del `kind` al sobrescribir; la línea `- **Archivos de cambio:**` solo con superficie, en el lugar de la línea de ejemplo del template o al final de las notas; nunca `Tamaño (ADR-0024)` ni la anotación `escritor:`; la nota `- **Origen:** fusión confirmada …` en una historia fusionada; y en el fallback, `kind: <kind derivado>` y la línea en sus notas. Depende de T006. Verificación: el grep de CS-1 restringido al `SKILL.md` individual con `| grep -c -v -w docs` → `0`; `grep -c -F "**Archivos de cambio:**"`, `grep -c -F "Tamaño (ADR-0024)"` y `grep -c -F "**Origen:** fusión confirmada"` → ≥ `1` (contrato 7). // AC-1, AC-3
- [x] T008 En el Paso 5, añadir tras la lista de historias el bloque `### Revisión del desglose (ADR-0024)` con las seis formas fijas de D-10 y la condición de aparición (líneas F1 o algún `story.md` sin superficie). Depende de T005. Verificación: `grep -c -F "### Revisión del desglose (ADR-0024)"` → ≥ `1`, `grep -c -F "— supera el umbral de tamaño"` → `1` y `grep -c -F "Sin propuestas de fusión ni avisos"` → ≥ `1` sobre el `SKILL.md` individual (contratos 5 y 6). // AC-2, AC-3
- [x] T009 En el encabezado del `SKILL.md` individual: añadir a «Qué hace» la revisión del desglose y la línea `Archivos de cambio`; añadir a «Qué NO hace» que no fusiona ni cambia el `kind` de historias F2 o F3; en «Modos de ejecución», el modo manual también pregunta por las fusiones y el automático no aplica fusiones; en «Restricciones» (`:63`), el skill modifica la épica para asignar IDs y, con confirmación, fusionar líneas F1; y en «Salida», la línea `Archivos de cambio` y el bloque del resumen (D-1, D-6). Depende de T008. Verificación: `grep -c -F "fusionar líneas F1"` y `grep -c -F "no aplica fusiones"` sobre el `SKILL.md` individual → ≥ `1`. // AC-1, AC-2, AC-3

## 3. `/epic-generate-all-stories`: el lote por referencia

- [x] T010 En el `SKILL.md` del lote, cambiar la restricción `:68` a «Pasos 1b, 2, 2a y 2b» y añadir al 4a, entre el Paso 2 y el Paso 2b, la viñeta del Paso 2a por referencia con la pregunta `¿Aplicar la fusión <n> de <EPIC-NNN-slug>? (s / n)` y el contador global que asigna los IDs después de las fusiones (D-11). Depende de T002 y T009. Verificación: contrato 4 de `design.md` → `1` y `1`. // AC-2
- [x] T011 En el 4b.5 y en la estructura de fallback del lote, reemplazar la línea de `kind` (`:228`) por la que remite al Paso 4e de `epic-generate-stories` y conserva la enumeración con `docs`, `fix`, `chore` u `hotfix`; añadir la línea `Archivos de cambio` por referencia al Paso 4e; y usar `kind: <kind derivado>` y la línea en las notas del fallback (D-9). Depende de T010. Verificación: el grep de CS-1 restringido al `SKILL.md` del lote con `| grep -c -v -w docs` → `0` y con `| wc -l` → `1`. // AC-2
- [x] T012 En el Paso 5 del lote, añadir un bloque `### Revisión del desglose (ADR-0024) — <EPIC-NNN-slug>` por épica con las formas fijas de D-10. Depende de T011. Verificación: `grep -c -F "### Revisión del desglose (ADR-0024) — <EPIC-NNN-slug>"` sobre el `SKILL.md` del lote → `1`. // AC-2
- [x] T013 En el encabezado del lote: añadir a «Qué hace» la revisión del desglose de cada épica; corregir «Qué NO hace» (`:27`) a «Modificar los archivos de épica fuera de la sección de historias (salvo `updated:`)»; en «Modos de ejecución» (`:60`), el manual también pregunta por las propuestas de fusión y el automático no aplica fusiones; y en «Salida», la línea `Archivos de cambio` y el bloque por épica (D-11). Depende de T012. Verificación: `grep -c -F "Modificar los archivos de épica existentes"` → `0` y `grep -c -F "propuestas de fusión"` → ≥ `1` sobre el `SKILL.md` del lote. // AC-2

## 4. Requisitos (CS-6)

- [x] T014 [P] En `docs/requirements/functional/FR-028-generacion-de-historias-desde-una-epica.md`, reemplazar la «Descripción» por el texto de D-12 (sin el glob `stories/STORY-*/`), cambiar la «Fuente» a `` `epic-generate-stories` · STORY-029, STORY-202 · EPIC-06, EPIC-031 · ADR-0024 `` y actualizar `updated:`. Verificación: `grep -c "ADR-0024"` → ≥ `1`, `grep -c "STORY-202"` → `1` y `grep -c -F "stories/STORY-*/"` → `0` sobre el FR (contrato 11). // AC-1, AC-3
- [x] T015 [P] En `docs/requirements/functional/FR-029-generacion-de-historias-de-todas-las-epicas-en.md`, reemplazar la «Descripción» por el texto de D-12, cambiar la «Fuente» a `` `epic-generate-all-stories` · STORY-035, STORY-202 · EPIC-06, EPIC-031 · ADR-0024 `` y actualizar `updated:`. Verificación: `grep -c "ADR-0024"` → ≥ `1` y `grep -c "STORY-202"` → `1` sobre el FR (contrato 11). // AC-2

## 5. Story.md (CR-001)

- [x] T016 Proponer al PO precisar Regla-4 de `story.md` («… MUST declarar la línea `Archivos de cambio` cuando infiere al menos un archivo …», CR-001) y aplicarlo solo con su confirmación (autoría manual). Verificación: `grep -c "cuando infiere al menos un archivo" changes/STORY-202-*/story.md` → `1` si el PO confirma. // Regla-4

## 6. Verificación

- [x] T017 Ejecutar el grep de CS-1: `<grep> | grep -c -v -w docs` → `0` y `<grep> | wc -l` → `2` (contratos 1 y 2). Depende de T007 y T011. // AC-3
- [x] T018 [P] Comprobar que cada `SKILL.md` tiene menos de 500 líneas (`wc -l`, contrato 8). Depende de T009 y T013. // CNF-3
- [x] T019 [P] Comprobar la superficie acotada: `git status --porcelain -- skills/epic-generate-stories skills/epic-generate-all-stories` solo lista los dos `SKILL.md` y los dos `evals.json` (contrato 13). // Regla-1
- [x] T020 [P] Comprobar que ningún archivo de la línea `Archivos de cambio` contiene U+FEFF ni BOM (`node -e` que lee cada ruta y busca el carácter por su código, contrato 12) → código `0`. // CNF-3
- [x] T021 Ejecutar `npm test` y `npm run verify:repository` → código `0` (contrato 14). Depende de T001…T015. // CNF-3
- [x] T022 Pedir al humano que ejecute `npm run test:eval -- epic-generate-stories` y `npm run test:eval -- epic-generate-all-stories` (principio 14) y registrar en `implement-report.md` el resultado de TC-001…TC-012 y TC-001…TC-008, los nuevos y los existentes (contrato 10). // AC-1, AC-2, AC-3, CNF-1 — solicitado; ejecución real pendiente a criterio humano (el `--dry-run` de los 7 casos nuevos carga, código 0)
- [x] T023 Ejecutar `graphify update .` para actualizar el grafo tras los cambios → código `0` (contrato 15). Depende de T001…T015. // CNF-3
