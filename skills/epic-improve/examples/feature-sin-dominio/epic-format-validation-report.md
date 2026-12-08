---
type: epic-format-validation
id: EPIC-93
slug: EPIC-93-gestion-de-pedidos-format-validation-report
title: "Epic format validation: Gestión de pedidos"
epic: EPIC-93
verdict: NEEDS-REFINEMENT
defects: 1
created: 2026-10-21
updated: 2026-10-21
---
# Validación de formato de épica: Gestión de pedidos

## Veredicto
**Veredicto:** `NEEDS-REFINEMENT` — 1 defecto de estructura o formato.

## Resumen

| Métrica | Valor |
|---|---|
| Épica | EPIC-93 (`skills/epic-improve/examples/feature-sin-dominio/epic.md`) |
| Template de épica | `docs/templates/epic-template.md` |
| Defectos | 1 |
| Fecha | 2026-10-21 |

## Defectos

| ID | Tipo | Ubicación | Encontrado | Corrección esperada |
|---|---|---|---|---|
| D-1 | formato-feature | línea 23 (## Features/Historias) | `### Cancelar pedido:` | `### <Dominio>-<Capacidad>-<Feature>:` |

## Migración
Si la épica se creó con una versión anterior del template → `/memory-system migrate --from=epic-template-v1`
