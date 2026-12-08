---
type: analyze
id: STORY-220
slug: STORY-220-analyze-report
title: "Analyze: DoD de historia sin etapa de aceptación"
story: STORY-220
design: STORY-220
tasks: STORY-220
verdict: APPROVED
created: 2026-12-08
updated: 2026-12-08
related:
  - STORY-220-dod-de-historia-sin-etapa-de-aceptacion
---

<!-- Referencias -->
[[STORY-220-dod-de-historia-sin-etapa-de-aceptacion]]

# Reporte de Coherencia: DoD de historia sin etapa de aceptación

## Veredicto

**Veredicto:** `APPROVED` — sin inconsistencias

## Resumen Ejecutivo

| Métrica | Estado | Detalle |
|---|---|---|
| Cobertura de ACs en design.md | ✓ | 3/3 criterios cubiertos |
| Cobertura de ACs en testcases.md | ⚠️ | testcases.md no presente: la cobertura de pruebas no se evaluó (`--only-tasks`) |
| Alineación tareas → diseño | ✓ | 25/25 tareas con diseño |
| Cobertura diseño → tareas | ✓ | 19/19 componentes con tarea (C-11 y C-19 son «sin cambios» y tienen tarea de comprobación) |
| Comando de verificación por tarea | ℹ️ | No aplica: kind: feat |
| Alineación con la épica EPIC-033-retirar-estado-acceptance | ✓ | Listada como STORY-220; cubre la viñeta «DoD de historia sin etapa `acceptance`» del Alcance y la parte de DoD de CS-3 |
| Cumplimiento DoD — Fase PLAN | ✓ | 7/7 criterios ✓ |

---

## Cobertura de Criterios de Aceptación

| AC | Descripción | Cubierto en design.md | Elemento de diseño |
|---|---|---|---|
| AC-1 | Un proyecto nuevo no tiene `dod-story-acceptance.md` ni la clave `acceptance`, y `memory-system` reconoce seis etapas | ✓ | Componentes C-1 a C-14; Interfaces `DOD_STAGES`, `guardrails.dod.story` y «Plantillas de `sddf-constitution`»; D-01, D-02, D-03 y D-06; Flujo 1; V-1 a V-4 |
| AC-2 | La aceptación del PO no confirmada bloquea la entrega | ✓ | C-17 y la fila nueva de «Precondición y bloqueos»; D-05 (traza por la tabla 4a, fila 4 `confirmación`); Flujo 2; V-9; CR-003 (orden con STORY-219) |
| AC-3 | La nota está documentada fuera de la lista de criterios | ✓ | C-15, C-17 y C-19 (invariante); Interfaz «Criterio literal de aceptación del PO»; D-04; V-6 y V-7 |

Reglas y NFR:

- Regla-1: D-04, C-19 y V-7.
- Regla-2: D-01, D-02, C-8, C-10 y C-13.
- NFR-1: V-5.
- NFR-2: V-10 y D-07.

---

## Alineación Tareas ↔ Diseño

