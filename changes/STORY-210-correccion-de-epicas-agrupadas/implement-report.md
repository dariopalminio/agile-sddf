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
| Tareas completadas | 0 (rework: correcciones de `fix-directives.md`, ronda 3) |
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

## Correcciones de fix-directives.md (ronda 3)

**Origen:** `/story-code-review` (`code-review-report.md`)

| # | Archivo:Línea | Severidad | Resultado |
|---|---|---|---|
| 1 | skills/epic-improve/scripts/epic-improve.js:896-907 | MEDIUM | 💻 corregido: `skills/epic-improve/scripts/epic-improve.js`, `test/epic-improve.test.js` |

**Archivos corregidos:** `skills/epic-improve/scripts/epic-improve.js`, `test/epic-improve.test.js`
**Hallazgos omitidos por archivo inexistente:** ninguno

**Detalle de #1.** Se aplicó la primera vía de la directiva. `verifyEpic` (`epic-improve.js:883-935`) cuenta cada encabezado solo dentro de la sección que nombra la `ubicacion` de la corrección (`## Features/Historias`). Lo hace igual en el `.bak` y en la relectura, con el nuevo helper `countInSection` (`epic-improve.js:870-875`), que usa `mapSections`. El balance neto de la ronda 2 no cambia, pero ahora se calcula por sección y literal. El renombrado `SMOKE-N` de un `formato-smoke-tests` del mismo plan ocurre en `## Smoke tests` y ya no afecta al recuento. Se retiró el contador sobre todo `epic.md`.

Se revisó el mensaje de fallo de la relectura. Ahora nombra la sección y da las apariciones esperadas y encontradas, por ejemplo: `(en ## Features/Historias: se esperaban 0 y hay 1)`. También distingue cuatro casos:

- el literal de un `modificar` o de un `eliminar` que «no se corrigió» o «no se eliminó»;
- «falta una aparición del encabezado», cuando falta una aparición de un literal repetido que debía conservarse;
- «falta el encabezado corregido»;
- un encabezado corregido que «aparece más veces de las esperadas».

El mensaje de la guarda de la ronda 2 («… no se eliminó») se mantiene y solo añade el sufijo.

**`design.md` alineado (aprobación humana, 2026-12-06).** D-5 definía el recuento sobre todo `epic.md`. `design.md` está fuera de la lista blanca de `fix-directives.md`; con aprobación humana se cambió así:

- D-5 limita el recuento a la sección de la `ubicacion` y explica por qué.
- El nuevo CR-005 registra la regresión y el cambio del mensaje.

No se tocó CR-003: el LOW que pide anotarlo como sustituido no es bloqueante y no tenía aprobación.

Pruebas nuevas en `test/epic-improve.test.js` (`:650-722`):

- **Escenario de la directiva vía `apply`, dos variantes.** `### Cancelar pedido` con su historia en la línea 17, más D-1 `formato-feature` con `D-1=Compras-Pedidos-Cancelar pedido` y D-2 `formato-smoke-tests`. En la línea 24 de `## Smoke tests` hay otro `### ` con el mismo texto: en una variante es el literal de origen; en la otra, el encabezado corregido. Resultado: `OK`, la relectura coincide con `epicAfter` y el smoke test queda como `### SMOKE-1 — …`.
- **Mensajes de fallo de un `modificar`, con una escritura simulada.** Se prueban tres casos:
  - sobra el literal de origen: «no se corrigió … se esperaban 0 y hay 1»;
  - falta una aparición de un literal repetido que debía conservarse: «se esperaban 1 y hay 0»;
  - falta el encabezado corregido.

  En los tres, el resultado es `VERIFY_FAILED` y `epic.md` se restaura desde el `.bak`.

LOW no bloqueantes de `code-review-report.md` sin aplicar: el traslado de `locateFeature` sin comprobar que el destino es un `### ` (`epic-improve.js:437-440`) y la nota en CR-003 de `design.md`. Quedan para la siguiente revisión o para la persona que decida.

---

## Pruebas ejecutadas

| Comando | Resultado |
|---|---|
| `node --test test/epic-improve.test.js` con el `verifyEpic` de la ronda 2 (RED, copia aislada en el scratchpad) | 37 ✓ · 5 ✖: los dos escenarios de la directiva fallan con `VERIFY_FAILED` y «falta el encabezado «### Cancelar pedido»» o «…«### Compras-Pedidos-Cancelar pedido:»», tal como describe el hallazgo. Los tres de mensaje fallan porque el texto anterior no incluye la sección ni el recuento |
| `node --test test/epic-improve.test.js` (GREEN) | 42/42 ✓ |
| `npm test` | 614/614 ✓ |
| `npm run verify:repository` | código 0: «Verificación determinista del repositorio aprobada» |
| Verificación por bytes (Node) de `epic-improve.js` y `epic-improve.test.js` | sin BOM, U+FEFF ni CR |
| `graphify update .` | código 0 |

No se ejecutaron evals LLM: T023 quedó fuera del alcance.

---

## Cumplimiento DoD — Fase IMPLEMENT

