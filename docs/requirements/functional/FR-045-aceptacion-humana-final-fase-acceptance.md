---
type: requirement
kind: functional
id: FR-045
slug: FR-045-aceptacion-humana-final-fase-acceptance
title: "Aceptación humana final (fase ACCEPTANCE)"
status: deprecated
created: 2026-10-10
updated: 2026-12-08
related: []
---

# FR-045 — Aceptación humana final (fase ACCEPTANCE)

> **Deprecado (7.0.0).** ADR-0025 ([[workflow-de-historia-sin-acceptance]]) retiró el estado `ACCEPTANCE` y el skill `story-acceptance` sin reemplazo: una historia en `VERIFY/DONE` pasa a `DELIVER` con `/story-delivery`, y el equipo que exige la aceptación del Product Owner la añade como criterio de `docs/guardrails/dod-story-deliver.md`. Se conserva como registro.

## Descripción

El sistema SHALL conducir una validación humana criterio por criterio contra
los escenarios de `story.md`, registrando para cada uno un resultado `APPROVED` / `REJECTED` /
`BLOCKED` con observaciones, y produciendo `acceptance-report.md`. Con todos los criterios
aprobados la historia pasa a `ACCEPTANCE/DONE`; con al menos uno rechazado SHALL escribir
`fix-directives.md` con `based-on: acceptance-report.md` y un `round` que continúa las rondas de
rework, y devolver la historia a `IMPLEMENT/TODO` ([[workflows-sin-estados-buffer]]); con bloqueantes sin rechazos queda en `ACCEPTANCE/BLOCKED`. La
aprobación SHALL requerir confirmación explícita del validador humano.

## Atributos

- **Prioridad**: Alta
- **Usuario**: US-003
- **Fuente**: `story-acceptance` · STORY-072 · EPIC-13
- **Categoría de origen**: 2.1.7 Implementación y quality gates (nivel L1 · IMPLEMENT → DELIVER)
