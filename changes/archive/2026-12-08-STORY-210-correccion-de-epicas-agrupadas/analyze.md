---
type: analyze
id: STORY-210
slug: STORY-210-analyze-report
title: "Analyze: Corrección de épicas agrupadas"
story: STORY-210
design: STORY-210
tasks: STORY-210
verdict: APPROVED
created: 2026-12-05
updated: 2026-12-05
related:
  - STORY-210-correccion-de-epicas-agrupadas
---

<!-- Referencias -->
[[STORY-210-correccion-de-epicas-agrupadas]]

# Reporte de Coherencia: Corrección de épicas agrupadas

## Veredicto

**Veredicto:** `APPROVED` — sin inconsistencias

## Resumen Ejecutivo

| Métrica | Estado | Detalle |
|---|---|---|
| Cobertura de ACs en design.md | ✓ | 3/3 criterios cubiertos |
| Cobertura de ACs en testcases.md | ⚠️ | testcases.md no presente (modo `--only-tasks`); cobertura de pruebas no evaluada |
| Alineación tareas → diseño | ✓ | 23/23 tareas con diseño |
| Cobertura diseño → tareas | ✓ | 17/17 elementos con tarea (11 componentes, 6 interfaces) |
| Comando de verificación por tarea | ℹ️ | No aplica — kind: feat |
| Alineación con la épica EPIC-032-agrupar-historias-por-feature | ✓ | Listada en «Historias» como F2; cubre CS-4 |
| Cumplimiento DoD — Fase PLAN | ✓ | 7/7 criterios ✓ (el de testcases.md se cumple por no aplicar) |

---

## Cobertura de Criterios de Aceptación

| AC | Descripción | Cubierto en design.md | Elemento de diseño |
|---|---|---|---|
| AC-1 | `/epic-improve` elimina una feature vacía con confirmación; el resto de la sección queda byte a byte igual; gate `APPROVED`; sin confirmación no cambia | ✓ | D-1 (rama `feature-sin-historias`), D-4 (diálogo y confirmación), D-5 (relectura), D-6 (catálogo §9), D-8 (fixture `feature-vacia`, TC-009, TC-010, pruebas del motor); Flujo F-1 |
| AC-2 | `/epic-improve` pide dominio y capacidad de `### Cancelar pedido:`; con respuestas escribe el encabezado completo; sin respuesta queda pendiente | ✓ | D-2 (rama `formato-feature`, campos `pide`/`feature`), D-3 (`--feature-heading`), D-4 (preguntas y re-`plan`), D-5, D-6 (§10, §7), D-8 (fixture `feature-sin-dominio`, TC-011, TC-012); Interfaces «CLI del motor», «`poDecisions[]`», «`UNKNOWN_ANSWER`»; Flujo F-2 |
| AC-3 | `/epic-refine` inserta STORY-903 bajo la feature elegida o, sin elección, antes del primer encabezado | ✓ | D-7 (posición de INT-02 en sección agrupada, pregunta en el plan, `--auto`), D-8 (fixture `huerfana-epica-agrupada`, TC-030, TC-031); Interfaz «Pregunta de feature de `epic-refine`»; Flujo F-3 |

Reglas: Regla-1 → D-1; Regla-2 → D-2, D-3, D-4; Regla-3 → D-7 (`design.md` § Autoevaluación).

---

## Alineación Tareas ↔ Diseño

