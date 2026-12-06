---
type: requirement
kind: functional
id: FR-029
slug: FR-029-generacion-de-historias-de-todas-las-epicas-en
title: "Generación de historias de todas las épicas en batch"
status: active
created: 2026-10-10
updated: 2026-12-06
related: []
---

# FR-029 — Generación de historias de todas las épicas en batch

## Descripción

El sistema SHALL iterar sobre todas las épicas existentes y generar sus
historias en una sola operación, siguiendo el mismo proceso que la generación individual, incluida la revisión del
desglose de cada épica antes de asignar IDs (ADR-0024, [[desglose-por-costo-total-y-tipo-docs]]), con una confirmación
humana por fusión, con las mismas reglas de feature en cada épica del lote y un contador de IDs global al lote.

## Atributos

- **Prioridad**: Media
- **Usuario**: US-002
- **Fuente**: `epic-generate-all-stories` · STORY-035, STORY-202, STORY-211 · EPIC-06, EPIC-031, EPIC-032 · ADR-0024
- **Categoría de origen**: 2.1.4 Gestión de épicas (nivel L2)