| Tarea | Descripción | Elemento de diseño asociado | Estado |
|---|---|---|---|
| T001 | Precondición: STORY-219 implementada | CR-003; Risks «Orden con STORY-219» | ✓ |
| T002 | Pruebas de la tabla de etapas en `test/dod-story.test.js` (RED) | C-13, tabla «Pruebas» | ✓ |
| T003 | Pruebas del legado y del mapeo (UT-018c, UT-018e, UT-019, UT-019b y UT-023) | C-13; D-03 y D-06 | ✓ |
| T004 | Quitar la entrada de `DOD_STAGES` | C-8; D-01 | ✓ |
| T005 | Quitar la sección ACCEPTANCE de tres fixtures | C-10; D-02 (C-11 sin cambios) | ✓ |
| T006 | `dod-rules.md`: tabla, textos y nota del legado | C-9 | ✓ |
| T007 | Conteos de los evals de `memory-system` | C-12; CR-001 | ✓ |
| T008 | Quitar la clave `acceptance` de tres configuraciones | C-6 y C-7 | ✓ |
| T009 | Suite del DoD en verde | C-13; V-1, V-2 y V-4 | ✓ |
| T010 | Prueba de inventario de `sddf-constitution` (RED) | C-14 | ✓ |
| T011 | Borrar la semilla ACCEPTANCE | C-2 | ✓ |
| T012 | `sddf-constitution/SKILL.md` | C-3 | ✓ |
| T013 | README y evals de `sddf-constitution` | C-4; CR-001 | ✓ |
| T014 | Informe de ejemplo de `sddf-init` | C-5 | ✓ |
| T015 | `docs/guardrails/README.md` con la nota del PO | C-15; D-04 | ✓ |
| T016 | Borrar el guardrail e higienizar el índice deprecado | C-1 y C-16 | ✓ |
| T017 | Regenerar `docs/index.md` | C-18; D-07; CR-002 | ✓ |
| T018 | El DoD de entrega no cambia | C-19; V-7 | ✓ |
| T019 | README de `story-delivery`: precondición `VERIFY/DONE` y `--force` | C-17; V-8 | ✓ |
| T020 | README de `story-delivery`: sección de aceptación del PO | C-17; D-04; V-6 | ✓ |
| T021 | Traza de AC-2 en `implement-report.md` | D-05; V-9 | ✓ |
| T022 | Grep de NFR-1 | V-5 | ✓ |
| T023 | Codificación sin BOM ni U+FEFF | Restricción de codificación de tasks.md; NFR-2 | ✓ |
| T024 | `npm test` | V-10 | ✓ |
| T025 | `npm run verify:repository` y `graphify update .` | V-10 | ✓ |

---

## Cobertura Diseño → Tareas

| Componente / Interfaz | Sección en design.md | Tarea que lo implementa | Estado |
|---|---|---|---|
| C-1 Guardrail ACCEPTANCE | Componentes afectados | T016 | ✓ |
| C-2 Semilla de la constitución | Componentes afectados | T011 | ✓ |
| C-3 `sddf-constitution/SKILL.md` | Componentes / Interfaces | T012 | ✓ |
| C-4 README y evals de `sddf-constitution` | Componentes / CR-001 | T013 | ✓ |
| C-5 `sddf-init/SKILL.md` | Componentes / Interfaces | T014 | ✓ |
| C-6 Plantillas de configuración de `sddf-init` | Componentes / Interfaces | T008 | ✓ |
| C-7 `sddf.config.yaml` | Componentes / Interfaces | T008 | ✓ |
| C-8 `dod-story.js` | Componentes / Interfaces / D-01 | T004 | ✓ |
| C-9 `dod-rules.md` | Componentes | T006 | ✓ |
| C-10 Fixtures monolíticos | Componentes / D-02 | T005 | ✓ |
| C-11 `dod-template` (sin cambios) | D-03 | T005 (no se toca) y T003 (UT-018c) | ✓ |
| C-12 Evals de `memory-system` | Componentes / CR-001 | T007 | ✓ |
| C-13 `test/dod-story.test.js` | Interfaces, «Pruebas» | T002, T003 y T009 | ✓ |
| C-14 `test/sddf-constitution.test.js` | Interfaces, «Pruebas» | T010 y T011 | ✓ |
| C-15 `docs/guardrails/README.md` | Interfaces, subsección | T015 | ✓ |
| C-16 Índice deprecado | Componentes | T016 | ✓ |
| C-17 README de `story-delivery` | Interfaces, subsección | T019 y T020 | ✓ |
| C-18 `docs/index.md` | D-07 / CR-002 | T017 | ✓ |
| C-19 `dod-story-deliver.md` (invariante) | D-04 | T018 | ✓ |

---

## Comando de Verificación por Tarea

ℹ️ No aplica: kind: feat. Las 25 tareas declaran igualmente un comando de verificación, aunque no es obligatorio. Se contrastaron con el estado actual de los archivos: los greps de T006, T012 y T013 apuntan a las líneas que hoy contienen los textos que se retiran.

---

## Alineación con la Épica

**Épica padre:** EPIC-033-retirar-estado-acceptance

