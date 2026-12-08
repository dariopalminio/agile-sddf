---
type: verify-report
id: STORY-208
slug: STORY-208-verify-report
title: "Verify Report: Agrupar las historias de la épica por feature"
story: STORY-208
verdict: APPROVED
date: 2026-12-06
mode: config-driven
dod_version: 2026-09-24
created: 2026-12-06
updated: 2026-12-06
---

# Test Report: Agrupar las historias de la épica por feature

## Veredicto

**Veredicto:** `APPROVED` — Sin criterios DoD VERIFY fallidos ni defectos CRITICAL o HIGH abiertos (3/5 criterios ✓).

Se reutiliza evidencia existente por instrucción expresa del usuario del 2026-12-06. No se ejecutaron pruebas, validaciones de layout, gates ni smoke tests en esta invocación. Los resultados siguientes pertenecen a ejecuciones anteriores y se contrastaron leyendo sus salidas guardadas; no certifican una nueva ejecución sobre el estado actual del árbol.

Quedan dos criterios no evaluables: los evals LLM reservados a ejecución humana y la cobertura de `testcases.md`, que no existe. Según la regla de decisión de `story-verify`, estos criterios por sí solos no cambian el veredicto. No hay ejecuciones bloqueadas ni criterios con evidencia de fallo en los resultados reutilizados.

## Summary

| Metric | Value |
|--------|-------|
| Story | STORY-208 |
| Date | 2026-12-06 |
| Mode | config-driven |
| DoD Version | 2026-09-24 |
| Total Tests | 638 |
| Passed | 638 |
| Failed | 0 |
| Skipped | 0 |
| Coverage | N/A |
| Comandos de verificación | N/A |

El agregado corresponde a evidencia reutilizada: 23 pruebas del instalador más 615 de una suite completa. Cuenta ejecuciones de casos, no casos únicos, porque la suite completa incluye el instalador. La suite del gate se registra como corroboración y no se suma de nuevo. Pruebas nuevas ejecutadas en esta invocación: **0**.

## Test Scope

- [x] Unit tests (evidencia reutilizada)
- [x] Integration tests (contrato de layout, evidencia reutilizada)
- [ ] E2E tests
- [ ] Performance tests
- [ ] Security tests
- [x] Evals

| Origen | Comando previo | Resultado reutilizado | Fuente consultada |
|---|---|---|---|
| `verify.unit`, requerido | `npm run test:installer` | 23/23, sin fallos; salida 0 registrada en la sesión anterior | `.tmp/story-verify/STORY-209/installer.log` y reporte de STORY-209 |
| `verify.integration`, requerido | `node scripts/verify-fixed-layout.js` | 43 skills verificados, 0 pendientes; salida 0 registrada en la sesión anterior | `.tmp/story-verify/STORY-209/layout.log` y reporte de STORY-209 |
| DoD VERIFY, suite completa | `npm test` | 615/615, 0 fallos; salida 0 documentada | `.tmp/story210-npm-test-baseline.txt` e `implement-report.md` de STORY-210 |
| Corroboración adicional | `npm run verify:repository` | Suite 615/615 y verificación determinista aprobada, incluido el smoke del tarball en 4 runtimes; salida 0 documentada | `.tmp/story210-verify-repository.txt` e `implement-report.md` de STORY-210 |

Los logs de `.tmp/` son evidencia local no versionada. Los reportes versionados consultados son [STORY-209, verificación](../STORY-209-epica-agrupada-por-feature-desde-su-creacion/verify-report.md) y [STORY-210, implementación](../STORY-210-correccion-de-epicas-agrupadas/implement-report.md). La autorización para reutilizar estos resultados proviene de la solicitud del usuario; no es un modo adicional declarado por el skill.

## Comandos de verificación

ℹ️ No aplica — kind: feat.

No se ejecutaron comandos de `tasks.md`: la ejecución adicional de ADR-0024 solo aplica a `kind: docs`.

## Findings

> Sin defectos encontrados en la evidencia evaluada en esta invocación.

`code-review-report.md` está aprobado y registra un único LOW de texto ilustrativo de `epic-improve`, remitido a STORY-210. No se reabre ni se declara corregido aquí; no bloquea el gate.

## Coverage Analysis

