---
type: requirement
kind: functional
id: FR-044
slug: FR-044-verificacion-por-ejecucion-de-pruebas-fase-verify
title: "Verificación por ejecución de pruebas (fase VERIFY)"
status: active
created: 2026-10-10
updated: 2026-12-08
related: []
---

# FR-044 — Verificación por ejecución de pruebas (fase VERIFY)

## Descripción

El sistema SHALL ejecutar las pruebas automatizadas de la historia en un
entorno controlado, detectando el modo de operación (por configuración de `sddf.config.yaml`,
delegado a un worker, e2e, unitario o manual) y produciendo `verify-report.md`. Precondición:
`CODE-REVIEW/DONE`. Con veredicto `NEEDS-CHANGES` SHALL escribir `fix-directives.md` con
`based-on: verify-report.md` y un `round` que continúa las rondas de rework de la historia, y
devolver la historia a `IMPLEMENT/TODO` (ADR-0025, [[workflow-de-historia-sin-acceptance]]). Soporta `--mode`, `--dry-run` y `--verbose`.

Cuando la historia tenga `kind: docs`, el sistema SHALL volver a ejecutar los comandos de
verificación de `tasks.md`, registrarlos con su resultado en `verify-report.md` y emitir
`APPROVED` solo si todos dan el resultado esperado, además de las pruebas `required: true`
y del DoD VERIFY.

## Atributos

- **Prioridad**: Alta
- **Usuario**: US-002, US-005
- **Fuente**: `story-verify` → agente local `qa-engineer` · STORY-071 · EPIC-13 · STORY-206 · EPIC-031
- **Categoría de origen**: 2.1.7 Implementación y quality gates (nivel L1 · IMPLEMENT → DELIVER)