| Tarea | Descripción | Elemento de diseño asociado | Estado |
|---|---|---|---|
| T001 | Fixture `feature-vacia` | D-8; componente «Fixtures de `epic-improve`» | ✓ |
| T002 | Fixture `feature-sin-dominio` | D-8; componente «Fixtures de `epic-improve`» | ✓ |
| T003 | Fixture `huerfana-epica-agrupada` | D-8; componente «Fixture de `epic-refine`» | ✓ |
| T004 | Pruebas de `feature-sin-historias` | D-1, D-5, D-8; componente «Pruebas del motor» | ✓ |
| T005 | Pruebas de `formato-feature` | D-2, D-8; componente «Pruebas del motor» | ✓ |
| T006 | Pruebas de CLI y `UNKNOWN_ANSWER` | D-3, D-8; Interfaces «CLI del motor», «`UNKNOWN_ANSWER`» | ✓ |
| T007 | Evals TC-009…TC-012 de `epic-improve` | D-8; componente «Evals de `epic-improve`» | ✓ |
| T008 | Evals TC-030, TC-031 de `epic-refine` | D-8; componente «Evals de `epic-refine`» | ✓ |
| T009 | RED: casos nuevos fallan | D-8 (principio 11) | ✓ |
| T010 | Helpers de localización y partición | D-1, D-2, F-5; componente «Motor de `epic-improve`» | ✓ |
| T011 | Rama `feature-sin-historias` | D-1; Interfaz «`corrections[]`» | ✓ |
| T012 | Rama `formato-feature` y `featureHeadings` | D-2; Interfaz «`poDecisions[]`»; Esquema de datos | ✓ |
| T013 | `parseArgs`, `UNKNOWN_ANSWER`, `verifyEpic`, cabecera, exports | D-3, D-5; Interfaces «CLI del motor», «`UNKNOWN_ANSWER`» | ✓ |
| T014 | GREEN del motor | Contratos de verificación #1, #3, #4 | ✓ |
| T015 | Catálogo `correction-rules.md` | D-6; componente «Catálogo de `epic-improve`» | ✓ |
| T016 | `SKILL.md` de `epic-improve` | D-4, D-6; componente «Orquestador de `epic-improve`» | ✓ |
| T017 | README de `epic-improve` | D-6; componente «README de `epic-improve`» | ✓ |
| T018 | «Posición» de INT-02 | D-7; componente «Catálogo INT de `epic-refine`» | ✓ |
| T019 | `SKILL.md` de `epic-refine` | D-7; componente «Orquestador de `epic-refine`»; Interfaz «Pregunta de feature» | ✓ |
| T020 | Encoding por bytes | Restricción de encoding | ✓ |
| T021 | `npm test` y `npm run verify:repository` | Contrato de verificación #7 | ✓ |
| T022 | `git status` y `graphify update .` | Componentes afectados («No cambian») | ✓ |
| T023 | Evals manuales | Contratos de verificación #2, #3, #5, #6 | ✓ |

---

## Cobertura Diseño → Tareas

| Componente / Interfaz | Ubicación en design.md | Tarea que lo implementa | Estado |
|---|---|---|---|
| Motor de `epic-improve` | Componentes afectados, fila 1 | T010–T013 | ✓ |
| Catálogo de `epic-improve` | fila 2 | T015 | ✓ |
| Orquestador de `epic-improve` | fila 3 | T016 | ✓ |
| README de `epic-improve` | fila 4 | T017 | ✓ |
| Fixtures de `epic-improve` | fila 5 | T001, T002 | ✓ |
| Evals de `epic-improve` | fila 6 | T007 | ✓ |
| Pruebas del motor | fila 7 | T004–T006 | ✓ |
| Catálogo INT de `epic-refine` | fila 8 | T018 | ✓ |
| Orquestador de `epic-refine` | fila 9 | T019 | ✓ |
| Fixture de `epic-refine` | fila 10 | T003 | ✓ |
| Evals de `epic-refine` | fila 11 | T008 | ✓ |
| CLI del motor (`--feature-heading`) | Interfaces, fila 1 | T006, T013 | ✓ |
| `poDecisions[]` con `pide`/`feature` | Interfaces, fila 2 | T005, T012 | ✓ |
| `corrections[]` `eliminar`/`modificar` | Interfaces, fila 3 | T004, T005, T011, T012 | ✓ |
| Código `UNKNOWN_ANSWER` | Interfaces, fila 4 | T006, T013 | ✓ |
| Pregunta de feature de `epic-refine` | Interfaces, fila 5 | T019 | ✓ |
| Contrato consumido (tabla `## Defectos` de STORY-208) | Interfaces, fila 6 | Precondición de `tasks.md`; T001, T002 | ✓ |

---

## Comando de Verificación por Tarea

ℹ️ No aplica — kind: feat

---

## Alineación con la Épica

**Épica padre:** EPIC-032-agrupar-historias-por-feature