| Criterio | Estado | Detalle |
|---|---|---|
| Historia listada en la épica | ✓ | `epic.md`, «Pipeline-Quality gates-DoD sin etapa de aceptación»: STORY-220 |
| Objetivo de la historia alineado con la épica | ✓ | La historia busca que no se siembre un guardrail sin lector y expresar la aceptación del PO con un criterio de `dod-story-deliver.md`. Coincide con el objetivo de la épica («el equipo que exige la aceptación del PO la expresa como un criterio de su DoD de entrega») y con CS-3 y CS-5 |
| Restricciones de la épica respetadas | ✓ | Ningún elemento de «Fuera de alcance» queda abordado. No hay mecanismo nuevo de aceptación (D-05, sin código). No hay migración automática con `memory-system migrate`: se conserva el `[NO MIGRADO]` legado (D-01, D-03). El índice deprecado no se retira, solo pierde su entrada (C-16) |

---

## Inconsistencias Detectadas

Sin inconsistencias detectadas.

---

## Recomendaciones

No hay inconsistencias que corregir. Observaciones para la implementación (no son hallazgos):

1. Las CR-001 y CR-002 de `design.md` amplían la lista «Archivos de cambio» de `story.md` con cuatro archivos: `skills/sddf-constitution/README.md`, `skills/sddf-constitution/evals/evals.json`, `skills/memory-system/evals/evals.json` y `docs/index.md`. Los motivos son la regla de veracidad y que `verify:links` no falle. Conviene que el PO lo conozca antes de `/story-implement-tasks`. La épica asigna `docs/index.md` y estos README a otras historias solo de forma implícita.
2. T001 (CR-003) bloquea la implementación hasta que STORY-219 esté implementada. Hoy STORY-219 está en `PLAN/DONE`, así que esta historia debe implementarse después.
3. T023 compara contra `HEAD`: si se hace commit entre tareas, la comprobación de codificación debe hacerse antes de ese commit o contra la rama base.

---

## Cobertura de ACs en Testcases

⚠️ testcases.md no presente: la cobertura de pruebas no se evaluó (planificada con `--only-tasks`; la evidencia son `node --test` y los gates de T009, T011, T024 y T025).

---

## Vía de Implementación Disponible

| Artefacto | Presente | Skill habilitado |
|---|---|---|
| testcases.md | ❌ | `/story-implement STORY-220`: no disponible |
| tasks.md | ✓ | `/story-implement-tasks STORY-220`: disponible |

---

## Cumplimiento DoD — Fase PLAN

DoD: `docs/guardrails/dod-story-plan.md` (`enforcement: error`), 7 criterios.

| Criterio DoD | Estado | Severidad | Evidencia |
|---|---|---|---|
| story.md tiene criterios de aceptación en formato Gherkin (Dado/Cuando/Entonces) que cubren los escenarios principales | ✓ | — | AC-1 a AC-3 en bloques `gherkin` con Dado/Cuando/Entonces |
| design.md existe y cubre todos los ACs de story.md con al menos un elemento de diseño por criterio | ✓ | — | 3/3 ACs cubiertos (tabla de cobertura) |
| Todos los elementos de diseño en design.md tienen trazabilidad explícita al AC que satisfacen | ✓ | — | Columna «Satisface» en Componentes e Interfaces; `// satisface:` en Goals y D-01 a D-07; columna «Origen» en Contratos de verificación |
| No hay decisiones de arquitectura aplazadas: toda ambigüedad técnica está resuelta en design.md o registrada como CR | ✓ | — | «Open Questions: Ninguna»; CR-001 a CR-003 registradas con acción requerida |
| DEBE existir tasks.md o testcases.md o ambos | ✓ | — | tasks.md presente |
| Si tasks.md existe DEBE contener únicamente tareas atómicas para todos los escenarios principales de story.md | ✓ | — | 25 tareas con un solo archivo o una sola comprobación cada una; AC-1 (T002 a T014 y T022), AC-2 (T019 y T021) y AC-3 (T015, T018 y T020) |
| Si testcases.md existe DEBE contener pruebas definidas para todos los escenarios principales de story.md | ✓ | — | No aplica: testcases.md no existe (`--only-tasks`) |
