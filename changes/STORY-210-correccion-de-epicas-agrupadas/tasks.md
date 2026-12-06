---
alwaysApply: false
type: tasks
id: STORY-210
slug: STORY-210-correccion-de-epicas-agrupadas-tasks
title: "Tasks: Corrección de épicas agrupadas"
status: PLAN
substatus: IN-PROGRESS
parent: null
story: STORY-210
design: STORY-210
created: 2026-12-05
updated: 2026-12-06
related:
  - STORY-210-correccion-de-epicas-agrupadas
---

<!-- Referencias -->
[[STORY-210-correccion-de-epicas-agrupadas]]

> Precondición: STORY-208 entregada (template con la sección «Features/Historias» y tipos `formato-feature` /
> `feature-sin-historias` en `/epic-format-validation`). Los fixtures usan `## Features/Historias` y el motor resuelve
> la clave `historias` por el título del template (Risks de `design.md`).

## 1. Fixtures (setup)

- [x] T001 [P] Crear `skills/epic-improve/examples/feature-vacia/` con `epic.md` (`EPIC-92-gestion-de-pedidos`, `status: DEFINE`, sección `## Features/Historias` con `### Compras-Gestionar pedidos-Cancelar pedido:` sin historias seguido de `### Compras-Gestionar pedidos-Consultar pedido:` y `- Consultar estado del pedido: …`, resto de secciones válidas) y `epic-format-validation-report.md` (`verdict: NEEDS-REFINEMENT`, `defects: 1`, fila `D-1 | feature-sin-historias | línea <n> (## Features/Historias) | \`### Compras-Gestionar pedidos-Cancelar pedido:\` | al menos una historia F1, F2 o F3 bajo la feature`, con `<n>` = línea física real) (D-8, AC-1)
- [x] T002 [P] Crear `skills/epic-improve/examples/feature-sin-dominio/` con `epic.md` (`EPIC-93-gestion-de-pedidos`, `### Cancelar pedido:` seguido de `- Cancelar pedido no enviado: …`) y su reporte con `D-1 | formato-feature | línea <n> (## Features/Historias) | \`### Cancelar pedido:\` | ### <Dominio>-<Capacidad>-<Feature>:` (D-8, AC-2)
- [x] T003 [P] Crear `skills/epic-refine/examples/huerfana-epica-agrupada/` con `EPIC-40-gestion-de-pedidos/epic.md` (dos features: `Compras-Gestionar pedidos-Cancelar pedido` con la línea F2 de STORY-901 y `Compras-Gestionar pedidos-Consultar pedido` con la de STORY-902), su `epic-analyze-report.md` (`verdict: NEEDS-REFINEMENT`, `H-001 INT-02 STORY-903`) y `STORY-901…903/story.md` con `parent: EPIC-40-gestion-de-pedidos`, `title`, `SPECIFY/DONE` y Como/Quiero/Para (D-8, AC-3)

## 2. Pruebas y evals primero (principio 11) — RED

- [x] T004 Añadir a `test/epic-improve.test.js` los casos de `feature-sin-historias`: elimina solo la línea del encabezado y el resto de la sección queda idéntico (comparar el texto de la sección sin esa línea), ya resuelto si la feature tiene una línea `- `, desambiguación por `línea <n>` con el literal repetido, `apply` sobre `feature-vacia` crea `.bak` y la relectura pasa, y ningún `### ` de la sección resultante queda sin línea `- ` (D-1, D-5, D-8, AC-1, Regla-1)
- [x] T005 Añadir a `test/epic-improve.test.js` los casos de `formato-feature`: una parte → `poDecisions` con `pide: ['dominio','capacidad']` y `feature: 'Cancelar pedido'` y línea sin cambios; dos partes → `pide: ['encabezado']`; tres partes sin `:` → corrección `modificar`; con `featureHeadings` `{ 'D-1': 'Compras-Gestionar pedidos-Cancelar pedido' }` → `modificar` a `### Compras-Gestionar pedidos-Cancelar pedido:` con `fuente: respuesta del PO` (D-2, D-8, AC-2, Regla-2)
- [x] T006 Añadir a `test/epic-improve.test.js` los casos de CLI: `parseArgs` acepta `--feature-heading` repetido; rechaza forma sin tres partes, `D-n` mal formado y `D-n` repetido; `planImprove` con un `D-n` que no es `formato-feature` → `UNKNOWN_ANSWER` sin escritura (D-3, D-8, AC-2)
- [x] T007 [P] Añadir a `skills/epic-improve/evals/evals.json` TC-009 y TC-010 (`feature-vacia`, respuestas `s` y `n`) y TC-011 y TC-012 (`feature-sin-dominio`, respuestas `Compras`/`Gestionar pedidos`/`s` y Enter/Enter) con el esquema y el `context` de TC-002 y las agujas de D-8 (TC-009 incluye la revalidación en seco de TC-008); subir `version` a 1.2.0 (D-8, AC-1, AC-2)
- [x] T008 [P] Añadir a `skills/epic-refine/evals/evals.json` TC-030 (respuesta `1` y `s` → STORY-903 tras STORY-901 bajo la primera feature, `findings-applied: 1`) y TC-031 (Enter y `s` → STORY-903 justo antes de `### Compras-Gestionar pedidos-Cancelar pedido:`) con el esquema de TC-001 sobre `huerfana-epica-agrupada`; subir `version` a 1.8.0 (D-8, AC-3, Regla-3)
- [x] T009 Ejecutar `node --test test/epic-improve.test.js` y confirmar que los casos nuevos fallan por la razón esperada (ramas y flag aún ausentes) y los existentes pasan (D-8)

