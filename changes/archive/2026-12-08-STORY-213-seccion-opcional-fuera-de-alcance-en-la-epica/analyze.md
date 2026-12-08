---
type: analyze
id: STORY-213
slug: STORY-213-analyze-report
title: "Analyze: Sección opcional «Fuera de alcance» en la épica"
story: STORY-213
design: STORY-213
tasks: STORY-213
verdict: APPROVED
created: 2026-12-06
updated: 2026-12-06
related:
  - STORY-213-seccion-opcional-fuera-de-alcance-en-la-epica
---

<!-- Referencias -->
[[STORY-213-seccion-opcional-fuera-de-alcance-en-la-epica]]

# Reporte de Coherencia: Sección opcional «Fuera de alcance» en la épica

## Veredicto

**Veredicto:** `APPROVED` — sin inconsistencias

## Resumen Ejecutivo

| Métrica | Estado | Detalle |
|---|---|---|
| Cobertura de ACs en design.md | ✓ | 2/2 criterios cubiertos |
| Cobertura de ACs en testcases.md | ⚠️ | testcases.md no presente (modo `--only-tasks`, como el resto de historias de EPIC-032); las pruebas están en T001–T003 y T009 |
| Alineación tareas → diseño | ✓ | 14/14 tareas con diseño |
| Cobertura diseño → tareas | ✓ | 6/6 decisiones con tarea |
| Comando de verificación por tarea | ℹ️ | No aplica — kind: feat |
| Alineación con la épica EPIC-032-agrupar-historias-por-feature | ✓ | Listada en «Features/Historias» como F2; cubre CS-9 |
| Cumplimiento DoD — Fase PLAN | ✓ | 7/7 criterios ✓ (el de testcases.md se cumple por no aplicar) |

---

## Cobertura de Criterios de Aceptación

| AC | Descripción | Cubierto en design.md | Elemento de diseño |
|---|---|---|---|
| AC-1 | El PO completa «Fuera de alcance» en `/epic-creation`; la sección queda entre Alcance y Features/Historias y el gate da APPROVED | ✓ | D-1 (bloque de plantilla), D-3 (UT-003/003b/020/023), D-5 (`SKILL.md`), D-6 (TC-011); Flujo F-1 |
| AC-2 | Sin la sección (`--quick`, `no`, épica existente) el gate da APPROVED | ✓ | D-1 (sección opcional), D-3 (UT-023), D-4 (§9), D-5, D-6 (TC-002, TC-012); Flujo F-2 |

Reglas: Regla-1 → D-1, D-2, D-4; Regla-2 → D-3 (UT-023), D-4; Regla-3 → D-5, D-6.

---

## Alineación Tareas ↔ Diseño

| Tarea | Descripción | Elemento de diseño | Estado |
|---|---|---|---|
| T001 | Constantes y UT-001/003/003b/020 | D-3 | ✓ |
| T002 | UT-023 migración | D-3 | ✓ |
| T003 | UT-003e §9 | D-3, D-4 | ✓ |
| T004 | RED | D-3 | ✓ |
| T005 | Bloque en plantilla central | D-1, D-2 | ✓ |
| T006 | Seed idéntico, verificación por bytes | D-1; Riesgos | ✓ |
| T007 | §9 del dominio | D-4 | ✓ |
| T008 | GREEN | D-3 | ✓ |
| T009 | Evals TC-011, TC-012, TC-002 | D-6 | ✓ |
| T010 | JSON e inventario de evals | D-6; Contrato #4 | ✓ |
| T011 | `epic-creation/SKILL.md` | D-5 | ✓ |
| T012 | `epic-from-project-plan/SKILL.md` | D-5 | ✓ |
| T013 | `npm test` y `verify:repository` | Contrato #5 | ✓ |
| T014 | `graphify update .` | AGENTS.md | ✓ |

El orden respeta el principio 11: los evals (T009) se escriben antes del `SKILL.md` (T011).

---

## Cumplimiento DoD — Fase PLAN

| Criterio | Estado |
|---|---|
| story.md con ACs Gherkin para los escenarios principales | ✓ |
| design.md cubre todos los ACs | ✓ |
| Trazabilidad `// satisface: AC-N` en los elementos de diseño | ✓ |
| Sin decisiones aplazadas (Open Questions: ninguna; sin CRs) | ✓ |
| Existe tasks.md o testcases.md | ✓ (tasks.md) |
| tasks.md con tareas atómicas para todos los escenarios principales | ✓ |
| testcases.md cubre los escenarios principales | ✓ (no aplica: no existe) |

## Inconsistencias

Ninguna.
