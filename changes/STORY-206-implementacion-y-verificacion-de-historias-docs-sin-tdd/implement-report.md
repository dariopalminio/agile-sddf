---
type: implement-report
id: STORY-206
slug: STORY-206-implement-report
title: "Implement Report: Implementación y verificación de historias docs sin TDD"
story: STORY-206
created: 2026-11-29
updated: 2026-11-29
---

# Reporte de Implementación: Implementación y verificación de historias docs sin TDD

## Resumen

| Métrica | Valor |
|---|---|
| Historia | STORY-206 |
| Ejecución | Rework de `/story-code-review`, ronda 2 (`/story-implement-tasks`) |
| Total de tareas | 23 |
| Tareas completadas en esta ejecución | 0 |
| Tareas bloqueadas | 0 |
| Tareas omitidas (ya completadas antes) | 22 |
| Tareas pendientes | 1 (T022, diferida al humano) |
| Pruebas deterministas | 580/580; `npm run verify:repository` código 0 |
| Fecha de implementación | 2026-11-29 |

**Estado:** ⚠️ Implementación completada con DoD-ERRORs pendientes: `story.md` queda en `IMPLEMENT/IN-PROGRESS`.

La historia es `kind: feat`: no aplica la vía ligera de ADR-0024 y no se generaron tests por tarea, porque esta ronda no tenía tareas de código pendientes. El trabajo de la ronda es la corrección #1 de `fix-directives.md` y la regresión de sus evals.

---

## Tabla de Estado por Tarea

| ID | Descripción | Estado | Archivos generados |
|---|---|---|---|
| T001…T021 | Superficie de cambio, evals, skills, READMEs, requisitos y verificación | ✓ completado (ejecución anterior) | — |
| T022 | Pedir al humano los resultados de `npm run test:eval` de los tres skills y registrarlos | ⚠️ pendiente — el usuario indicó «Not yet, leave it pending» | — |
| T023 | `graphify update .` | ✓ completado (ejecución anterior); repetido en esta ronda | — |

---

## Ciclo de corrección — ronda 1

- **Origen:** `fix-directives.md` (max-severity: MEDIUM) — 2 hallazgos bloqueantes, procedentes de `code-review-report.md`.

| # | Archivo:Línea | Dimensión | Acción requerida | Archivos tocados | Estado |
|---|---|---|---|---|---|
| 1 | skills/story-verify/SKILL.md:533 | integration-architecture | Reparación del plan por su autor antes del rework | skills/story-verify/SKILL.md, skills/story-verify/evals/evals.json | ✓ aplicado |
| 2 | docs/guardrails/dod-story-code-review.md:20 | DoD-CODE-REVIEW | Obtener y registrar los resultados humanos de evals y cerrar T022 con evidencia | — | ⚠️ sin evidencia: el usuario indicó dejar T022 pendiente |

---

## Correcciones de fix-directives.md (ronda 2)

- **Origen:** `/story-code-review` (`code-review-report.md`), max-severity MEDIUM, 2 hallazgos bloqueantes.

| # | Archivo:Línea | Severidad | Resultado |
|---|---|---|---|
| 1 | skills/story-verify/SKILL.md:515 | MEDIUM | 💻 corregido: skills/story-verify/SKILL.md, skills/story-verify/evals/evals.json |
| 2 | docs/guardrails/dod-story-code-review.md:20 | MEDIUM | ⚠️ sin evidencia: T022 sigue en `[ ]` por decisión del usuario; el guardrail es de solo lectura y no se modificó |

**Archivos corregidos:** `skills/story-verify/SKILL.md`, `skills/story-verify/evals/evals.json`
**Hallazgos omitidos por archivo inexistente:** ninguno

**Corrección #1.** La ruta de reparación del plan ya no ofrece `/story-tasking`, que regenera `tasks.md` entero con todas las tareas en `[ ]`. Ahora el autor del plan corrige la cláusula `Verificación:` a mano o con `/story-analyze` → `/story-fix-plan` (que conserva IDs y checkboxes, `skills/story-fix-plan/SKILL.md:79-85`) y revalida con `/story-analyze`.

- La ruta se define una sola vez, en el bloque «Ruta de reparación del plan» del Paso 6, junto a `$PLAN_REPAIR_TASKS`. Las cinco apariciones (`{recommendations}`, `Fix` del defecto 6d, primer paso de las directivas generadas, 7a y consola 7b) reproducen el mismo texto. Así se atiende también el LOW de duplicación.
- Cada aparición avisa de que, con `APPROVED`, `/story-analyze` deja `story.md` en `PLAN/DONE` y `fix-directives.md` sigue disparando el rework. Así se atienden los dos LOW sobre la secuencia de estados.

**Lista blanca recibida:**

- `skills/story-verify/SKILL.md` — hallazgo #1.
- `docs/guardrails/dod-story-code-review.md` — hallazgo #2; **solo lectura**.

### Archivos fuera de lista blanca

| Archivo | Motivo | Resolución |
|---|---|---|
| skills/story-verify/evals/evals.json | Principio 11: TC-015/TC-016 fijaban `/story-tasking STORY-TEST` | confirmado (interactivo): el usuario autorizó la edición. Se editó antes que `SKILL.md` (evals primero) |

Cambios en `evals.json`, versión `1.5.0` → `1.5.1`:

- TC-015 y TC-016 esperan `/story-fix-plan STORY-TEST` y `PLAN/DONE` en lugar de `/story-tasking STORY-TEST`.
- Añaden `/story-tasking STORY-TEST` a `not_contains`.
- Sus instrucciones describen la ruta nueva.
- TC-001…TC-014 sin cambios; 16 IDs únicos.

