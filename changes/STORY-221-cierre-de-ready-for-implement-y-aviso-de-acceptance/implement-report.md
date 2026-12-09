---
type: implement-report
id: STORY-221
slug: STORY-221-implement-report
title: "Implement Report: Cierre de READY-FOR-IMPLEMENT y aviso de ACCEPTANCE"
story: STORY-221
created: 2026-12-08
updated: 2026-12-08
---

# Reporte de Implementación: Cierre de READY-FOR-IMPLEMENT y aviso de ACCEPTANCE

## Resumen

| Métrica | Valor |
|---|---|
| Historia | STORY-221 |
| Total de tareas | 24 |
| Tareas completadas | 24 |
| Tareas bloqueadas | 0 |
| Tareas omitidas (ya completadas antes) | 0 |
| Fecha de implementación | 2026-12-08 |

**Estado:** ✅ Implementación completa

---

## Tabla de Estado por Tarea

| ID | Descripción | Estado | Archivos generados |
|---|---|---|---|
| T001 | Evals de `skill-preflight`: TC-008/009/011/012 reescritos, TC-010 borrada, separador corregido | ✓ completado | `skills/skill-preflight/evals/evals.json` |
| T002 | `skill-preflight` SKILL.md: Verificación 3b según I-1/D-04 (ADR-0025, ventana 7.0.0 → 8.0.0, `ACCEPTANCE/*` → `VERIFY/DONE`) | ✓ completado | `skills/skill-preflight/SKILL.md` |
| T003 | `skill-preflight` README: bullet de status legados y «Cuándo usar» sin `READY-FOR-*` ni `ADR-0022` | ✓ completado | `skills/skill-preflight/README.md` |
| T004 | Evals de `story-implement`: TC-047 rechazo, TC-052 borrada, TC-053 ajustada, TC-012/013/046 sin legado | ✓ completado | `skills/story-implement/evals/evals.json` |
| T005 | Evals de `story-implement`: TC-049 (AC-5, `Origen: desconocido`), TC-021/050/051 y description | ✓ completado | `skills/story-implement/evals/evals.json` |
| T006 | `story-implement` SKILL.md: gate de tres estados sin valor legado ni `$ENTRADA_LEGADO` | ✓ completado | `skills/story-implement/SKILL.md` |
| T007 | `story-implement` SKILL.md: rework 0c.3/0c.4, escritores ADR-0025, mapa `based-on` de dos valores | ✓ completado | `skills/story-implement/SKILL.md` |
| T008 | `story-implement` README: diagrama, gates y rework sin `acceptance` | ✓ completado | `skills/story-implement/README.md` |
| T009 | Evals de `story-implement-tasks`: TC-013 rechazo, TC-014 borrada, TC-010 (AC-5), TC-008, description | ✓ completado | `skills/story-implement-tasks/evals/evals.json` |
| T010 | `story-implement-tasks` SKILL.md: gate de tres estados sin valor legado | ✓ completado | `skills/story-implement-tasks/SKILL.md` |
| T011 | `story-implement-tasks` SKILL.md: rework 2f, escritores ADR-0025, mapa `based-on` de dos valores | ✓ completado | `skills/story-implement-tasks/SKILL.md` |
| T012 | `story-implement-tasks` README: diagrama `SPECIFY/DONE`, filas de gate sin legado | ✓ completado | `skills/story-implement-tasks/README.md` |
| T013 | Evals de `epic-analyze`: TC-036 reescrito (STORY-202 + STORY-203 → MAD-03, `1/3`) | ✓ completado | `skills/epic-analyze/evals/evals.json` |
| T014 | `epic-analyze` SKILL.md Paso 5c.1: orden sin `ACCEPTANCE`, sin fila ni nota de valor legado | ✓ completado | `skills/epic-analyze/SKILL.md` |
| T015 | Evals de `story-plan`: TC-001/007 sin `READY-FOR-IMPLEMENT`, TC-010 borrada | ✓ completado | `skills/story-plan/evals/evals.json` |
| T016 | Evals de `story-analyze`: TC-001/006 sin `READY-FOR-IMPLEMENT` | ✓ completado | `skills/story-analyze/evals/evals.json` |
| T017 | `story-plan` SKILL.md: guardia de cierre y viñeta de salida solo `PLAN/DONE` | ✓ completado | `skills/story-plan/SKILL.md` |
| T018 | `story-plan` README: diagrama `SPECIFY/DONE` y fila de guardia sin legado | ✓ completado | `skills/story-plan/README.md` |
| T019 | Referencias de `epic-refine`: listas de estados sin `ACCEPTANCE` | ✓ completado | `skills/epic-refine/references/int-corrections.md`, `skills/epic-refine/references/sal-corrections.md` |
| T020 | Grep NFR-1: `READY-FOR-(IMPLEMENT\|DEV\|PLAN)` solo en `evals.json` | ✓ completado | `skills/epic-analyze/SKILL.md` (corrección CR-002) |
| T021 | Grep NFR-2: `ACCEPTANCE` solo en TC-049/TC-010 | ✓ completado | — |
| T022 | Sin BOM/U+FEFF en los 17 archivos editados; los 6 `evals.json` parsean | ✓ completado | — |
| T023 | `npm test` (0 fallos) y `npm run verify:repository` (OK) | ✓ completado | — |
| T024 | `npm run test:eval --dry-run` en los 6 skills: 153 casos planificados, salida 0 | ✓ completado | — |

