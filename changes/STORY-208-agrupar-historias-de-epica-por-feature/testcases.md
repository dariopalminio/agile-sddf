---
type: testcases
id: STORY-208
slug: STORY-208-agrupar-historias-de-epica-por-feature-testcases
title: "Test Cases: Agrupar las historias de la épica por feature"
story: STORY-208
created: 2026-12-05
updated: 2026-12-05
related:
  - STORY-208-agrupar-historias-de-epica-por-feature
---

<!-- Referencias -->
[[STORY-208-agrupar-historias-de-epica-por-feature]]

# Casos de Prueba: Agrupar las historias de la épica por feature

## Resumen de cobertura

| Tipo | Cantidad |
|------|----------|
| UT   | 7 |
| CT   | 0 |
| IT   | 1 |
| API  | 0 |
| E2E  | 5 |
| EV   | 6 |

## Tabla de casos

| ID | Tipo | Escenario | Dado | Cuando | Entonces | Ref |
|----|------|-----------|------|--------|----------|-----|
| UT-001 | Unit | La sección de clave `historias` del template se titula «Features/Historias» | `docs/templates/epic-template.md` editado | `readTemplateContract` lee el template central (UT-003 y UT-020 de `test/epic-template.test.js`) | Las 6 entradas son `Objetivo`, `Alcance`, `Features/Historias`, `Criterios de salida`, `Smoke tests`, `Notas` con sus claves y todas obligatorias | AC-1, Regla-1, D-1, T004 |
| UT-002 | Unit | Dos encabezados de feature de ejemplo, cada uno con una historia | El bloque `Features/Historias` del template central | Se ejecuta UT-003d | Hay exactamente dos líneas que casan `^### [^-\n]+-[^-\n]+-[^-\n]+:$` y cada una va seguida de una línea `- ` en F1 | AC-1, Regla-1, Regla-4, D-1, T005 |
| UT-003 | Unit | La guía define los cuatro términos y conserva F1/F2/F3 | El comentario guía de la sección | Se ejecutan UT-003b y UT-003d | Contiene `Compras`, `Gestionar pedidos`, `Cancelar pedido`, `F1`, `F2`, `F3` y las subcadenas `- [Nombre]: [desc]`, `- [ ] **STORY-NNN** — [Nombre]: [desc]` y `- [x] **STORY-NNN** — [Nombre]: [desc]`; `## Alcance` precede a `## Features/Historias` | AC-1, Regla-4, D-1, T004, T005 |
| UT-004 | Unit | Central y seed idénticos y template acotado | Ambas copias del template editadas | Se ejecutan UT-001 y UT-002 | Son iguales byte a byte y el template tiene ≤ 45 líneas (45 esperadas) | AC-1, D-1, D-2, T007, T008 |
| UT-005 | Unit | El dominio describe los encabezados de feature junto a F1/F2/F3 | `docs/domains/domain-epic-lifecycle.md` editado | Se ejecuta la prueba nueva de §9 | §9 contiene `### <Dominio>-<Capacidad>-<Feature>:` y la fila `historias` con «Features/Historias» | AC-1, D-3, T005, T009 |
| UT-006 | Unit | La migración v1 escribe el título vigente | Las cinco épicas v1 de `skills/memory-system/examples/epic-template-v1/` y sus `expected.md` actualizados | Se ejecutan UT-005…UT-012 y UT-006 (corte por `## Features/Historias`) | `planEpicMigration` produce cada `expected.md` byte a byte y la sección migrada conserva las líneas F1/F2/F3 | AC-1, D-8, T004, T010 |
| UT-007 | Unit | Caso de borde: épica v1 de entrada con `## Historias` sigue reconociéndose | Épica v1 inline con `## Historias` (UT-006, UT-007b) | `planEpicMigration` con el contrato del template central | `V1_TITLES` la mapea a la clave `historias`; sin hallazgos nuevos | AC-1, D-8, T004 |
| IT-001 | Integration | La épica activa sigue validando tras el cambio de título | `changes/EPIC-032-agrupar-historias-por-feature/epic.md` con `## Features/Historias` y lista plana | Se ejecuta `/epic-format-validation EPIC-032` contra el template central nuevo | `verdict: APPROVED`, sin `seccion-faltante` ni defectos en la sección de historias | AC-2, Regla-5, D-9, CR-001, T011, T023 |
| EV-001 | Eval | Gate de formato aprueba una sección agrupada | TC-017: template con `## Features/Historias`; STORY-901 y STORY-902 F2 bajo `### Compras-Gestionar pedidos-Cancelar pedido:` y STORY-903 bajo `### Compras-Gestionar pedidos-Consultar pedido:` | `/epic-format-validation` sobre la épica | `APPROVED`, `Sin defectos.`; no aparecen `formato-feature` ni `feature-sin-historias` | AC-2, Regla-2, Regla-4, D-4, D-7, T001 |
| EV-002 | Eval | Gate de formato aprueba la misma sección en plano | TC-018: las tres líneas F2 sin encabezados bajo `## Features/Historias` | `/epic-format-validation` sobre la épica | `APPROVED`, `Sin defectos.` | AC-2, Regla-5, D-4, D-7, T001 |
| EV-003 | Eval | Fail-fast: feature sin historias | TC-019: `### Compras-Gestionar pedidos-Cancelar pedido:` en la línea física 20 seguido de otro `###` | `/epic-format-validation` sobre la épica | `NEEDS-REFINEMENT`, `defects: 1`, fila `feature-sin-historias` en `línea 20 (## Features/Historias)` con `al menos una historia F1, F2 o F3 bajo la feature` | AC-3, Regla-3, D-4, D-5, D-7, T002 |
| EV-004 | Eval | Fail-fast: encabezado de feature mal identificado | TC-020: `### Cancelar pedido:` en la línea 20 seguido de `- [ ] **STORY-901** — Cancelar pedido: el cliente anula un pedido aún no enviado` | `/epic-format-validation` sobre la épica | `NEEDS-REFINEMENT`, `defects: 1`, fila `formato-feature` en `línea 20 (## Features/Historias)` con `### <Dominio>-<Capacidad>-<Feature>:`; sin `feature-sin-historias` | AC-3, Regla-2, D-4, D-5, D-7, T002 |
| EV-005 | Eval | Gate de integridad lee la sección agrupada | TC-043: sección agrupada en dos features con STORY-901…903 F2 cuyos `story.md` declaran la épica como `parent` y están en `SPECIFY/DONE` | `/epic-analyze` sobre la épica | Sin INT-01, INT-02, INT-03, INT-04 ni INT-06 y sin nota de «línea del índice no reconocida» | AC-2, Regla-4, D-6, D-7, T003 |
| EV-006 | Eval | Gate de integridad lee la misma sección en plano | TC-044: la sección de TC-043 sin encabezados | `/epic-analyze` sobre la épica | Mismo resultado que EV-005 | AC-2, Regla-5, D-6, D-7, T003 |
| E2E-001 | End-to-End | La plantilla de épica agrupa las historias por feature | La plantilla de épica actualizada | El PO la abre para redactar una épica nueva | Título «Features/Historias», dos `### <Dominio>-<Capacidad>-<Feature>:` con al menos una historia, guía con Compras / Gestionar pedidos / Cancelar pedido y F1/F2/F3, y §9 del dominio describe los encabezados | AC-1 |
| E2E-002 | End-to-End | Sección agrupada: los gates no reportan defectos ni INT | Épica con STORY-901…903 F2 (`parent` a la épica), 901 y 902 bajo `### Compras-Gestionar pedidos-Cancelar pedido:` y 903 bajo `### Compras-Gestionar pedidos-Consultar pedido:` | El PO ejecuta `/epic-format-validation` y `/epic-analyze` | Sin defectos en la sección de historias; sin INT-01, INT-02, INT-03, INT-04 ni INT-06 | AC-2 (ejemplo agrupada) |
| E2E-003 | End-to-End | Sección plana: los gates no reportan defectos ni INT | La misma épica con las tres líneas sin encabezados de feature | El PO ejecuta `/epic-format-validation` y `/epic-analyze` | Sin defectos en la sección de historias; sin INT-01, INT-02, INT-03, INT-04 ni INT-06 | AC-2 (ejemplo plana) |
| E2E-004 | End-to-End | Feature vacía se reporta | Épica con `### Compras-Gestionar pedidos-Cancelar pedido:` en la línea 20 sin línea de historia antes del siguiente encabezado | El PO ejecuta `/epic-format-validation` | `NEEDS-REFINEMENT`; defecto en la línea 20 con corrección `al menos una historia F1, F2 o F3 bajo la feature` | AC-3 (ejemplo 1) |
| E2E-005 | End-to-End | Encabezado sin dominio y capacidad se reporta | Épica con `### Cancelar pedido:` en la línea 20 y la línea F2 de STORY-901 debajo | El PO ejecuta `/epic-format-validation` | `NEEDS-REFINEMENT`; defecto en la línea 20 con corrección `### <Dominio>-<Capacidad>-<Feature>:` | AC-3 (ejemplo 2) |

