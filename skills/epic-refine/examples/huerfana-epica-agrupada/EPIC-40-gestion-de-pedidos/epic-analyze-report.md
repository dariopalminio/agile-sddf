---
type: epic-analyze
id: EPIC-40
slug: EPIC-40-gestion-de-pedidos-analyze-report
title: "Epic analyze: Gestión de pedidos"
epic: EPIC-40
verdict: NEEDS-REFINEMENT
errors: 1
warnings: 0
created: 2026-10-26
updated: 2026-10-28
related:
  - EPIC-40-gestion-de-pedidos
---
<!-- Referencias -->
[[EPIC-40-gestion-de-pedidos]]

# Análisis de épica: Gestión de pedidos

## Veredicto
**Veredicto:** `NEEDS-REFINEMENT` — 1 hallazgo ERROR
Informativo: este análisis no cambia el estado de la épica.

## Resumen

| Métrica | Valor |
|---|---|
| Épica | EPIC-40 (`changes/EPIC-40-gestion-de-pedidos/epic.md`) |
| Hallazgos ERROR | 1 |
| Hallazgos WARNING | 0 |
| Contrato de salida | Contrato de salida: 2/2 cubiertos |
| Madurez de historias hijas | Madurez de historias hijas: 3/3 listas |
| Fecha | 2026-10-28 |
| Template de épica | `docs/templates/epic-template.md` |
| Template de reporte | `docs/templates/epic-analyze-report-template.md` |

## Índice de historias

| ID | Línea(s) en epic.md | En índice | story.md | parent | Estado |
|---|---|---|---|---|---|
| STORY-901 | 24 | sí | `changes/STORY-901-cancelar-pedido/story.md` | `EPIC-40-gestion-de-pedidos` | ✓ |
| STORY-902 | 26 | sí | `changes/STORY-902-consultar-pedido/story.md` | `EPIC-40-gestion-de-pedidos` | ✓ |
| STORY-903 | — | no | `changes/STORY-903-reembolsar-pedido-cancelado/story.md` | `EPIC-40-gestion-de-pedidos` | INT-02 |

## Cobertura del contrato de salida

| Elemento | Texto o nombre | Línea en epic.md | Cubierto por | Evidencia | Estado |
|---|---|---|---|---|---|
| CS-1 | `Un pedido no enviado queda cancelado y consultable con estado "cancelado"` | 29 | STORY-901 | mención · story.md:36 `- Cubre el criterio de salida: Un pedido no enviado queda cancelado y consultable con estado "cancelado".` | ✓ |
| SMOKE-1 | `Cancelar y consultar un pedido` | 32 | STORY-901 | mención · story.md:35 `- Cubre SMOKE-1 de la épica.` | ✓ |

## Hallazgos

### H-001 [ERROR] — INT-02: Historia huérfana

- **Elemento:** `STORY-903`
- **Evidencia:** `changes/STORY-903-reembolsar-pedido-cancelado/story.md`
- **Acción sugerida:** Añadir la línea F2/F3 al índice o corregir `parent`

## Notas del análisis

Sin notas.
