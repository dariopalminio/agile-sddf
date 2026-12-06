---
type: fix-directives
story: STORY-210
title: "Fix Directives: STORY-210"
date: 2026-12-06
max-severity: HIGH
round: 4
based-on: verify-report.md
---

# Fix Directives: STORY-210

## Resumen de bloqueantes


- **Story:** STORY-210 — Corrección de épicas agrupadas
- **Veredicto de origen:** `NEEDS-CHANGES` (`verify-report.md`)
- **Severidad máxima:** HIGH
- **Total de hallazgos bloqueantes:** 1
- **Ronda:** 4

## Instrucciones de corrección


Una fila por bloqueante que cuenta para el veredicto del gate de origen; un mismo defecto aparece una sola vez.

| # | Archivo:Línea | Dimensión | Severidad | Hallazgo | Acción requerida |
|---|---------------|-----------|-----------|----------|-----------------|
| 1 | docs/guardrails/dod-story-verify.md:18 | verify-defect | HIGH | La suite completa `npm test` pasa sin fallos ? S097-UT-011 supera 5.000 ms en dos ejecuciones | Haz pasar: S097-UT-011 (`test/memory-system.test.js:894`) en `npm test`; investiga primero el entorno y la causa. |

## Lista blanca de archivos permitidos para modificar


Los siguientes archivos pueden ser modificados al aplicar las correcciones:

Vacía: ningún defecto de esta verificación apunta a un archivo del repositorio. El ejecutor confirma (interactivo) o registra (--auto) cada archivo existente que modifique.

No deben modificarse archivos fuera de esta lista sin previa aprobación.

## Ciclo de corrección


1. Ejecuta `/story-implement STORY-210` (o `/story-implement-tasks STORY-210` si la historia tiene `tasks.md`) para aplicar las correcciones de la tabla de instrucciones.
2. Limita los cambios a los archivos de la lista blanca.
3. Re-ejecuta `/story-code-review STORY-210`.
4. Si el veredicto es `APPROVED`, este archivo se elimina y la historia queda en `CODE-REVIEW/DONE`.
5. Continúa el pipeline (`/story-verify`, `/story-acceptance`) hasta volver a pasar el gate que generó `verify-report.md`.
