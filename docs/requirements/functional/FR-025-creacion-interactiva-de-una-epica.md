---
type: requirement
kind: functional
id: FR-025
slug: FR-025-creacion-interactiva-de-una-epica
title: "Creación interactiva de una épica"
status: active
created: 2026-10-10
updated: 2026-12-06
related: []
---

# FR-025 — Creación interactiva de una épica

## Descripción

El sistema SHALL crear `EPIC-NNN-slug/epic.md` conduciendo al usuario sección
por sección según el template activo, con un flag `--quick` para el modo abreviado. Al terminar
SHALL invocar la validación de formato.

Para cada historia SHALL pedir su feature con la forma
`<Dominio>-<Capacidad>-<Feature>`, volver a pedirla sin registrar la historia mientras no tenga tres
partes no vacías separadas por `-`, y escribir cada historia planificada (F1) bajo el encabezado
`### <Dominio>-<Capacidad>-<Feature>:` de su feature, con un único encabezado por feature en el orden
de su primera aparición.

## Atributos

- **Prioridad**: Alta
- **Usuario**: US-002, US-004
- **Fuente**: `epic-creation` · STORY-051 · EPIC-10 · STORY-209 · EPIC-032
- **Categoría de origen**: 2.1.4 Gestión de épicas (nivel L2)
