---
type: implement-report
id: STORY-205
slug: STORY-205-implement-report
title: "Implementación: Planificación de historias docs sin testcases.md"
story: STORY-205
created: 2026-11-29
updated: 2026-11-29
related:
  - STORY-205-planificacion-de-historias-docs-sin-testcases-md
---

# Reporte de Implementación: Planificación de historias docs sin testcases.md

## Resumen

| Métrica | Valor |
|---|---|
| Historia | STORY-205 |
| Total de tareas | 23 |
| Tareas completadas en esta ejecución | 23 |
| Tareas bloqueadas | 0 |
| Tareas omitidas de ejecuciones anteriores | 0 |
| Archivos de producción modificados | 12 |
| Casos de eval nuevos | 9, pendientes de ejecución manual |
| Fecha de implementación | 2026-11-29 |

**Estado:** implementación completa; validación de comportamiento mediante evals de IA pendiente.

La entrada fue `PLAN/DONE`, sin `fix-directives.md`. Se escribió `IMPLEMENT/IN-PROGRESS` antes de implementar.
CR-001 fue aprobado expresamente por el PO: «Aprobar CR-001 y editar ambos archivos». Se amplió la superficie en
`story.md` y se registró la aprobación en `design.md`. No se crearon skills ni dependencias.

## Tabla de Estado por Tarea

Todas las tareas de esta tabla están completadas. T022 registra la solicitud humana y el estado pendiente de los
evals; su marca no significa que los evals se hayan ejecutado o aprobado.

| ID | Trabajo realizado | Archivos / evidencia |
|---|---|---|
| T001 | CR-001 aprobado y superficie ampliada | `story.md`, registro de aprobación en `design.md` |
| T002 | TC-011…TC-014 y versión 1.3.0, antes del SKILL | `skills/story-plan/evals/evals.json` |
| T003 | TC-006 y versión 1.1.0, antes del SKILL | `skills/story-tasking/evals/evals.json` |
| T004 | TC-008…TC-011 y versión 1.3.0, antes del SKILL | `skills/story-analyze/evals/evals.json` |
| T005 | Lectura de kind, tabla de modos, rechazo previo a escrituras y paso 1f | `skills/story-plan/SKILL.md` |
| T006 | Inicio, omisión de testcases, progreso y resumen docs | `skills/story-plan/SKILL.md` |
| T007 | Modos, reglas, errores y salida coherentes con docs | `skills/story-plan/SKILL.md` |
| T008 | Modo Docs y artefactos en README | `skills/story-plan/README.md` |
| T009 | Kind, líneas de tarea, comandos de solo lectura y cuatro esperados | `skills/story-tasking/SKILL.md` |
| T010 | Autocomprobación antes de guardar y resumen por tarea | `skills/story-tasking/SKILL.md` |
| T011 | Instrucción docs en el template | `skills/story-tasking/assets/tasks-template.md` |
| T012 | Lectura de kind, registro de líneas y gate de artefactos docs | `skills/story-analyze/SKILL.md` |
| T013 | Correlación 7, ERROR G y motivo ordenado A-G | `skills/story-analyze/SKILL.md` |
| T014 | Resumen ejecutivo, tabla de comandos, consola y fallback | `skills/story-analyze/SKILL.md` |
| T015 | Sección y tipo G en el template externo | `skills/story-analyze/assets/analyze-report-template.md` |
| T016 | Orquestación docs y rechazo de flag | `docs/requirements/functional/FR-039-orquestacion-de-la-fase-de-planning.md` |
| T017 | Comando de verificación y gramática cerrada | `docs/requirements/functional/FR-036-descomposicion-en-tareas-atomicas.md` |
| T018 | Tasks obligatorio y ERROR por tarea inválida | `docs/requirements/functional/FR-038-analisis-transversal-de-coherencia-gate-del-dod.md` |
| T019 | DoD PLAN sin cambios | `git diff --quiet -- docs/guardrails/dod-story-plan.md`, código 0 |
| T020 | Sin BOM ni U+FEFF | Lectura de los 12 archivos de producción, código 0 |
| T021 | Pruebas y gate completo aprobados con concurrencia limitada | `npm test`: 580/580; `npm run verify:repository`: código 0 |
| T022 | Solicitud de ejecución manual enviada; resultados pendientes registrados | Sección «Evals manuales pendientes» de este informe |
| T023 | Grafo actualizado mediante AST, sin LLM | `graphify update .`, código 0 |

## Trazabilidad y verificaciones ejecutadas

Los nueve casos se crearon antes de modificar los tres `SKILL.md`. Se ajustó posteriormente el contexto de
TC-012 de story-plan y TC-008/TC-009 de story-analyze para evitar estados contradictorios y separar exactamente las
líneas de tarea del texto del escenario. No se ejecutó ningún runner LLM.

