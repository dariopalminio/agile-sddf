---
type: fix-directives
story: STORY-206
title: "Fix Directives: STORY-206"
date: 2026-11-29
max-severity: MEDIUM
round: 1
based-on: code-review-report.md
---

# Fix Directives: STORY-206

## Resumen de bloqueantes

- **Story:** STORY-206 — Implementación y verificación de historias docs sin TDD
- **Veredicto de origen:** `NEEDS-CHANGES` (`code-review-report.md`)
- **Severidad máxima:** MEDIUM
- **Total de hallazgos bloqueantes:** 2
- **Ronda:** 1

## Instrucciones de corrección

Una fila por bloqueante que cuenta para el veredicto del gate de origen; un mismo defecto aparece una sola vez.

| # | Archivo:Línea | Dimensión | Severidad | Hallazgo | Acción requerida |
|---|---------------|-----------|-----------|----------|-----------------|
| 1 | skills/story-verify/SKILL.md:533 | integration-architecture | MEDIUM | La nueva directiva por comando ausente o inválido exige editar `tasks.md`, pero `story-implement-tasks` 2f.3 prohíbe esa escritura. Fallo: historia docs rechazada por un comando inválido → el rework no puede repararlo y VERIFY repite el mismo HIGH | Definir en VERIFY una derivación explícita al escritor del plan antes de volver al ejecutor, conservando el rechazo y la evidencia hasta que la cláusula esté reparada. Si se elige permitir la reparación en el ejecutor, alinear su contrato y sus evals con esa excepción acotada, revisando antes la lista blanca. |
| 2 | docs/guardrails/dod-story-code-review.md:20 | DoD-CODE-REVIEW | MEDIUM | Sin tareas pendientes en `tasks.md` (si existe el archivo): T022 sigue en `[ ]` en `changes/STORY-206-implementacion-y-verificacion-de-historias-docs-sin-tdd/tasks.md:69` y el reporte confirma que faltan resultados manuales | Obtener del humano los resultados de los nueve casos nuevos y las regresiones de `story-implement-tasks`, `story-implement` y `story-verify`; registrar esa evidencia en los artefactos de la historia y cerrar T022 solo con resultados suficientes. Es cierre humano pendiente, no una instrucción para ejecutar evals automáticamente ni editar el guardrail. |

## Lista blanca de archivos permitidos para modificar

Los siguientes archivos pueden ser modificados al aplicar las correcciones:

- `skills/story-verify/SKILL.md` (hallazgo #1).
- `docs/guardrails/dod-story-code-review.md` (hallazgo #2; **solo lectura**: referencia del criterio incumplido, no autoriza modificar ni debilitar el DoD).

No deben modificarse archivos fuera de esta lista sin previa aprobación.

El hallazgo #2 requiere evidencia y cierre humano de T022 en los artefactos de la historia. El ejecutor conserva el pendiente mientras esa evidencia no exista.

## Ciclo de corrección

1. Ejecuta `/story-implement STORY-206` (o `/story-implement-tasks STORY-206` si la historia tiene `tasks.md`) para aplicar las correcciones de la tabla de instrucciones.
2. Limita los cambios a los archivos de la lista blanca.
3. Re-ejecuta `/story-code-review STORY-206`.
4. Si el veredicto es `APPROVED`, este archivo se elimina y la historia queda en `CODE-REVIEW/DONE`.
5. Continúa el pipeline (`/story-verify`, `/story-acceptance`) hasta volver a pasar el gate que generó `code-review-report.md`.
