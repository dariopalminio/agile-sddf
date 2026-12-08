---
alwaysApply: false
type: tasks
id: STORY-221
slug: STORY-221-cierre-de-ready-for-implement-y-aviso-de-acceptance-tasks
title: "Tasks: Cierre de READY-FOR-IMPLEMENT y aviso de ACCEPTANCE"
status: PLAN
substatus: IN-PROGRESS
parent: EPIC-033-retirar-estado-acceptance
story: STORY-221
design: STORY-221
created: 2026-12-08
updated: 2026-12-08
related:
  - STORY-221-cierre-de-ready-for-implement-y-aviso-de-acceptance
---

<!-- Referencias -->
[[STORY-221-cierre-de-ready-for-implement-y-aviso-de-acceptance]]

Historia `kind: feat` (planificada con `--only-tasks`, sin `testcases.md`). La evidencia son los casos de los
`evals.json`, los greps de NFR-1 y NFR-2, `npm test` y `npm run verify:repository`. El texto exacto de cada cambio sale
de `design.md` («Interfaces» I-1 a I-6, «Evals: mapeo de casos» y D-01 a D-07). Dentro de cada grupo, primero se cambia
el eval que fija el contrato y después el skill. Ninguna tarea toca un archivo fuera de C-1 a C-16 (`docs/`, `test/` y
`scripts/` no cambian). Todo archivo editado queda en UTF-8 sin BOM y sin U+FEFF, con sus finales de línea originales;
los `evals.json` siguen siendo JSON válido.

**Precondiciones de implementación:** STORY-217 en `VERIFY/DONE` o posterior (ADR-0025 estable) y CR-001 de
`design.md` resuelto en `story.md` (AC-4 y Regla-4 alineados con ADR-0025). El grupo 4 no se implementa sin CR-001.

## 1. Aviso de `ACCEPTANCE` en `skill-preflight` (C-3, C-1, C-2)

- [ ] T001 En `skills/skill-preflight/evals/evals.json`, según «Evals: mapeo de casos»: reescribir TC-008 (dos historias activas en `ACCEPTANCE/DONE` y `ACCEPTANCE/IN-PROGRESS`, esperado con `edítalo a mano a VERIFY/DONE`, `ADR-0025`, `8.0.0`, `sin cambios`; `not_contains` con `ADR-0022`), TC-009 (historia `READY-FOR-IMPLEMENT/DONE` con `implement-report.md` y épica `READY-FOR-DEV`, sin `Status legado`), TC-011 (archivada en `ACCEPTANCE/DONE`, sin aviso) y TC-012 (`STORY-221-ok` en `ACCEPTANCE/DONE`); borrar TC-010; corregir el separador `},    {` antes de TC-013 si se toca ese tramo (AC-1, AC-2, AC-7, Regla-2, Regla-3). Verificación: `node -e "JSON.parse(require('fs').readFileSync('skills/skill-preflight/evals/evals.json','utf8'))"` → código 0
- [ ] T002 Reescribir la Verificación 3b de `skills/skill-preflight/SKILL.md` según I-1 y D-04: introducción con ADR-0025 y la ventana 7.0.0 → 8.0.0; alcance solo `changes/*/story.md` (sin `epic.md`), excluido `changes/archive/`; párrafo «Señal y destino» con el valor `ACCEPTANCE` y la tabla de una fila S1 → `VERIFY/DONE` (sin columna `implement-report.md`); línea de aviso literal de I-1. Conservar la lectura del frontmatter, el aviso de frontmatter ilegible y las cuatro viñetas finales. Actualizar «Cuándo usar» (línea 25) a «Tras actualizar a 7.0.0, se quiere saber qué historias activas conservan el status retirado `ACCEPTANCE` y editarlas a mano a `VERIFY/DONE`». Depende de T001 (AC-1, AC-2, AC-6, AC-7, Regla-1, Regla-2). Verificación: `grep -cE "READY-FOR|ADR-0022|implement-report" skills/skill-preflight/SKILL.md` → 0
- [ ] T003 En `skills/skill-preflight/README.md`: reescribir el bullet de «Status legados de work items» (historias activas de `changes/` en `ACCEPTANCE`, con cualquier `substatus`, → `VERIFY/DONE`; ADR-0025, ventana hasta 8.0.0; frontmatter ilegible avisado) y el bullet de «Cuándo usar» (7.0.0, historias en `ACCEPTANCE`); en las líneas 11 y 16, «work items con status legado» pasa a «historias con status legado». Depende de T002 (AC-1, AC-2). Verificación: `grep -cE "READY-FOR|ADR-0022|6\.0\.0" skills/skill-preflight/README.md` → 0

