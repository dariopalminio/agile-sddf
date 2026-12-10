---
type: analyze
id: STORY-221
slug: STORY-221-analyze-report
title: "Analyze: Cierre de READY-FOR-IMPLEMENT y aviso de ACCEPTANCE"
story: STORY-221
design: STORY-221
tasks: STORY-221
verdict: APPROVED
created: 2026-12-08
updated: 2026-12-08
related:
  - STORY-221-cierre-de-ready-for-implement-y-aviso-de-acceptance
---

<!-- Referencias -->
[[STORY-221-cierre-de-ready-for-implement-y-aviso-de-acceptance]]

# Reporte de Coherencia: Cierre de READY-FOR-IMPLEMENT y aviso de ACCEPTANCE

## Veredicto

**Veredicto:** `APPROVED` — sin inconsistencias

## Resumen Ejecutivo

| Métrica | Estado | Detalle |
|---|---|---|
| Cobertura de ACs en design.md | ✓ | 7/7 criterios cubiertos |
| Alineación tareas → diseño | ✓ | 24/24 tareas con diseño |
| Cobertura diseño → tareas | ✓ | 22/22 elementos con tarea (C-1 a C-16, I-1 a I-6) |
| Comando de verificación por tarea | ℹ️ | No aplica — kind: feat |
| Alineación con la épica EPIC-033-retirar-estado-acceptance | ✓ | Listada, objetivo alineado, sin elementos de «Fuera de alcance» abordados |
| Cumplimiento DoD — Fase PLAN | ✓ | 7/7 criterios ✓ |

---

## Cobertura de Criterios de Aceptación

| AC | Descripción | Cubierto en design.md | Elemento de diseño |
|---|---|---|---|
| AC-1 | `/skill-preflight` avisa de una historia en `ACCEPTANCE/DONE` con destino `VERIFY/DONE`, sin escribir | ✓ | C-1, C-2, C-3, I-1, D-04, V-1 |
| AC-2 | Sin aviso de `READY-FOR-*` ni de historias archivadas | ✓ | C-1, C-3 (TC-009, TC-011), I-1, D-04, V-2 |
| AC-3 | Los dos ejecutores rechazan `READY-FOR-IMPLEMENT/DONE` sin cambiar `story.md` | ✓ | C-4 a C-9, I-2, D-02, V-3 |
| AC-4 | `epic-analyze`: `READY-FOR-IMPLEMENT/DONE` y `ACCEPTANCE/DONE` → `no-clasificable`, hallazgo MAD-03 | ✓ | C-10, C-11, I-4, D-01, F-5, V-5 (TC-036). `story.md:56-62` y Regla-4 (`story.md:93`) ya coinciden con ADR-0025; CR-001 cerrado (`design.md:267-274`) |
| AC-5 | `based-on: acceptance-report.md` → origen desconocido, el rework continúa, sin `/story-acceptance` | ✓ | C-4 a C-9, I-3, D-03, D-07, V-4 |
| AC-6 | Cierre de CS-4 de EPIC-033 | ✓ | I-1, I-2, I-4, V-1, V-3, V-5, V-6 |
| AC-7 | Cierre de SMOKE-2 de EPIC-033 | ✓ | F-1, I-1, V-1, V-9 (el rechazo de `/story-delivery` lo aporta STORY-219) |

---

## Alineación Tareas ↔ Diseño

