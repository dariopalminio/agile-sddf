---
type: code-review-report
story: STORY-206
title: "Code Review Report: Implementación y verificación de historias docs sin TDD"
verdict: NEEDS-CHANGES
date: 2026-11-29
max-severity: MEDIUM
reviewers:
  - tech-lead-reviewer
  - product-owner-reviewer
  - integration-reviewer
  - security-reviewer
---

# Code Review Report: STORY-206

## Veredicto

**Veredicto:** `NEEDS-CHANGES` — 2 hallazgo(s) bloqueante(s) (severidad máxima: MEDIUM).

El bloqueante de integración de la ronda 1 está resuelto: VERIFY ya no manda al ejecutor editar `tasks.md`, sino que deriva al autor del plan. Pero esa derivación nombra `/story-tasking` como vía que conserva IDs y estados, una capacidad que ese skill no tiene. Además, T022 sigue pendiente y el DoD CODE-REVIEW exige que no queden tareas sin cerrar. 1 hallazgo(s) reportado(s) por más de un revisor se fusionaron.

## Resumen

| Campo | Valor |
|-------|-------|
| Historia | STORY-206 — Implementación y verificación de historias docs sin TDD |
| Severidad máxima detectada | MEDIUM |
| Revisores | Tech-Lead-Reviewer, Product-Owner-Reviewer, Integration-Reviewer, Security-Reviewer |
| testcases.md | ⏭️ no encontrado — ejecuta /story-testcases para generar la especificación canónica |
| Guía de revisión | ✓ REVIEW.md |
| Hallazgos preexistentes | ✓ clasificación aplicada (base: origin/main@e565d93) — sin hallazgos PREEXISTENTE |
| Control de LOW | tope 5 LOW por revisor (REVIEW.md) · 0 LOW arrastrados de la ronda anterior omitidos (líneas sin cambios) |
| Fecha | 2026-11-29 |

---

## Hallazgos por dimensión

### Calidad de Código (Tech-Lead-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| MEDIUM | skills/story-verify/SKILL.md:515 | **[bloqueante]** La derivación nueva (repetida en las líneas 535, 630, 669 y 706, y fijada por TC-015/TC-016 en `skills/story-verify/evals/evals.json:683` y `:729`) ofrece `/story-tasking {story_id}` para que el autor del plan corrija «exclusivamente la cláusula `Verificación:`… conservando IDs, estados y el resto del plan». `story-tasking` no tiene esa capacidad: con `tasks.md` existente solo ofrece regenerar todo el archivo o no modificarlo (`skills/story-tasking/SKILL.md:201-208`), en modo Agent guarda sin confirmar (`skills/story-tasking/SKILL.md:77`) y su plantilla genera todas las tareas en `- [ ]`. El skill que repara `tasks.md` de forma acotada con el estado de checkboxes intacto es `/story-fix-plan` (`skills/story-fix-plan/SKILL.md:85`), alimentado por `/story-analyze` (tipo G). Fallo: historia `kind: docs` con T001 y T002 en `[x]` y T002 sin `Verificación:` → el autor sigue la recomendación `/story-tasking STORY-X`; con (r) `tasks.md` se reescribe entero con tareas `[ ]` (estados perdidos y posibles IDs renumerados, que ya no coinciden con la fila `tasks.md:<línea>` de `fix-directives.md`); con (n) la cláusula sigue sin reparar y el siguiente VERIFY repite el mismo HIGH. Reportado por: Tech-Lead-Reviewer (code-quality, MEDIUM), Integration-Reviewer (integration-architecture, MEDIUM). | Sustituir `/story-tasking {story_id}` por autoría manual o `/story-analyze` → `/story-fix-plan` → `/story-analyze`. Alinear las cinco apariciones y los `contains` de TC-015/TC-016 con la vía elegida |
| LOW | skills/story-verify/SKILL.md:630 | La instrucción de reparación del plan se redacta cinco veces con variantes (515, 535, 630, 669, 706): «autoría manual» frente a «a mano», «conservando» frente a «preserva», y la consola de 706 omite la autoría manual. Un ajuste futuro de la ruta exige editar cinco frases sin una fuente común. | Definir la ruta una vez (p. ej. junto a `$PLAN_REPAIR_TASKS` en la línea 444) y que las demás apariciones la referencien o la reproduzcan literal. |
| LOW | skills/story-verify/SKILL.md:515 | La ruta no avisa de que `/story-analyze` con `APPROVED` deja `story.md` en `PLAN/DONE` (`skills/story-analyze/SKILL.md:532`), retrocediendo desde `IMPLEMENT/TODO`. El ejecutor acepta `PLAN/DONE` y `fix-directives.md` sigue disparando el rework, así que no rompe el flujo, pero el retroceso de estado no se documenta. | Mencionar en la recomendación que tras la revalidación la historia queda en `PLAN/DONE` y que el rework continúa por la presencia de `fix-directives.md`. |

