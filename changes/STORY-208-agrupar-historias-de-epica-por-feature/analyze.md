---
type: analyze
id: STORY-208
slug: STORY-208-analyze-report
title: "Analyze: Agrupar las historias de la épica por feature"
story: STORY-208
design: STORY-208
testcases: STORY-208
tasks: STORY-208
verdict: APPROVED
created: 2026-12-05
updated: 2026-12-05
related:
  - STORY-208-agrupar-historias-de-epica-por-feature
---

<!-- Referencias -->
[[STORY-208-agrupar-historias-de-epica-por-feature]]

# Reporte de Coherencia: Agrupar las historias de la épica por feature

## Veredicto

**Veredicto:** `APPROVED` — sin ERROR; WARNING de tipo D

## Resumen Ejecutivo

| Métrica | Estado | Detalle |
|---|---|---|
| Cobertura de ACs en design.md | ✓ | 3/3 criterios cubiertos |
| Cobertura de ACs en testcases.md | ✓ | 3/3 ACs con caso de prueba |
| Alineación tareas → diseño | ✓ | 23/23 tareas con diseño |
| Cobertura diseño → tareas | ✓ | 13/13 elementos con tarea |
| Comando de verificación por tarea | ℹ️ | No aplica — kind: feat |
| Alineación con la épica EPIC-032-agrupar-historias-por-feature | ⚠️ | Listada y alineada; 2 WARNING D (acciones de nivel épica: CR-002/CR-003 y cobertura de CS-6) |
| Cumplimiento DoD — Fase PLAN | ✓ | 7/7 criterios ✓ |

---

## Cobertura de Criterios de Aceptación

| AC | Descripción | Cubierto en design.md | Elemento de diseño |
|---|---|---|---|
| AC-1 | La plantilla de épica agrupa las historias por feature (título, dos `###` de ejemplo, guía con los cuatro términos y F1/F2/F3, §9 del dominio) | ✓ | D-1 (bloque exacto), D-2 (copias por bytes), D-3 (§9), D-8 (pruebas y fixtures); Componentes: plantilla central y seed, `domain-epic-lifecycle.md` |
| AC-2 | Los gates de épica leen igual la sección agrupada y la plana (sin defectos de formato ni INT-01…04/06) | ✓ | D-4 (4c.1/4c.2), D-6 (`epic-analyze` Paso 3), D-7 (TC-017/018, TC-043/044), D-9 (EPIC-032), D-10 (FR-027); Interfaz «Lectura del índice» |
| AC-3 | Un encabezado de feature vacío o mal identificado se reporta en su línea con la corrección esperada | ✓ | D-4 (regla de forma y feature no vacía), D-5 (tipos `formato-feature` y `feature-sin-historias`), D-7 (TC-019/020); Interfaces de filas de defecto y consola |

Reglas: Regla-1 (D-1), Regla-2 (D-4), Regla-3 (D-4), Regla-4 (D-1, D-4), Regla-5 (D-4, D-9) — todas trazadas.

---

## Alineación Tareas ↔ Diseño

| Tarea | Descripción | Elemento de diseño asociado | Estado |
|---|---|---|---|
| T001 | Evals TC-017/TC-018 de `epic-format-validation` | D-7 · Evals del gate | ✓ |
| T002 | Evals TC-019/TC-020 y versión 3.1.0 | D-7 · Evals del gate | ✓ |
| T003 | Evals TC-043/TC-044 de `epic-analyze`, versión 1.9.0 | D-7 · Evals de integridad | ✓ |
| T004 | Ajustar `V2_HEADINGS`, UT-003b y UT-006 | D-8 · Pruebas del template | ✓ |
| T005 | UT-003d y prueba de §9 | D-8 · Pruebas del template | ✓ |
| T006 | RED: ejecutar `test/epic-template.test.js` | D-8 · Contratos de verificación 1–4 | ✓ (ver Observación 1) |
| T007 | Bloque exacto de la sección en el template central | D-1 · Plantilla central | ✓ |
| T008 | Copia byte a byte al seed | D-2 · Plantilla seed | ✓ |
| T009 | §9 de `domain-epic-lifecycle` | D-3 · Contrato de `epic.md` | ✓ |
| T010 | Título en los cinco `expected.md` de migración | D-8 · Fixtures de migración v1 | ✓ |
| T011 | Título de `EPIC-032` | D-9 · Épica activa (CR-001) | ✓ |
| T012 | GREEN de AC-1 | D-8 · Contratos de verificación 1–4 | ✓ |
| T013 | Paso 4c.1/4c.2 del gate | D-4 · Gate de formato | ✓ |
| T014 | Paso 5: tipos, orden y consola | D-4, D-5 · Gate de formato | ✓ |
| T015 | `description`, «Qué hace» y «Contrato fijo» | D-5 · Gate de formato | ✓ |
| T016 | Comentario de `## Defectos` del template de reporte | D-5 · Template del reporte | ✓ |
| T017 | README del gate | D-5 · README del gate | ✓ |
| T018 | Frase del Paso 3 de `epic-analyze` | D-6 · Gate de integridad | ✓ |
| T019 | FR-027 | D-10 · Requisito del gate | ✓ |
| T020 | Verificación de BOM/U+2014 por bytes | P7/riesgos de encoding (todos los componentes) | ✓ |
| T021 | `npm test` y `npm run verify:repository` | Contrato de verificación 9 | ✓ |
| T022 | `git status` y `graphify update .` | Componentes afectados (no runtime) | ✓ |
| T023 | Validación manual y evals a criterio humano | Contratos de verificación 5–8 | ✓ |

