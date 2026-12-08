---
type: analyze
id: STORY-214
slug: STORY-214-analyze-report
title: "Analyze: Aviso de historia que aborda lo que la épica deja fuera de alcance"
story: STORY-214
design: STORY-214
tasks: STORY-214
verdict: APPROVED
created: 2026-12-06
updated: 2026-12-06
related:
  - STORY-214-avisar-historia-fuera-de-alcance-epica
---

<!-- Referencias -->
[[STORY-214-avisar-historia-fuera-de-alcance-epica]]

# Reporte de Coherencia: Aviso de historia que aborda lo que la épica deja fuera de alcance

## Veredicto

**Veredicto:** `APPROVED` — sin ERROR; WARNING de tipo D

## Resumen Ejecutivo

| Métrica | Estado | Detalle |
|---|---|---|
| Cobertura de ACs en design.md | ✓ | 2/2 criterios cubiertos (y Regla-1…Regla-4) |
| Alineación tareas → diseño | ✓ | 16/16 tareas con diseño |
| Cobertura diseño → tareas | ✓ | 11/11 elementos con tarea |
| Comando de verificación por tarea | ℹ️ | No aplica — kind: feat |
| Alineación con la épica EPIC-032-agrupar-historias-por-feature | ⚠️ | Objetivo alineado; la historia no está en el índice de la épica |
| Cumplimiento DoD — Fase PLAN | ✓ | 7/7 criterios ✓ |

---

## Cobertura de Criterios de Aceptación

| AC | Descripción | Cubierto en design.md | Elemento de diseño |
|---|---|---|---|
| AC-1 | La historia aborda una exclusión de la épica → ❌ en «Restricciones respetadas» citando el elemento + inconsistencia D WARNING | ✓ | D-2 (design.md:69, lectura por clave), D-3 (:85, comparación y detalle), D-4 (:99, hallazgo D), D-6 TC-012 (:120); flujo F-1 |
| AC-2 | Sin aviso: épica sin la sección, historia que no aborda ninguna exclusión, mención solo en la exclusión propia | ✓ | D-1 (:57, ámbito comparado), D-2 (:69, omisión silenciosa), D-3 (:85, ejemplo negativo y «solo con evidencia clara»), D-6 TC-013…TC-015; flujos F-2…F-4 |

Reglas: Regla-1 → D-2 + TC-016; Regla-2 → D-3, D-4; Regla-3 → D-1, D-3, TC-015; Regla-4 → D-2, D-5, TC-013, F-5.

---

## Alineación Tareas ↔ Diseño

| Tarea | Descripción | Elemento de diseño asociado | Estado |
|---|---|---|---|
| T001 | Eval TC-012 (AC-1) | D-6 | ✓ |
| T002 | Evals TC-013…TC-015 (AC-2) | D-6 | ✓ |
| T003 | Eval TC-016 (Regla-1, título personalizado) | D-6 | ✓ |
| T004 | `version` 1.4.0, JSON sin BOM, inventario | D-6, Contrato #4 | ✓ |
| T005 | `CLI_ROOT` en Paso 0 y template de épica en Entrada | D-2 | ✓ |
| T006 | Reglas `Regla-N` y ámbito comparado en Paso 2 | D-1 | ✓ |
| T007 | Bloque «Exclusiones de la épica» en Paso 5b | D-2, interfaz `$EPIC_EXCLUSIONS` | ✓ |
| T008 | Pregunta, criterio «abordar» y detalle en Paso 5c | D-3, interfaz fila del reporte | ✓ |
| T009 | Hallazgo D por elemento en Correlación 4 | D-4, interfaz hallazgo D | ✓ |
| T010 | Viñeta en «Qué hace este skill» | D-5 | ✓ |
| T011 | Fila en «Manejo de errores» | D-5 | ✓ |
| T012 | Verificación por bytes y `grep` de título literal | Riesgos (U+FEFF), Contrato #1 | ✓ |
| T013 | Revisión contra AC-1/AC-2 y flujos F-1…F-5 | Flujos clave, Contratos #2 y #3 | ✓ |
| T014 | `npm test` y `npm run verify:repository` | Contrato #5 | ✓ |
| T015 | `graphify update .` | AGENTS.md (mantenimiento del grafo, como STORY-213 T014) | ✓ |
| T016 | Proponer `npm run test:eval -- story-analyze` | Contrato #6 | ✓ |

---

## Cobertura Diseño → Tareas

