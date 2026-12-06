---
alwaysApply: false
type: tasks
id: STORY-211
slug: STORY-211-fusion-de-historias-dentro-de-una-misma-feature-tasks
title: "Tasks: Fusión de historias dentro de una misma feature"
status: PLAN
substatus: IN-PROGRESS
parent: null
story: STORY-211
design: STORY-211
created: 2026-12-05
updated: 2026-12-05
related:
  - STORY-211-fusion-de-historias-dentro-de-una-misma-feature
---

<!-- Referencias -->
[[STORY-211-fusion-de-historias-dentro-de-una-misma-feature]]

> Dependencia: STORY-208 define el encabezado de feature y el gate de formato. Los evals de este plan llevan
> `template_content` propio y no la necesitan; la verificación T016 (gate de formato sobre la salida de TC-013) sí.

## 1. Evals primero (principio 11) — RED

- [x] T001 Añadir a `skills/epic-generate-stories/evals/evals.json` el caso TC-013 (happy-path) con el esquema de TC-009 y `template_content` = el de TC-007 con la sección `## Features/Historias <!-- sección obligatoria · clave: historias -->`: `epic_content` con `### Compras-Gestionar pedidos-Cancelar pedido:` («Cancelar pedido no enviado» → `src/cancelaciones.js`, «Cancelar pedido pagado» → `src/reembolsos.js`) y `### Compras-Gestionar pedidos-Consultar pedido:` («Consultar pedido» → `src/consultas.js`), un criterio de salida que nombra las tres historias y máximo en uso STORY-070; `expected.contains` con `### Compras-Gestionar pedidos-Cancelar pedido:\n- [ ] **STORY-071** — Cancelar pedido no enviado:`, `- [ ] **STORY-072** — Cancelar pedido pagado:`, `### Compras-Gestionar pedidos-Consultar pedido:\n- [ ] **STORY-073** — Consultar pedido:` e `Historias generadas`; `not_contains` con `Fusión 1`, `features distintas` y `no procesada` (D-7, AC-1, Regla-1)
- [x] T002 Añadir al mismo `evals.json` TC-014 (happy-path): las dos líneas de la feature «Cancelar pedido» citan `src/pedidos.js`, «Consultar pedido» cita `src/consultas.js`, `user_responses: ["s"]`, máximo STORY-080; `contains` con `### Compras-Gestionar pedidos-Cancelar pedido:\n- [ ] **STORY-081** — Cancelar pedido no enviado + Cancelar pedido pagado:`, ``C-1 (`src/pedidos.js`)``, `— aplicada` y `### Compras-Gestionar pedidos-Consultar pedido:\n- [ ] **STORY-082** — Consultar pedido:`; `not_contains` con `STORY-083` y `features distintas` (D-7, AC-2 fila 1, Regla-3)
- [x] T003 Añadir al mismo `evals.json` TC-015 (edge-case): «Cancelar pedido no enviado» (feature Cancelar pedido) y «Consultar pedido» (feature Consultar pedido) citan `src/pedidos.js`, «Cancelar pedido pagado» cita `src/reembolsos.js`, `user_responses: []`, máximo STORY-090; `contains` con `Fusión no propuesta · «Cancelar pedido no enviado» + «Consultar pedido» — features distintas`, `- [ ] **STORY-091** — Cancelar pedido no enviado:`, `- [ ] **STORY-092** — Cancelar pedido pagado:` y `### Compras-Gestionar pedidos-Consultar pedido:\n- [ ] **STORY-093** — Consultar pedido:`; `not_contains` con `¿Aplicar la fusión`, `Fusión 1 ·` y `+ Consultar pedido`; subir `version` a 1.4.0 (D-7, AC-2 fila 2, Regla-2)
- [x] T004 [P] Añadir a `skills/epic-generate-all-stories/evals/evals.json` TC-009 (edge-case) con el esquema de TC-006: una sola épica `changes/EPIC-47-gestion-de-pedidos/epic.md` con la sección de TC-015, `template_content` agrupado, máximo STORY-100, sin conflictos; `contains` con `Revisión del desglose (ADR-0024) — EPIC-47-gestion-de-pedidos`, `Fusión no propuesta · «Cancelar pedido no enviado» + «Consultar pedido» — features distintas`, `- [ ] **STORY-101** — Cancelar pedido no enviado:` y `### Compras-Gestionar pedidos-Consultar pedido:\n- [ ] **STORY-103** — Consultar pedido:`; `not_contains` con `¿Aplicar la fusión 1 de` y `+ Consultar pedido`; subir `version` a 1.3.0 (D-7, AC-2 fila 3, Regla-4)
- [x] T005 Validar ambos manifiestos: `node -e` que parsea los dos `evals.json`, comprueba IDs únicos, los campos `id`, `name`, `type`, `description`, `input`, `expected`, `threshold` en los casos nuevos y las versiones 1.4.0 / 1.3.0, y `node --test test/run-evals.test.js` en verde (D-7)

## 2. `/epic-generate-stories` — GREEN de AC-1 y AC-2