**Desviación de diseño:** CR-002 de `design.md` — la lista de ejemplos de la fila MAD-03 queda `(p. ej. BACKLOG, READY-FOR-VERIFY, ACCEPTANCE)` sin `READY-FOR-IMPLEMENT`, porque NFR-1 (y V-6, D-02, CS-6 de EPIC-033) lo restringen a los evals; prevalece el criterio de la historia sobre el ejemplo de I-4.

---

## Cumplimiento DoD — Fase IMPLEMENT

| # | Criterio | Estado | Evidencia / Justificación |
|---|---|---|---|
| 1 | Todos los escenarios Gherkin de story.md pasan exitosamente | ⚠️ | Los 7 AC están cubiertos por los evals reescritos (T024: 153 casos planificados en 6 skills, selección válida) cuya ejecución es a criterio humano (AGENTS.md). Evidencia determinística: NFR-1/NFR-2 (T020/T021) y `npm test` + `verify:repository` (T023) pasan. AC-7 (SMOKE-2) se cierra junto con el rechazo de `ACCEPTANCE/DONE` de `/story-delivery` de STORY-219. |
| 2 | Los criterios no funcionales de story.md están verificados | ✓ | NFR-1: grep de `READY-FOR-*` sin `evals.json` → 1 (T020) · NFR-2: grep de `acceptance` sin `evals.json` → 1 (T021) · NFR-3: `npm test` 0 fallos + `verify:repository` OK (T023) |
| 3 | El comportamiento coincide con lo especificado en design.md | ✓ | I-1..I-6 y D-01..D-07 implementados; una desviación documentada como CR-002 en `design.md` (ejemplos MAD-03: prevalece NFR-1) |
| 4 | No hay regresiones en funcionalidades previamente trabajadas | ✓ | `npm test` 0 fallos (T023) · `verify:repository` aprobado, incluido smoke del tarball en 4 runtimes (T023) |
| 5 | El código sigue las convenciones de constitution.md | ✓ | Edits sobre Markdown/JSON siguiendo las convenciones existentes; gate de `verify:repository` (mismo que `quality.yml`) aprobado (T023) |
| 6 | No hay código comentado ni TODO sin issue | ✓ | Solo documentos Markdown/JSON; sin código comentado ni TODO introducidos |
| 7 | No hay variables, imports ni funciones sin usar | ✓ | N/A: sin código; sin variables/imports sin usar |
| 8 | El código pasa linter y formateador sin errores ni warnings | ✓ | `verify:repository` (gate de `quality.yml`) sin errores ni warnings (T023) |
| 9 | No se introducen dependencias nuevas sin aprobación | ✓ | Sin dependencias nuevas |
| 10 | Se usó skill-master para crear skills nuevos | ✓ | N/A: no se crearon skills nuevos |
| 11 | Skills nuevos incluidos en `files` de package.json | ✓ | N/A: no se agregaron skills nuevos (los 6 modificados ya están publicados) |
| 12 | Se cumple gr-ai-security-checklist | ✓ | Sin cambios a secretos, credenciales ni comportamiento de AI fuera de los contratos de los skills |
| 13 | Se cumple gr-code-security-checklist | ✓ | N/A: sin código; sin credenciales expuestas |
| 14 | Se cumple gr-skill-creation-checklist | ✓ | N/A: no se crearon skills nuevos |
| 15 | Los skills críticos tienen pruebas evals/evals.json | ✓ | Los 6 skills modificados conservan y actualizan sus `evals.json` (T001, T004, T005, T009, T013, T015, T016) |
| 16 | Casos de prueba ejecutados y evaluados; evals LLM a criterio humano | ✓ | 153 casos planificados en dry-run válido (T024, salida 0); ejecución LLM a criterio humano (AGENTS.md) |
| 17 | tasks.md con todas las tareas [x] | ✓ | T001–T024 todas `[x]` |
| 18 | Si la historia modifica contratos, README/docs actualizados | ✓ | README actualizados: `skill-preflight` (T003), `story-implement` (T008), `story-implement-tasks` (T012), `story-plan` (T018) |
| 19 | Decisiones de diseño no previstas documentadas en design.md | ✓ | Desviación del ejemplo MAD-03 documentada como CR-002 en `design.md` |
| 20 | CHANGELOG actualizado si aplica | ✓ | El bloque de CHANGELOG de EPIC-033 se escribe en `/epic-ship`; no aplica en la fase IMPLEMENT |
| 21 | El build de CI pasa sin errores | ✓ | `npm test` + `verify:repository` (gate de CI `quality.yml`) pasan (T023) |
| 22 | No hay secrets ni credenciales expuestos | ✓ | Sin secrets ni credenciales en los cambios |
| 23 | Las variables de entorno necesarias están documentadas | ✓ | Sin variables de entorno nuevas |
| 24 | El despliegue puede revertirse sin pérdida de datos | ✓ | Cambios solo en Markdown/JSON bajo git; revertibles sin migración ni pérdida de datos |

**Resumen:** 23/24 criterios ✓

---

## Nota sobre los Tests Generados

Los tests generados deben ejecutarse manualmente con el runner del proyecto.
Este skill genera el código pero no ejecuta ni verifica que los tests pasen.

Pasos recomendados:
1. Ejecutar el suite de tests del proyecto
2. Si algún test falla, revisar el código generado y ajustar manualmente
3. Consultar `design.md` para verificar que la implementación respeta las interfaces definidas
