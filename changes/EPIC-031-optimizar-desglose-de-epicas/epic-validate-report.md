---
type: epic-validate
id: EPIC-031
slug: EPIC-031-optimizar-desglose-de-epicas-validate-report
title: "Epic validate: Optimizar el desglose de épicas en historias"
epic: EPIC-031
verdict: BLOCKED
created: 2026-12-03
updated: 2026-12-03
related:
  - EPIC-031-optimizar-desglose-de-epicas
---
<!-- Referencias -->
[[EPIC-031-optimizar-desglose-de-epicas]]

# Validación de épica: Optimizar el desglose de épicas en historias

## Veredicto

**Veredicto:** `BLOCKED` — falta evidencia: OPE-03
Gateway: si la épica está en `VALIDATE`, `APPROVED` la deja en `VALIDATE/DONE` y otro veredicto la devuelve a `DEVELOP/IN-PROGRESS` (Paso 5b).

## Resumen

| Métrica | Valor |
|---|---|
| Épica | EPIC-031 (`changes/EPIC-031-optimizar-desglose-de-epicas/epic.md`) |
| Historias terminadas | 6 |
| Historias canceladas | 0 |
| Historias no terminales | 0 |
| Análisis de la épica | `APPROVED` |
| Smoke tests | 5/5 (modo `manual`) |
| Fecha | 2026-12-03 |
| Template de reporte | `skills/epic-validate/assets/epic-validate-report-template.md` |

## Comprobaciones

| ID | Comprobación | Resultado | Evidencia |
|---|---|---|---|
| EST-01 | Cierre de las historias | cumple | 6 terminadas · 0 canceladas · 0 no terminales |
| EST-02 | Análisis de la épica | cumple | `changes/EPIC-031-optimizar-desglose-de-epicas/epic-analyze-report.md` · `APPROVED` · `2026-11-28` |
| OPE-01 | Smoke tests de la épica | cumple | 5 aprobados · 0 fallidos · 0 no ejecutables · 0 sin evidencia |
| OPE-02 | verify:release | cumple | `npm run verify:release` · pasa (1.3 s) |
| OPE-03 | DoD de validación de épica | bloqueada | 2 cumplidos · 0 incumplidos · 1 sin evidencia |
| OPE-04 | Suites de nivel épica | no ejecutada | solo en --mode auto |

## Historias de la épica

| ID | Status | Substatus | Ubicación | Clasificación |
|---|---|---|---|---|
| STORY-202 | `DELIVER` | `DONE` | activa | terminada |
| STORY-203 | `DELIVER` | `DONE` | activa | terminada |
| STORY-204 | `DELIVER` | `DONE` | activa | terminada |
| STORY-205 | `DELIVER` | `DONE` | activa | terminada |
| STORY-206 | `DELIVER` | `DONE` | activa | terminada |
| STORY-207 | `DELIVER` | `DONE` | activa | terminada |

## Smoke tests de la épica

Modo: `manual` (por defecto)

| SMOKE | Nombre | Resultado | Fuente de evidencia | Historia dueña |
|---|---|---|---|---|
| SMOKE-1 | `Reagrupar historias planificadas que cambian el mismo skill` | aprobado | reporte: `changes/STORY-202-revision-del-desglose-al-generar-historias/verify-report.md` (verdict: APPROVED) | `STORY-202` |
| SMOKE-2 | `Historia grande por decisión del PO` | aprobado | reporte: `changes/STORY-203-tamano-de-historia-conciliado-con-el-costo-de-la-epica/verify-report.md` (verdict: APPROVED) | `STORY-203` |
| SMOKE-3 | `Aviso de sobre-desglose` | aprobado | reporte: `changes/STORY-204-aviso-de-sobre-desglose-en-epic-analyze/verify-report.md` (verdict: APPROVED) | `STORY-204` |
| SMOKE-4 | `Historia docs por la vía ligera` | aprobado | reporte: `changes/STORY-205-planificacion-de-historias-docs-sin-testcases-md/verify-report.md` (verdict: APPROVED) | `STORY-205`, `STORY-206` |
| SMOKE-5 | `Historia feat con el recorrido completo` | aprobado | reporte: `changes/STORY-205-planificacion-de-historias-docs-sin-testcases-md/verify-report.md` (verdict: APPROVED) | `STORY-205` |

## DoD de validación de épica