| Tarea | Descripción | Elemento de diseño asociado | Estado |
|---|---|---|---|
| T001 | Evals de `skill-preflight` (TC-008, TC-009, TC-011, TC-012; borrar TC-010) | C-3, «Evals: mapeo de casos» | ✓ |
| T002 | Verificación 3b de `skill-preflight` | C-1, I-1, D-04 | ✓ |
| T003 | README de `skill-preflight` | C-2 | ✓ |
| T004 | Evals de rechazo de `story-implement` | C-6, D-02, D-05 | ✓ |
| T005 | Evals de origen de `story-implement` y `description` | C-6, I-3, D-03, D-07 | ✓ |
| T006 | Gate de `story-implement` | C-4, I-2, D-02 | ✓ |
| T007 | Rework de `story-implement` | C-4, I-3, D-03, D-07 | ✓ |
| T008 | README de `story-implement` | C-5 | ✓ |
| T009 | Evals de `story-implement-tasks` | C-9, D-05 | ✓ |
| T010 | Gate de `story-implement-tasks` | C-7, I-2 | ✓ |
| T011 | Rework de `story-implement-tasks` | C-7, I-3, D-03, D-07 | ✓ |
| T012 | README de `story-implement-tasks` | C-8, I-5 | ✓ |
| T013 | TC-036 de `epic-analyze` | C-11, D-01 | ✓ |
| T014 | Paso 5c.1 de `epic-analyze` (verificación sin `ADR-0022`, `tasks.md:55`) | C-10, I-4, D-01 | ✓ |
| T015 | Evals de `story-plan` | C-14, D-05, D-06 | ✓ |
| T016 | Evals de `story-analyze` | C-15, D-06 | ✓ |
| T017 | Guardia de `story-plan` | C-12, I-5 | ✓ |
| T018 | README de `story-plan` | C-13, I-5 | ✓ |
| T019 | Referencias de `epic-refine` | C-16, I-6 | ✓ |
| T020 | Grep de NFR-1 | V-6 | ✓ |
| T021 | Grep de NFR-2 | V-7 | ✓ |
| T022 | BOM y JSON válido | V-8 (encoding) | ✓ |
| T023 | `npm test` y `verify:repository` | V-8 | ✓ |
| T024 | Plan de evals sin ejecutar y nota de SMOKE-2 | V-1 a V-5, V-9 | ✓ |

---

## Cobertura Diseño → Tareas

| Componente / Interfaz | Ubicación en design.md | Tarea que lo implementa | Estado |
|---|---|---|---|
| C-1 Verificación 3b | Componentes afectados | T002 | ✓ |
| C-2 README de `skill-preflight` | Componentes afectados | T003 | ✓ |
| C-3 Evals de `skill-preflight` | Componentes afectados | T001 | ✓ |
| C-4 Gate y rework de `story-implement` | Componentes afectados | T006, T007 | ✓ |
| C-5 README de `story-implement` | Componentes afectados | T008 | ✓ |
| C-6 Evals de `story-implement` | Componentes afectados | T004, T005 | ✓ |
| C-7 Gate y rework de `story-implement-tasks` | Componentes afectados | T010, T011 | ✓ |
| C-8 README de `story-implement-tasks` | Componentes afectados | T012 | ✓ |
| C-9 Evals de `story-implement-tasks` | Componentes afectados | T009 | ✓ |
| C-10 Madurez de `epic-analyze` | Componentes afectados | T014 | ✓ |
| C-11 Evals de `epic-analyze` | Componentes afectados | T013 | ✓ |
| C-12 Guardia de `story-plan` | Componentes afectados | T017 | ✓ |
| C-13 README de `story-plan` | Componentes afectados | T018 | ✓ |
| C-14 Evals de `story-plan` | Componentes afectados | T015 | ✓ |
| C-15 Evals de `story-analyze` | Componentes afectados | T016 | ✓ |
| C-16 Referencias de `epic-refine` | Componentes afectados | T019 | ✓ |
| I-1 Línea de aviso | Interfaces | T002 | ✓ |
| I-2 Gate de estado | Interfaces | T006, T010 | ✓ |
| I-3 Origen del rework | Interfaces | T007, T011 | ✓ |
| I-4 Clasificación de madurez | Interfaces | T014 | ✓ |
| I-5 Guardia de `story-plan` | Interfaces | T017, T018, T012 | ✓ |
| I-6 Listas de `epic-refine` | Interfaces | T019 | ✓ |

---

## Comando de Verificación por Tarea

ℹ️ No aplica — kind: feat

---

