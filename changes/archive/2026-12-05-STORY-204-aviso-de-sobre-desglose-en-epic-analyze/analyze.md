---
type: analyze
id: STORY-204
slug: STORY-204-analyze-report
title: "Analyze: Aviso de sobre-desglose en epic-analyze"
story: STORY-204
design: STORY-204
tasks: STORY-204
verdict: APPROVED
created: 2026-11-29
updated: 2026-11-29
related:
  - STORY-204-aviso-de-sobre-desglose-en-epic-analyze
---

<!-- Referencias -->
[[STORY-204-aviso-de-sobre-desglose-en-epic-analyze]]

# Reporte de Coherencia: Aviso de sobre-desglose en epic-analyze

## Veredicto

**Veredicto:** `APPROVED` — sin inconsistencias

## Resumen Ejecutivo

| Métrica | Estado | Detalle |
|---|---|---|
| Cobertura de ACs en design.md | ✓ | 3/3 criterios cubiertos |
| Alineación tareas → diseño | ✓ | 19/19 tareas con diseño |
| Cobertura diseño → tareas | ✓ | 9/9 elementos con tarea (6 componentes y 3 interfaces) |
| Alineación con la épica EPIC-031-optimizar-desglose-de-epicas | ✓ | Listada en `epic.md:31`; cubre CS-4, SMOKE-3 y, de CS-7, el `evals.json` de `epic-analyze` |
| Cumplimiento DoD — Fase PLAN | ✓ | 7/7 criterios ✓ |

⚠️ testcases.md no encontrado: la cobertura de ACs en casos de prueba se omite (planificación `--only-tasks`).

---

## Cobertura de Criterios de Aceptación

| AC | Descripción | Cubierto en design.md | Elemento de diseño |
|---|---|---|---|
| AC-1 | Dos historias hijas con el mismo `SKILL.md` en «Archivos de cambio» → un DES-01 con la ruta y las dos ubicaciones, antes del INT-05 de la F1; `epic.md` y los `story.md` no cambian | ✓ | D-1 (Paso 5d), D-4 (agrupación), D-5 (forma del hallazgo), D-6 (orden `DES-` < `INT-`), F-1, TC-039 (D-9) |
| AC-2 | Índices compartidos, rutas en AC o notas e historia sin la línea → sin DES-01; INT, SAL y MAD sin cambios | ✓ | D-2 (reconocimiento de la línea), D-3 (rutas que cuentan), D-7 (superficies que no cambian), F-2, TC-040 |
| AC-3 | Tres historias con la misma ruta: ninguna archivada → un DES-01 con tres ubicaciones; dos archivadas → ningún DES-01 | ✓ | D-4 punto 1 (excluye `changes/archive/`) y puntos 2-3 (uno por archivo), F-3, TC-041 y TC-042 |

Requisitos no funcionales: CNF-1 → D-9 y el grupo 1 de tasks.md (evals antes que `SKILL.md`); CNF-2 → D-6 (orden ordinal por ruta) y el contrato 7; CNF-3 → contratos 5-6, T015 a T017.

---

## Alineación Tareas ↔ Diseño

| Tarea | Descripción | Elemento de diseño asociado | Estado |
|---|---|---|---|
| T001 | TC-039 en `evals.json` | D-9 (fila TC-039), componente «Casos DES-01» | ✓ |
| T002 | TC-040 | D-9 (fila TC-040) | ✓ |
| T003 | TC-041 y TC-042 | D-9 (filas TC-041/TC-042) | ✓ |
| T004 | `version` 1.8.0 y `description` | D-9 | ✓ |
| T005 | Encabezado del Paso 5d e historias elegibles | D-1, D-4 punto 1 | ✓ |
| T006 | Reconocimiento de la línea `Archivos de cambio` | D-2 | ✓ |
| T007 | Rutas que cuentan | D-3 | ✓ |
| T008 | Catálogo DES y forma del bloque | D-4 puntos 2-3, D-5 | ✓ |
| T009 | Orden determinista y extensión por familias | D-6, D-1 | ✓ |
| T010 | Frase del Paso 6 | D-6 | ✓ |
| T011 | Paso 4.6 y restricción «Determinismo» | D-1 | ✓ |
| T012 | Cláusula de contenido como datos | D-2 | ✓ |
| T013 | Cambios mecánicos en `SKILL.md` | D-8 | ✓ |
| T014 | `README.md` y recordatorio del CR-001 | D-8, CR-001 | ✓ |
| T015 | UTF-8 sin BOM | Restricción de codificación, CNF-3 | ✓ |
| T016 | Template, `epic-refine` y scripts sin cambios | D-7, interfaz `epic-analyze-report.md` → `/epic-refine` | ✓ |
| T017 | `npm test` y `npm run verify:repository` | Contratos de verificación 5-6 | ✓ |
| T018 | Revisión del Paso 5d contra F-1 a F-3 | Flujos clave, contrato 7 | ✓ |
| T019 | `test:eval` a mano | Contratos 1-4, principio 14 | ✓ |

---

## Cobertura Diseño → Tareas