## 2. Gate y origen de rework en `story-implement` (C-6, C-4, C-5)

- [ ] T004 En `skills/story-implement/evals/evals.json`: reescribir TC-047 como rechazo de `READY-FOR-IMPLEMENT/DONE` con `implement-report.md` y `fix-directives.md` (mensaje de estado no válido, tres estados admitidos, `not_contains` `Valor legado` y `Modo rework`, `story.md` sin cambios, sin subagentes); borrar TC-052; en TC-053 dejar tres estados admitidos y añadir `valor legado` a `not_contains`; en TC-012, TC-013 y TC-046 quitar `READY-FOR-IMPLEMENT/DONE` de `contains` y de la descripción (AC-3, AC-6, NFR-1). Verificación: `node -e "JSON.parse(require('fs').readFileSync('skills/story-implement/evals/evals.json','utf8'))"` → código 0
- [ ] T005 En el mismo archivo: reescribir TC-049 como AC-5 (`based-on: acceptance-report.md`, lista blanca sin viñetas; `contains` `fix-directives.md sin based-on reconocible`, `Origen: desconocido`, `Modo rework`; `not_contains` `/story-acceptance`, `vuelve a pasar`); quitar `acceptance-report.md` del contexto y de los esperados de TC-021 y TC-050; reescribir la `description` del archivo con dos gates de rework, sin alias legado y con los casos de rechazo y de origen desconocido. Depende de T004 (AC-5, Regla-5, NFR-2). Verificación: `node -e "const e=require('./skills/story-implement/evals/evals.json');const s=JSON.stringify(e.cases.filter(c=>c.id!=='TC-049'));process.exit(/story-acceptance|acceptance-report/.test(s)?1:0)"` → código 0
- [ ] T006 En `skills/story-implement/SKILL.md`, gate (resumen del Paso 0c en la línea 34, lista de variables de la línea 253, 0c.2 y 0c.4) según I-2 y D-02: precondición de tres pares; «Cualquier otro par se rechaza» sin enumerar valores retirados; mensaje de rechazo con tres estados; borrar el párrafo «Valor legado de la ventana de transición», su tabla, su `[WARN]`, `$ENTRADA_LEGADO` y las frases «también cuando vienen del valor legado» y «Con el valor legado se muestra el equivalente…». Depende de T004 (AC-3, AC-6). Verificación: `grep -cE "READY-FOR|ENTRADA_LEGADO|valor legado|7\.0\.0" skills/story-implement/SKILL.md` → 0
- [ ] T007 En el mismo archivo, rework según I-3, D-03 y D-07: escritores `story-code-review` y `story-verify` (ADR-0025) en las líneas 34, 47, 48, 58, 70, 295, 311, 317 y 340; mapa de `$REWORK_ORIGIN` con dos valores; regla de la línea `Origen` «con `/story-verify`»; ejemplo neutro de lista blanca presente sin viñetas en 0c.3 y en la tabla de errores; «no lee `verify-report.md`» en el aviso de `IMPLEMENT/TODO` y en la tabla de errores. Depende de T006 (AC-5, Regla-5). Verificación: `grep -cE "ACCEPTANCE|story-acceptance|acceptance-report|rechazo de aceptación" skills/story-implement/SKILL.md` → 0
- [ ] T008 En `skills/story-implement/README.md`: estados admitidos de la línea 102 y de la fila de la línea 42 sin el valor legado; escritores y origen de las líneas 16, 33, 45, 54 y 55 con dos gates, sin `/story-acceptance` ni `acceptance-report.md`, citando ADR-0025. Depende de T007 (AC-3, AC-5, NFR-2). Verificación: `grep -cE "READY-FOR|ACCEPTANCE|story-acceptance|acceptance-report|valor legado" skills/story-implement/README.md` → 0

## 3. Gate y origen de rework en `story-implement-tasks` (C-9, C-7, C-8)