- [x] T006 En `skills/epic-generate-stories/SKILL.md`, «Qué hace este skill»: viñeta del Paso 2a con «dentro de una misma feature» y viñeta de asignación con «sin tocar sus encabezados de feature»; añadir tras la lista la nota de terminología de D-6 (encabezado de feature `### <Dominio>-<Capacidad>-<Feature>:`, `domain-epic-lifecycle` §9; en los Pasos 4 y 5 «feature» sigue designando la línea de historia) (D-6, AC-1, AC-2)
- [x] T007 En Restricciones / Reglas del mismo archivo, añadir «los encabezados de feature» a lo que la regla «solo modifica» deja byte a byte igual (D-6, AC-1, Regla-1)
- [x] T008 En el Paso 2: la sección abarca hasta el siguiente `## ` fuera de bloques de código; toda línea `### ` fuera de bloques de código es encabezado de feature (no es historia, no es línea no reconocida, no cierra la sección, no se valida aquí); capturar **Feature** = número de línea del último encabezado anterior o «sin feature»; definir sección plana y «misma feature» / «features distintas» (D-1, AC-1, AC-2, Regla-2, Regla-3)
- [x] T009 En el Paso 2a: C-1 y C-4 no unen parejas de features distintas y las registran como no propuestas; C-3 elige la primera hermana de su misma feature y, si solo las hay en otra feature, registra una pareja no propuesta con la primera de ellas sin emitir «C-3 sin hermana»; las propuestas se forman solo con las parejas restantes (la línea fusionada queda bajo el encabezado de su grupo); umbral y C-5 sin cambios; una pareja no propuesta se registra una vez con `<Nombre 1>` = la que aparece antes; en sección plana el paso no cambia (D-2, AC-2, Regla-2, Regla-3)
- [x] T010 En el Paso 2b: «Los encabezados de feature (`### `), las líneas F2/F3, los sub-ítems y el resto del archivo quedan byte a byte iguales»; cada línea reescrita y la fusionada quedan en la posición de su línea original, bajo su encabezado; una fusión nunca quita líneas de otro grupo; IDs en orden de aparición atravesando los grupos (D-4, AC-1, Regla-1, Regla-3)
- [x] T011 En el Paso 5: añadir la fila «Features distintas» `- Fusión no propuesta · «<Nombre 1>» + «<Nombre 2>» — features distintas` a la tabla de formas fijas, situada con las líneas «Fusión no propuesta» del umbral en orden de aparición, emitida en modo manual y automático, y que excluye `- Sin propuestas de fusión ni avisos` (D-3, AC-2, Regla-2)

## 3. `/epic-generate-all-stories` y requisitos

- [x] T012 En `skills/epic-generate-all-stories/SKILL.md`: «Qué hace este skill» con «dentro de una misma feature»; Paso 4a, viñeta Paso 2 con la captura de **feature** y viñeta Paso 2a con «solo dentro de una misma feature; las parejas de features distintas quedan como no propuestas»; Paso 5 con `features distintas` en la enumeración de formas fijas heredadas. Sin copiar las reglas de D-1…D-4 (D-5, AC-2 fila 3, Regla-4)
- [x] T013 [P] En `docs/requirements/functional/FR-028-generacion-de-historias-desde-una-epica.md`, añadir a la descripción la frase de D-8 (fusión solo bajo un mismo encabezado, pareja de features distintas como fusión no propuesta, encabezados byte a byte iguales y cada historia bajo el suyo), `STORY-211 · EPIC-032` en Fuente y `updated: 2026-12-05` (D-8, CR-001, AC-1, AC-2)
- [x] T014 [P] En `docs/requirements/functional/FR-029-generacion-de-historias-de-todas-las-epicas-en.md`, añadir «con las mismas reglas de feature en cada épica del lote», `STORY-211 · EPIC-032` en Fuente y `updated: 2026-12-05` (D-8, CR-001, AC-2)

## 4. Verificación

- [x] T015 Ejecutar (a criterio humano, por cuota) `npm run test:eval -- epic-generate-stories --only TC-013`, `TC-014`, `TC-015` y `npm run test:eval -- epic-generate-all-stories --only TC-009`, y como regresión de la lista plana TC-009…TC-012 y TC-006…TC-008 respectivamente; registrar el resultado en el implement-report (contratos 1, 3–6, AC-1, AC-2) — evals LLM no ejecutados (a criterio humano): comandos registrados en implement-report.md
- [x] T016 Con STORY-208 implementada, ejecutar `/epic-format-validation` sobre la épica que deja TC-013 y confirmar `APPROVED` (contrato 2, AC-1) — reglas 4a–4d aplicadas por script a la salida esperada de TC-013: `APPROVED` con `template_content` y con `docs/templates/epic-template.md`
- [x] T017 Comprobar por bytes que los archivos editados son UTF-8 sin BOM y sin U+FEFF literal ni CR (con Node, no `grep`) (AC-1, AC-2)
- [x] T018 Ejecutar `npm test` y `npm run verify:repository` y confirmar código 0 (contrato 8)
- [x] T019 Ejecutar `graphify update .` para mantener el grafo al día (AGENTS.md)
