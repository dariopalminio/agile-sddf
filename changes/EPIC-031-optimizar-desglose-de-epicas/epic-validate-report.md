---
type: epic-validate
id: EPIC-031
slug: EPIC-031-optimizar-desglose-de-epicas-validate-report
title: "Epic validate: Optimizar el desglose de épicas en historias"
epic: EPIC-031
verdict: APPROVED
created: 2026-12-03
updated: 2026-12-05
related:
  - EPIC-031-optimizar-desglose-de-epicas
---
<!-- Referencias -->
[[EPIC-031-optimizar-desglose-de-epicas]]

# Validación de épica: Optimizar el desglose de épicas en historias

## Veredicto

**Veredicto:** `APPROVED` — historias cerradas, análisis de la épica APPROVED y evidencia operativa aprobada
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
| Fecha | 2026-12-05 |
| Template de reporte | `.claude/skills/epic-validate/assets/epic-validate-report-template.md` |

## Comprobaciones

| ID | Comprobación | Resultado | Evidencia |
|---|---|---|---|
| EST-01 | Cierre de las historias | cumple | 6 terminadas · 0 canceladas · 0 no terminales |
| EST-02 | Análisis de la épica | cumple | `changes/EPIC-031-optimizar-desglose-de-epicas/epic-analyze-report.md` · `APPROVED` · `2026-11-28` |
| OPE-01 | Smoke tests de la épica | cumple | 5 aprobados · 0 fallidos · 0 no ejecutables · 0 sin evidencia |
| OPE-02 | verify:release | cumple | `npm run verify:release` · pasa (0.7 s) |
| OPE-03 | DoD de validación de épica | cumple | 3 cumplidos · 0 incumplidos · 0 sin evidencia |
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

Modo: `manual` (--mode)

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
| 1 | `El gate determinista del repositorio pasa: npm run verify:repository` | cumplido | ejecución: `npm run verify:repository` · código 0 (110.0 s) |
| 2 | `Cada smoke test que ningún eval cubre de punta a punta se recorrió a mano y su resultado quedó registrado` | cumplido | confirmación manual del mantenedor; registro de `SMOKE-4`: `changes/EPIC-031-optimizar-desglose-de-epicas/report-SMOKE-4-2026-12-05.md` (`result: PASS`, recorrido `/story-plan` → `/story-implement-tasks` → `/story-code-review` → `/story-verify` sobre `STORY-212`, `kind: docs`) |
| 3 | `Los criterios de salida (CS-N) de la épica se cumplen en su totalidad (donde N es el número de criterio de salida)` | cumplido | confirmación manual del mantenedor |

Enforcement: `error`

## Suites de nivel épica

| Suite | Required | Comando | Resultado | Duración (s) | Motivo |
|---|---|---|---|---|---|
| integration | `true` | `node scripts/verify-fixed-layout.js` | no ejecutada | — | solo en --mode auto |
| e2e | `false` | `manual` | no ejecutada | — | solo en --mode auto |
| e2e-regression | `false` | `npm run test:e2e:regression` | no ejecutada | — | solo en --mode auto |

## Motivos

Sin motivos.

## Notas de la validación

- `changes/EPIC-031-optimizar-desglose-de-epicas/epic.md`: las casillas de `CS-1`…`CS-7` siguen `[ ]`; su estado no decide el criterio 3 del DoD.
- `changes/EPIC-031-optimizar-desglose-de-epicas/epic.md`: antes de esta ejecución, el mantenedor pidió pasar la épica de `DEVELOP/DONE` a `VALIDATE/IN-PROGRESS` (paso 7 de `test-plan.md`), con sus 6 historias en `DELIVER/DONE`; esa transición no la escribe `/epic-validate`.
- `changes/EPIC-031-optimizar-desglose-de-epicas/report-SMOKE-4-2026-12-05.md`: registra cuatro observaciones no bloqueantes (el `Dado` de `SMOKE-4` dice «Markdown de docs/» y `STORY-212` cambia además `README.md`, dentro del límite de ADR-0024; corrección de `scripts/smoke-package-install.js` fuera de la historia; `T011` trivial tras confirmar el cambio; `/story-code-review` sugiere `/story-testcases` para una historia `kind: docs`).
- `changes/STORY-202-revision-del-desglose-al-generar-historias`, `changes/STORY-203-tamano-de-historia-conciliado-con-el-costo-de-la-epica`, `changes/STORY-204-aviso-de-sobre-desglose-en-epic-analyze`, `changes/STORY-205-planificacion-de-historias-docs-sin-testcases-md` y `changes/STORY-206-implementacion-y-verificacion-de-historias-docs-sin-tdd`: sin `acceptance-report.md`; la evidencia de los smoke tests proviene de su `verify-report.md` `APPROVED`.
- `docs/guardrails/dod-epic-validate.md`: los criterios 2 y 3 no tienen señal verificable; se confirmaron con el mantenedor (`s`).
- Los `verify-report.md` de `STORY-202`…`STORY-207` dejan pendiente, a criterio humano (principio 14), la ejecución de los evals nuevos (`npm run test:eval -- <skill>`), salvo los de `story-implement-tasks` registrados en `STORY-206`.
- ⚠️ Usando template seed del skill. Copia assets/epic-validate-report-template.md a docs/templates/ para personalizarlo.