- [ ] T009 En `skills/story-implement-tasks/evals/evals.json`: reescribir TC-013 como rechazo de `READY-FOR-IMPLEMENT/DONE` con `implement-report.md` (mensaje de estado no válido, tres estados, `not_contains` `Valor legado`, `story.md` y `tasks.md` sin cambios); borrar TC-014; en TC-008 quitar `READY-FOR-IMPLEMENT/DONE`; reescribir TC-010 como AC-5 (`based-on: acceptance-report.md` → `sin based-on reconocible`, `Origen: desconocido`, `not_contains` `/story-acceptance`; conserva que `story.md` no se edita); reescribir la `description` del archivo con dos gates y sin alias (AC-3, AC-5, AC-6, NFR-1, NFR-2). Verificación: `node -e "JSON.parse(require('fs').readFileSync('skills/story-implement-tasks/evals/evals.json','utf8'))"` → código 0
- [ ] T010 En `skills/story-implement-tasks/SKILL.md`, gate según I-2: sección de estados (línea 97, sin la frase de la ventana), 1d (precondición de tres pares, rechazo con tres estados, sin el párrafo, la tabla ni el `[WARN]` del valor legado, sin `$ENTRADA_LEGADO`, bloque de inicio sin la nota del equivalente), 2c (sin la frase «Con el valor legado…») y 2e (sin «también cuando vienen del valor legado»). Depende de T009 (AC-3, AC-6). Verificación: `grep -cE "READY-FOR|ENTRADA_LEGADO|valor legado|7\.0\.0" skills/story-implement-tasks/SKILL.md` → 0
- [ ] T011 En el mismo archivo, rework según I-3, D-03 y D-07: escritores `story-code-review` y `story-verify` (ADR-0025) en las líneas 27, 44, 71, 94, 186, 274, 291 y 464; mapa de `based-on` de 2f.1 con dos valores y ejemplo de `Origen` con `/story-verify`; ejemplo neutro de lista blanca sin viñetas en 2f.2 y en la tabla de errores; «no lee `verify-report.md`» en el aviso de 2c y en la tabla de errores. Depende de T010 (AC-5, Regla-5). Verificación: `grep -cE "ACCEPTANCE|story-acceptance|acceptance-report|rechazo de aceptación" skills/story-implement-tasks/SKILL.md` → 0
- [ ] T012 En `skills/story-implement-tasks/README.md`: diagrama de las líneas 10 y 14 con `SPECIFY/IN-PROGRESS → SPECIFY/DONE` y `[story.md: SPECIFY/DONE]` (I-5); fila de la línea 36 con dos gates; borrar la fila del valor legado (línea 38). Depende de T011 (AC-3, AC-5, NFR-1, NFR-2). Verificación: `grep -cE "READY-FOR|ACCEPTANCE|story-acceptance|acceptance-report" skills/story-implement-tasks/README.md` → 0

## 4. Madurez sin valores retirados en `epic-analyze` (C-11, C-10) — requiere CR-001 resuelto

- [ ] T013 En `skills/epic-analyze/evals/evals.json`, reescribir TC-036 según «Evals: mapeo de casos»: nombre `historias-con-status-retirado-mad-03`; STORY-202 en `READY-FOR-IMPLEMENT/DONE` y una STORY-203 nueva en `ACCEPTANCE/DONE` (línea `20:` en `epic_md_lines` y entrada en `stories`); esperado `verdict: APPROVED`, `warnings: 2`, `MAD-03`, `Madurez de historias hijas: 1/3`, `STORY-202`, `STORY-203`; `not_contains` `valor legado` (AC-4 según CR-001, AC-6). Verificación: `node -e "const c=require('./skills/epic-analyze/evals/evals.json').cases.find(c=>c.id==='TC-036');process.exit(c.expected.contains.includes('Madurez de historias hijas: 1/3')?0:1)"` → código 0
- [ ] T014 En `skills/epic-analyze/SKILL.md`, Paso 5c.1 según I-4 y D-01: orden `SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → DELIVER → COMPLETED`; borrar la fila `READY-FOR-IMPLEMENT (valor legado…)` y el párrafo «Nota de valor legado»; ejemplos de la fila MAD-03 con `READY-FOR-IMPLEMENT` y `ACCEPTANCE`. Depende de T013 (AC-4, AC-6). Verificación: `grep -cE "valor legado|VERIFY → ACCEPTANCE" skills/epic-analyze/SKILL.md` → 0

## 5. Guardia de `story-plan` y evals de `story-analyze` (C-14, C-15, C-12, C-13)