---

## Cobertura Diseño → Tareas

| Componente / Interfaz | Sección en design.md | Tarea que lo implementa | Estado |
|---|---|---|---|
| Plantilla de épica (central) | Componentes afectados · D-1 | T007 | ✓ |
| Plantilla de épica (seed) | Componentes afectados · D-2 | T008 | ✓ |
| Contrato de `epic.md` (§9) | Componentes afectados · D-3 | T009 | ✓ |
| Gate de formato (`SKILL.md`) | Componentes afectados · D-4, D-5 | T013, T014, T015 | ✓ |
| Template del reporte de formato | Componentes afectados · D-5 | T016 | ✓ |
| README del gate | Componentes afectados · D-5 | T017 | ✓ |
| Evals del gate | Componentes afectados · D-7 | T001, T002 | ✓ |
| Gate de integridad (`SKILL.md`) | Componentes afectados · D-6 | T018 | ✓ |
| Evals de integridad | Componentes afectados · D-7 | T003 | ✓ |
| Requisito FR-027 | Componentes afectados · D-10 | T019 | ✓ |
| Pruebas del template | Componentes afectados · D-8 | T004, T005 | ✓ |
| Fixtures de migración v1 | Componentes afectados · D-8 | T010 | ✓ |
| Épica activa EPIC-032 | Componentes afectados · D-9 | T011 | ✓ |
| Interfaces (encabezado de feature, filas de defecto, consola, lectura del índice) | Interfaces | T009, T013, T014, T016, T018 | ✓ |

---

## Comando de Verificación por Tarea

ℹ️ No aplica — kind: feat

---

## Alineación con la Épica

**Épica padre:** EPIC-032-agrupar-historias-por-feature

| Criterio | Estado | Detalle |
|---|---|---|
| Historia listada en la épica | ✓ | `changes/EPIC-032-agrupar-historias-por-feature/epic.md:29` — `- [ ] **STORY-208** — Agrupar las historias de la épica por feature: …` |
| Objetivo de la historia alineado con la épica | ✓ | El «Para» (saber qué features entrega la épica sin abrir cada `story.md`) es el Objetivo de la épica; la historia cubre CS-1, CS-2 y la parte FR-027 de CS-7 |
| Restricciones de la épica respetadas | ⚠️ | La lista plana sigue siendo válida (Alcance) ✓; no se migran épicas al formato agrupado ✓ (D-9 solo renombra el título de EPIC-032, que sigue plana). Quedan acciones de nivel épica no registradas en `epic.md` (INC-001) y cobertura parcial de CS-6 (INC-002) |

---

## Inconsistencias Detectadas

### INC-001 [WARNING]

- **Tipo:** D: desalineación con la épica
- **Descripción:** el diseño registra dos acciones que exceden la historia y deben quedar en la épica: CR-002 (el título «Features/Historias» revierte en parte la decisión 3 de ADR-0005, ACCEPTED; el PO debe confirmar la compatibilidad o pedir un ADR que reemplace a ADR-0005) y CR-003 (nota en el CHANGELOG de EPIC-032 para que los proyectos instalados renombren `## Historias` al adoptar el template nuevo). Además, D-9 edita `EPIC-032/epic.md:27` (título de la sección), lo que la sección «Notas» de la épica no anticipa.
- **Archivo afectado:** `design.md` — sección «Registro de Cambios (CR)» (CR-002, CR-003) y «D-9»; `changes/EPIC-032-agrupar-historias-por-feature/epic.md` — sección «Notas»
- **Acción requerida:** el PO resuelve CR-002 antes de T007 y registra en «Notas» de EPIC-032 la decisión sobre ADR-0005, el renombre del título de la propia épica y la nota de CHANGELOG de CR-003 para `/epic-ship`.

### INC-002 [WARNING]

