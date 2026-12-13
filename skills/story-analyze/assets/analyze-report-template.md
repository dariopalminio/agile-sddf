---
type: analyze
id: {story_id}
slug: {story_id}-analyze-report
title: "Analyze: {story_title}"
story: {story_id}
design: {story_id}
testcases: {story_id}
tasks: {story_id}
verdict: {APPROVED | NEEDS-CHANGES}
created: {date}
updated: {date}
related:
  - {slug_historia}
---

[[{slug_historia}]]

# Reporte de Coherencia: {story_title}
<!-- Presupuesto: ≤ 100 líneas. Detallar solo lo que falla; remitir por ID (AC-n, T-NN, C-n); no copiar story.md, design.md ni tasks.md. -->

## Veredicto

**Veredicto:** `{verdict}` — {motivo}

## Resumen Ejecutivo

| Métrica | Estado | Detalle |
|---|---|---|
| Cobertura de ACs en design.md | {✓ / ❌} | {n}/{N} criterios cubiertos |
| Cobertura de ACs en testcases.md | {✓ / ⚠️ / ℹ️} | {n}/{N} ACs con caso de prueba · testcases.md no presente · No aplica — kind: docs (ADR-0024) |
| Alineación tareas → diseño | {✓ / ❌ / ⚠️} | {n}/{N} tareas con diseño · tasks.md no presente |
| Cobertura diseño → tareas | {✓ / ⚠️} | {n}/{N} elementos con tarea · tasks.md no presente |
| Comando de verificación por tarea | {✓ / ❌ / ℹ️} | {n}/{N} tareas con comando · No aplica — kind: {kind} |
| Alineación con la épica {parent} | {✓ / ❌ / ⚠️} | {detalle de una línea} |
| Cumplimiento DoD — Fase PLAN | {✓ / ⚠️ / ❌} | {n}/{N} criterios ✓ · — |

## Inconsistencias Detectadas

### INC-001 [{ERROR | WARNING}]

- **Tipo:** {A: AC sin cobertura | B: tarea sin diseño | C: diseño sin tarea | D: desalineación con la épica | E: criterio DoD PLAN no cumplido | F: AC sin caso de prueba | G: tarea sin comando de verificación (kind: docs)}
- **Descripción:** {una línea}
- **Archivo afectado:** {archivo} — sección "{sección}" ({línea})
- **Acción requerida:** {una línea}

Sin inconsistencias detectadas.

## Recomendaciones

1. INC-001: {preferencia u orden entre alternativas}

Sin recomendaciones adicionales: aplicar la Acción requerida de cada INC.

## Cumplimiento DoD — Fase PLAN

✓ {n}/{N} criterios cumplidos

| Criterio DoD | Estado | Severidad | Evidencia |
|---|---|---|---|
| {criterio} | {⚠️ / ❌} | {WARNING / ERROR} | {una línea} |

⚠️ DoD PLAN no encontrado — se omitió la validación. Verifica que existe el DoD de la etapa plan (docs/guardrails/dod-story-plan.md o su override en sddf.config.yaml).

## Cobertura de Criterios de Aceptación

✓ {n}/{N}: AC-1 → C-1, I-2; AC-2 → {IDs}

| AC | Estado | Motivo |
|---|---|---|
| AC-{n} | ❌ | {una línea} |

## Alineación Tareas ↔ Diseño

✓ {n}/{N} tareas con diseño

| Tarea | Estado | Motivo |
|---|---|---|
| T{NNN} | ❌ | {una línea} |

⚠️ tasks.md no presente — análisis de tareas omitido

## Cobertura Diseño → Tareas

✓ {n}/{N} elementos con tarea

| Elemento | Estado | Motivo |
|---|---|---|
| {C-n / I-n} | ⚠️ | sin tarea |

⚠️ tasks.md no presente — análisis de tareas omitido

## Comando de Verificación por Tarea

✓ {n}/{N} tareas con comando

| Tarea | Línea | Comando | Esperado | Estado |
|---|---|---|---|---|
| T{NNN} | {línea} | {comando / —} | {esperado / —} | ❌ |

ℹ️ No aplica — kind: {kind}

## Cobertura de ACs en Testcases

✓ {n}/{N}

| AC | Estado | Motivo |
|---|---|---|
| AC-{n} | ⚠️ | sin caso de prueba |

⚠️ testcases.md no presente — cobertura de pruebas no evaluada

ℹ️ No aplica — kind: docs (ADR-0024)

## Alineación con la Épica

**Épica padre:** {parent}

✓ Listada, objetivo alineado y restricciones respetadas

| Criterio | Estado | Detalle |
|---|---|---|
| Historia listada en la épica | {✓ / ❌} | {detalle} |
| Objetivo de la historia alineado con la épica | {✓ / ❌} | {detalle} |
| Restricciones de la épica respetadas | {✓ / ❌} | {detalle} |

⚠️ No se encontró epic.md para: {parent}

## Vía de Implementación Disponible

- testcases.md ✓ → `/story-implement {story_id}` · testcases.md no presente
- tasks.md ✓ → `/story-implement-tasks {story_id}` · tasks.md no presente
- kind: docs — la evidencia son los comandos de tasks.md (ADR-0024)