La cobertura porcentual no está disponible en las salidas consultadas.

| Criterio de aceptación | Evidencia disponible | Límite |
|---|---|---|
| AC-1, plantilla y contrato de dominio agrupados | `test/epic-template.test.js`: UT-003b, UT-003d, UT-003e y UT-006, identificados en el reporte de revisión y comprendidos en la suite completa aprobada | Evidencia de ejecución reutilizada; no se repitieron las pruebas |
| AC-2, compatibilidad agrupada y plana | Evals TC-017/TC-018 de `epic-format-validation` y TC-043/TC-044 de `epic-analyze`, según la revisión aprobada | Evals LLM no ejecutados; no se declara validación de comportamiento en esta invocación |
| AC-3, feature vacía o mal identificada | Evals TC-019/TC-020 de `epic-format-validation`, según la revisión aprobada | Evals LLM no ejecutados; pendiente evidencia humana |

No existe `testcases.md`. La historia es `kind: feat`, por lo que no aplica la exención de ese archivo para `kind: docs`.

Sobre `S097-UT-011`: la salida guardada de `npm test` registra **3110,0587 ms** y la del gate **4376,4513 ms**, ambas por debajo de 5000 ms. El smoke que en el mensaje citado figuraba pendiente aparece finalmente aprobado en el log del gate. El [reporte archivado de STORY-186](../archive/2026-11-15-STORY-186-adr-de-workflows-sin-estados-buffer/verify-report.md) ya documentaba el mismo fallo de tiempo antes de STORY-210 (7,9 s en suite y 1,8 s aislado). El reporte de implementación de STORY-210 declara que conservó el código y el umbral. El fallo no se reprodujo en las ejecuciones exitosas consultadas; su causa y la desaparición de la intermitencia no están demostradas.

## DoD VERIFY Criteria

| # | Criterio | Estado | Evidencia |
|---|----------|--------|-----------|
| 1 | Todas las pruebas `required: true` de `sddf.config.yaml › verify` pasan (exit 0) | ✓ | Evidencia reutilizada autorizada: instalador 23/23 y layout correcto en 43 skills; ambas salidas 0 registradas en STORY-209. Son las dos entradas requeridas del modelo batch. |
| 2 | La suite completa `npm test` pasa sin fallos | ✓ | Evidencia reutilizada autorizada: `.tmp/story210-npm-test-baseline.txt`, 615/615 y 0 fallos; salida 0 documentada en el reporte de implementación de STORY-210. El gate guardado corrobora 615/615. |
| 3 | Si la historia modifica un skill con `evals/evals.json`, `npm run test:eval -- <skill>` pasa; un fallo solo se acepta como flaky si pasa al reejecutarlo (solo son ejecutados por humano manualmente no automaticamente) | ⚠️ | La historia modifica skills con evals, entre ellos `epic-format-validation` y `epic-analyze`, además de los inventarios indicados en Componentes afectados de `design.md`. No hay evidencia de ejecución LLM aportada; su ejecución queda a criterio humano por AGENTS.md y la constitución. |
| 4 | Ningún caso de `testcases.md` queda en `[!]` y cada `[ ]` restante cita en `verify-report.md` la evidencia que lo cubre | ⚠️ | `testcases.md` ausente; criterio no evaluable para `kind: feat`. Se registra arriba la correspondencia entre ACs, pruebas y evals pendientes. |
| 5 | Sin defectos CRITICAL o HIGH abiertos en `verify-report.md` | ✓ | Sin findings CRITICAL o HIGH en la evidencia evaluada. La revisión de STORY-208 está aprobada y solo registra un LOW. |

**Resumen DoD**: 3/5 criterios ✓; 2 ⚠️; 0 ❌. DoD resuelto por `guardrails.dod.story.verify`: `docs/guardrails/dod-story-verify.md`, actualizado el 2026-09-24, `enforcement: error`.

## Recommendations

1. Continuar con `/story-acceptance STORY-208`, conservando la procedencia reutilizada de las pruebas y las limitaciones de cobertura registradas.
2. A criterio humano, ejecutar los evals de `epic-format-validation` TC-017…TC-020 y de `epic-analyze` TC-043/TC-044, y registrar sus resultados; considerar también los inventarios modificados por CR-006 y TC-018/TC-042/TC-043 de `epic-validate` corregidos en la ronda 3.
3. Completar `testcases.md` mediante `/story-testcases STORY-208` para hacer evaluable el criterio de trazabilidad. VERIFY no genera pruebas ni modifica el plan.