- **Tipo:** D: desalineación con la épica
- **Descripción:** CS-6 (`epic.md:42`) exige que `/epic-analyze`, `/epic-track-progress`, `/epic-validate`, `/story-implement` y `/story-implement-tasks` lean igual la sección agrupada y la plana. STORY-208 solo lo verifica para `/epic-analyze` (TC-043/044) y cubre el resto por supuesto (story.md, «Notas adicionales»); ninguna otra historia de EPIC-032 (STORY-209…212) declara esa verificación. `testcases.md` lo registra como «Gap aceptado».
- **Archivo afectado:** `testcases.md` — sección «Notas de cobertura» (Gap aceptado); `changes/EPIC-032-agrupar-historias-por-feature/epic.md` — CS-6
- **Acción requerida:** decidir a nivel épica quién aporta la evidencia de CS-6 para los otros cuatro skills (por ejemplo, un eval por skill en la historia que ya los toque, o una verificación manual en `/epic-validate`); `/epic-analyze EPIC-032` debería reflejarlo como SAL-01 si no hay evidencia.

---

## Recomendaciones

1. **INC-001:** resolver CR-002 con el PO antes de ejecutar T007 y anotar en `EPIC-032/epic.md` › «Notas» la decisión, el renombre de su sección de historias (D-9) y la nota de CHANGELOG de CR-003.
2. **INC-002:** asignar la evidencia de CS-6 para `/epic-track-progress`, `/epic-validate`, `/story-implement` y `/story-implement-tasks`; ejecutar `/epic-analyze EPIC-032` para confirmar la cobertura del contrato de salida.
3. **Observación 1 (no tipificada):** `tasks.md:31` (T006) dice que UT-005…UT-012 fallan en RED, pero en ese punto el template central y los `expected.md` aún usan `## Historias`, por lo que esas pruebas siguen pasando; en RED fallan UT-003, UT-003b, UT-003d, UT-006 (corte por `## Features/Historias`), UT-020 y la prueba de §9. Ajustar el texto de T006 con `/story-fix-plan STORY-208` o tenerlo en cuenta al implementar.
4. **Observación 2 (no tipificada):** `tasks.md:21` sitúa la confirmación de CR-002 «antes de T009», pero el cambio de título que la motiva lo hace T007; la precondición debería decir «antes de T007».

---

## Cobertura de ACs en Testcases

| AC | Descripción | Cubierto en testcases.md | Escenario |
|---|---|---|---|
| AC-1 | Plantilla agrupada por feature y §9 del dominio | ✓ | E2E-001; UT-001…UT-007 |
| AC-2 | Gates leen igual la sección agrupada y la plana | ✓ | E2E-002, E2E-003; EV-001, EV-002, EV-005, EV-006; IT-001 |
| AC-3 | Feature vacía o mal identificada se reporta | ✓ | E2E-004, E2E-005; EV-003, EV-004 |

---

## Vía de Implementación Disponible

| Artefacto | Presente | Skill habilitado |
|---|---|---|
| testcases.md | ✓ | `/story-implement STORY-208` |
| tasks.md | ✓ | `/story-implement-tasks STORY-208` |

---

## Cumplimiento DoD — Fase PLAN

| Criterio DoD | Estado | Severidad | Evidencia |
|---|---|---|---|
| story.md tiene criterios de aceptación en formato Gherkin (Dado/Cuando/Entonces) que cubren los escenarios principales | ✓ | — | AC-1, AC-2 (Scenario Outline) y AC-3 (Scenario Outline) en bloques `gherkin` |
| design.md existe y cubre todos los ACs de story.md con al menos un elemento de diseño por criterio | ✓ | — | 3/3 ACs cubiertos (tabla de cobertura) |
| Todos los elementos de diseño en design.md tienen trazabilidad explícita al AC que satisfacen (`// satisface: AC-N`) | ✓ | — | D-1…D-10 con `// satisface:`; tablas de Componentes e Interfaces con columna «AC que satisface» |
| No hay decisiones de arquitectura aplazadas — toda ambigüedad técnica está resuelta en design.md o registrada como CR | ✓ | — | Decisiones D-1…D-10; ambigüedades registradas como CR-001…CR-003; «Open Questions»: ninguna bloqueante |
| DEBE existir tasks.md o testcases.md o ambos | ✓ | — | Ambos presentes |
| Si tasks.md existe DEBE contener únicamente tareas atómicas para todos los escenarios principales de story.md | ✓ | — | 23 tareas de un archivo o una verificación cada una, trazadas a AC-1…AC-3 |
| Si testcases.md existe DEBE contener pruebas definidas para todos los escenarios principales de story.md | ✓ | — | 5 E2E 1-a-1 con los ejemplos de AC-1…AC-3, más UT/IT/EV |