| Criterio | Estado | Detalle |
|---|---|---|
| Historia listada en la épica | ✓ | `- [ ] **STORY-210** — Corrección de épicas agrupadas` en «Historias» |
| Objetivo alineado | ✓ | El «Para» (llevar la épica agrupada a APPROVED sin corregir a mano) concreta el Objetivo («que el pipeline de épicas … corrija ese agrupamiento») y CS-4: `/epic-improve` propone la corrección y la aplica con confirmación; `/epic-refine` inserta la huérfana fuera de los encabezados o bajo el que confirme el PO, nunca tras la última línea |
| Restricciones respetadas | ✓ | Evals y pruebas antes del código (CS-7, grupo 2 de `tasks.md`); no se migran épicas existentes; épica plana sin cambios (TC-001 como regresión) |

---

## Inconsistencias Detectadas

Sin inconsistencias detectadas.

Observaciones (no son hallazgos):

- CR-001 de `design.md`: la historia omite en «Archivos de cambio» el motor `epic-improve.js`, `test/epic-improve.test.js`, el README y los fixtures; el plan los incluye (T001–T006, T010–T014, T017).
- CR-002 de `design.md`: AC-2 exige pasar respuestas del PO al motor, que no tenía entrada para ellas; se añade `--feature-heading` (D-3), documentado en T013 y T016.
- `design.md` D-2 añade una corrección determinista no pedida por un AC (encabezado de tres partes al que solo le falta `:`), justificada en «Decisiones de complejidad justificada»; no contradice Regla-2 porque no deduce dominio ni capacidad.
- Dependencia de STORY-208 (PLAN/DONE, sin implementar): declarada en la historia, en «Risks» y como precondición de `tasks.md`.

---

## Recomendaciones

1. Implementar STORY-210 después de entregar STORY-208, como indica la precondición de `tasks.md`.
2. En T001 y T002, calcular `<n>` de la fila del reporte a partir de la línea física real del fixture (lo exige la comprobación de ubicaciones de STORY-208 D-5).
3. Si se desea habilitar `/story-implement`, generar `testcases.md` con `/story-testcases STORY-210`.

---

## Cobertura de ACs en Testcases

⚠️ testcases.md no presente — cobertura de pruebas no evaluada. Los escenarios se verifican con las pruebas del motor (T004–T006) y los evals TC-009…TC-012 y TC-030, TC-031 (T007, T008, T023).

---

## Vía de Implementación Disponible

| Artefacto | Presente | Skill habilitado |
|---|---|---|
| testcases.md | ❌ | `/story-implement STORY-210` (no disponible) |
| tasks.md | ✓ | `/story-implement-tasks STORY-210` |

---

## Cumplimiento DoD — Fase PLAN

| Criterio DoD | Estado | Severidad | Evidencia |
|---|---|---|---|
| story.md tiene criterios de aceptación en formato Gherkin que cubren los escenarios principales | ✓ | — | AC-1…AC-3 en bloques `gherkin`, cada uno con su rama «Pero» |
| design.md existe y cubre todos los ACs con al menos un elemento de diseño por criterio | ✓ | — | Ver «Cobertura de Criterios de Aceptación» (3/3) |
| Todos los elementos de diseño tienen trazabilidad explícita (`// satisface: AC-N`) | ✓ | — | D-1…D-8 llevan `// satisface: AC-n`; Componentes e Interfaces tienen columna «AC que satisface» |
| No hay decisiones de arquitectura aplazadas | ✓ | — | «Open Questions: Ninguna»; CR-001 y CR-002 registrados y resueltos en el plan |
| DEBE existir tasks.md o testcases.md o ambos | ✓ | — | tasks.md presente |
| Si tasks.md existe, contiene únicamente tareas atómicas para todos los escenarios principales | ✓ | — | 23 tareas de un archivo o una función cada una; AC-1 → T001, T004, T007, T011; AC-2 → T002, T005, T006, T012, T013, T016; AC-3 → T003, T008, T018, T019 |
| Si testcases.md existe, contiene pruebas para todos los escenarios principales | ✓ | — | No aplica: testcases.md ausente (condición no activada) |
