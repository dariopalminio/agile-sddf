---
type: verify-report
id: STORY-213
slug: STORY-213-verify-report
title: "Verify Report: Sección opcional «Fuera de alcance» en la épica"
story: STORY-213
verdict: APPROVED
date: 2026-12-06
mode: config-driven
dod_version: 2026-09-24
created: 2026-12-06
updated: 2026-12-06
---

# Test Report: Sección opcional «Fuera de alcance» en la épica

## Veredicto

**Veredicto:** `APPROVED` — Sin criterios DoD VERIFY fallidos ni defectos CRITICAL o HIGH abiertos (3/5 criterios ✓).

## Summary

| Metric | Value |
|--------|-------|
| Story | STORY-213 |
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
| `node --test test/epic-template.test.js` | 35/35 pasan (incluye UT-003 y UT-023 de STORY-213) | 0 |
| `node scripts/verify-eval-inventory.js` | `[OK] Inventario de evals válido: 43 skills; 0 excepción(es) explícita(s).` | 0 |
| `cmp docs/templates/epic-template.md skills/epic-creation/assets/epic-template.md` | Idénticos byte a byte | 0 |
| Comprobación con Node de los 7 archivos del cambio | Sin BOM, sin U+FEFF ni CR; `evals.json` válido, versión 1.4.0, IDs únicos | — |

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

No hay `testcases.md`: la historia se planificó con `design.md` y `tasks.md` (T001…T014 en `[x]`). Los criterios de aceptación se cubren con pruebas unitarias del contrato de la plantilla y con casos de eval LLM de `/epic-creation`:

| AC / Regla | Evidencia | Estado |
|------------|-----------|--------|
| Regla-1 (plantilla declara la sección opcional tras `alcance`) | `docs/templates/epic-template.md:22` `## Fuera de alcance <!-- sección opcional · clave: fuera-de-alcance · escritor: epic-creation -->`, entre `## Alcance` (l. 19) y `## Features/Historias` (l. 26); seed idéntica; UT-003 | ✓ ejecutado |
| AC-1 (`/epic-creation` ofrece completarla y la escribe tras Alcance) | `epic-creation` TC-011 | Definido y en el inventario; ejecución pendiente (a criterio humano) |
| AC-2, ejemplo `--quick` | `epic-creation` TC-002 (actualizado) | Definido y en el inventario; ejecución pendiente (a criterio humano) |
| AC-2, ejemplo «no» a completarla | `epic-creation` TC-012 | Definido y en el inventario; ejecución pendiente (a criterio humano) |
| AC-2, épica existente sin la sección (Regla-2) | UT-023 (la migración no inserta la opcional y conserva una existente); `docs/domains/domain-epic-lifecycle.md:186` (ningún gate la exige) | ✓ ejecutado |

Cobertura de código: no aplica (los cambios son plantillas, `SKILL.md`, `evals.json`, documentación de dominio y tests de contrato).

## DoD VERIFY Criteria

| # | Criterio | Estado | Evidencia |
|---|----------|--------|-----------|
| 1 | Todas las pruebas `required: true` de `sddf.config.yaml › verify` pasan (exit 0) | ✓ | `unit`: `npm run test:installer` 23/23, código 0. `integration`: `node scripts/verify-fixed-layout.js`, código 0 |
| 2 | La suite completa `npm test` pasa sin fallos | ✓ | 615/615 pasan, 0 fallos, código 0 |
| 3 | Si la historia modifica un skill con `evals/evals.json`, `npm run test:eval -- <skill>` pasa; un fallo solo se acepta como flaky si pasa al reejecutarlo (solo son ejecutados por humano manualmente no automaticamente) | ⚠️ | La historia modifica `epic-creation` (TC-011, TC-012 nuevos; TC-002 actualizado; versión 1.4.0). La ejecución es manual, a criterio humano (AGENTS.md); `implement-report.md` registra que no se ejecutó. El inventario de evals es válido (código 0) |
| 4 | Ningún caso de `testcases.md` queda en `[!]` y cada `[ ]` restante cita en `verify-report.md` la evidencia que lo cubre | ⚠️ | No existe `testcases.md` (`kind: feat`; plan con `tasks.md`, T001…T014 en `[x]`). No hay casos en `[!]` ni en `[ ]`. La cobertura de AC-1 y AC-2 está en «Coverage Analysis»; la parte de `/epic-creation` depende de los evals pendientes del criterio 3 |
| 5 | Sin defectos CRITICAL o HIGH abiertos en `verify-report.md` | ✓ | 0 findings |

**Resumen DoD**: 3/5 criterios ✓ (2 ⚠️, ninguno ❌)

## Recommendations

1. Antes de ACCEPTANCE, ejecutar a criterio humano los evals de los casos nuevos y actualizados:
   - `npm run test:eval -- epic-creation --only TC-002,TC-011,TC-012`
2. Opcional: ejecutar `/story-testcases STORY-213` si se quiere una especificación de casos trazable para el criterio 4 del DoD.
3. Continuar con `/story-acceptance STORY-213`.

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