Los LOW de la ronda anterior no se repiten.

---

### Cobertura de Requisitos (Product-Owner-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| — | — | Todos los escenarios Gherkin cubiertos | — |

Los cinco escenarios siguen trazados a fuentes y evals: AC-1 → story-implement-tasks TC-015 y story-verify TC-012; AC-2 → story-implement TC-054; AC-3 → story-verify TC-013; AC-4 → story-implement-tasks TC-017; AC-5 → story-implement-tasks TC-016; CNF-2 → TC-018, TC-055 y TC-014. El rework (`f09bdacf`) solo cambia la rama «comando ausente o inválido» de `skills/story-verify/SKILL.md`, que no figura en ningún AC. TC-015 y TC-016 de story-verify cubren el comportamiento añadido (principio 11).

---

### Integración y Arquitectura (Integration-Reviewer)

El MEDIUM de la ronda 1 (`skills/story-verify/SKILL.md:533`) está resuelto: VERIFY deriva al autor del plan de forma coherente en las cinco apariciones y la prohibición de `story-implement-tasks` 2f.3 sigue intacta. Su MEDIUM nuevo sobre `/story-tasking` se fusionó en Calidad de Código.

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| LOW | skills/story-implement-tasks/SKILL.md:481-489 | 2f no tiene una regla explícita para una fila `verify-defect` cuyo `Archivo:Línea` es `tasks.md`. Esa fila existe y está en la lista blanca, porque 6h.2 la incluye. El paso 3 (485) manda aplicar la `Acción requerida` en ese archivo, y 2f.3 (489) prohíbe modificar `tasks.md`. La exclusión solo está implícita. Además, en 3.0 (516) una tarea `[x]` sin comando válido da `—` y no `❌`. Así, si se ejecuta el rework antes de reparar el plan, la historia llega a `IMPLEMENT/DONE` y VERIFY repite el mismo HIGH | Añadir en 2f.1 que una fila sobre `tasks.md` no se aplica, porque la repara el autor del plan, y se registra como evidencia. Valorar que 3.0 muestre un aviso cuando `fix-directives.md` señala una reparación del plan pendiente |
| LOW | skills/story-verify/SKILL.md:669 | Según 669, «se mantienen `NEEDS-CHANGES`, `IMPLEMENT/TODO` … hasta repetir los gates». Pero la ruta prescrita pasa por `/story-analyze`, que con APPROVED escribe `PLAN/DONE` sin mirar el estado de entrada (`skills/story-analyze/SKILL.md:529-532`). La historia sale de `IMPLEMENT/TODO` y no queda documentado. Converge igualmente, porque la presencia de `fix-directives.md` dispara 2f desde `PLAN/DONE` | Documentar en la derivación que la revalidación deja la historia en `PLAN/DONE` y que el rework sigue por la presencia de `fix-directives.md` |
| LOW | changes/STORY-206-implementacion-y-verificacion-de-historias-docs-sin-tdd/design.md:306-308 | `design.md` no recoge la corrección: `$PLAN_REPAIR_TASKS`, la derivación al autor del plan y el cambio de consola de 7a/7b (D-9 e Interfaces). Tampoco recoge story-verify v1.5.0 con TC-015/TC-016: D-12 y el contrato 11 siguen fijando v1.4.0 y TC-012…TC-014. La verificación de T004 (`tasks.md:33`, `version === '1.4.0'`) fallaría hoy si se volviera a ejecutar | Registrar un CR en `design.md` con la derivación y la nueva versión de los evals |
| LOW | docs/guardrails/dod-story-implement.md:40 | El commit f09bdacf modifica el texto de un criterio del DoD IMPLEMENT. Eso contradice el Non-Goal de `design.md:84` y el contrato 13 / T019 (`tasks.md:66`), y queda fuera de la lista blanca de `fix-directives.md`. `implement-report.md` lo atribuye a una edición concurrente del usuario. La forma (`- [ ]`) se conserva y ningún skill que resuelve el DoD se rompe | Registrar la decisión humana como CR o sacarla a un commit propio, fuera del alcance de STORY-206 |

