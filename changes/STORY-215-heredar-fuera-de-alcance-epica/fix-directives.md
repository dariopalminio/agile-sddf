---
type: fix-directives
story: STORY-215
title: "Fix Directives: STORY-215"
date: 2026-12-06
max-severity: MEDIUM
round: 1
based-on: code-review-report.md
---

# Fix Directives: STORY-215

## Resumen de bloqueantes

- **Story:** STORY-215 — Historias generadas con las exclusiones de la épica que las nombran
- **Veredicto de origen:** `NEEDS-CHANGES` (`code-review-report.md`)
- **Severidad máxima:** MEDIUM
- **Total de hallazgos bloqueantes:** 1
- **Ronda:** 1

## Instrucciones de corrección

Una fila por bloqueante que cuenta para el veredicto del gate de origen; un mismo defecto aparece una sola vez.

| # | Archivo:Línea | Dimensión | Severidad | Hallazgo | Acción requerida |
|---|---------------|-----------|-----------|----------|-----------------|
| 1 | skills/epic-generate-stories/evals/evals.json:472 | integration-architecture | MEDIUM | El `not_contains` `"- Imprimir etiquetas de envío"` de TC-018 está literal en `epic_content`; como el skill reescribe `epic.md` (F1 → F2) y `gradeOutput` (`scripts/run-evals.js:1029-1058`) califica también los bloques `=== FILE ===`, el caso falla siempre aunque el skill sea correcto. | Quitar ese `not_contains` de TC-018 (la anotación `STORY-091-exportar-pedidos/story.md — exclusiones heredadas de la épica: 1` de `contains` ya prueba que no se copió), o sustituirlo por una cadena que solo pueda salir del `story.md`. Verificar JSON válido y sin U+FEFF/CR por bytes. |

## Lista blanca de archivos permitidos para modificar

Los siguientes archivos pueden ser modificados al aplicar las correcciones:

- `skills/epic-generate-stories/evals/evals.json` — hallazgo #1

No deben modificarse archivos fuera de esta lista sin previa aprobación.

## Ciclo de corrección

1. Ejecuta `/story-implement STORY-215` (o `/story-implement-tasks STORY-215` si la historia tiene `tasks.md`) para aplicar las correcciones de la tabla de instrucciones.
2. Limita los cambios a los archivos de la lista blanca.
3. Re-ejecuta `/story-code-review STORY-215`.
4. Si el veredicto es `APPROVED`, este archivo se elimina y la historia queda en `CODE-REVIEW/DONE`.
5. Continúa el pipeline (`/story-verify`, `/story-acceptance`) hasta volver a pasar el gate que generó `code-review-report.md`.
