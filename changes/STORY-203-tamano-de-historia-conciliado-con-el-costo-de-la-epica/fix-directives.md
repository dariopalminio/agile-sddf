---
type: fix-directives
story: STORY-203
title: "Fix Directives: STORY-203"
date: 2026-11-29
max-severity: MEDIUM
round: 1
based-on: code-review-report.md
---

# Fix Directives: STORY-203

## Resumen de bloqueantes

- **Story:** STORY-203 — Tamaño de historia conciliado con el costo de la épica
- **Veredicto de origen:** `NEEDS-CHANGES` (`code-review-report.md`)
- **Severidad máxima:** MEDIUM
- **Total de hallazgos bloqueantes:** 1
- **Ronda:** 1

## Instrucciones de corrección

Una fila por bloqueante que cuenta para el veredicto del gate de origen; un mismo defecto aparece una sola vez.

| # | Archivo:Línea | Dimensión | Severidad | Hallazgo | Acción requerida |
|---|---------------|-----------|-----------|----------|-----------------|
| 1 | skills/story-evaluation/examples/example-rechazar.md:161 | code-quality, integration-architecture | MEDIUM | La historia cambia la rúbrica de S (D-5, Regla-3): un Esquema con `Ejemplos` cuenta como un escenario y sus filas nunca llevan S a 1. Pero el Caso B del ejemplo de referencia del mismo skill sigue puntuando S con el conteo que se retira: «6 filas en Ejemplos + múltiples módulos = ≥6 escenarios efectivos» (línea 161; también en la recomendación de S de la línea 182). `skills/story-evaluation/SKILL.md:406` lo anuncia como «fila 2: I, E, S = 1» y el contexto de TC-008 dice «S=1». El ejemplo era coherente con la rúbrica anterior y la contradice por este cambio; `design.md` no lo incluye en «Componentes afectados». Fallo: al evaluar el Caso B (3 escenarios, uno de ellos un Esquema con 6 filas de `Ejemplos`) con la rúbrica nueva de `SKILL.md:351-361`, S da 2. Sin embargo, el ejemplo de referencia documenta S = 1 por contar filas como escenarios, la regla contraria a AC-4, con la misma forma de entrada que TC-015. Reportado por: Tech-Lead-Reviewer (code-quality, MEDIUM), Integration-Reviewer (integration-architecture, LOW). | Puntuar S del Caso B con la rúbrica nueva. Son 3 escenarios, nivel 3, que la tabla de 6 filas baja como máximo a 2. Hay que corregir la fila S de la Fase 2 (línea 161), `**S – Small:**` de `#### Resultado Final` (línea 173) y la recomendación de S (línea 182), y recalcular `INVEST_Score` (línea 164), `FINVEST Score` y la nota de veto (línea 176: 2 dimensiones con score = 1, no 3). El veredicto sigue siendo `NEEDS-REFINEMENT` por la fila 2 (I, E = 1). Para mantener la coherencia, actualizar también `skills/story-evaluation/SKILL.md:406` («fila 2: I, E = 1») y el `context` de TC-008 en `skills/story-evaluation/evals/evals.json:158` («S=1»). Ambos archivos están fuera de la lista blanca, así que el ejecutor pide aprobación antes de tocarlos. Si se decide no corregirlo en esta historia, registrarlo como CR en `design.md`. |

## Lista blanca de archivos permitidos para modificar

Los siguientes archivos pueden ser modificados al aplicar las correcciones:

- `skills/story-evaluation/examples/example-rechazar.md` — hallazgo #1

No deben modificarse archivos fuera de esta lista sin previa aprobación.

## Ciclo de corrección

1. Ejecuta `/story-implement STORY-203` (o `/story-implement-tasks STORY-203` si la historia tiene `tasks.md`) para aplicar las correcciones de la tabla de instrucciones.
2. Limita los cambios a los archivos de la lista blanca.
3. Re-ejecuta `/story-code-review STORY-203`.
4. Si el veredicto es `APPROVED`, este archivo se elimina y la historia queda en `CODE-REVIEW/DONE`.
5. Continúa el pipeline (`/story-verify`, `/story-acceptance`) hasta volver a pasar el gate que generó `code-review-report.md`.