## Sign-off

- [x] All critical issues addressed
- [ ] Coverage meets threshold (80%)
- [ ] Performance meets SLA

No hay medición porcentual de cobertura ni evaluación general de rendimiento; el resultado puntual de `S097-UT-011` no sustituye esta última.

## Severity Definitions

| Severity | Criteria |
|----------|----------|
| **CRITICAL** | Vulnerabilidad de seguridad, pérdida de datos o caída del sistema |
| **HIGH** | Funcionalidad principal rota o degradación grave del rendimiento |
| **MEDIUM** | Funcionalidad parcialmente operativa con alternativa disponible |
| **LOW** | Incidencia menor, cosmética o caso límite |

## Historial de Ejecuciones Anteriores

### Eval Report: epic-format-validation TC-017…TC-020 ✅ Passed

npm run test:eval -- epic-format-validation --only TC-017 --eval-runner opencode --timeout 3600 --report
npm run test:eval -- epic-format-validation --only TC-018 --eval-runner opencode --timeout 3600 --report

Eval Report: epic-format-validation

**Fecha:** 2026-12-07 | **Total:** 4 | ✅ Passed: 4 | Failed: 0 | **Pass rate:** 100%
**Ejecutor:** opencode

| ID | Nombre | Tipo | Threshold | Estado | Notas |
|---|---|---|---|---|---|
| TC-017 | EV-001 STORY-208: sección agrupada por feature approved | happy-path | 1 | ✅ PASS | — |
| TC-018 | EV-002 STORY-208: sección plana bajo Features/Historias approved | regression | 1 | ✅ PASS | — |
| TC-019 | EV-003 STORY-208: feature sin historias needs-refinement | edge-case | 1 | ✅ PASS | — |
| TC-020 | EV-004 STORY-208: encabezado de feature mal identificado needs-refinement | edge-case | 1 | ✅ PASS | — |

✅ Todos los 4 casos pasaron. El skill está listo.

### Eval Report: epic-analyze TC-043/TC-044

npm run test:eval -- epic-analyze --only TC-043 --eval-runner opencode --timeout 3600 --report
npm run test:eval -- epic-analyze --only TC-044 --eval-runner opencode --timeout 3600 --report

Eval Report: epic-analyze

**Fecha:** 2026-12-07 | **Total:** 2 | ✅ Passed: 2 | Failed: 0 | **Pass rate:** 100%
**Ejecutor:** opencode

| ID | Nombre | Tipo | Threshold | Estado | Notas |
|---|---|---|---|---|---|
| TC-043 | seccion-agrupada-por-feature-sin-hallazgos-int | happy-path | 1 | ✅ PASS | — |
| TC-044 | seccion-plana-bajo-features-historias-sin-hallazgos-int | regression | 1 | ✅ PASS | — |

✅ Todos los 2 casos pasaron. El skill está listo.

### Eval Report: epic-validate TC-018/TC-042/TC-043 

npm run test:eval -- epic-validate --only TC-018 --eval-runner opencode --timeout 3600 --report
npm run test:eval -- epic-validate --only TC-042 --eval-runner opencode --timeout 3600 --report
npm run test:eval -- epic-validate --only TC-043 --eval-runner opencode --timeout 3600 --report

Eval Report: epic-validate

**Fecha:** 2026-12-07 | **Total:** 3 | ✅ Passed: 3 | Failed: 0 | **Pass rate:** 100%
**Ejecutor:** opencode

| ID | Nombre | Tipo | Threshold | Estado | Notas |
|---|---|---|---|---|---|
| TC-018 | repeticion-conserva-created-y-orden | regression | 1 | ✅ PASS | — |
| TC-042 | repeticion-desde-validate-done-sin-cambio | regression | 1 | ✅ PASS | — |
| TC-043 | repeticion-desde-validate-devuelve-a-develop | regression | 1 | ✅ PASS | — |

✅ Todos los 3 casos pasaron. El skill está listo.

---

