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
| Total de tareas | 22 (T023 fuera del alcance por decisión humana) |
| Tareas completadas | 0 (rework: correcciones de `fix-directives.md`, ronda 1) |
| Tareas bloqueadas | 0 |
| Tareas omitidas (ya completadas antes) | 22 |
| Fecha de implementación | 2026-12-06 |

**Estado:** ✅ Implementación completa

---

## Tabla de Estado por Tarea

| ID | Descripción | Estado | Archivos generados |
|---|---|---|---|
| T001 | Fixture `feature-vacia` (EPIC-92, feature vacía en la línea 23) | ✓ completado (ejecución anterior) | — |
| T002 | Fixture `feature-sin-dominio` (EPIC-93, `### Cancelar pedido:` en la línea 23) | ✓ completado (ejecución anterior) | — |
| T003 | Fixture `huerfana-epica-agrupada` (EPIC-40, STORY-901…903, H-001 INT-02) | ✓ completado (ejecución anterior) | — |
| T004 | Pruebas de `feature-sin-historias` | ✓ completado (ejecución anterior) | — |
| T005 | Pruebas de `formato-feature` | ✓ completado (ejecución anterior) | — |
| T006 | Pruebas de CLI `--feature-heading` y `UNKNOWN_ANSWER` | ✓ completado (ejecución anterior) | — |
| T007 | Evals TC-009…TC-012 de `epic-improve` (1.2.0) | ✓ completado (ejecución anterior) | — |
| T008 | Evals TC-030, TC-031 de `epic-refine` (1.8.0) | ✓ completado (ejecución anterior) | — |
| T009 | RED: casos nuevos fallan, existentes pasan | ✓ completado (ejecución anterior) | — |
| T010 | Helpers de localización y partición del encabezado | ✓ completado (ejecución anterior) | — |
| T011 | Rama `feature-sin-historias` | ✓ completado (ejecución anterior) | — |
| T012 | Rama `formato-feature` y `featureHeadings` | ✓ completado (ejecución anterior) | — |
| T013 | `parseArgs`, `UNKNOWN_ANSWER`, `verifyEpic`, cabecera, uso y export | ✓ completado (ejecución anterior) | — |
| T014 | GREEN: `node --test test/epic-improve.test.js` | ✓ completado (ejecución anterior) | — |
| T015 | Catálogo §7, §9, §10 e índice | ✓ completado (ejecución anterior) | — |
| T016 | `SKILL.md` de `epic-improve` | ✓ completado (ejecución anterior) | — |
| T017 | README de `epic-improve` | ✓ completado (ejecución anterior) | — |
| T018 | «Posición» de INT-02 con sección agrupada | ✓ completado (ejecución anterior) | — |
| T019 | `SKILL.md` de `epic-refine` | ✓ completado (ejecución anterior) | — |
| T020 | Verificación por bytes (BOM, U+FEFF, CR, raya U+2014) | ✓ completado (ejecución anterior) | — |
| T021 | `npm test` y `npm run verify:repository` | ✓ completado (ejecución anterior) | — |
| T022 | `git status` limitado a los componentes y `graphify update .` | ✓ completado (ejecución anterior) | — |
| T023 | Validación manual de evals LLM | ⊘ fuera del alcance (decisión humana, 2026-12-06) | — |

---

## Correcciones de fix-directives.md (ronda 1)

**Origen:** `/story-code-review` (`code-review-report.md`)

| # | Archivo:Línea | Severidad | Resultado |
|---|---|---|---|
| 1 | skills/epic-improve/scripts/epic-improve.js:372 | MEDIUM | 💻 corregido: `skills/epic-improve/scripts/epic-improve.js`, `test/epic-improve.test.js` |
| 2 | docs/guardrails/dod-story-code-review.md:20 | MEDIUM | 💻 corregido: `changes/STORY-210-correccion-de-epicas-agrupadas/tasks.md`. T023 sale del alcance por decisión humana; el DoD no se modifica |

**Archivos corregidos:** `skills/epic-improve/scripts/epic-improve.js`, `test/epic-improve.test.js`, `changes/STORY-210-correccion-de-epicas-agrupadas/tasks.md`
**Hallazgos omitidos por archivo inexistente:** ninguno

**Detalle de #1.** El nuevo helper `featureRef` saca de cada defecto el literal, la `línea <n>` y la clave `<n>␀<literal>`. `renamed` ya no se indexa por el literal sino por esa clave. Así, un encabezado corregido en el plan solo se sigue cuando otro defecto tiene la misma línea y el mismo literal, como `formato-feature` seguido de `feature-sin-historias` sobre el mismo encabezado. Un literal repetido en otra línea ya no se redirige.

Pruebas nuevas en `test/epic-improve.test.js`:

- Dos `formato-feature` de `### Compras - Pedidos - Cancelar` (líneas 17 y 19), sin respuestas del PO: dos `modificar` y ningún «Ya resuelto».
- Dos `### Cancelar:` con `D-1=A-B-C` y `D-2=X-Y-Z`: el plan corrige cada línea con su respuesta y `apply` termina en `OK` (antes, `VERIFY_FAILED`).
- Guarda de regresión: `formato-feature` + `feature-sin-historias` de la misma línea encadenados (`modificar` y luego `eliminar`).

**Detalle de #2.** T023 se tachó en `tasks.md` con una nota fechada: sale del alcance de STORY-210 por decisión humana. Los evals TC-009…TC-012 (`epic-improve`) y TC-030, TC-031 y TC-001 (`epic-refine`) siguen en sus `evals.json` para una ejecución posterior, por ejemplo en `/epic-validate` de EPIC-032.

