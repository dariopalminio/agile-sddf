---
type: verify-report
id: STORY-211
slug: STORY-211-verify-report
title: "Verify Report: Fusión de historias dentro de una misma feature"
story: STORY-211
verdict: APPROVED
date: 2026-12-06
mode: config-driven
dod_version: 2026-09-24
created: 2026-12-06
updated: 2026-12-06
---

# Test Report: Fusión de historias dentro de una misma feature

## Veredicto

**Veredicto:** `APPROVED` — Sin criterios DoD VERIFY fallidos ni defectos CRITICAL o HIGH abiertos (2/5 criterios ✓).

El criterio 2 (`npm test`) queda en ⚠️ por decisión humana en esta ejecución. La única prueba que falla en la suite paralela, S097-UT-011, es un umbral de tiempo de pared sensible a la carga de CPU. Pasa aislada y la suite completa pasa en serie (ver criterio 2 y Recommendations).

## Summary

| Metric | Value |
|--------|-------|
| Story | STORY-211 |
| Date | 2026-12-06 |
| Mode | config-driven |
| DoD Version | 2026-09-24 |
| Total Tests | 24 (suites `required: true`: 23 unit + 1 check de integración) |
| Passed | 24 |
| Failed | 0 |
| Skipped | 0 |
| Coverage | N/A |
| Comandos de verificación | N/A |

Suite completa `npm test` (criterio 2 del DoD, fuera de las suites `required: true`):

| Ejecución | Comando | Resultado |
|---|---|---|
| 1 | `npm test` (paralela) | 614/615, código 1: falla S097-UT-011 (8 309 ms > 5 000 ms) |
| 2 | `npm test` (paralela, reejecución) | 614/615, código 1: falla S097-UT-011 (8 326 ms > 5 000 ms) |
| 3 | `node --test --test-name-pattern "S097-UT-011" test/memory-system.test.js` | 1/1, código 0 (937 ms) |
| 4 | `node --test test/memory-system.test.js` | 79/79, código 0 (S097-UT-011 en 577 ms) |
| 5 | `node --test --test-concurrency=1 test` (la suite de `npm test` en serie) | 615/615, código 0 (S097-UT-011 en 600 ms) |

## Test Scope

- [x] Unit tests
- [x] Integration tests
- [ ] E2E tests
- [ ] Performance tests
- [ ] Security tests
- [ ] Evals

## Comandos de verificación

ℹ️ No aplica — kind: feat

## Findings

> Sin defectos encontrados en esta ejecución.

La lentitud de S097-UT-011 bajo carga no es un defecto de STORY-211. La prueba mide `memory-system check --root docs` contra un umbral fijo de 5 s. La historia no modifica ese script: solo edita `SKILL.md` y `evals.json` de dos skills y una o dos frases de FR-028 y FR-029. Se registra como recomendación.

## Coverage Analysis

No hay `testcases.md`: la historia se planificó con `design.md` y `tasks.md` (T001…T019 en `[x]`). Los criterios de aceptación y las reglas se cubren con casos de eval LLM:

| AC / Regla | Casos de eval | Estado |
|------------|---------------|--------|
| AC-1, Regla-1 (asignar IDs conserva los encabezados de feature) | `epic-generate-stories` TC-013 | Definido y en el inventario; ejecución pendiente (a criterio humano) |
| AC-1 (gate de formato `APPROVED` sobre la épica resultante) | T016: reglas 4a–4d aplicadas por script a la salida esperada de TC-013 | `APPROVED` según `implement-report.md` |
| AC-2 fila 1, Regla-3 (fusión dentro de una feature) | `epic-generate-stories` TC-014 | Definido y en el inventario; ejecución pendiente (a criterio humano) |
| AC-2 fila 2, Regla-2 (sin fusión entre features distintas) | `epic-generate-stories` TC-015 | Definido y en el inventario; ejecución pendiente (a criterio humano) |
| AC-2 fila 3, Regla-4 (el lote aplica las mismas reglas) | `epic-generate-all-stories` TC-009 | Definido y en el inventario; ejecución pendiente (a criterio humano) |

Inventario: los dos `evals.json` parsean, con IDs únicos (`epic-generate-stories` 1.5.0, 18 casos; `epic-generate-all-stories` 1.4.0, 10 casos). Las versiones son posteriores a las de la historia porque STORY-215 añadió casos después. Regresión de la lista plana (Non-Goal): `epic-generate-stories` TC-009…TC-012 y `epic-generate-all-stories` TC-006…TC-008, también LLM. Cobertura de código: no aplica (los cambios son Markdown y JSON).

## DoD VERIFY Criteria