No se tocaron los LOW restantes de la revisión (2f de `story-implement-tasks`, CR en `design.md`, edición del DoD IMPLEMENT en `f09bdacf`, lista de solo lectura del texto común). Quedan fuera de la lista blanca y no bloquean.

---

## Verificación realizada

| Comprobación | Resultado | Evidencia |
|---|---|---|
| JSON de story-verify | ✓ | `JSON.parse` correcto; versión 1.5.1; 16 IDs únicos (TC-001…TC-016) |
| Referencias residuales | ✓ | `grep "story-tasking" skills/story-verify/SKILL.md` → solo la advertencia del bloque canónico, sin `{story_id}` |
| Caracteres invisibles | ✓ | Barrido por punto de código con Node en los dos archivos editados: sin BOM, controles invisibles/bidi ni ESC; finales de línea LF |
| npm run verify:repository | ✓ código 0 | `.tmp/story-implement/STORY-206/verify-repository-r2.log`: 580 pruebas, 0 fallos, smoke del tarball en 4 runtimes |
| graphify update . | ✓ código 0 | `.tmp/story-implement/STORY-206/graphify-update-r2.log`: 19167 nodos, 21238 aristas |
| Evals LLM | ⚠️ diferidos al humano | No ejecutados (principio 14). TC-015/TC-016 cambian y se suman a los resultados que deberá registrar T022 |

---

## Cumplimiento DoD — Fase IMPLEMENT

Fuente: `docs/guardrails/dod-story-implement.md`, `enforcement: error`.

| # | Criterio | Estado | Evidencia / Justificación |
|---|---|---|---|
| 1 | Escenarios Gherkin pasan | ⚠️ | Correspondencia en fuentes y evals; requiere ejecución de evals LLM, diferida al humano |
| 2 | Criterios no funcionales verificados | ⚠️ | CNF-3 (gate) aprobado; CNF-1/CNF-2 dependen de los evals LLM diferidos |
| 3 | Comportamiento coincide con `design.md` | ✓ | La corrección mantiene D-9 (VERIFY no repara el plan) y su integración con D-4/D-8 |
| 4 | Sin regresiones | ⚠️ | 580 pruebas deterministas pasan; regresión LLM no ejecutada |
| 5 | Convenciones de la constitución | ✓ | Evals primero, español, fuente en `skills/`, sin delegación anidada |
| 6 | Sin código comentado ni TODO sin issue | ✓ | No se añadieron |
| 7 | Sin variables, imports o funciones sin usar | ✓ | `$PLAN_REPAIR_TASKS` sigue con consumidores en 6c, 6d, 6h y 7 |
| 8 | Linter y formateador | ⚠️ | Gate aprobado; no hay formateador Markdown configurado |
| 9 | Dependencias nuevas aprobadas | ✓ | Sin dependencias nuevas |
| 10 | `skill-master` para skills nuevos | ✓ | No se crean skills |
| 11 | Skills nuevos en `package.json` | ✓ | No aplica |
| 12 | `gr-ai-security-checklist` | ✓ | Sin caracteres ocultos ni órdenes externas nuevas |
| 13 | `gr-code-security-checklist` | ✓ | Sin scripts, credenciales ni dependencias |
| 14 | `gr-skill-creation-checklist` | ❌ | Incumplimiento heredado: `SKILL.md` debe tener < 500 líneas (`wc -l`, error). Hoy: story-implement-tasks 1007, story-implement 1371, story-verify 727 (+2 en esta ronda). No se debilitó el guardrail ni se reorganizaron los skills |
| 15 | Skills críticos con evals | ✓ | Inventarios presentes; el editado sigue válido |
| 16 | Casos ejecutados y evaluados | ⚠️ | El propio criterio difiere al humano los evals LLM; gate determinista ejecutado |
| 17 | Tareas de `tasks.md` en `[x]` | ⚠️ | T022 en `[ ]` por decisión del usuario; su nota la declara no bloqueante para IMPLEMENT/DONE |
| 18 | Contratos y documentación actualizados | ✓ | La ruta de reparación se documenta en el skill, en el defecto, en las directivas generadas y en la consola |
| 19 | Decisiones no previstas en `design.md` | ⚠️ | `design.md` aún no recoge `$PLAN_REPAIR_TASKS` ni la ruta (LOW de la revisión); queda fuera de la lista blanca |
| 20 | CHANGELOG si aplica | ✓ | Reservado para SHIP |
| 21 | CI build, tests y lint | ⚠️ | Gate local equivalente aprobado; sin CI remoto |
| 22 | Sin secretos ni credenciales | ✓ | Ninguno |
| 23 | Variables de entorno documentadas | ✓ | Sin variables nuevas |
| 24 | Reversión sin pérdida de datos | ✓ | Cambios de texto |

**Resumen:** 14/24 criterios ✓, 9 ⚠️ y 1 ❌. El criterio 14 bloquea la transición: `story.md` queda en `IMPLEMENT/IN-PROGRESS`. No se actualizó el checklist de la épica.

---

## Pendientes

1. **T022 (bloquea CODE-REVIEW):** ejecutar `npm run test:eval -- story-implement-tasks`, `-- story-implement` y `-- story-verify` y registrar aquí los resultados, incluidos TC-015/TC-016 de story-verify, antes de marcar T022.
2. **Criterio 14 del DoD IMPLEMENT:** tamaño heredado de los tres `SKILL.md`. Hace falta una decisión humana: reorganizarlos en otra historia o aceptar el incumplimiento. Sin esa decisión, la historia no pasa a `IMPLEMENT/DONE` por este skill.
3. Con la historia en `IMPLEMENT/DONE`, repetir `/story-code-review STORY-206`.

Los tests y evals deben ejecutarse manualmente con el runner del proyecto.
