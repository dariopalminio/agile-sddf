---
type: verify-report
id: STORY-215
slug: STORY-215-verify-report
title: "Verify Report: Historias generadas con las exclusiones de la épica que las nombran"
story: STORY-215
verdict: APPROVED
date: 2026-12-06
mode: config-driven
dod_version: 2026-09-24
created: 2026-12-06
updated: 2026-12-06
---

# Test Report: Historias generadas con las exclusiones de la épica que las nombran

## Veredicto

**Veredicto:** `APPROVED` — Sin criterios DoD VERIFY fallidos ni defectos CRITICAL o HIGH abiertos (3/5 criterios ✓).

## Summary

| Metric | Value |
|--------|-------|
| Story | STORY-215 |
| Date | 2026-12-06 |
| Mode | config-driven |
| DoD Version | 2026-09-24 |
| Total Tests | 24 |
| Passed | 24 |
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
| Comprobación con Node de los 4 archivos del cambio | JSON válido; `epic-generate-stories` 1.5.0 con TC-016…TC-018 y `epic-generate-all-stories` 1.4.0 con TC-010; IDs únicos; sin U+FEFF ni CR | — |

## Test Scope

- [x] Unit tests
- [x] Integration tests
- [ ] E2E tests
- [ ] Performance tests
- [ ] Security tests
- [x] Evals

## Comandos de verificación

ℹ️ No aplica — kind: feat

## Findings

> Sin defectos encontrados en esta ejecución.

## Coverage Analysis

No hay `testcases.md`: la historia se planificó con `design.md` y `tasks.md`. Los criterios de aceptación se cubren con casos de eval LLM:

| AC | Casos de eval | Estado |
|----|---------------|--------|
| AC-1 (`/epic-generate-stories`) | `epic-generate-stories` TC-016, TC-018 | Definidos y en el inventario; ejecución pendiente (a criterio humano) |
| AC-1 (`/epic-generate-all-stories`) | `epic-generate-all-stories` TC-010 | Definido y en el inventario; ejecución pendiente (a criterio humano) |
| AC-2 (sin la sección) | `epic-generate-stories` TC-017 | Definido y en el inventario; ejecución pendiente (a criterio humano) |
| AC-2 (la sección no nombra la historia) | `epic-generate-stories` TC-016 (`cancelar-pedido` sin anotación), TC-018 | Definidos y en el inventario; ejecución pendiente (a criterio humano) |

Cobertura de código: no aplica (los cambios son `SKILL.md` y `evals.json`).

## DoD VERIFY Criteria

| # | Criterio | Estado | Evidencia |
|---|----------|--------|-----------|
| 1 | Todas las pruebas `required: true` de `sddf.config.yaml › verify` pasan (exit 0) | ✓ | `unit`: `npm run test:installer` 23/23, código 0. `integration`: `node scripts/verify-fixed-layout.js`, código 0 |
| 2 | La suite completa `npm test` pasa sin fallos | ✓ | 615/615 pasan, 0 fallos, código 0 |
| 3 | Si la historia modifica un skill con `evals/evals.json`, `npm run test:eval -- <skill>` pasa; un fallo solo se acepta como flaky si pasa al reejecutarlo (solo son ejecutados por humano manualmente no automaticamente) | ⚠️ | La historia modifica `epic-generate-stories` (TC-016…TC-018) y `epic-generate-all-stories` (TC-010). La ejecución es manual, a criterio humano (AGENTS.md). Sigue pendiente: `implement-report.md` registra los comandos sin resultados. El inventario de evals es válido (código 0) |
| 4 | Ningún caso de `testcases.md` queda en `[!]` y cada `[ ]` restante cita en `verify-report.md` la evidencia que lo cubre | ⚠️ | No existe `testcases.md` (`kind: feat`; plan con `tasks.md`, T001…T012 en `[x]`). No hay casos en `[!]` ni en `[ ]`. La cobertura de AC-1 y AC-2 está en «Coverage Analysis» y depende de los evals pendientes del criterio 3 |
| 5 | Sin defectos CRITICAL o HIGH abiertos en `verify-report.md` | ✓ | 0 findings |

**Resumen DoD**: 3/5 criterios ✓ (2 ⚠️, ninguno ❌)

## Recommendations

1. Antes de ACCEPTANCE, ejecutar a criterio humano los evals de los casos nuevos:
   - `npm run test:eval -- epic-generate-stories --only TC-016,TC-017,TC-018`
   - `npm run test:eval -- epic-generate-all-stories --only TC-010`
2. Opcional: ejecutar `/story-testcases STORY-215` si se quiere una especificación de casos trazable para el criterio 4 del DoD.
3. Continuar con `/story-acceptance STORY-215`.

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

### Eval Report: epic-generate-stories (TC-017, TC-018) 

npm run test:eval -- epic-generate-stories --only TC-017 --eval-runner opencode --timeout 3600 --report
npm run test:eval -- epic-generate-stories --only TC-018 --eval-runner opencode --timeout 3600 --report

**Fecha:** 2026-12-08 | **Total:** 2 | ✅ Passed: 2 | Failed: 0 | **Pass rate:** 100%
**Ejecutor:** opencode

| ID | Nombre | Tipo | Threshold | Estado | Notas |
|---|---|---|---|---|---|
| TC-017 | AC-2 fila 1: épica sin la sección Fuera de alcance | edge-case | 0.9 | ✅ PASS | — |
| TC-018 | AC-2 fila 2: la sección se localiza por su clave, no por su título | edge-case | 0.9 | ✅ PASS | — |

✅ Todos los 2 casos pasaron. El skill está listo.

### Eval Report: epic-generate-stories (TC-016) 

npm run test:eval -- epic-generate-stories --only TC-016 --eval-runner opencode --timeout 3600 --report

**Fecha:** 2026-12-08 | **Total:** 1 | ✅ Passed: 1 | Failed: 0 | **Pass rate:** 100%
**Ejecutor:** opencode

| ID | Nombre | Tipo | Threshold | Estado | Notas |
|---|---|---|---|---|---|
| TC-016 | AC-1 fila 1: la historia recibe las exclusiones de la épica que la nombran | happy-path | 0.9 | ✅ PASS | — |

✅ Todos los 1 casos pasaron. El skill está listo.


---