---

## Pruebas ejecutadas

| Comando | Resultado |
|---|---|
| `node --test test/epic-improve.test.js` (RED, antes de corregir) | 29 ✓ · 2 ✖: los dos casos de literal repetido (D-2 «Ya resuelto» y `C-02 ### A-B-C: → ### X-Y-Z:`). La guarda de la misma línea ya pasaba |
| `node --test test/epic-improve.test.js` (GREEN) | 31/31 ✓ |
| `npm test` | 603/603 ✓ |
| `npm run verify:repository` | código 0: «Verificación determinista del repositorio aprobada» |
| Verificación por bytes (Node) de `epic-improve.js`, `epic-improve.test.js` y `story.md` | sin BOM, U+FEFF, CR ni NUL literal |
| `graphify update .` | grafo actualizado |

No se ejecutaron evals LLM: T023 quedó fuera del alcance.

---

## Cumplimiento DoD — Fase IMPLEMENT

| # | Criterio | Estado | Evidencia / Justificación |
|---|---|---|---|
| 1 | Todos los escenarios Gherkin definidos en `story.md` pasan exitosamente | ⚠️ | AC-1 y AC-2 (motor) están en verde en `test/epic-improve.test.js` (31/31). El diálogo del orquestador y AC-3 (`/epic-refine`, sin script) dependen de los evals LLM, que quedaron fuera del alcance por decisión humana (T023) |
| 2 | Los criterios no funcionales de `story.md` están verificados | ✓ | `story.md` no declara criterios no funcionales; UTF-8 sin BOM verificado por bytes |
| 3 | El comportamiento coincide con lo especificado en `design.md` | ✓ | D-1 y D-2: la localización por `línea <n>` ahora también aplica a los encabezados ya corregidos en el plan |
| 4 | No hay regresiones en las funcionalidades previamente trabajadas | ✓ | `npm test` 603/603; la guarda de la misma línea pasa |
| 5 | El código sigue las convenciones de `constitution.md` | ✓ | JS sin dependencias, comentarios en español, helper único `featureRef` |
| 6 | No hay código comentado ni `TODO` sin issue asociado | ✓ | Ninguno introducido |
| 7 | No hay variables, imports ni funciones sin usar | ✓ | `featureRef` lo usa `locateFeatureHeading`; `key` lo usa `renamed.set` |
| 8 | El código pasa el linter y el formateador sin errores ni warnings | ⚠️ | El repositorio no configura linter; la sintaxis Node pasa en `verify:repository` |
| 9 | No se introducen dependencias nuevas sin aprobación | ✓ | Ninguna |
| 10 | Se usó `skill-master` para crear skills nuevos | ✓ | No aplica: no se crea ningún skill |
| 11 | Ruta de skill nuevo en `files` de `package.json` | ✓ | No aplica: no hay skill nuevo |
| 12 | Se cumple [[gr-ai-security-checklist]] | ⚠️ | Sin cambios de superficie en el rework; no auditado ítem por ítem (lo revisa `/story-code-review`) |
| 13 | Se cumple [[gr-code-security-checklist]] | ⚠️ | El rework no añade entradas ni ejecución de comandos; no auditado ítem por ítem |
| 14 | Se cumple [[gr-skill-creation-checklist]] | ✓ | No aplica: no se crea ningún skill |
| 15 | Los skills críticos tienen pruebas `evals/evals.json` | ✓ | TC-009…TC-012 (`epic-improve` 1.2.0) y TC-030, TC-031 (`epic-refine` 1.8.0) |
| 16 | Se ejecutaron los casos de prueba automáticos (los LLM los corre el humano) | ✓ | Pruebas deterministas ejecutadas; los evals LLM quedan a criterio humano |
| 17 | El `tasks.md` tiene todas las tareas marcadas como `[x]` | ✓ | 22/22 tareas del alcance en `[x]`; T023 tachada y marcada fuera del alcance por decisión humana |
| 18 | README o docs actualizados si cambian APIs o contratos | ✓ | Sin cambio de contrato: la corrección es interna a `planCorrections` |
| 19 | Decisiones de diseño no previstas documentadas en `design.md` | ✓ | No hay decisiones nuevas: la corrección restituye D-1 y D-2 (desambiguación por `línea <n>`) |
| 20 | CHANGELOG actualizado si aplica | ⚠️ | No aplica en la historia: el bloque lo escribe `/epic-ship` para EPIC-032 |
| 21 | El build de CI pasa sin errores | ✓ | `npm run verify:repository` código 0 |
| 22 | No hay secrets ni credenciales expuestos | ✓ | Solo JS del motor, su prueba y `tasks.md` |
| 23 | Variables de entorno documentadas | ✓ | Ninguna nueva |
| 24 | El despliegue puede revertirse sin pérdida de datos | ✓ | Cambios en archivos versionados; el motor sigue escribiendo `epic.md.bak` |

**Resumen:** 19/24 criterios ✓ · 5 ⚠️ · 0 ❌

---

## Nota sobre los Tests Generados

Los tests generados deben ejecutarse manualmente con el runner del proyecto.
Este skill genera el código pero no ejecuta ni verifica que los tests pasen. En esta ejecución, además, se ejecutaron `node --test test/epic-improve.test.js`, `npm test` y `npm run verify:repository`, y los tres pasaron.

Pasos recomendados:
1. Ejecutar el suite de tests del proyecto
2. Si algún test falla, revisar el código generado y ajustar manualmente
3. Consultar `design.md` para verificar que la implementación respeta las interfaces definidas