---

### Seguridad (Security-Reviewer)

**Fuentes de checklist:** `docs/guardrails/gr-ai-security-checklist.md`, `docs/guardrails/gr-code-security-checklist.md` (49 reglas evaluadas)

| Severidad | Archivo:Línea | Regla | Descripción | Recomendación |
|-----------|---------------|-------|-------------|---------------|
| LOW | skills/story-verify/SKILL.md:116 | docs/guardrails/gr-ai-security-checklist.md:68 | El texto común ADR-0024 (también en `skills/story-implement-tasks/SKILL.md:144`) ejecuta el comando de `Verificación:` «tal cual» y lo llama «de solo lectura», pero ningún ejecutor comprueba que pertenezca a la lista de solo lectura que fija `skills/story-tasking/SKILL.md:106`. Si alguien edita `tasks.md` a mano después de `/story-analyze`, sobre todo en `--auto`, el ejecutor lanzaría un comando que escribe en el repositorio sin confirmación previa. Lo sigue mediando el sistema de permisos del runtime. | Antes de ejecutar, contrastar el comando con la lista de solo lectura de story-tasking. Si no encaja, registrar `no ejecutable: fuera de la lista de solo lectura` en lugar de ejecutarlo. |

La comprobación por bytes de `ai-no-hidden-characters` (comando PCRE del checklist en Git Bash y barrido con Node) no encuentra caracteres invisibles, BOM ni secuencias inválidas en los 13 archivos del alcance.

---

### Nota de Tamaño de Cambio

⚠️ Nota informativa: tamaño de cambio elevado (13 archivos modificados). Considera ejecutar /story-split antes de futuras historias similares para reducir el alcance. Esta nota es informativa y no afecta la decisión de este review.

---

### Cobertura de Casos de Prueba (testcases.md)

⏭️ testcases.md no encontrado — análisis de cobertura omitido. Considera ejecutar /story-testcases para generar la especificación canónica de pruebas.

---

## Siguiente acción

Ejecuta `/story-implement STORY-206` para atender las directivas de la ronda 2. Alternativa (tasks.md presente): `/story-implement-tasks STORY-206`. El hallazgo #2 (T022) requiere los resultados de los evals manuales del humano; esta revisión no los sustituye. Después, repite `/story-code-review STORY-206` cuando la historia vuelva a `IMPLEMENT/DONE`.

---

## Cumplimiento DoD — Fase CODE-REVIEW

Fuente: `docs/guardrails/dod-story-code-review.md`, `enforcement: error`.

| # | Criterio | Estado | Severidad | Evidencia |
|---|----------|--------|-----------|-----------|
| 1 | Se cumplen los estándares del proyecto (`constitution.md`) | ❌ | MEDIUM | Cubierto por Tech-Lead-Reviewer: skills/story-verify/SKILL.md:515 |
| 2 | Cada escenario Gherkin tiene correspondencia en el código | ✓ | — | Product-Owner-Reviewer: informe válido sin hallazgos |
| 3 | Los componentes respetan la arquitectura de `design.md` | ❌ | MEDIUM | Cubierto por Integration-Reviewer: skills/story-verify/SKILL.md:515 |
| 4 | Sin tareas pendientes en `tasks.md` (si existe el archivo) | ❌ | MEDIUM | tasks.md:69 (T022 en `[ ]`) |
| 5 | Metadatos frontmatter de `story.md` están completos y correctos | ✓ | — | Campos requeridos presentes; `id` y `slug` coinciden con el directorio |

**Resumen:** 2/5 criterios ✓. Los criterios 1 y 3 citan el mismo hallazgo fusionado, que entra una sola vez en `fix-directives.md`; el criterio 4 es el hallazgo DoD-CODE-REVIEW #2.