| Contrato de design.md | Resultado obtenido |
|---|---|
| 1 — Etiqueta docs en inicio y resumen | 3 líneas con `[kind: docs]` |
| 2 — Rechazo de --only-testcases | 2 líneas con el mensaje requerido; antes de 1f |
| 3 — Omisión de story-testcases | 1 instrucción de omisión para only-tasks o docs |
| 4 — Recorrido completo de otros kind | 3 menciones conservadas del pipeline completo |
| 5 — Forma de Verificación | 3 menciones en story-tasking; 1 en el template |
| 6 — Cuatro formas de esperado | Tabla con entero, mínimo, código de salida y texto literal |
| 7 — Tipo G ERROR | 1 fila en la tabla de severidad |
| 8 — Correlación 7 y rechazo sin tasks | 4 menciones de Correlación 7; 2 del rechazo |
| 9 — Sección del reporte | 1 encabezado en el template externo y 1 en el fallback |
| 10 — Requisitos | FR-036, FR-038 y FR-039 nombran kind: docs y STORY-205 · EPIC-031 |
| 11 — DoD PLAN | Sin cambios, diff quiet en código 0 |
| 12 — Evals escritos | JSON válidos; versiones 1.3.0 / 1.1.0 / 1.3.0; IDs consecutivos hasta TC-014 / TC-006 / TC-011 |
| 13 — Evals ejecutados | Pendiente de ejecución manual; no se afirma pass |
| 14 — Encoding | 12 archivos sin BOM ni carácter U+FEFF |
| 15 — Gate verde | npm test 580/580 y verify:repository en código 0, con dos CPU para limitar el paralelismo de Node |
| 16 — Grafo | Actualización AST en código 0; 19.108 nodos y 21.184 aristas |

AC-1 se implementa mediante el modo docs, las tareas verificables y la aprobación sin testcases. AC-2 se implementa
mediante un ERROR G por tarea inválida, con su ID y línea, que produce NEEDS-CHANGES y conserva el estado. AC-3
conserva el recorrido completo para feat, chore, otros valores y kind ausente. Su validación por modelo está pendiente.

### Condición de ejecución de los gates

Las ejecuciones con el paralelismo predeterminado de Node terminaron con 579/580 pruebas: solo falló
`S097-UT-011` (`test/memory-system.test.js:894`), que exige recorrer docs en menos de 5 segundos. Una repetición
secuencial de los comandos también excedió ese límite (5.059 ms y después 6.099 ms). La prueba aislada pasó en
703 ms.

Para ejecutar la suite completa se limitó temporalmente la afinidad de la consola y sus hijos a dos CPU;
`os.availableParallelism()` devolvió 2, reduciendo la concurrencia automática del runner. Con esa condición,
`npm test` aprobó las 580 pruebas (la prueba de rendimiento tardó 1.111 ms) y `npm run verify:repository` aprobó
también las 580 pruebas, contratos, enlaces, release, empaquetado y smoke del tarball. La afinidad se restauró al
terminar. No se cambiaron pruebas, umbrales ni scripts del repositorio. Los comandos con el paralelismo
predeterminado siguen teniendo un fallo de tiempo observado; no se afirma que ese problema esté corregido.

La actualización de graphify fue AST, sin etiquetado por LLM. Informó dos nodos sin `source_file` y etiquetas de
comunidades desactualizadas; terminó en código 0. No equivale a regenerar el conocimiento semántico del Markdown.

## Evals manuales pendientes

Solicitados al humano conforme a T022 y al principio 14 de la constitución. No se recibió evidencia de ejecución
durante esta sesión. Los comandos son:

```text
npm run test:eval -- story-plan
npm run test:eval -- story-tasking
npm run test:eval -- story-analyze
```

| Skill | Caso | Comportamiento | Resultado |
|---|---|---|---|
| story-plan | TC-011 | docs sin testcases, tres pasos, APPROVED | pendiente |
| story-plan | TC-012 | docs rechaza --only-testcases sin escribir | pendiente |
| story-plan | TC-013 | feat conserva cuatro pasos | pendiente |
| story-plan | TC-014 | chore de Markdown conserva cuatro pasos | pendiente |
| story-tasking | TC-006 | docs genera tareas con comando y gate | pendiente |
| story-analyze | TC-008 | docs aprobada sin testcases | pendiente |
| story-analyze | TC-009 | T002 sin verificación produce ERROR G | pendiente |
| story-analyze | TC-010 | feat sin comandos no produce G | pendiente |
| story-analyze | TC-011 | docs sin tasks rechaza el análisis | pendiente |

