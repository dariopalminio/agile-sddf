---
type: implement-report
id: STORY-210
slug: STORY-210-implement-report
title: "Implement Report: Corrección de épicas agrupadas"
story: STORY-210
created: 2026-12-06
updated: 2026-12-06
---

# Reporte de Implementación: Corrección de épicas agrupadas

## Resumen

| Métrica | Valor |
|---|---|
| Historia | STORY-210 |
| Total de tareas | 23 |
| Tareas completadas | 22 |
| Tareas bloqueadas | 0 |
| Tareas omitidas (ya completadas antes) | 0 |
| Fecha de implementación | 2026-12-06 |

**Estado:** ✅ Implementación completa — T023 (evals LLM) queda pendiente para ejecución manual a criterio humano (AGENTS.md)

---

## Tabla de Estado por Tarea

| ID | Descripción | Estado | Archivos generados |
|---|---|---|---|
| T001 | Fixture `feature-vacia` (EPIC-92, feature vacía en la línea 23) | ✓ completado | `skills/epic-improve/examples/feature-vacia/epic.md`, `skills/epic-improve/examples/feature-vacia/epic-format-validation-report.md` |
| T002 | Fixture `feature-sin-dominio` (EPIC-93, `### Cancelar pedido:` en la línea 23) | ✓ completado | `skills/epic-improve/examples/feature-sin-dominio/epic.md`, `skills/epic-improve/examples/feature-sin-dominio/epic-format-validation-report.md` |
| T003 | Fixture `huerfana-epica-agrupada` (EPIC-40, STORY-901…903, H-001 INT-02) | ✓ completado | `skills/epic-refine/examples/huerfana-epica-agrupada/` (épica, reporte y 3 `story.md`) |
| T004 | Pruebas de `feature-sin-historias` | ✓ completado | `test/epic-improve.test.js` |
| T005 | Pruebas de `formato-feature` | ✓ completado | `test/epic-improve.test.js` |
| T006 | Pruebas de CLI `--feature-heading` y `UNKNOWN_ANSWER` | ✓ completado | `test/epic-improve.test.js` |
| T007 | Evals TC-009…TC-012 de `epic-improve` (1.2.0) | ✓ completado | `skills/epic-improve/evals/evals.json` |
| T008 | Evals TC-030, TC-031 de `epic-refine` (1.8.0) | ✓ completado | `skills/epic-refine/evals/evals.json` |
| T009 | RED: casos nuevos fallan, existentes pasan | ✓ completado | — (13 previas ✓, 14 nuevas ✖; la de exit 2 ya pasaba porque el flag era desconocido) |
| T010 | Helpers de localización y partición del encabezado | ✓ completado | `skills/epic-improve/scripts/epic-improve.js` |
| T011 | Rama `feature-sin-historias` | ✓ completado | `skills/epic-improve/scripts/epic-improve.js` |
| T012 | Rama `formato-feature` y `featureHeadings` | ✓ completado | `skills/epic-improve/scripts/epic-improve.js` |
| T013 | `parseArgs`, `UNKNOWN_ANSWER`, `verifyEpic`, cabecera, uso y export | ✓ completado | `skills/epic-improve/scripts/epic-improve.js` |
| T014 | GREEN: `node --test test/epic-improve.test.js` | ✓ completado | — (28/28 ✓) |
| T015 | Catálogo §7, §9, §10 e índice | ✓ completado | `skills/epic-improve/references/correction-rules.md` |
| T016 | `SKILL.md` de `epic-improve` (Qué hace, Paso 2, Paso 4, casos, errores) | ✓ completado | `skills/epic-improve/SKILL.md` |
| T017 | README de `epic-improve` | ✓ completado | `skills/epic-improve/README.md` |
| T018 | «Posición» de INT-02 con sección agrupada | ✓ completado | `skills/epic-refine/references/int-corrections.md` |
| T019 | `SKILL.md` de `epic-refine` (Qué hace, modos, Paso 5) | ✓ completado | `skills/epic-refine/SKILL.md` |
| T020 | Verificación por bytes (BOM, U+FEFF, CR, raya U+2014) | ✓ completado | — (20 archivos, 0 problemas) |
| T021 | `npm test` y `npm run verify:repository` | ✓ completado | — (600/600 ✓; gate determinista aprobado, código 0) |
| T022 | `git status` limitado a los componentes y `graphify update .` | ✓ completado | — |
| T023 | Validación manual de evals LLM (a criterio humano) | ⏸ pendiente — ejecución humana | — |

---

## Pruebas ejecutadas

| Comando | Resultado |
|---|---|
| `node --test test/epic-improve.test.js` (RED, T009) | 14 ✖ nuevos por ramas y flag ausentes; 13 previos ✓ |
| `node --test test/epic-improve.test.js` (GREEN, T014) | 28/28 ✓ |
| `npm test` | 600/600 ✓ |
| `npm run verify:repository` | código 0 — «Verificación determinista del repositorio aprobada» |
| `node skills/epic-improve/scripts/epic-improve.js plan … --feature-heading "D-1=Compras-Gestionar pedidos-Cancelar pedido"` sobre `feature-sin-dominio` | `C-01 modificar` `### Cancelar pedido: → ### Compras-Gestionar pedidos-Cancelar pedido:`, `fuente: respuesta del PO` |

Pendientes (T023, a criterio humano): `npm run test:eval -- epic-improve --only TC-009` … `TC-012`; `npm run test:eval -- epic-refine --only TC-030`, `TC-031` y `TC-001` (regresión de la épica plana).

