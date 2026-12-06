---
type: fix-directives
story: STORY-210
title: "Fix Directives: STORY-210"
date: 2026-12-06
max-severity: MEDIUM
round: 1
based-on: code-review-report.md
---

# Fix Directives: STORY-210

## Resumen de bloqueantes

- **Story:** STORY-210 — Corrección de épicas agrupadas
- **Veredicto de origen:** `NEEDS-CHANGES` (`code-review-report.md`)
- **Severidad máxima:** MEDIUM
- **Total de hallazgos bloqueantes:** 2
- **Ronda:** 1

## Instrucciones de corrección

Una fila por bloqueante que cuenta para el veredicto del gate de origen; un mismo defecto aparece una sola vez.

| # | Archivo:Línea | Dimensión | Severidad | Hallazgo | Acción requerida |
|---|---------------|-----------|-----------|----------|-----------------|
| 1 | skills/epic-improve/scripts/epic-improve.js:372 | code-quality | MEDIUM | El mapa `renamed` (declarado en la línea 419 y escrito en la 615) se indexa por el literal del encabezado, no por la línea. Con un literal repetido, el segundo `formato-feature` se redirige al encabezado que el primero ya corrigió. Fallo: `### Compras - Pedidos - Cancelar` en las líneas 17 y 19, con D-1 y D-2 `formato-feature` → D-2 queda «Ya resuelto» y la línea 19 sigue mal formada. Con `D-1=A-B-C` y `D-2=X-Y-Z` sobre dos `### Cancelar:` → `C-02 ### A-B-C: → ### X-Y-Z:` pisa D-1 y `apply` termina en `VERIFY_FAILED` | Indexar las correcciones por índice de línea (p. ej. `Map<idx, heading>`, o seguir el literal solo si `línea <n>` coincide con la línea renombrada), sin romper el caso `formato-feature` + `feature-sin-historias` de la misma línea. Añadir a `test/epic-improve.test.js` una prueba con dos `formato-feature` del mismo literal (con y sin respuestas del PO) |
| 2 | docs/guardrails/dod-story-code-review.md:20 | DoD-CODE-REVIEW | MEDIUM | Sin tareas pendientes en `tasks.md` (si existe el archivo): `tasks.md:64` (T023) sigue en `- [ ]` | Un humano ejecuta los evals de T023 (`npm run test:eval -- epic-improve` TC-009…TC-012 y `npm run test:eval -- epic-refine` TC-030, TC-031, TC-001) y la marca `[x]` en `tasks.md` con el resultado. Si se decide no ejecutarlos, se saca T023 del alcance de la historia de forma explícita |

## Lista blanca de archivos permitidos para modificar

Los siguientes archivos pueden ser modificados al aplicar las correcciones:

- `skills/epic-improve/scripts/epic-improve.js` — hallazgo #1
- `test/epic-improve.test.js` — hallazgo #1 (prueba que exige la acción)
- `changes/STORY-210-correccion-de-epicas-agrupadas/tasks.md` — hallazgo #2 (el DoD, `docs/guardrails/dod-story-code-review.md`, no se modifica)

No deben modificarse archivos fuera de esta lista sin previa aprobación.

## Ciclo de corrección

1. Ejecuta `/story-implement STORY-210` (o `/story-implement-tasks STORY-210` si la historia tiene `tasks.md`) para aplicar las correcciones de la tabla de instrucciones.
2. Limita los cambios a los archivos de la lista blanca.
3. Re-ejecuta `/story-code-review STORY-210`.
4. Si el veredicto es `APPROVED`, este archivo se elimina y la historia queda en `CODE-REVIEW/DONE`.
5. Continúa el pipeline (`/story-verify`, `/story-acceptance`) hasta volver a pasar el gate que generó `code-review-report.md`.