## Cumplimiento DoD — Fase IMPLEMENT

`docs/guardrails/dod-story-implement.md`, enforcement error, 24 criterios. Las advertencias no certifican los
aspectos pendientes ni los convierten en pruebas aprobadas.

| # | Criterio | Estado | Evidencia / justificación |
|---|---|---|---|
| 1 | Escenarios Gherkin exitosos | ⚠️ | Requiere ejecución de tests — no evaluable por story-implement; los nueve evals siguen pendientes |
| 2 | Criterios no funcionales verificados | ⚠️ | Evals primero y DoD intacto; gates aprobados con la condición de concurrencia descrita, evals manuales pendientes |
| 3 | Coincidencia con design.md | ✓ | Contratos estáticos 1…12 y 14…16; D-1…D-11 implementadas |
| 4 | Ausencia de regresiones | ⚠️ | 580 pruebas deterministas aprobadas; regresiones LLM pendientes y fallo de tiempo observado con el paralelismo predeterminado |
| 5 | Convenciones de constitution.md | ✓ | Español, fuente skills/, layout fijo, sin cambios a ADR aceptados |
| 6 | Sin código comentado ni TODO sin issue | ✓ | No se añadió código comentado ni TODO; el comentario del template es una instrucción de generación |
| 7 | Sin variables, imports o funciones sin uso | ✓ | Sin código ejecutable de producción nuevo |
| 8 | Linter y formateador | ⚠️ | Gate determinista aprobado; package.json no declara un linter ni formateador adicional para estos Markdown |
| 9 | Dependencias aprobadas | ✓ | Ninguna dependencia nueva |
| 10 | Skill-master para skills nuevos | ✓ | No aplica: no se creó ningún skill |
| 11 | Skill nuevo incluido en files | ✓ | No aplica: se modificaron skills existentes publicados por skills/ |
| 12 | Checklist de seguridad IA | ✓ | El análisis no ejecuta comandos de tareas; generación exige comandos de solo lectura; sin instrucciones nuevas de evasión, red o acceso externo |
| 13 | Checklist de seguridad de código | ✓ | Solo Markdown y JSON sintético en producción; sin secretos, subprocessos nuevos ni dependencias |
| 14 | Checklist de creación de skills | ⚠️ | Diff revisado y evals primero; no se certifica cumplimiento integral: los tres SKILL conservan triggers heredados y story-analyze ya excedía 500 líneas antes del cambio |
| 15 | Evals de skills críticos | ✓ | Los tres skills tienen sus manifests ampliados, JSON válidos e inputs existentes |
| 16 | Ejecución y evaluación automática de casos | ⚠️ | Requiere ejecución de tests — no evaluable por story-implement; evals reservados al criterio humano |
| 17 | Todas las tareas marcadas | ✓ | 23/23 en tasks.md; T022 es solicitud y registro de resultados pendientes |
| 18 | Documentación de contratos actualizada | ✓ | README, templates y FR-036/FR-038/FR-039 actualizados |
| 19 | Decisiones no previstas documentadas | ✓ | No se añadieron decisiones de producto fuera del diseño; aprobación de CR-001 registrada |
| 20 | CHANGELOG si aplica | ✓ | No aplica en esta fase; el bloque de release corresponde a epic-ship |
| 21 | Build de CI sin errores | ✓ | Gate equivalente a CI ejecutado localmente con código 0 y la condición de concurrencia documentada; no se ejecutó CI remoto |
| 22 | Sin secretos ni credenciales | ✓ | Cambios de texto y escenarios sintéticos |
| 23 | Variables de entorno documentadas | ✓ | No se añadieron variables de entorno al producto |
| 24 | Reversibilidad del despliegue | ✓ | Cambios de texto versionables, sin migración de datos ni despliegue |

**Resumen:** 18/24 criterios ✓, 6 ⚠️, 0 ❌. Se permite la transición a `IMPLEMENT/DONE` según las reglas del skill;
los avisos quedan para revisión y verificación posteriores.

## Checklist de la épica

Se resuelve `clave: historias` desde `docs/templates/epic-template.md` a `## Historias` y se marca únicamente la
línea superior de **STORY-205** en `changes/EPIC-031-optimizar-desglose-de-epicas/epic.md`, conservando su estado.

## Nota sobre los Tests Generados

Los tests generados deben ejecutarse manualmente con el runner del proyecto.
En esta historia son los nueve evals de IA, cuya ejecución sigue pendiente. Las pruebas deterministas del
repositorio sí se ejecutaron, con los resultados y condiciones indicados arriba.

Siguiente paso: `/story-code-review STORY-205`.
