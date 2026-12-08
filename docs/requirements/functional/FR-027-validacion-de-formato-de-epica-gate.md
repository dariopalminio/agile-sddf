---
type: requirement
kind: functional
id: FR-027
slug: FR-027-validacion-de-formato-de-epica-gate
title: "Validación de formato de épica (gate)"
status: active
created: 2026-10-10
updated: 2026-12-05
related: []
---

# FR-027 — Validación de formato de épica (gate)

## Descripción

El sistema SHALL validar que un `epic.md` cumple la estructura obligatoria
derivada en runtime del template, declarando el veredicto `APPROVED` o `NEEDS-REFINEMENT` (con
cada defecto, su ubicación y la corrección esperada) en el campo `verdict` de
`epic-format-validation-report.md`, conforme a `validation-contract-policy`. Una épica inexistente
SHALL terminar en error con la ruta buscada, sin veredicto ni reporte. Esta validación SHALL ser
precondición de la generación de historias. El sistema SHALL reportar como defecto, con su número de
línea, todo encabezado de feature de la sección de historias que no tenga tres partes no vacías
separadas por `-` y terminadas en `:`, y toda feature sin al menos una línea de historia; una sección
de historias sin encabezados de feature SHALL seguir siendo válida.

## Atributos

- **Prioridad**: Alta
- **Usuario**: US-002, US-004
- **Fuente**: `epic-format-validation` · STORY-027 · EPIC-06 · STORY-208 · EPIC-032 · constitución, patrón 15
- **Categoría de origen**: 2.1.4 Gestión de épicas (nivel L2)