- [ ] T015 [P] En `skills/story-plan/evals/evals.json`, quitar `READY-FOR-IMPLEMENT` de `not_contains` de TC-001 y TC-007 y borrar TC-010 (D-05, D-06) (NFR-1). Verificación: `grep -c "READY-FOR" skills/story-plan/evals/evals.json` → 0
- [ ] T016 [P] En `skills/story-analyze/evals/evals.json`, quitar `READY-FOR-IMPLEMENT` de `not_contains` de TC-001 y TC-006 (D-06) (NFR-1). Verificación: `grep -c "READY-FOR" skills/story-analyze/evals/evals.json` → 0
- [ ] T017 En `skills/story-plan/SKILL.md`, según I-5: guardia de cierre del Paso 5 solo con `PLAN/DONE`, frase «`story-plan` nunca escribe `PLAN/DONE`» sin `READY-FOR-IMPLEMENT`, y la viñeta de la guardia en `## Salida` sin el valor anterior a 6.0.0. Depende de T015 (NFR-1). Verificación: `grep -cE "READY-FOR|6\.0\.0" skills/story-plan/SKILL.md` → 0
- [ ] T018 En `skills/story-plan/README.md`: diagrama de las líneas 8 y 12 con `SPECIFY/IN-PROGRESS → SPECIFY/DONE` y `[story.md: SPECIFY/DONE]`; fila de la guardia (línea 70) sin `READY-FOR-IMPLEMENT`. Depende de T017 (NFR-1). Verificación: `grep -c "READY-FOR" skills/story-plan/README.md` → 0

## 6. Listas de estados de `epic-refine` (C-16)

- [ ] T019 [P] En `skills/epic-refine/references/int-corrections.md` (forma F3) y `skills/epic-refine/references/sal-corrections.md` (historia de cierre en `IMPLEMENT` o posterior), quitar `ACCEPTANCE` de la lista de estados, según I-6 (NFR-2). Verificación: `git grep -n "ACCEPTANCE" -- skills/epic-refine` → código 1

## 7. Verificación

- [ ] T020 Ejecutar el grep de NFR-1 y comprobar que cada línea devuelta es de un caso de rechazo de un `evals.json` (`skill-preflight` TC-009; `story-implement` TC-047, TC-053; `story-implement-tasks` TC-013; `epic-analyze` TC-035, TC-036), sin líneas de `SKILL.md`, `README.md` ni `references/`. Depende de T001–T019 (NFR-1, AC-6). Verificación: `git grep -lE "READY-FOR-(IMPLEMENT|DEV|PLAN)" -- skills ":!*evals.json"` → código 1
- [ ] T021 Ejecutar el grep de NFR-2 y comprobar que solo devuelve líneas de TC-049 de `story-implement` y TC-010 de `story-implement-tasks`. Depende de T001–T019 (NFR-2, Regla-5). Verificación: `git grep -lE "ACCEPTANCE|story-acceptance|acceptance-report" -- skills/story-implement skills/story-implement-tasks skills/story-plan skills/epic-refine ":!*evals.json"` → código 1
- [ ] T022 Comprobar que ningún archivo editado tiene BOM ni U+FEFF y que los cinco `evals.json` modificados parsean (memoria del proyecto: el escape Unicode puede quedar como carácter literal). Depende de T001–T019 (NFR-3). Verificación: `node -e "const fs=require('fs');const f=process.argv.slice(1);process.exit(f.some(p=>fs.readFileSync(p,'utf8').includes('\uFEFF'))?1:0)" skills/skill-preflight/SKILL.md skills/skill-preflight/README.md skills/skill-preflight/evals/evals.json skills/story-implement/SKILL.md skills/story-implement/README.md skills/story-implement/evals/evals.json skills/story-implement-tasks/SKILL.md skills/story-implement-tasks/README.md skills/story-implement-tasks/evals/evals.json skills/epic-analyze/SKILL.md skills/epic-analyze/evals/evals.json skills/story-plan/SKILL.md skills/story-plan/README.md skills/story-plan/evals/evals.json skills/story-analyze/evals/evals.json skills/epic-refine/references/int-corrections.md skills/epic-refine/references/sal-corrections.md` → código 0
- [ ] T023 Ejecutar `npm test` y el gate completo del repositorio. Depende de T022 (NFR-3). Verificación: `npm test && npm run verify:repository` → código 0
- [ ] T024 Planificar, sin ejecutarlos, los evals de los seis skills modificados para validar la selección (la ejecución real con `npm run test:eval -- <skill>` queda a criterio humano, AGENTS.md); registrar en `implement-report.md` que AC-7 (SMOKE-2) se cierra junto con el rechazo de `ACCEPTANCE/DONE` de `/story-delivery` de STORY-219. Depende de T023 (AC-1 a AC-7). Verificación: `npm run test:eval -- skill-preflight story-implement story-implement-tasks epic-analyze story-plan story-analyze --dry-run` → código 0
