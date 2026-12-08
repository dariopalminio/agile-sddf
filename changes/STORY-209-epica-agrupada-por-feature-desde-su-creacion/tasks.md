---
alwaysApply: false
type: tasks
id: STORY-209
slug: STORY-209-epica-agrupada-por-feature-desde-su-creacion-tasks
title: "Tasks: Épica agrupada por feature desde su creación"
status: PLAN
substatus: IN-PROGRESS
parent: null
story: STORY-209
design: STORY-209
created: 2026-12-05
updated: 2026-12-05
related:
  - STORY-209-epica-agrupada-por-feature-desde-su-creacion
---

<!-- Referencias -->
[[STORY-209-epica-agrupada-por-feature-desde-su-creacion]]

> Precondición: STORY-208 entregada (plantilla «Features/Historias», §9 «Encabezados de feature» y regla 4c.2 de
> `/epic-format-validation`). Sin ella, la épica que cree `/epic-creation` obtendría `NEEDS-REFINEMENT` (Risks de
> `design.md`).

## 1. Evals primero (principio 11) — RED

- [x] T001 Añadir a `skills/epic-creation/evals/evals.json` TC-009 (happy-path): `template_content` con la sección `## Features/Historias <!-- sección obligatoria · clave: historias -->` de STORY-208 D-1 y el resto de secciones de TC-005; `user_responses` de D-6 (tres historias, dos features nuevas y `1` para reutilizar la primera, `listo`); `contains` con las agujas multilínea `### Compras-Gestionar pedidos-Cancelar pedido:\n- Cancelar pedido no enviado:` … `\n- Cancelar pedido pagado:` y `### Compras-Gestionar pedidos-Consultar pedido:\n- Consultar estado del pedido:`, `## Features/Historias` y `APPROVED`; `not_contains` `STORY-`, `NEEDS-REFINEMENT`, `- [ ] Cancelar` (D-6, AC-1, Regla-1, Regla-2, Regla-3)
- [x] T002 Añadir al mismo `evals.json` TC-010 (edge-case): tras `Cancelar pedido no enviado: …`, las respuestas `Compras-Cancelar pedido`, `Compras--Cancelar pedido`, `Compras-Gestionar-pedidos-Cancelar pedido` y `Compras-Gestionar pedidos-Cancelar pedido`; `contains` `<Dominio>-<Capacidad>-<Feature>`, `tres partes no vacías`, `### Compras-Gestionar pedidos-Cancelar pedido:`, `APPROVED`; `not_contains` los tres encabezados mal formados (`### Compras-Cancelar pedido:`, `### Compras--Cancelar pedido:`, `### Compras-Gestionar-pedidos-Cancelar pedido:`) y `STORY-` (D-6, AC-2, Regla-4)
- [x] T003 Actualizar en el mismo `evals.json` TC-005 (añadir tras cada historia la respuesta de feature `Pagos-Cobrar pedidos-Pagar con tarjeta` / `Pagos-Consultar pagos-Ver historial` y `### Pagos-Cobrar pedidos-Pagar con tarjeta:` a `contains`, conservando su template con `## Historias`) y el `context` de TC-001 (cada historia se asigna a una feature `<Dominio>-<Capacidad>-<Feature>`); subir `version` a 1.3.0 (D-6, AC-1)
- [x] T004 Comprobar que `evals.json` es JSON válido, sin BOM, con IDs TC-001…TC-010 únicos, y que `node scripts/verify-eval-inventory.js` termina con código 0 (D-6)

## 2. Skill `/epic-creation` — GREEN de AC-1 y AC-2

- [x] T005 En `skills/epic-creation/SKILL.md` Paso 4 «Clave `historias`»: reescribir la pregunta de historias sin «(features)»; tras cada historia (en orden si llegan varias), la pregunta de feature de D-1 con la lista numerada de features ya registradas; las respuestas `descartar` (elimina la historia pendiente) y `listo` con historia pendiente (vuelve a pedir la feature) (D-1, D-5, AC-1, AC-2)
- [x] T006 En el mismo Paso 4, añadir la validación de D-2 (recortar, quitar un `:` final, dividir por `-`, exactamente tres partes no vacías, forma canónica), el aviso literal de reintento de la Interfaz «Aviso de reintento» sin registrar la historia, y la identidad y orden de D-3 (forma canónica idéntica; orden de primera aparición; historias en orden de entrada) (D-2, D-3, AC-2, Regla-2, Regla-4)
- [x] T007 En el mismo `SKILL.md` Paso 6, describir la escritura de D-4 para la clave `historias`: bajo `## {título}`, por feature `### {feature canónica}:` y sus líneas F1 `- {Nombre}: {descripción}` sin checkbox ni `STORY-NNN`, sin línea en blanco entre bloques (D-4, AC-1, Regla-1, Regla-2, Regla-3)
- [x] T008 En el mismo `SKILL.md`, actualizar la `description` del frontmatter («con las historias agrupadas por feature», sin tocar los disparadores), el bullet de F1 de «Qué hace este skill» y «Restricciones / Reglas» (encabezado de feature como contrato de dominio §9; toda feature se valida antes de registrar su historia) (D-5, AC-1, AC-2)

## 3. Requisito, dominio y documentación del skill

- [x] T009 [P] Actualizar `docs/requirements/functional/FR-025-creacion-interactiva-de-una-epica.md`: frase SHALL de D-7, `STORY-209 · EPIC-032` en Fuente y `updated: 2026-12-05` (D-7, AC-1, AC-2)
- [x] T010 [P] En `docs/domains/domain-epic-lifecycle.md` §9, fila F1 de la tabla de formatos: «la escriben `epic-creation` (bajo el encabezado de su feature) y `epic-from-project-plan` (lista plana) desde `product/roadmap.md`», sin tocar el párrafo «Encabezados de feature» de STORY-208 (D-7, AC-1)
- [x] T011 [P] Actualizar «Produces» de `skills/epic-creation/README.md` para indicar que las historias F1 se escriben bajo el encabezado `### <Dominio>-<Capacidad>-<Feature>:` de su feature (D-7, AC-1)
- [x] T012 [P] Actualizar `skills/epic-creation/examples/test-01-epic-minimo.md` y `test-02-epic-completo.md`: título de la sección «Features/Historias» en el contrato extraído, una feature asignada a cada historia en la Fase 3 (al menos dos historias compartiendo feature en `test-02`) y el «Output esperado del archivo» con la sección agrupada de D-4 (D-7, AC-1, Regla-2)

## 4. Verificación

- [x] T013 Verificar por bytes (Node, no `grep`) que ningún archivo editado tiene BOM ni U+FEFF literales y que la raya `—` (U+2014) se conservó en las líneas F2/F3 y `SMOKE-N` (todos)
- [x] T014 Ejecutar `npm test` y `npm run verify:repository` y confirmar código 0 (todos)
- [x] T015 Comprobar con `git status` que los cambios están solo en los Componentes afectados de `design.md` (ningún destino de runtime editado a mano) y ejecutar `graphify update .` (todos)
- [x] T016 Validación manual (a criterio humano): `npm run test:eval -- epic-creation --only TC-009`, `TC-010` y `TC-005`; opcionalmente crear con `/epic-creation` la épica de AC-1 en un repositorio de prueba y confirmar `APPROVED` de `/epic-format-validation` (AC-1, AC-2) — evals LLM delegados a criterio humano; regla D-2 y agrupación de AC-1 comprobadas con Node