| Componente / Interfaz | Sección en design.md | Tarea que lo implementa | Estado |
|---|---|---|---|
| Casos DES-01, `version`, `description` (`evals.json`) | Componentes afectados, D-9 | T001-T004 | ✓ |
| Paso 5d «Superficie de cambio (familia DES)» | Componentes afectados, D-1 a D-5 | T005-T008 | ✓ |
| Paso 4.6, «Determinismo», contenido como datos | Componentes afectados, D-1, D-2 | T011, T012 | ✓ |
| Orden determinista, «Extensión por familias», Paso 6 | Componentes afectados, D-6 | T009, T010 | ✓ |
| `description`, Objetivo, «Qué hace», Entrada, Verificación del flujo, Salida | Componentes afectados, D-8 | T013 | ✓ |
| `README.md` «What it does» | Componentes afectados, D-8, CR-001 | T014 | ✓ |
| Interfaz `story.md` → `/epic-analyze` | Interfaces | T006, T007 | ✓ |
| Interfaz `/epic-analyze` → `epic-analyze-report.md` | Interfaces | T008, T009 | ✓ |
| Interfaz `epic-analyze-report.md` → `/epic-refine` (sin cambio) | Interfaces, D-7 | T016 | ✓ |

---

## Alineación con la Épica

**Épica padre:** EPIC-031-optimizar-desglose-de-epicas

| Criterio | Estado | Detalle |
|---|---|---|
| Historia listada en la épica | ✓ | `changes/EPIC-031-optimizar-desglose-de-epicas/epic.md:31` (F2) |
| Objetivo de la historia alineado con la épica | ✓ | Alcance, desglose: «`epic-analyze` avisa del sobre-desglose». CS-4 (`epic.md:40`) y SMOKE-3 (`epic.md:63`) piden lo mismo que AC-1 |
| Restricciones de la épica respetadas | ✓ | «Cada `SKILL.md` lo cambia una sola historia»: solo esta historia cambia `skills/epic-analyze/SKILL.md`. «Fuera de alcance» de la épica: que `/epic-refine` corrija los avisos (D-7 y Non-Goals) y fusionar historias ya creadas. Evals primero y `test:eval` manual (Notas, «Release y evals») → D-9, T019 |

---

## Inconsistencias Detectadas

Sin inconsistencias detectadas.

---

## Recomendaciones

1. Sin acciones bloqueantes. Observación, que no es una inconsistencia: el CR-001 de `design.md` propone añadir `` `skills/epic-analyze/README.md` `` a la línea `Archivos de cambio` de `story.md` (sección «🔗 Notas adicionales»). Es un cambio mecánico. Lo decide el PO, porque `story-analyze` no modifica `story.md`. Mientras no se haga, D-8 y T014 cubren la actualización del README.
2. Con `kind: feat` y planificación `--only-tasks`, la vía disponible es `/story-implement-tasks STORY-204`. Para usar `/story-implement`, hay que generar antes `testcases.md` con `/story-testcases STORY-204`.

---

## Vía de Implementación Disponible

| Artefacto | Presente | Skill habilitado |
|---|---|---|
| testcases.md | ❌ | `/story-implement STORY-204` (no disponible) |
| tasks.md | ✓ | `/story-implement-tasks STORY-204` |

---

## Cumplimiento DoD — Fase PLAN

| Criterio DoD | Estado | Severidad | Evidencia |
|---|---|---|---|
| story.md tiene criterios de aceptación en formato Gherkin (Dado/Cuando/Entonces) que cubren los escenarios principales | ✓ | — | AC-1 a AC-3 en bloques `gherkin`; AC-3 es un Esquema con `Ejemplos` |
| design.md existe y cubre todos los ACs de story.md con al menos un elemento de diseño por criterio | ✓ | — | Tabla «Cobertura de Criterios de Aceptación»: 3/3 |
| Todos los elementos de diseño en design.md tienen trazabilidad explícita al AC que satisfacen (`// satisface: AC-N`) | ✓ | — | Goals y D-1 a D-9 con `// satisface: AC-n`; tablas «Componentes afectados» e «Interfaces» con columna de AC |
| No hay decisiones de arquitectura aplazadas — toda ambigüedad técnica está resuelta en design.md o registrada como CR | ✓ | — | «Open Questions: Ninguna»; la única dependencia abierta está registrada como CR-001 |
| DEBE existir tasks.md o testcases.md o ambos | ✓ | — | `tasks.md` presente (19 tareas) |
| Si tasks.md existe DEBE contener únicamente tareas atómicas para todos los escenarios principales de story.md | ✓ | — | Cada tarea cambia una pieza y tiene su verificación (grep/`node -e`/npm). AC-1 → T001, T008-T010; AC-2 → T002, T006, T007; AC-3 → T003, T005, T008 |
| Si testcases.md existe DEBE contener pruebas definidas para todos los escenarios principales de story.md | ✓ | — | No aplica: `testcases.md` no existe (`--only-tasks`). Los escenarios están cubiertos por TC-039 a TC-042 de `evals.json` (T001-T003) |