## Alineación con la Épica

**Épica padre:** EPIC-033-retirar-estado-acceptance

| Criterio | Estado | Detalle |
|---|---|---|
| Historia listada en la épica | ✓ | `epic.md:66`, feature STORY-221 |
| Objetivo alineado | ✓ | Cubre CS-4 (`epic.md:86-89`) y SMOKE-2 (`epic.md:113`); la decisión abierta n.º 5 (`epic.md:143`) queda en MAD-03, como fija ADR-0025 |
| Restricciones respetadas | ✓ | No aborda ningún elemento de «Fuera de alcance» (`epic.md:47-54`): sin migración automática ni alias `ACCEPTANCE/DONE` en `/story-delivery` |

---

## Inconsistencias Detectadas

Sin inconsistencias detectadas.

INC-001 e INC-002 del análisis anterior quedaron resueltos: AC-4, Regla-4 y la nota del PO de `story.md` dicen lo mismo que ADR-0025 (decisión n.º 5), y CR-001 está cerrado en `design.md` (ver `fix-plan-report.md`).

---

## Recomendaciones

1. **Dependencia (sin tipo):** STORY-217 sigue en `CODE-REVIEW/DONE` (`changes/STORY-217-adr-de-workflow-sin-acceptance/story.md:8-9`). Implementar solo cuando llegue a `VERIFY/DONE` o posterior, como exige la precondición de `tasks.md:28-29`.
2. **Redacción de D-01 (sin tipo, opcional):** el título «Seguir ADR-0025 en `epic-analyze`, no AC-4 literal» (`design.md:183`) y la alternativa rechazada (a) (`design.md:186`) describen el AC-4 anterior; tras cerrar CR-001, AC-4 coincide con D-01. Se puede retitular como «Seguir ADR-0025 en `epic-analyze`» en un próximo `/story-fix-plan`. No afecta a la cobertura.
3. **Observación sin tipo (V-6):** TC-035 de `epic-analyze` aparecerá en el grep de NFR-1 por su `not_contains: READY-FOR-DEV`. El diseño lo admite en la nota de V-6 (`design.md:245`) y T020 lo lista; si el revisor no lo acepta, quitar esa entrada en T013.

---

## Vía de Implementación Disponible

| Artefacto | Presente | Skill habilitado |
|---|---|---|
| testcases.md | ❌ | `/story-implement STORY-221` no disponible |
| tasks.md | ✓ | `/story-implement-tasks STORY-221` |

---

## Cumplimiento DoD — Fase PLAN

| Criterio DoD | Estado | Severidad | Evidencia |
|---|---|---|---|
| story.md tiene criterios de aceptación en formato Gherkin (Dado/Cuando/Entonces) que cubren los escenarios principales | ✓ | — | AC-1 a AC-7 en Gherkin |
| design.md existe y cubre todos los ACs de story.md con al menos un elemento de diseño por criterio | ✓ | — | 7/7 ACs; AC-4 por C-10, C-11, I-4, D-01 y V-5 |
| Todos los elementos de diseño en design.md tienen trazabilidad explícita al AC que satisfacen (`// satisface: AC-N`) | ✓ | — | Columna «Satisface» en C-1 a C-16; `// satisface:` en I-1 a I-6 y D-01 a D-07 |
| No hay decisiones de arquitectura aplazadas — toda ambigüedad técnica está resuelta en design.md o registrada como CR | ✓ | — | «Open Questions»: ninguna; CR-001 cerrado |
| DEBE existir tasks.md o testcases.md o ambos | ✓ | — | tasks.md presente |
| Si tasks.md existe DEBE contener únicamente tareas atómicas para todos los escenarios principales de story.md | ✓ | — | 24 tareas atómicas por archivo o caso; AC-1 a AC-7 trazados en T001 a T024 |
| Si testcases.md existe DEBE contener pruebas definidas para todos los escenarios principales de story.md | ✓ | — | No aplica: testcases.md ausente (`--only-tasks`) |