## Notas de cobertura

- **tasks.md usado:** sí; las referencias `T0NN` enlazan cada caso con su tarea (T001–T005 RED, T007–T011 GREEN de
  AC-1, T013–T017 GREEN de AC-2/AC-3).
- **Correspondencia de IDs:** los `UT-00N` de esta tabla son IDs de este documento; las pruebas reales viven en
  `test/epic-template.test.js` (UT-001, UT-002, UT-003, UT-003b, UT-003d, UT-005…UT-012, UT-006, UT-020 y la prueba
  nueva de §9). Los `EV-00N` se implementan como TC-017…TC-020 de `skills/epic-format-validation/evals/evals.json` y
  TC-043/TC-044 de `skills/epic-analyze/evals/evals.json`.
- **E2E:** cada ejemplo de los Scenario Outline de AC-2 y AC-3 genera un E2E (5 en total para 3 escenarios). En este
  repositorio no hay runner `e2e` (`sddf.config.yaml › verify.e2e: manual`): los E2E se verifican ejecutando los
  skills o con los EV equivalentes (E2E-002 ↔ EV-001 + EV-005; E2E-003 ↔ EV-002 + EV-006; E2E-004 ↔ EV-003;
  E2E-005 ↔ EV-004; E2E-001 ↔ UT-001…UT-005).
