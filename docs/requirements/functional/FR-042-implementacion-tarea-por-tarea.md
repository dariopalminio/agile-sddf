---
type: requirement
kind: functional
id: FR-042
slug: FR-042-implementacion-tarea-por-tarea
title: "Implementación tarea por tarea"
status: active
created: 2026-10-10
updated: 2026-11-29
related: []
---

# FR-042 — Implementación tarea por tarea

## Descripción

El sistema SHALL ofrecer una variante que recorre `tasks.md` marcando cada
tarea como completada a medida que la implementa, para historias donde se prefiere el control
granular sobre el ciclo TDD completo.

Cuando la historia tenga `kind: docs`, el sistema SHALL aplicar cada tarea sin generar pruebas,
SHALL ejecutar su comando de verificación y registrarlo en la tabla «Verificación por tarea» de
`implement-report.md` (`Tarea | Comando | Esperado | Obtenido | Estado`), SHALL NOT dar por
terminada una tarea cuyo comando no da el resultado esperado ni dejar la historia en
`IMPLEMENT/DONE`, y SHALL aplicar TDD desde la primera tarea que cambie un archivo fuera del
límite de `docs` de ADR-0024, con un aviso registrado y sin cambiar `kind`.

## Atributos

- **Prioridad**: Media
- **Usuario**: US-001
- **Fuente**: `story-implement-tasks` · STORY-061 · EPIC-12 · STORY-206 · EPIC-031
- **Categoría de origen**: 2.1.7 Implementación y quality gates (nivel L1 · IMPLEMENT → ACCEPTANCE)
