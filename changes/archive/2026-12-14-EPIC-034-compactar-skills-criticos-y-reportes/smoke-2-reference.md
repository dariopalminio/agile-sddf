---
type: reference
id: EPIC-034
title: "Referencia de SMOKE-2: planning de STORY-219 con los skills originales"
epic: EPIC-034
created: 2026-12-12
updated: 2026-12-12
---

# Referencia de SMOKE-2

Planning hecho con los skills originales, contra el que se mide el planning de los skills compactados (SMOKE-2, CNF-2 de STORY-224 y STORY-225).

## Historia de referencia

- **Historia:** STORY-219 (`changes/STORY-219-entrega-desde-verify-done-sin-story-acceptance/`, hoy archivada).
- **Planning:** commit `d3a1a97d` (2026-12-08), `analyze.md` con veredicto `APPROVED`, sin ERROR.
- **story.md de entrada:** `d3a1a97d^` (SPECIFY/DONE).
- **Skills usados:** `story-design` sin cambios desde `b17e4737` (2026-11-22) y `story-analyze` sin cambios desde `8ee60d0d` (2026-12-06).

## Tamaños

Medidos con `git show d3a1a97d:changes/STORY-219-entrega-desde-verify-done-sin-story-acceptance/<artefacto> | wc -c -l`.

| Artefacto | Bytes | Líneas | Meta (≥ 30 % menos) |
|---|---|---|---|
| `design.md` | 36 426 | 266 | ≤ 25 498 B |
| `analyze.md` | 10 376 | 175 | ≤ 7 263 B |
| `tasks.md` | 17 407 | 80 | — |
| `testcases.md` | — | — | no existe en la referencia |

## Reconstrucción

```bash
R=changes/STORY-219-entrega-desde-verify-done-sin-story-acceptance
git show d3a1a97d^:$R/story.md       # entrada de story-design
git show d3a1a97d:$R/design.md       # salida de referencia
git show d3a1a97d:$R/analyze.md
git show d3a1a97d:$R/tasks.md
```

## Procedimiento de copia

1. Crear `changes/STORY-219-smoke-2-copia/` con `story.md` de `d3a1a97d^`. Si la medición incluye `story-analyze`, añadir `design.md` y `tasks.md` de `d3a1a97d`.
2. Sufijar el `slug` de cada archivo copiado con `-smoke-2-copia`, para no duplicar slugs en el índice de `check-doc-links.js`.
3. Ejecutar el skill con la ruta explícita: `/story-design changes/STORY-219-smoke-2-copia` (o `/story-analyze`, o `/story-plan` para SMOKE-2).
4. Medir el artefacto con `wc -c` y `wc -l`, y registrar las cifras en el `verify-report.md` de la historia que mide.
5. Borrar `changes/STORY-219-smoke-2-copia/`. Nunca se versiona y, mientras existe, cuenta para el WIP de historias.