| # | Criterio | Estado | Evidencia |
|---|---|---|---|
| 1 | `El gate determinista del repositorio pasa: npm run verify:repository` | cumplido | ejecución: `npm run verify:repository` · código 0 (103.3 s) |
| 2 | `Cada smoke test que ningún eval cubre de punta a punta se recorrió a mano y su resultado quedó registrado` | sin evidencia | deducción a pedido del mantenedor, sin ejecutar pruebas: `SMOKE-4` encadena `/story-plan`, `/story-implement-tasks`, `/story-code-review` y `/story-verify`, y ningún eval recorre esa cadena de punta a punta; ningún artefacto de la épica ni de sus historias registra su recorrido manual, y `design.md` de `STORY-206` deja el riesgo `CR-001` pendiente «hasta SMOKE-4 en /epic-validate» |
| 3 | `Los criterios de salida (CS-N) de la épica se cumplen en su totalidad (donde N es el número de criterio de salida)` | cumplido | deducción a pedido del mantenedor, sin ejecutar pruebas: CS-1 → el `git grep` del criterio devuelve 13 archivos y todas sus líneas nombran `docs`; «Tipos de Story» de `docs/guides/flight-leves-model.md` define Docs, `skills/story-creation/SKILL.md:280` ofrece `docs` y `docs/domains/domain-story-lifecycle.md:133-134` describe la vía ligera en `PLAN` e `IMPLEMENT`. CS-2…CS-5 → sus historias dueñas (`STORY-202`…`STORY-206`) están en `DELIVER/DONE` con `verify-report.md` `APPROVED`. CS-6 → los 11 FR citados existen en `docs/requirements/functional/` y mencionan el comportamiento nuevo. CS-7 → los `evals.json` de los 13 skills modificados contienen casos nuevos, añadidos en las primeras tareas de cada `tasks.md`; `npm test` corre dentro de `npm run verify:repository`, que pasó (criterio 1) |

Enforcement: `error`

## Suites de nivel épica

| Suite | Required | Comando | Resultado | Duración (s) | Motivo |
|---|---|---|---|---|---|
| integration | `true` | `node scripts/verify-fixed-layout.js` | no ejecutada | — | solo en --mode auto |
| e2e | `false` | `manual` | no ejecutada | — | solo en --mode auto |
| e2e-regression | `false` | `npm run test:e2e:regression` | no ejecutada | — | solo en --mode auto |

## Motivos

### M-001 [BLOCKED] — OPE-03: criterio 2

- **Evidencia:** `Cada smoke test que ningún eval cubre de punta a punta se recorrió a mano y su resultado quedó registrado` · sin evidencia: `SMOKE-4` (`Historia docs por la vía ligera`) no lo cubre ningún eval de punta a punta y no hay registro de su recorrido manual (`STORY-206`, `design.md`: `CR-001` pendiente hasta `SMOKE-4`).
- **Acción sugerida:** aportar evidencia del criterio 2: recorrer `SMOKE-4` a mano sobre una historia `kind: docs` de prueba (`/story-plan` → `/story-implement-tasks` → `/story-code-review` → `/story-verify`), registrar el resultado y volver a ejecutar `/epic-validate EPIC-031`.

## Notas de la validación

- `changes/STORY-202-revision-del-desglose-al-generar-historias`, `changes/STORY-203-tamano-de-historia-conciliado-con-el-costo-de-la-epica`, `changes/STORY-204-aviso-de-sobre-desglose-en-epic-analyze`, `changes/STORY-205-planificacion-de-historias-docs-sin-testcases-md` y `changes/STORY-206-implementacion-y-verificacion-de-historias-docs-sin-tdd`: sin `acceptance-report.md`; la evidencia de los smoke tests proviene de su `verify-report.md` `APPROVED`.
- `changes/EPIC-031-optimizar-desglose-de-epicas/epic.md`: la épica está en `DEVELOP/DONE`, fuera de `VALIDATE`; el gateway no la transiciona.
- `changes/EPIC-031-optimizar-desglose-de-epicas/epic.md`: las casillas de `CS-1`…`CS-7` siguen `[ ]`; su estado no decide el criterio 3 del DoD.
- `docs/guardrails/dod-epic-validate.md`: los criterios 2 y 3 no tienen señal verificable; el mantenedor pidió deducirlos de los artefactos del repositorio sin ejecutar pruebas, en lugar de confirmarlos.
- Los `verify-report.md` de `STORY-202`…`STORY-207` dejan pendiente, a criterio humano (principio 14), la ejecución de los evals nuevos (`npm run test:eval -- <skill>`), salvo los de `story-implement-tasks` registrados en `STORY-206`.
- ⚠️ Usando template seed del skill. Copia assets/epic-validate-report-template.md a docs/templates/ para personalizarlo.
