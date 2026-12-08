---
type: verify-report
id: STORY-214
slug: STORY-214-verify-report
title: "Verify Report: Aviso de historia que aborda lo que la épica deja fuera de alcance"
story: STORY-214
verdict: APPROVED
date: 2026-12-06
mode: config-driven
dod_version: 2026-09-24
created: 2026-12-06
updated: 2026-12-06
---

# Test Report: Aviso de historia que aborda lo que la épica deja fuera de alcance

## Veredicto

**Veredicto:** `APPROVED` — Sin criterios DoD VERIFY fallidos ni defectos CRITICAL o HIGH abiertos (3/5 criterios ✓).

## Summary

| Metric | Value |
|--------|-------|
| Story | STORY-214 |
| Date | 2026-12-06 |
| Mode | config-driven |
| DoD Version | 2026-09-24 |
| Total Tests | 23 |
| Passed | 23 |
| Failed | 0 |
| Skipped | 0 |
| Coverage | N/A |
| Comandos de verificación | N/A |

Pruebas `required: true` de `sddf.config.yaml › verify` (delivery-model `batch`; `e2e-regression` no es `required`):

| Tipo | Comando | Resultado | Código |
|------|---------|-----------|--------|
| unit | `npm run test:installer` | 23/23 pasan | 0 |
| integration | `node scripts/verify-fixed-layout.js` | `[OK] Contrato de layout fijo verificado en 43 skill(s); 0 pendiente(s) de migración.` | 0 |

Evidencia adicional del DoD (no sumada al total):

| Comando | Resultado | Código |
|---------|-----------|--------|
| `npm test` | 615/615 pasan, 0 fallos | 0 |
| `node scripts/verify-eval-inventory.js` | `[OK] Inventario de evals válido: 43 skills; 0 excepción(es) explícita(s).` | 0 |
| Comprobación con Node de los 2 archivos del cambio | `skills/story-analyze/evals/evals.json`: JSON válido, `version` 1.4.0, 16 casos (TC-001…TC-016) con IDs únicos. `skills/story-analyze/SKILL.md`: 785 líneas, `fuera-de-alcance` presente. Ambos sin BOM, sin U+FEFF y sin CR | — |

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

## Coverage Analysis

No hay `testcases.md`: la historia se planificó con `design.md` y `tasks.md` (T001…T016 en `[x]`). Los criterios de aceptación y las reglas se cubren con casos de eval LLM de `skills/story-analyze/evals/evals.json`:

| AC / Regla | Casos de eval | Estado |
|------------|---------------|--------|
| AC-1, Regla-2 (la historia aborda una exclusión → D WARNING) | TC-012 `fuera-de-alcance-abordado-emite-d` | Definido y en el inventario; ejecución pendiente (a criterio humano) |
| AC-2, Regla-4 (épica sin la sección) | TC-013 `epica-sin-fuera-de-alcance-sin-aviso` | Definido y en el inventario; ejecución pendiente (a criterio humano) |
| AC-2 (la historia no aborda ninguna exclusión) | TC-014 `historia-no-aborda-exclusion-sin-aviso` | Definido y en el inventario; ejecución pendiente (a criterio humano) |
| AC-2, Regla-3 (mención solo en la exclusión propia) | TC-015 `mencion-en-exclusion-propia-no-cuenta` | Definido y en el inventario; ejecución pendiente (a criterio humano) |
| Regla-1 (sección localizada por clave, título del template) | TC-016 `titulo-personalizado-por-clave` | Definido y en el inventario; ejecución pendiente (a criterio humano) |

Regresión: TC-001…TC-011 del mismo skill también requieren LLM. Cobertura de código: no aplica (los cambios son `SKILL.md` y `evals.json`).

## DoD VERIFY Criteria

| # | Criterio | Estado | Evidencia |
|---|----------|--------|-----------|
| 1 | Todas las pruebas `required: true` de `sddf.config.yaml › verify` pasan (exit 0) | ✓ | `unit`: `npm run test:installer` 23/23, código 0. `integration`: `node scripts/verify-fixed-layout.js`, código 0 |
| 2 | La suite completa `npm test` pasa sin fallos | ✓ | 615/615 pasan, 0 fallos, código 0 |
| 3 | Si la historia modifica un skill con `evals/evals.json`, `npm run test:eval -- <skill>` pasa; un fallo solo se acepta como flaky si pasa al reejecutarlo (solo son ejecutados por humano manualmente no automaticamente) | ⚠️ | La historia modifica `story-analyze` (TC-012…TC-016 nuevos). La ejecución es manual, a criterio humano (AGENTS.md). Sigue pendiente: `implement-report.md` (T016) solo propone el comando, sin resultados. El inventario de evals es válido (código 0) |
| 4 | Ningún caso de `testcases.md` queda en `[!]` y cada `[ ]` restante cita en `verify-report.md` la evidencia que lo cubre | ⚠️ | No existe `testcases.md` (`kind: feat`; plan con `tasks.md`, T001…T016 en `[x]`). No hay casos en `[!]` ni en `[ ]`. La cobertura de AC-1, AC-2 y Regla-1…Regla-4 está en «Coverage Analysis» y depende de los evals pendientes del criterio 3 |
| 5 | Sin defectos CRITICAL o HIGH abiertos en `verify-report.md` | ✓ | 0 findings |

**Resumen DoD**: 3/5 criterios ✓ (2 ⚠️, ninguno ❌)

## Recommendations

1. Antes de ACCEPTANCE, ejecutar a criterio humano los evals de los casos nuevos: `npm run test:eval -- story-analyze --only TC-012,TC-013,TC-014,TC-015,TC-016` (y, si se quiere descartar regresiones, la suite completa `npm run test:eval -- story-analyze`).
2. Opcional: ejecutar `/story-testcases STORY-214` si se quiere una especificación de casos trazable para el criterio 4 del DoD.
3. Continuar con `/story-acceptance STORY-214`.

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

(sin ejecuciones anteriores)
