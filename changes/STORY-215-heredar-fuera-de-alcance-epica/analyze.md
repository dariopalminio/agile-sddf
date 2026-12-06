---
type: analyze
id: STORY-215
slug: STORY-215-analyze-report
title: "Analyze: Historias generadas con las exclusiones de la épica que las nombran"
story: STORY-215
design: STORY-215
tasks: STORY-215
verdict: APPROVED
created: 2026-12-06
updated: 2026-12-06
related:
  - STORY-215-heredar-fuera-de-alcance-epica
---

<!-- Referencias -->
[[STORY-215-heredar-fuera-de-alcance-epica]]

# Reporte de Coherencia: Historias generadas con las exclusiones de la épica que las nombran

## Veredicto

**Veredicto:** `APPROVED` — sin ERROR; WARNING de tipo D

## Resumen Ejecutivo

| Métrica | Estado | Detalle |
|---|---|---|
| Cobertura de ACs en design.md | ✓ | 2/2 criterios cubiertos |
| Cobertura de ACs en testcases.md | ⚠️ | testcases.md no presente — cobertura de pruebas no evaluada (ejecución `--only-tasks`; los casos de prueba son los evals de D-6) |
| Alineación tareas → diseño | ✓ | 12/12 tareas con diseño |
| Cobertura diseño → tareas | ✓ | 11/11 elementos con tarea |
| Comando de verificación por tarea | ℹ️ | No aplica — kind: feat |
| Alineación con la épica EPIC-032-agrupar-historias-por-feature | ⚠️ | Objetivo alineado; la historia no figura en la sección «Features/Historias» ni en el Alcance de la épica |
| Cumplimiento DoD — Fase PLAN | ✓ | 7/7 criterios ✓ |

---

## Cobertura de Criterios de Aceptación

| AC | Descripción | Cubierto en design.md | Elemento de diseño |
|---|---|---|---|
| AC-1 | La exclusión que nombra «Exportar pedidos» pasa a su historia y no a «Cancelar pedido», con `/epic-generate-stories` y `/epic-generate-all-stories` | ✓ | D-1 (l. 55), D-2 (l. 69), D-3 (l. 75), D-4 (l. 94), D-5 (l. 104), D-6 TC-016, TC-018 y TC-010 (l. 117); Flujos F-1 y F-3 |
| AC-2 | Sin la sección, o sin viñetas que nombren la historia, el `story.md` no recibe exclusiones de la épica | ✓ | D-1 (sin clave → sin herencia), D-2 (lista vacía), D-3 punto 4, D-5 (sin anotación), D-6 TC-017 y TC-018; Flujo F-2 |

Reglas: Regla-1 → D-1, TC-018; Regla-2 → D-3.1, TC-016; Regla-3 → D-2, D-3.3, TC-016; Regla-4 → D-3.4, TC-017; Regla-5 → D-4, TC-010.

---

## Alineación Tareas ↔ Diseño

| Tarea | Descripción | Elemento de diseño asociado | Estado |
|---|---|---|---|
| T001 | Evals TC-016, TC-017, TC-018 de `epic-generate-stories` (v1.5.0) | D-6 | ✓ |
| T002 | Eval TC-010 de `epic-generate-all-stories` (v1.4.0) | D-6 | ✓ |
| T003 | JSON válido, sin BOM/CR, `verify-eval-inventory` | D-6; Contratos de verificación #1 | ✓ |
| T004 | Paso 1b: clave `fuera-de-alcance` y aviso de duplicada | D-1 | ✓ |
| T005 | Paso 2: extracción de exclusiones, solo lectura | D-2 | ✓ |
| T006 | Paso 4e: regla «Fuera de alcance heredado» y fallback | D-3 | ✓ |
| T007 | Paso 5: anotación, avisos, «Qué hace» y `## Salida` | D-5, D-1 (aviso) | ✓ |
| T008 | `epic-generate-all-stories` por referencia (4a, 4b.5, fallback, 5) | D-4 | ✓ |
| T009 | Bytes sin U+FEFF/CR y `grep` de contratos | Risks (U+FEFF); Contratos de verificación #2 | ✓ |
| T010 | `npm test` y `npm run verify:repository` | Contratos de verificación #3 | ✓ |
| T011 | `graphify update .` | AGENTS.md (regla de proyecto, no de diseño) | ✓ |
| T012 | Evals reales a criterio humano | Contratos de verificación #4 | ✓ |

---

## Cobertura Diseño → Tareas

| Componente / Interfaz | Sección en design.md | Tarea que lo implementa | Estado |
|---|---|---|---|
| D-1 Resolución por clave en Paso 1b | Decisions, l. 55 | T004 | ✓ |
| D-2 Extracción de exclusiones en Paso 2 | Decisions, l. 69 | T005 | ✓ |
| D-3 Regla de herencia en Paso 4e (+ fallback) | Decisions, l. 75 | T006 | ✓ |
| D-4 `/epic-generate-all-stories` por referencia | Decisions, l. 94 | T008 | ✓ |
| D-5 Resumen observable | Decisions, l. 104 | T007 (y T008 por referencia) | ✓ |
| D-6 Evals de ambos skills | Decisions, l. 117 | T001, T002, T003 | ✓ |
| Interfaz Template de épica → skill | Interfaces, l. 141 | T004 | ✓ |
| Interfaz `epic.md` → skill | Interfaces, l. 141 | T005 | ✓ |
| Interfaz Skill → `story.md` | Interfaces, l. 141 | T006 | ✓ |
| Interfaz Skill → resumen | Interfaces, l. 141 | T007 | ✓ |
| Interfaz `epic-generate-all-stories` → `epic-generate-stories` | Interfaces, l. 141 | T008 | ✓ |