## Notas de implementación

- **CR-003 (design.md):** `apply` devuelve `NO_OP` sin escribir siempre que no hay correcciones (antes escribía `.bak` y `updated:` si solo cambiaba la fecha); lo exige AC-2 «Pero» y TC-012. Las eliminaciones de `feature-sin-historias` se difieren al final de `planCorrections` y un `formato-feature` corregido sigue localizable por un `feature-sin-historias` de la misma línea.
- `/epic-refine` no tiene script: AC-3 se implementa en `references/int-corrections.md` y `SKILL.md`; su evidencia son TC-030 y TC-031 (manuales).

---

## Cumplimiento DoD — Fase IMPLEMENT

| # | Criterio | Estado | Evidencia / Justificación |
|---|---|---|---|
| 1 | Todos los escenarios Gherkin definidos en `story.md` pasan exitosamente | ⚠️ | AC-1 y AC-2 (motor) en verde en `test/epic-improve.test.js`; el diálogo del orquestador y AC-3 dependen de evals LLM (TC-009…TC-012, TC-030, TC-031) que se ejecutan a criterio humano |
| 2 | Los criterios no funcionales de `story.md` están verificados | ✓ | `story.md` no declara criterios no funcionales; UTF-8 sin BOM verificado por bytes (T020) |
| 3 | El comportamiento coincide con lo especificado en `design.md` | ✓ | D-1…D-8 implementados; desviación menor registrada como CR-003 |
| 4 | No hay regresiones en las funcionalidades previamente trabajadas | ✓ | `npm test` 600/600; 13 pruebas previas del motor intactas |
| 5 | El código sigue las convenciones de `constitution.md` | ✓ | JS sin dependencias, comentarios en español, helper único de partición (F-5) |
| 6 | No hay código comentado ni `TODO` sin issue asociado | ✓ | Ninguno introducido |
| 7 | No hay variables, imports ni funciones sin usar | ✓ | Se retiró el helper sin uso `isValidFeatureHeading` |
| 8 | El código pasa el linter y el formateador sin errores ni warnings | ⚠️ | El repositorio no configura linter; la sintaxis Node pasa en `verify:repository` |
| 9 | No se introducen dependencias nuevas sin aprobación | ✓ | Ninguna dependencia nueva |
| 10 | Se usó `skill-master` para crear skills nuevos | ✓ | No aplica: no se crea ningún skill |
| 11 | Ruta de skill nuevo en `files` de `package.json` | ✓ | No aplica: no hay skill nuevo; `examples/` ya se publica (smoke del tarball ✓) |
| 12 | Se cumple [[gr-ai-security-checklist]] | ⚠️ | Contenido como dato conservado en ambos skills; no auditado ítem por ítem — lo revisa `/story-code-review` |
| 13 | Se cumple [[gr-code-security-checklist]] | ⚠️ | Sin ejecución de comandos nueva ni secretos; validación estricta de `--feature-heading` (exit 2); no auditado ítem por ítem |
| 14 | Se cumple [[gr-skill-creation-checklist]] | ✓ | No aplica: no se crea ningún skill |
| 15 | Los skills críticos tienen pruebas `evals/evals.json` | ✓ | TC-009…TC-012 (`epic-improve` 1.2.0) y TC-030, TC-031 (`epic-refine` 1.8.0) |
| 16 | Se ejecutaron los casos de prueba automáticos (los LLM los corre el humano) | ✓ | Pruebas deterministas ejecutadas; evals LLM diferidos según el propio criterio |
| 17 | El `tasks.md` tiene todas las tareas marcadas como `[x]` | ⚠️ | 22/23: T023 es la ejecución manual de evals LLM, reservada al humano (AGENTS.md y criterio 16) |
| 18 | README o docs actualizados si cambian APIs o contratos | ✓ | Contrato CLI `--feature-heading` y `UNKNOWN_ANSWER` en `SKILL.md`, catálogo §10, cabecera del motor y README |
| 19 | Decisiones de diseño no previstas documentadas en `design.md` | ✓ | CR-003 |
| 20 | CHANGELOG actualizado si aplica | ⚠️ | No aplica en la historia: el bloque lo escribe `/epic-ship` para EPIC-032 |
| 21 | El build de CI pasa sin errores | ✓ | `npm run verify:repository` (mismo gate que `quality.yml`) código 0 |
| 22 | No hay secrets ni credenciales expuestos | ✓ | Solo Markdown, JSON de evals y JS del motor |
| 23 | Variables de entorno documentadas | ✓ | Ninguna nueva |
| 24 | El despliegue puede revertirse sin pérdida de datos | ✓ | Cambios en archivos versionados; el motor sigue escribiendo `epic.md.bak` antes de corregir |

**Resumen:** 18/24 criterios ✓ · 6 ⚠️ · 0 ❌

---

## Nota sobre los Tests Generados

Los tests generados deben ejecutarse manualmente con el runner del proyecto.
Este skill genera el código pero no ejecuta ni verifica que los tests pasen; en esta ejecución, además, se ejecutaron `npm test` y `npm run verify:repository` (T021) y ambos pasaron.

Pasos recomendados:
1. Ejecutar el suite de tests del proyecto
2. Si algún test falla, revisar el código generado y ajustar manualmente
3. Consultar `design.md` para verificar que la implementación respeta las interfaces definidas