| Componente / Interfaz | Sección en design.md | Tarea que lo implementa | Estado |
|---|---|---|---|
| D-1 Ámbito comparado | Decisions, :57 | T006 | ✓ |
| D-2 Lectura por clave | Decisions, :69 | T005, T007 | ✓ |
| D-3 Comparación en Paso 5c | Decisions, :85 | T008 | ✓ |
| D-4 Hallazgo en Correlación 4 | Decisions, :99 | T009 | ✓ |
| D-5 Superficie descriptiva | Decisions, :114 | T010, T011 | ✓ |
| D-6 Evals | Decisions, :120 | T001–T004 | ✓ |
| Marcador del template de épica (sin cambios) | Interfaces, :143 | T007 (lo consume) | ✓ |
| `$EPIC_EXCLUSIONS` | Interfaces | T007, T008 | ✓ |
| Ámbito comparado | Interfaces | T006, T008 | ✓ |
| Fila del reporte | Interfaces | T008 | ✓ |
| Hallazgo D | Interfaces | T009 | ✓ |

---

## Comando de Verificación por Tarea

ℹ️ No aplica — kind: feat

---

## Alineación con la Épica

**Épica padre:** EPIC-032-agrupar-historias-por-feature (`changes/EPIC-032-agrupar-historias-por-feature/epic.md`)

| Criterio | Estado | Detalle |
|---|---|---|
| Historia listada en la épica | ❌ | La sección «Features/Historias» (epic.md:28) lista STORY-208…STORY-213; STORY-214 no aparece, aunque su `story.md` declara `parent: EPIC-032-agrupar-historias-por-feature` |
| Objetivo de la historia alineado con la épica | ✓ | El objetivo de la épica incluye «la sección opcional "Fuera de alcance" para dejar explícito qué no aborda la épica»; la historia hace que esa sección se verifique. El «Alcance» (epic.md:20) aún no menciona `/story-analyze` |
| Restricciones de la épica respetadas | ✓ | Notas: «`/epic-from-project-plan` y el roadmap siguen escribiendo la lista plana; no se migran las épicas existentes»: la historia no toca ninguno. CS-7 (evals antes del `SKILL.md`) se respeta: grupo 1 de tasks.md (T001–T004) precede al grupo 2 |

---

## Inconsistencias Detectadas

### INC-001 [WARNING]

- **Tipo:** D: desalineación con la épica
- **Descripción:** STORY-214 declara como padre EPIC-032, pero la épica no la lista en su índice de historias ni su «Alcance» menciona `/story-analyze`. Para la épica es una historia huérfana (lo que `/epic-analyze` reportaría como INT-02).
- **Archivo afectado:** `changes/EPIC-032-agrupar-historias-por-feature/epic.md` — secciones "Features/Historias" (línea 28) y "Alcance" (línea 20)
- **Acción requerida:** Añadir `- [ ] **STORY-214** — Aviso de historia que aborda lo que la épica deja fuera de alcance: …` al índice y ampliar la viñeta «Fuera de alcance de la épica» del Alcance con «`/story-analyze` avisa si una historia aborda lo excluido».

---

## Recomendaciones

1. Ejecutar `/epic-analyze EPIC-032` y después `/epic-refine EPIC-032` (INT-02) para incorporar STORY-214 (y STORY-215, en la misma situación) al índice de la épica; ajustar a mano la viñeta del Alcance. No bloquea la implementación.

---

## Vía de Implementación Disponible

| Artefacto | Presente | Skill habilitado |
|---|---|---|
| testcases.md | ❌ | `/story-implement STORY-214` (no disponible) |
| tasks.md | ✓ | `/story-implement-tasks STORY-214` |

---

## Cumplimiento DoD — Fase PLAN

| Criterio DoD | Estado | Severidad | Evidencia |
|---|---|---|---|
| story.md tiene ACs Gherkin que cubren los escenarios principales | ✓ | — | AC-1 (escenario) y AC-2 (esquema con 3 ejemplos), story.md:31-51 |
| design.md existe y cubre todos los ACs | ✓ | — | Ver «Cobertura de Criterios de Aceptación» |
| Trazabilidad `// satisface: AC-N` en todos los elementos | ✓ | — | D-1…D-6, Goals e Interfaces con su AC/Regla |
| Sin decisiones de arquitectura aplazadas | ✓ | — | «Open Questions: Ninguna»; «Registro de Cambios (CR): Sin CRs detectados» |
| Existe tasks.md o testcases.md | ✓ | — | tasks.md (16 tareas) |
| tasks.md con tareas atómicas para todos los escenarios principales | ✓ | — | AC-1 → T001, T007–T009; AC-2 → T002, T006–T008, T011 |
| testcases.md con pruebas para los escenarios principales (si existe) | ✓ | — | No aplica: testcases.md no existe (`--only-tasks`); los escenarios se cubren con evals TC-012…TC-016 |
