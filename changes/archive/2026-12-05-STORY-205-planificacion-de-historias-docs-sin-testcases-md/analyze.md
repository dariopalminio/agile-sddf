---
type: analyze
id: STORY-205
slug: STORY-205-analyze-report
title: "Analyze: Planificación de historias docs sin testcases.md"
story: STORY-205
design: STORY-205
tasks: STORY-205
verdict: APPROVED
created: 2026-11-29
updated: 2026-11-29
related:
  - STORY-205-planificacion-de-historias-docs-sin-testcases-md
---

<!-- Referencias -->
[[STORY-205-planificacion-de-historias-docs-sin-testcases-md]]

# Reporte de Coherencia: Planificación de historias docs sin testcases.md

## Veredicto

**Veredicto:** `APPROVED` — sin inconsistencias

## Resumen Ejecutivo

| Métrica | Estado | Detalle |
|---|---|---|
| Cobertura de ACs en design.md | ✓ | 3/3 criterios cubiertos |
| Alineación tareas → diseño | ✓ | 23/23 tareas con diseño |
| Cobertura diseño → tareas | ✓ | 17/17 elementos con tarea (10 componentes modificados y 7 interfaces) |
| Alineación con la épica EPIC-031-optimizar-desglose-de-epicas | ✓ | Listada en `epic.md:32`; cubre la parte de planificación de CS-5 y SMOKE-4, SMOKE-5, y de CS-6 y CS-7 lo que le toca |
| Cumplimiento DoD — Fase PLAN | ✓ | 7/7 criterios ✓ |

⚠️ testcases.md no encontrado: la cobertura de ACs en casos de prueba se omite (planificación `--only-tasks`).

---

## Cobertura de Criterios de Aceptación

| AC | Descripción | Cubierto en design.md | Elemento de diseño |
|---|---|---|---|
| AC-1 | `kind: docs` → `/story-plan` genera `design.md`, `tasks.md` y `analyze.md` sin `testcases.md`; cada tarea termina con `Verificación:`; `APPROVED` y `PLAN/DONE` | ✓ | D-1 (lectura de `kind`), D-2 (modo `docs`), D-3 (gramática), D-4 (`story-tasking`), D-6 (artefactos en `story-analyze`), D-7 (reporte), F-1, TC-011 de `story-plan`, TC-006 de `story-tasking`, TC-008 de `story-analyze` |
| AC-2 | Tarea sin `Verificación:` → ERROR que nombra la tarea, `NEEDS-CHANGES`, `story.md` sigue en `PLAN/IN-PROGRESS` | ✓ | D-3 (patrón), D-5 (Correlación 7, tipo G, veredicto), D-7 (sección del reporte), F-2, TC-009 de `story-analyze` |
| AC-3 | `kind: feat` y `kind: chore` (aun solo con Markdown de `docs/guides/`) conservan el recorrido completo | ✓ | D-1 (solo el literal `docs`), D-2 (fila «otro o ausente»), D-5 (Correlación 7 no aplica fuera de `docs`), F-3, contrato 4, TC-013 y TC-014 de `story-plan`, TC-010 de `story-analyze` |

Reglas: Regla-1 → D-1, D-2; Regla-2 → D-3, D-4; Regla-3 → D-5, D-6. Requisitos no funcionales: CNF-1 → D-9 y el grupo
2 de `tasks.md` (evals antes que los `SKILL.md`, con dependencias explícitas en T005, T009 y T012); CNF-2 → D-11 y el
contrato 11 (T019); CNF-3 → contratos 14-16 (T020, T021, T023).

---

## Alineación Tareas ↔ Diseño