| # | Criterio | Estado | Evidencia |
|---|----------|--------|-----------|
| 1 | Todas las pruebas `required: true` de `sddf.config.yaml › verify` pasan (exit 0) | ✓ | `unit`: `npm run test:installer` 23/23, código 0. `integration`: `node scripts/verify-fixed-layout.js`, código 0 («43 skill(s); 0 pendiente(s) de migración») |
| 2 | La suite completa `npm test` pasa sin fallos | ⚠️ | `npm test` en paralelo: 614/615 dos veces. Falla solo S097-UT-011 (`check` de docs/ < 5 s): tardó 8,3 s. La misma suite en serie da 615/615 (código 0) y la prueba aislada tarda 0,6–0,9 s. Es un umbral de tiempo sensible a la carga y ajeno a la historia. Queda en ⚠️ por decisión humana en esta ejecución |
| 3 | Si la historia modifica un skill con `evals/evals.json`, `npm run test:eval -- <skill>` pasa; un fallo solo se acepta como flaky si pasa al reejecutarlo (solo son ejecutados por humano manualmente no automaticamente) | ⚠️ | La historia modifica `epic-generate-stories` (TC-013…TC-015) y `epic-generate-all-stories` (TC-009). La ejecución es manual, a criterio humano (AGENTS.md). `implement-report.md` (T015) registra los comandos sin resultados. Inventario válido; `test/run-evals.test.js` está en la suite en serie, en verde |
| 4 | Ningún caso de `testcases.md` queda en `[!]` y cada `[ ]` restante cita en `verify-report.md` la evidencia que lo cubre | ⚠️ | No existe `testcases.md` (`kind: feat`; plan con `tasks.md`, T001…T019 en `[x]`). No hay casos en `[!]` ni en `[ ]`. La cobertura de AC-1, AC-2 y Regla-1…Regla-4 está en «Coverage Analysis» y depende de los evals pendientes del criterio 3 |
| 5 | Sin defectos CRITICAL o HIGH abiertos en `verify-report.md` | ✓ | 0 findings |

**Resumen DoD**: 2/5 criterios ✓ (3 ⚠️, ninguno ❌)

## Recommendations

1. Antes de ACCEPTANCE, ejecutar a criterio humano los evals de los casos nuevos: `npm run test:eval -- epic-generate-stories --only TC-013,TC-014,TC-015` y para descartar regresiones de la lista plana, ejecutar también TC-009…TC-012.
2. Fuera de esta historia: S097-UT-011 (`test/memory-system.test.js:894`) falla en `npm test` paralelo en esta máquina (8,3 s frente a un umbral de 5 s) y pasa en serie. Conviene estabilizarla en un cambio propio, por ejemplo: medir solo el proceso hijo, relajar el umbral bajo concurrencia o aislarla. Así el criterio 2 del DoD no queda a juicio en las siguientes verificaciones.
3. Opcional: ejecutar `/story-testcases STORY-211` si se quiere una especificación de casos trazable para el criterio 4 del DoD.
4. Continuar con `/story-acceptance STORY-211`.

## Sign-off

- [x] All critical issues addressed
- [ ] Coverage meets threshold (80%)
- [ ] Performance meets SLA

## Severity Definitions

| Severity | Criteria |
|----------|----------|
| **CRITICAL** | Security vulnerability, data loss, system crash |
| **HIGH** | Major functionality broken, severe performance |
| **MEDIUM** | Feature partially working, workaround exists |
| **LOW** | Minor issue, cosmetic, edge case |

## Historial de Ejecuciones Anteriores

### Eval Report: epic-generate-stories --only TC-013,TC-014,TC-015 (regression TC-009…TC-012)

npm run test:eval -- epic-generate-stories --only TC-006 --eval-runner opencode --timeout 3600 --report
npm run test:eval -- epic-generate-stories --only TC-009 --eval-runner opencode --timeout 3600 --report
npm run test:eval -- epic-generate-stories --only TC-010 --eval-runner opencode --timeout 3600 --report
npm run test:eval -- epic-generate-stories --only TC-011 --eval-runner opencode --timeout 3600 --report
npm run test:eval -- epic-generate-stories --only TC-012 --eval-runner opencode --timeout 3600 --report
npm run test:eval -- epic-generate-stories --only TC-013 --eval-runner opencode --timeout 3600 --report
npm run test:eval -- epic-generate-stories --only TC-014 --eval-runner opencode --timeout 3600 --report
npm run test:eval -- epic-generate-stories --only TC-015 --eval-runner opencode --timeout 3600 --report

Eval Report: epic-generate-stories

**Fecha:** 2026-12-07 | **Total:** 8 | ✅ Passed: 8 | Failed: 0 | **Pass rate:** 100%
**Ejecutor:** opencode

| ID | Nombre | Tipo | Threshold | Estado | Notas |
|---|---|---|---|---|---|
| TC-006 | EV-011: backfill F1 → F2 sin tocar las demás secciones | happy-path | 0.9 | ✅ PASS | — |
| TC-009 | AC-1: fusión confirmada de dos líneas F1 que cambian el mismo SKILL.md (C-1) | happy-path | 0.9 | ✅ PASS | — |
| TC-010 | AC-3: sin fusiones, aviso de objetivos mezclados (C-5) y kind docs / feat | happy-path | 0.9 | ✅ PASS | — |
| TC-011 | Regla-1: las líneas F2 quedan fuera de la revisión del desglose | edge-case | 0.9 | ✅ PASS | — |
| TC-012 | CR-001: línea F1 sin superficie inferida, sin la línea Archivos de cambio | edge-case | 0.9 | ✅ PASS | — |
| TC-013 | AC-1: asignar IDs conserva los encabezados de feature | happy-path | 0.9 | ✅ PASS | — |
| TC-015 | AC-2 fila 2: sin fusión entre features distintas | edge-case | 0.9 | ✅ PASS | — |

✅ Todos los 8 casos pasaron. El skill está listo.
---