| # | Criterio | Estado | Evidencia / Justificación |
|---|---|---|---|
| 1 | Todos los escenarios Gherkin definidos en `story.md` pasan exitosamente | ⚠️ | AC-1 y AC-2 (motor) están en verde en `test/epic-improve.test.js` (42/42). El diálogo del orquestador y AC-3 (`/epic-refine`, sin script) dependen de los evals LLM, que quedaron fuera del alcance por decisión humana (T023) |
| 2 | Los criterios no funcionales de `story.md` están verificados | ✓ | `story.md` no declara criterios no funcionales; UTF-8 sin BOM verificado por bytes |
| 3 | El comportamiento coincide con lo especificado en `design.md` | ✓ | D-1 y D-2: la `línea <n>` del reporte desambigua sobre el `epic.md` que se validó. D-5: la relectura comprueba cada `eliminar` y cada `modificar` con el balance neto, contado solo en la sección de su `ubicacion` (ver criterio 19) |
| 4 | No hay regresiones en las funcionalidades previamente trabajadas | ✓ | `npm test` 614/614. Las pruebas de las rondas 0 a 2 siguen en verde, incluida la guarda «no se eliminó». El caso con smoke tests del hallazgo vuelve a terminar en `OK`, como con el motor de `HEAD` |
| 5 | El código sigue las convenciones de `constitution.md` | ✓ | JS sin dependencias, comentarios en español, helpers puros |
| 6 | No hay código comentado ni `TODO` sin issue asociado | ✓ | Ninguno introducido |
| 7 | No hay variables, imports ni funciones sin usar | ✓ | Se retiraron el contador `count` sobre todo `epic.md` y el conjunto `removed`; `countInSection`, `expected` y `shift` (con sus roles) se usan |
| 8 | El código pasa el linter y el formateador sin errores ni warnings | ⚠️ | El repositorio no configura linter; la sintaxis Node pasa en `verify:repository` |
| 9 | No se introducen dependencias nuevas sin aprobación | ✓ | Ninguna |
| 10 | Se usó `skill-master` para crear skills nuevos | ✓ | No aplica: no se crea ningún skill |
| 11 | Ruta de skill nuevo en `files` de `package.json` | ✓ | No aplica: no hay skill nuevo |
| 12 | Se cumple [[gr-ai-security-checklist]] | ⚠️ | El rework no cambia ninguna superficie; no se auditó ítem por ítem (lo revisa `/story-code-review`) |
| 13 | Se cumple [[gr-code-security-checklist]] | ⚠️ | El rework no añade entradas ni ejecución de comandos; no se auditó ítem por ítem |
| 14 | Se cumple [[gr-skill-creation-checklist]] | ✓ | No aplica: no se crea ningún skill |
| 15 | Los skills críticos tienen pruebas `evals/evals.json` | ✓ | TC-009…TC-012 (`epic-improve` 1.2.0) y TC-030, TC-031 (`epic-refine` 1.8.0) |
| 16 | Se ejecutaron los casos de prueba automáticos (los LLM los corre el humano) | ✓ | Pruebas deterministas ejecutadas; los evals LLM quedan a criterio humano |
| 17 | El `tasks.md` tiene todas las tareas marcadas como `[x]` | ✓ | 22/22 tareas del alcance en `[x]`; T023 tachada y marcada fuera del alcance por decisión humana |
| 18 | README o docs actualizados si cambian APIs o contratos | ✓ | Sin cambio de contrato: la salida JSON y los códigos de `plan`/`apply` no cambian. Solo cambia el detalle de `message` en `VERIFY_FAILED`, que `SKILL.md` documenta como `<causa>` |
| 19 | Decisiones de diseño no previstas documentadas en `design.md` | ✓ | D-5 (recuento en la sección de la `ubicacion`) y el nuevo CR-005 actualizados en `design.md` con aprobación humana (ronda 3); D-1 y CR-004 vienen de la ronda 2 |
| 20 | CHANGELOG actualizado si aplica | ⚠️ | No aplica en la historia: el bloque lo escribe `/epic-ship` para EPIC-032 |
| 21 | El build de CI pasa sin errores | ✓ | `npm run verify:repository` código 0 |
| 22 | No hay secrets ni credenciales expuestos | ✓ | Solo JS del motor y su prueba |
| 23 | Variables de entorno documentadas | ✓ | Ninguna nueva |
| 24 | El despliegue puede revertirse sin pérdida de datos | ✓ | Cambios en archivos versionados; el motor sigue escribiendo `epic.md.bak` y restaurando ante un fallo de relectura |

**Resumen:** 19/24 criterios ✓ · 5 ⚠️ · 0 ❌

---

## Nota sobre los Tests Generados

Los tests generados deben ejecutarse manualmente con el runner del proyecto.
Este skill genera el código pero no ejecuta ni verifica que los tests pasen. En esta ejecución, además, se ejecutaron `node --test test/epic-improve.test.js`, `npm test` y `npm run verify:repository`, y los tres pasaron.

Pasos recomendados:
1. Ejecutar el suite de tests del proyecto
2. Si algún test falla, revisar el código generado y ajustar manualmente
3. Consultar `design.md` para verificar que la implementación respeta las interfaces definidas