- **Evals a criterio humano:** `npm run test:eval` no se ejecuta automáticamente (AGENTS.md); los UT corren con `npm test`.
- **Fuera de cobertura (Non-Goals):** `/epic-creation`, `/epic-improve`, `/epic-refine`, `/epic-generate-stories` y la
  migración de épicas existentes no tienen casos aquí (STORY-209…211). La degradación de `epic-improve` ante los
  tipos nuevos (F-4 de `design.md`) no se prueba en esta historia.
- **Gap aceptado:** la lectura de la sección agrupada por `/epic-track-progress`, `/epic-validate`, `/story-implement` y
  `/story-implement-tasks` (CS-6) no tiene eval en esta historia; la historia la cubre por supuesto y AC-2 la verifica
  solo para `/epic-analyze`.

## Test Cases Progress for STORY-208

<!-- Generado automáticamente por story-testcases. Actualizado por story-implement en fase GREEN.
     [x] = test pasó | [ ] = pendiente | [!] = test falló -->
- [ ] UT-001: La sección de clave `historias` del template se titula «Features/Historias»
- [ ] UT-002: Dos encabezados de feature de ejemplo, cada uno con una historia
- [ ] UT-003: La guía define los cuatro términos y conserva F1/F2/F3
- [ ] UT-004: Central y seed idénticos y template acotado
- [ ] UT-005: El dominio describe los encabezados de feature junto a F1/F2/F3
- [ ] UT-006: La migración v1 escribe el título vigente
- [ ] UT-007: Caso de borde: épica v1 de entrada con `## Historias` sigue reconociéndose
- [ ] IT-001: La épica activa sigue validando tras el cambio de título
- [ ] EV-001: Gate de formato aprueba una sección agrupada
- [ ] EV-002: Gate de formato aprueba la misma sección en plano
- [ ] EV-003: Fail-fast: feature sin historias
- [ ] EV-004: Fail-fast: encabezado de feature mal identificado
- [ ] EV-005: Gate de integridad lee la sección agrupada
- [ ] EV-006: Gate de integridad lee la misma sección en plano
- [ ] E2E-001: La plantilla de épica agrupa las historias por feature
- [ ] E2E-002: Sección agrupada: los gates no reportan defectos ni INT
- [ ] E2E-003: Sección plana: los gates no reportan defectos ni INT
- [ ] E2E-004: Feature vacía se reporta
- [ ] E2E-005: Encabezado sin dominio y capacidad se reporta