| Tarea | Descripción | Elemento de diseño asociado | Estado |
|---|---|---|---|
| T001 | Proponer al PO las dos rutas de CR-001 | CR-001 | ✓ |
| T002 | Evals TC-011…TC-014 de `story-plan`, v1.3.0 | D-9 (tabla `story-plan`), contrato 12 | ✓ |
| T003 | Eval TC-006 de `story-tasking`, v1.1.0 | D-9 (tabla `story-tasking`), contrato 12 | ✓ |
| T004 | Evals TC-008…TC-011 de `story-analyze`, v1.3.0 | D-9 (tabla `story-analyze`), contrato 12 | ✓ |
| T005 | Paso 1e «Leer kind y resolver la vía» y renumeración a 1f | D-1, D-2 (tabla y rechazo), contrato 2 | ✓ |
| T006 | Inicio `[kind: docs]`, Paso 4 omitido, `[3/3]`, resumen de tres filas | D-2 (mensajes), contratos 1 y 3 | ✓ |
| T007 | Modos, Objetivo, Posicionamiento, Restricciones, errores y Salida de `story-plan` | D-2, componente «Orquestador», contrato 4 | ✓ |
| T008 | `README.md` de `story-plan` | D-10, CR-001 | ✓ |
| T009 | `$STORY_KIND`, formato `docs`, formas de `<esperado>` y reglas | D-1, D-3, D-4, contratos 5 y 6 | ✓ |
| T010 | Autocomprobación del Paso 5f y línea del Paso 8 | D-4 | ✓ |
| T011 | Comentario del template de tareas | D-4 (Template), contrato 5 | ✓ |
| T012 | `$STORY_KIND`, registro por tarea y tres situaciones de D-6 en `story-analyze` | D-1, D-5 (Paso 4), D-6, contrato 8 | ✓ |
| T013 | Correlación 7, tipo G, veredicto y motivo A-G | D-5, contratos 7 y 8 | ✓ |
| T014 | Paso 8, Paso 10 y fallback del reporte | D-6 (vía de implementación), D-7, contrato 9 | ✓ |
| T015 | Template externo del reporte | D-7, CR-001, contrato 9 | ✓ |
| T016 | FR-039 | D-8, contrato 10 | ✓ |
| T017 | FR-036 | D-8, contrato 10 | ✓ |
| T018 | FR-038 | D-8, contrato 10 | ✓ |
| T019 | DoD PLAN sin cambios | D-11, contrato 11 | ✓ |
| T020 | Sin BOM ni U+FEFF | Contrato 14 | ✓ |
| T021 | `npm test` y `npm run verify:repository` | Contrato 15 | ✓ |
| T022 | `test:eval` de los tres skills a mano | D-9, contrato 13 | ✓ |
| T023 | `graphify update .` | Contrato 16 | ✓ |

---

## Cobertura Diseño → Tareas

| Componente / Interfaz | Sección en design.md | Tarea que lo implementa | Estado |
|---|---|---|---|
| Orquestador (`skills/story-plan/SKILL.md`) | Componentes afectados, D-1, D-2 | T005, T006, T007 | ✓ |
| Evals de `story-plan` | Componentes afectados, D-9 | T002 | ✓ |
| `README.md` de `story-plan` | Componentes afectados, D-10, CR-001 | T008 | ✓ |
| Tareas con `Verificación:` (`skills/story-tasking/SKILL.md`) | Componentes afectados, D-3, D-4 | T009, T010 | ✓ |
| Template de tareas | Componentes afectados, D-4 | T011 | ✓ |
| Eval de `story-tasking` | Componentes afectados, D-9 | T003 | ✓ |
| Correlación 7, tipo G y artefactos `docs` (`skills/story-analyze/SKILL.md`) | Componentes afectados, D-5, D-6, D-7 | T012, T013, T014 | ✓ |
| Template del reporte | Componentes afectados, D-7, CR-001 | T015 | ✓ |
| Evals de `story-analyze` | Componentes afectados, D-9 | T004 | ✓ |
| FR-036, FR-038, FR-039 | Componentes afectados, D-8 | T016, T017, T018 | ✓ |
| Interfaz `story.md` → tres skills (`kind`) | Interfaces, D-1 | T005, T009, T012 | ✓ |
| Interfaz `/story-plan` → sub-skills (sin cambio) | Interfaces | T005, T006 (no añaden flags a los sub-skills) | ✓ |
| Interfaz `/story-tasking` → `tasks.md` | Interfaces, D-3 | T009, T010 | ✓ |
| Interfaz `tasks.md` → `/story-analyze` | Interfaces, D-5 | T012, T013 | ✓ |
| Interfaz `tasks.md` → STORY-206 | Interfaces, D-3 | T009 (las cuatro formas que lee STORY-206) | ✓ |
| Interfaz `/story-analyze` → `analyze.md` | Interfaces, D-7 | T013, T014, T015 | ✓ |
| Interfaz `/story-analyze` → `story.md` (sin cambio) | Interfaces | T013 (el veredicto de G usa el Paso 9a actual) | ✓ |