## 3. Motor de `/epic-improve` — GREEN de AC-1 y AC-2

- [x] T010 En `skills/epic-improve/scripts/epic-improve.js`, añadir los helpers de localización del encabezado en la sección `historias` (literal sin comillas invertidas, preferencia por `línea <n>` de `Ubicación`, unicidad) y de partición de la regla de forma (recortar, quitar `:` final, dividir por `-`, partes recortadas) (D-1, D-2, F-5, AC-1, AC-2)
- [x] T011 En el mismo motor, añadir la rama `feature-sin-historias` de `planCorrections`: ya resuelto (no figura o tiene historias), decisión del PO (literal ambiguo) o corrección `eliminar` de esa única línea (D-1, AC-1, Regla-1)
- [x] T012 En el mismo motor, añadir la rama `formato-feature` con los cuatro casos de D-2 (respuesta del PO, solo falta `:`, una parte con `pide`/`feature`, otros con `pide: ['encabezado']`) y el parámetro `featureHeadings` de `planCorrections` (D-2, AC-2, Regla-2)
- [x] T013 En el mismo motor, `parseArgs` con `--feature-heading` repetible y sus validaciones (exit 2), paso del mapa desde `planImprove`/`applyImprove`, código `UNKNOWN_ANSWER`, `verifyEpic` con las comprobaciones de `eliminar` y `modificar` de D-5, cabecera y mensaje de uso con el flag nuevo, y exportar `parseArgs` (D-3, D-5, AC-1, AC-2)
- [x] T014 Ejecutar `node --test test/epic-improve.test.js` y confirmar que todas las pruebas pasan (AC-1, AC-2)

## 4. Documentación de `/epic-improve`

- [x] T015 Actualizar `skills/epic-improve/references/correction-rules.md`: índice, §9 `feature-sin-historias` (D-1), §10 `formato-feature` con la tabla de casos y `--feature-heading` (D-2, D-3) y §7 con `fuente: respuesta del PO` solo para `formato-feature` (D-6, AC-1, AC-2, Regla-1, Regla-2)
- [x] T016 Actualizar `skills/epic-improve/SKILL.md`: «Qué hace» con los dos tipos, Paso 2 con la sintaxis `[--feature-heading <D-n>=<D>-<C>-<F>]…`, Paso 4 con el diálogo de D-4 (preguntas de dominio y capacidad o encabezado completo, reintento si hay `-` o forma inválida, Enter = pendiente, re-`plan` con los flags antes de `¿Aplicar el plan? (s / n)`, `apply` con los mismos flags), fila `UNKNOWN_ANSWER` en Manejo de errores y dos casos de referencia (feature vacía; encabezado sin dominio ni capacidad) (D-4, D-6, AC-1, AC-2)
- [x] T017 [P] Actualizar «What it does» de `skills/epic-improve/README.md` con la eliminación de una feature sin historias y la corrección de un encabezado de feature con respuestas del PO (D-6, AC-1, AC-2)

## 5. `/epic-refine` — GREEN de AC-3

- [x] T018 Actualizar «Posición» de INT-02 en `skills/epic-refine/references/int-corrections.md`: sección sin `### ` (regla actual), sección agrupada (pregunta en manual, destino tras la última línea del grupo elegido o tras su encabezado si está vacío, sin elección o `--auto` → inmediatamente antes del primer `### `, varias huérfanas juntas por `STORY-NNN`) y forma de la columna Ubicación (D-7, AC-3, Regla-3)
- [x] T019 Actualizar `skills/epic-refine/SKILL.md`: «Qué hace» (épica agrupada) y Paso 5 con la pregunta `¿Bajo qué feature va STORY-NNN — <Nombre>? … (Enter: ninguna)` solo en modo manual y sección agrupada, antes del plan consolidado y de `¿Aplicar el plan? (s / n)` (D-7, AC-3, Regla-3)

## 6. Verificación

- [x] T020 Verificar por bytes (Node, no `grep`) que ningún archivo creado o editado tiene BOM ni U+FEFF literales y que la raya `—` (U+2014) de las líneas F2/F3 de los fixtures se conservó (todos)
- [x] T021 Ejecutar `npm test` y `npm run verify:repository` y confirmar código 0 (todos)
- [x] T022 Comprobar con `git status` que los cambios están solo en los Componentes afectados de `design.md` (ningún destino de runtime editado a mano) y ejecutar `graphify update .` (todos)
- ~~T023 Validación manual (a criterio humano): `npm run test:eval -- epic-improve --only TC-009` … `TC-012` y `npm run test:eval -- epic-refine --only TC-030`, `TC-031` y `TC-001` (regresión de la épica plana) (AC-1, AC-2, AC-3)~~ — **fuera del alcance de STORY-210** por decisión humana (2026-12-06, rework de `fix-directives.md` ronda 1, hallazgo #2): no se ejecutan los evals LLM en esta historia (AGENTS.md: a criterio humano). Los casos siguen en `skills/epic-improve/evals/evals.json` (TC-009…TC-012) y `skills/epic-refine/evals/evals.json` (TC-030, TC-031, TC-001) para una ejecución posterior, p. ej. en `/epic-validate` de EPIC-032
