---
type: requirement
kind: functional
id: FR-036
slug: FR-036-descomposicion-en-tareas-atomicas
title: "Descomposición en tareas atómicas"
status: active
created: 2026-10-10
updated: 2026-11-29
related: []
---

# FR-036 — Descomposición en tareas atómicas

## Descripción

El sistema SHALL producir `tasks.md` con tareas atómicas ordenadas por
dependencia (setup → componentes → soporte → verificación), cada una marcable como `- [ ]` /
`- [x]`.

Cuando la historia tenga `kind: docs`, cada tarea SHALL terminar con
``Verificación: `<comando>` → <resultado esperado>``, con un comando de solo lectura ejecutable desde
`REPO_ROOT`. El resultado esperado SHALL tener una de las formas cerradas: entero `<N>`, mínimo `≥ <N>`,
código de salida `código <N>` o texto literal `"<texto>"`.

## Atributos

- **Prioridad**: Alta
- **Usuario**: US-001, US-004
- **Fuente**: `story-tasking` · STORY-058 · EPIC-12 · STORY-205 · EPIC-031
- **Categoría de origen**: 2.1.6 Planificación de historia (nivel L1 · fase PLAN)