DoD PLAN y ADR-0024 son de solo lectura en el diseño: T019 comprueba el primero.

---

## Alineación con la Épica

**Épica padre:** EPIC-031-optimizar-desglose-de-epicas

| Criterio | Estado | Detalle |
|---|---|---|
| Historia listada en la épica | ✓ | `changes/EPIC-031-optimizar-desglose-de-epicas/epic.md:32` |
| Objetivo de la historia alineado con la épica | ✓ | Alcance (`epic.md:23`): «`story-plan`, `story-tasking` y `story-analyze` planifican sin `testcases.md`». CS-5 (`epic.md:41`) pide lo mismo que AC-1 y AC-3; SMOKE-5 (`epic.md:79-84`) es la fila `feat` de AC-3 |
| Restricciones de la épica respetadas | ✓ | «Cada `SKILL.md` lo cambia una sola historia» (`epic.md:99`): solo esta historia cambia `story-plan`, `story-tasking` y `story-analyze`. STORY-206 va después y lee la línea `Verificación:` (D-3, interfaz con STORY-206). «Fuera de alcance» (`epic.md:102`): no cambia `/story-code-review` ni `/story-acceptance` ni reduce `design.md` (Non-Goals) |

---

## Inconsistencias Detectadas

Sin inconsistencias detectadas.

---

## Recomendaciones

1. Sin acciones bloqueantes. Observación, que no es una inconsistencia: el CR-001 de `design.md` propone añadir
   `skills/story-analyze/assets/analyze-report-template.md` y `skills/story-plan/README.md` a la línea
   `Archivos de cambio` de `story.md` (autoría manual). T001 lo propone al PO antes de implementar; sin su
   confirmación, T008 y T015 se omiten y el template externo del reporte seguiría enumerando solo los tipos A-F.
2. Con `kind: feat` y planificación `--only-tasks`, la vía disponible es `/story-implement-tasks STORY-205`. Para usar
   `/story-implement`, hay que generar antes `testcases.md` con `/story-testcases STORY-205`.

---

## Cobertura de ACs en Testcases

⚠️ testcases.md no presente — cobertura de pruebas no evaluada

---

## Vía de Implementación Disponible

| Artefacto | Presente | Skill habilitado |
|---|---|---|
| testcases.md | ❌ | `/story-implement STORY-205` (no disponible) |
| tasks.md | ✓ | `/story-implement-tasks STORY-205` |

---

## Cumplimiento DoD — Fase PLAN

| Criterio DoD | Estado | Severidad | Evidencia |
|---|---|---|---|
| story.md tiene criterios de aceptación en formato Gherkin (Dado/Cuando/Entonces) que cubren los escenarios principales | ✓ | — | AC-1 a AC-3 en bloques `gherkin`; AC-3 es un Esquema con `Ejemplos` (`feat`, `chore`) |
| design.md existe y cubre todos los ACs de story.md con al menos un elemento de diseño por criterio | ✓ | — | Tabla «Cobertura de Criterios de Aceptación»: 3/3 |
| Todos los elementos de diseño en design.md tienen trazabilidad explícita al AC que satisfacen (`// satisface: AC-N`) | ✓ | — | Goals y D-1 a D-11 con `// satisface:`; tablas «Componentes afectados» e «Interfaces» con columna de AC; D-11 se traza a CNF-2 |
| No hay decisiones de arquitectura aplazadas — toda ambigüedad técnica está resuelta en design.md o registrada como CR | ✓ | — | «Open Questions: Ninguna»; flags (D-2), gramática (D-3) y falta de `tasks.md` (D-6) decididas; la dependencia de superficie está en CR-001 |
| DEBE existir tasks.md o testcases.md o ambos | ✓ | — | `tasks.md` presente (23 tareas) |
| Si tasks.md existe DEBE contener únicamente tareas atómicas para todos los escenarios principales de story.md | ✓ | — | Cada tarea cambia una pieza y declara su verificación. AC-1 → T002, T003, T005-T011, T014; AC-2 → T004, T012-T015; AC-3 → T002, T005, T007 |
| Si testcases.md existe DEBE contener pruebas definidas para todos los escenarios principales de story.md | ✓ | — | No aplica: `testcases.md` no existe (`--only-tasks`). Los escenarios están cubiertos por los evals de T002-T004 |