---

## Comando de Verificación por Tarea

ℹ️ No aplica — kind: feat

---

## Cobertura de ACs en Testcases

⚠️ testcases.md no presente — cobertura de pruebas no evaluada. Los casos ejecutables de esta historia son los evals que define D-6 (TC-016…TC-018 y TC-010) y que crean T001–T002.

---

## Alineación con la Épica

**Épica padre:** EPIC-032-agrupar-historias-por-feature

| Criterio | Estado | Detalle |
|---|---|---|
| Historia listada en la épica | ❌ | `changes/EPIC-032-agrupar-historias-por-feature/epic.md`, sección «Features/Historias» (l. 28-35): lista STORY-208…STORY-213; STORY-215 no aparece (tampoco STORY-214). El Alcance (l. 25) cubre la sección opcional y `/epic-creation`, no su lectura por los generadores de historias |
| Objetivo de la historia alineado con la épica | ✓ | El Objetivo (l. 18) incluye «la sección opcional «Fuera de alcance» para dejar explícito qué no aborda la épica»; heredarla a las historias extiende ese valor a quien las especifica e implementa |
| Restricciones de la épica respetadas | ✓ | Notas (l. 79): no se migran épicas existentes; la historia no migra épicas ni actualiza historias ya generadas (Fuera de alcance de story.md) |

---

## Inconsistencias Detectadas

### INC-001 [WARNING]

- **Tipo:** D: desalineación con la épica
- **Descripción:** STORY-215 declara `parent: EPIC-032-agrupar-historias-por-feature`, pero la épica no la lista en «Features/Historias» ni la menciona en Alcance o en Criterios de salida; ningún CS (CS-1…CS-9) verifica la herencia de exclusiones. `/epic-analyze` la reportaría como historia huérfana (INT-02).
- **Archivo afectado:** `changes/EPIC-032-agrupar-historias-por-feature/epic.md` — secciones "Features/Historias" (l. 28-35) y "Alcance" (l. 20-26)
- **Acción requerida:** decisión del PO: incorporar STORY-215 (y STORY-214) a la épica con `/epic-refine` o a mano, o reasignar su `parent`.

---

## Recomendaciones

1. INC-001: añadir a «Features/Historias» de `epic.md` la línea F2 `- [ ] **STORY-215** — Historias generadas con las exclusiones de la épica que las nombran: …` (y la de STORY-214), y ampliar el punto «Fuera de alcance de la épica» del Alcance o un criterio de salida (p. ej. CS-10) que cubra la herencia. `/epic-refine` corrige el índice (INT-02) con confirmación.
2. Sin hallazgo (sugerencia): la coincidencia en una historia fusionada (Regla-2, D-3.1) no tiene eval propio; T006 la implementa y puede validarse manualmente al ejecutar T012.

---

## Vía de Implementación Disponible

| Artefacto | Presente | Skill habilitado |
|---|---|---|
| testcases.md | ❌ | `/story-implement STORY-215` no disponible |
| tasks.md | ✓ | `/story-implement-tasks STORY-215` |

---

## Cumplimiento DoD — Fase PLAN

| Criterio DoD | Estado | Severidad | Evidencia |
|---|---|---|---|
| story.md tiene criterios de aceptación en formato Gherkin que cubren los escenarios principales | ✓ | — | AC-1 y AC-2 son `Esquema del escenario` con `Dado/Cuando/Entonces` y `Ejemplos` |
| design.md existe y cubre todos los ACs con al menos un elemento de diseño por criterio | ✓ | — | 2/2 ACs cubiertos (tabla de cobertura) |
| Todos los elementos de diseño tienen trazabilidad explícita al AC (`// satisface: AC-N`) | ✓ | — | D-1…D-6 y los Goals llevan `// satisface:`; Interfaces con columna AC |
| No hay decisiones de arquitectura aplazadas | ✓ | — | «Open Questions: Ninguna» y «Sin CRs detectados»; clave duplicada, plantilla sin sección y fusión resueltas en D-1, D-3 |
| DEBE existir tasks.md o testcases.md o ambos | ✓ | — | tasks.md presente |
| tasks.md contiene únicamente tareas atómicas para todos los escenarios principales | ✓ | — | 12 tareas, una por paso de `SKILL.md` o archivo; AC-1 (T001, T002, T004–T008) y AC-2 (T001, T005–T007) |
| Si testcases.md existe, contiene pruebas para todos los escenarios principales | ✓ | — | No aplica: testcases.md no existe (`--only-tasks`) |
