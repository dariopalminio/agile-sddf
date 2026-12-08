---
type: requirement
kind: functional
id: FR-028
slug: FR-028-generacion-de-historias-desde-una-epica
title: "Generación de historias desde una épica"
status: active
created: 2026-10-10
updated: 2026-12-06
related: []
---

# FR-028 — Generación de historias desde una épica

## Descripción

El sistema SHALL crear un directorio `STORY-NNN-slug/` con su `story.md` por cada línea
de la sección de clave `historias` de una épica dada, y SHALL asignar a cada línea planificada (F1) el siguiente ID
libre, mayor que todo `STORY-NNN` de `changes/`, `changes/archive/` y las épicas. Antes de asignar IDs, SHALL revisar
las líneas F1 con los criterios de ADR-0024 ([[desglose-por-costo-total-y-tipo-docs]]): SHALL proponer fusionar las
que comparten un archivo de cambio con cambios locales o estructurales (C-1), las micro-historias (C-3) y la
documentación que verifica un mismo comando (C-4), SHALL escribir una fusión en `epic.md` solo con confirmación humana
y SHALL avisar, sin fusionar ni bloquear, cuando la épica mezcla objetivos (C-5). Cada `story.md` generado SHALL
declarar la línea `Archivos de cambio` con la superficie inferida, si la hay, y SHALL llevar `kind: docs` solo si esa
superficie cae entera dentro del límite de `docs`. En una sección de historias agrupada por feature, SHALL proponer
fusionar solo líneas F1 bajo un mismo encabezado de feature, SHALL registrar en el resumen como fusión no propuesta
cada pareja de features distintas que cumpla un criterio, y al asignar IDs SHALL dejar los encabezados de feature byte
a byte iguales y cada historia bajo su encabezado.

## Atributos

- **Prioridad**: Alta
- **Usuario**: US-002, US-003
- **Fuente**: `epic-generate-stories` · STORY-029, STORY-202, STORY-211 · EPIC-06, EPIC-031, EPIC-032 · ADR-0024
- **Categoría de origen**: 2.1.4 Gestión de épicas (nivel L2)
