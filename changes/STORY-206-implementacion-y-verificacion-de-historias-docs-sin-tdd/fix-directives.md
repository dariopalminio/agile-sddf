---
type: fix-directives
story: STORY-206
title: "Fix Directives: STORY-206"
date: 2026-11-29
max-severity: MEDIUM
round: 2
based-on: code-review-report.md
---

# Fix Directives: STORY-206

## Resumen de bloqueantes

- **Story:** STORY-206 — Implementación y verificación de historias docs sin TDD
- **Veredicto de origen:** `NEEDS-CHANGES` (`code-review-report.md`)
- **Severidad máxima:** MEDIUM
- **Total de hallazgos bloqueantes:** 2
- **Ronda:** 2

## Instrucciones de corrección

Una fila por bloqueante que cuenta para el veredicto del gate de origen; un mismo defecto aparece una sola vez.

| # | Archivo:Línea | Dimensión | Severidad | Hallazgo | Acción requerida |
|---|---------------|-----------|-----------|----------|-----------------|
| 1 | skills/story-verify/SKILL.md:515 | code-quality, integration-architecture | MEDIUM | La derivación al autor del plan (repetida en las líneas 535, 630, 669 y 706, y fijada por TC-015/TC-016 en `skills/story-verify/evals/evals.json:683` y `:729`) ofrece `/story-tasking {story_id}` para corregir solo la cláusula `Verificación:` «conservando IDs, estados y el resto del plan». `story-tasking` no tiene ese modo: con `tasks.md` existente solo ofrece `(r) Regenerar` o `(n) No modificar` (`skills/story-tasking/SKILL.md:201-208`) y su plantilla genera todas las tareas en `- [ ]`. Fallo: VERIFY rechaza una historia `docs` porque T002 no tiene `Verificación:` válida → el autor ejecuta `/story-tasking STORY-NNN` → con `(r)` se reescribe `tasks.md` con todas las tareas en `[ ]` y posibles IDs renumerados (se pierden los `[x]` y la fila `tasks.md:<línea>` de las directivas deja de coincidir); con `(n)` la cláusula sigue sin reparar y el siguiente VERIFY repite el mismo HIGH. Reportado por: Tech-Lead-Reviewer (code-quality, MEDIUM), Integration-Reviewer (integration-architecture, MEDIUM). | Sustituir `/story-tasking {story_id}` por una vía que sí conserve el plan: autoría manual, o `/story-analyze {story_id}` (hallazgo tipo G) → `/story-fix-plan {story_id}` (conserva el estado de los checkboxes) → `/story-analyze {story_id}`. Aplicarlo con el mismo texto en las cinco apariciones (515, 535, 630, 669 y 706) y actualizar los `contains` de TC-015/TC-016 de `skills/story-verify/evals/evals.json` (principio 11; ese archivo queda fuera de la lista blanca y requiere confirmación del ejecutor, como en la ronda 1). |
| 2 | docs/guardrails/dod-story-code-review.md:20 | DoD-CODE-REVIEW | MEDIUM | Sin tareas pendientes en `tasks.md` (si existe el archivo): T022 sigue en `[ ]` en `changes/STORY-206-implementacion-y-verificacion-de-historias-docs-sin-tdd/tasks.md:69`; `implement-report.md` confirma que los resultados de los evals manuales no se han registrado. | Obtener del humano los resultados de `npm run test:eval -- story-implement-tasks`, `-- story-implement` y `-- story-verify` (casos nuevos TC-015…TC-018, TC-054…TC-055, TC-012…TC-016 de story-verify y regresiones), registrarlos en `implement-report.md` y cerrar T022 solo con esa evidencia. Es un cierre humano: no ejecutar evals automáticamente ni editar el guardrail. |

## Lista blanca de archivos permitidos para modificar

Los siguientes archivos pueden ser modificados al aplicar las correcciones:

- `skills/story-verify/SKILL.md` (hallazgo #1).
- `docs/guardrails/dod-story-code-review.md` (hallazgo #2; **solo lectura**: referencia del criterio incumplido, no autoriza modificar ni debilitar el DoD).

No deben modificarse archivos fuera de esta lista sin previa aprobación.

## Ciclo de corrección

1. Ejecuta `/story-implement STORY-206` (o `/story-implement-tasks STORY-206` si la historia tiene `tasks.md`) para aplicar las correcciones de la tabla de instrucciones.
2. Limita los cambios a los archivos de la lista blanca.
3. Re-ejecuta `/story-code-review STORY-206`.
4. Si el veredicto es `APPROVED`, este archivo se elimina y la historia queda en `CODE-REVIEW/DONE`.
5. Continúa el pipeline (`/story-verify`, `/story-acceptance`) hasta volver a pasar el gate que generó `code-review-report.md`.
