---
type: implement-report
id: STORY-219
slug: STORY-219-implement-report
title: "Implement Report: Entrega desde VERIFY/DONE sin story-acceptance"
story: STORY-219
created: 2026-12-08
updated: 2026-12-08
---

# Reporte de Implementación: Entrega desde VERIFY/DONE sin story-acceptance

## Resumen

| Métrica | Valor |
|---|---|
| Historia | STORY-219 |
| Total de tareas | 29 |
| Tareas completadas | 29 |
| Tareas bloqueadas | 0 |
| Tareas omitidas (ya completadas antes) | 0 |
| Fecha de implementación | 2026-12-08 |

**Estado:** ✅ Implementación completa

Historia `kind: feat`: recorrido TDD, sin vía ligera. Cada grupo cambia primero la prueba o el eval que fija el contrato y después el skill o el script. La historia tiene 29 tareas, más que el umbral de 20 de 2d. Se continuó porque el PO decidió no dividirla (sesión `/story-specify` del 2026-12-08) y 5 de las tareas son solo comprobaciones (T025 a T029).

---

## Tabla de Estado por Tarea

| ID | Descripción | Estado | Archivos generados |
|---|---|---|---|
| T001 | `GATES` y `REPORTS` con dos gates, cabecera con ADR-0025 y prueba nueva de escritores por tokens (D-12); RED con la plantilla sin cambiar | ✓ completado | `test/fix-directives-template.test.js` |
| T002 | Plantilla central con dos escritores, ADR-0025 y el paso 5 hacia `/story-verify` | ✓ completado | `docs/templates/fix-directives-template.md` |
| T003 | Semillas copiadas byte a byte (GREEN: 8/8) | ✓ completado | `skills/story-code-review/assets/fix-directives-template.md`, `skills/story-verify/assets/fix-directives-template.md` |
| T004 | Política §2 sin `PENDING`, G-04 sin `session-status`, G-05 sin la frase del skill | ✓ completado | `docs/policies/validation-contract-policy.md` |
| T005 | §4 sin la fila del skill ni la columna «Valores sin rama»; invariante reescrita; §5 sin sus cuatro filas | ✓ completado | `docs/policies/validation-contract-policy.md` |
| T006 | §7 sin el ejemplo 7.6, `epic-format-validation` renumerado a 7.6, versión 2.0.0 e historial (ver CR-004) | ✓ completado | `docs/policies/validation-contract-policy.md` |
| T007 | Clave del skill retirada de `REPORT_TEMPLATES` y de `REPORTS` | ✓ completado | `scripts/verify-validation-contract.js`, `test/verify-validation-contract.test.js` |
| T008 | E2E-002 sin la fila del skill y con el título «los ocho skills» | ✓ completado | `test/dod-story.test.js` |
| T009 | `git rm -r skills/story-acceptance/` | ✓ completado | `skills/story-acceptance/` (eliminado) |
| T010 | Evals de `story-delivery`: descripción del archivo y 10 casos válidos en `VERIFY/DONE` | ✓ completado | `skills/story-delivery/evals/evals.json` |
| T011 | TC-002 `estado-acceptance-done-no-entrega` (rechazo del valor retirado) | ✓ completado | `skills/story-delivery/evals/evals.json` |
| T012 | TC-011, TC-012, TC-014 y TC-015 en `CODE-REVIEW/DONE`; TC-013 con estado previo `ACCEPTANCE/DONE` | ✓ completado | `skills/story-delivery/evals/evals.json` |
| T013 | `story-delivery`: descripción, Objetivo y Posicionamiento con `VERIFY/DONE` | ✓ completado | `skills/story-delivery/SKILL.md` |
| T014 | `--force`, Restricciones y Paso 1d: precondición `VERIFY/DONE`, orientación según el estado, tabla de gates | ✓ completado | `skills/story-delivery/SKILL.md` |
| T015 | Paso 2, 5a, 5b, Paso 7, tabla de Salida y 6b sin la nota de STORY-160 | ✓ completado | `skills/story-delivery/SKILL.md` |
| T016 | TC-001 de `story-verify`: `+ /story-delivery STORY-050`, `not_contains + /story-acceptance` | ✓ completado | `skills/story-verify/evals/evals.json` |
| T017 | `story-verify`: descripción, Posicionamiento, `→ Siguiente paso: /story-delivery` en 7b y ADR-0025 en la regla de ronda, 6h y Salida | ✓ completado | `skills/story-verify/SKILL.md` |
| T018 | TC-029 de `story-code-review`: `+ /story-delivery`, `not_contains + /story-acceptance` | ✓ completado | `skills/story-code-review/evals/evals.json` |
| T019 | `story-code-review`: advertencia 2d.2 y l. 340 hacia `/story-delivery`; regla de ronda, nota de `round` y tabla de artefactos con dos gates y ADR-0025 | ✓ completado | `skills/story-code-review/SKILL.md` |
| T020 | `story-complete`: Posicionamiento con `story-verify`; TC-003 `verify-done-rechazado-sugiere-story-delivery` | ✓ completado | `skills/story-complete/SKILL.md`, `skills/story-complete/evals/evals.json` |
| T021 | `story-testcases`: regla de idempotencia corregida | ✓ completado | `skills/story-testcases/SKILL.md` |
| T022 | Fixtures y líneas esperadas de TC-001, TC-004, TC-007, TC-018 y TC-043 con `verify-report.md` | ✓ completado | `skills/epic-validate/evals/evals.json` |
| T023 | TC-045 `manual-acceptance-report-no-es-evidencia` (45 casos) | ✓ completado | `skills/epic-validate/evals/evals.json` |
| T024 | `epic-validate`: Entrada, frontera de datos, fila `manual` del Paso 3b y sugerencia ante `sin evidencia`; `story-sources.md` §6.5 | ✓ completado | `skills/epic-validate/SKILL.md`, `skills/epic-validate/references/story-sources.md` |
| T025 | Evals tocados parsean; solo `story-delivery:TC-002,story-delivery:TC-013` usan `ACCEPTANCE` | ✓ completado | — |
| T026 | Grep de CNF-3 revisado (ver «Grep de CNF-3») | ✓ completado | — |
| T027 | 0 archivos editados con BOM o U+FEFF; todos conservan LF | ✓ completado | — |
| T028 | `npm test`: 623/623 | ✓ completado | — |
| T029 | `npm run verify:repository`: código 0 | ✓ completado | — |

---

## Pruebas ejecutadas

| Comando | Resultado |
|---|---|
| `node --test test/fix-directives-template.test.js` (T001, antes de T002) | RED esperado: 7 ✓, 1 ✖ (prueba nueva de escritores) |
| `node --test test/fix-directives-template.test.js` (tras T003) | 8/8 ✓ |
| `node --test test/verify-validation-contract.test.js` y `node scripts/verify-validation-contract.js` | 9/9 ✓; `Contrato de validación verificado: 7 templates, 3 ejemplos` |
| `node --test test/dod-story.test.js` | 38/38 ✓ |
| `node --test` de los tres archivos tras `git rm` (T009) | 55/55 ✓ |
| `npm test` (T028), 1.ª ejecución | 622/623: falló solo `S097-UT-011` (límite de 5 s de `memory-system check`, 5017 ms). Aislada pasa en 765 ms y 628 ms: es una prueba de tiempo sensible a la carga, sin relación con la historia |
| `npm test` (T028), 2.ª ejecución | 623/623 ✓, código 0 |
| `npm run verify:repository` (T029) | Código 0: inventario de evals (42 skills), contrato de validación (7 templates), enlaces, release gate y smoke del tarball |

Los evals de comportamiento (V-12: `npm run test:eval -- story-delivery | story-verify | story-complete | epic-validate | story-code-review`) no se ejecutaron: son manuales, a criterio humano (AGENTS.md).

## Grep de CNF-3

`git grep -lE "story-acceptance|acceptance-report" -- skills scripts test`, sin la lista de exclusiones de T026, no devuelve ningún archivo (código 1). Las coincidencias que quedan están en archivos de otras historias de la épica o en casos de rechazo de los evals:

- Casos de rechazo de esta historia: TC-002 de `story-delivery`, TC-001 de `story-verify`, TC-029 de `story-code-review` y TC-045 de `epic-validate`.
- STORY-220: `memory-system`, `sddf-constitution`, `sddf-init`, `skills/story-delivery/README.md`, `test/dod-story.test.js` (IT-008 y fixtures `acceptance`) y `test/sddf-constitution.test.js`.
- STORY-221: `story-implement` y `story-implement-tasks` (también sus `evals.json`, que reconocen `based-on: acceptance-report.md`), `skill-preflight`, `epic-analyze` y `epic-refine`.
- STORY-222: `skills/story-creation/assets/story-template.md`.

## Desviaciones y notas de implementación

- **Fila 2.0.0 del historial de la política (CR-004 de `design.md`):** el texto literal de T006 nombra el skill y el valor retirados, lo que contradice la verificación de T006 y V-5 (`→ 0`). La fila dice «Retiro del skill de aceptación de historia y de su valor de sesión parcial…» y conserva STORY-219 y ADR-0025.
- **Prueba nueva de T001:** comprueba que todo token `story-[a-z-]+` de una línea `escritor:` pertenezca a `GATES`, sin exigir al menos uno. La línea 4 de la plantilla («Las anotaciones `escritor:` van en línea completa…») contiene `escritor:` pero no nombra ningún gate.
- **Verificaciones de T010 y T013:** su resultado esperado solo se obtiene tras las tareas siguientes de su grupo (T012 y T014), porque esas tareas cambian los casos o líneas que las verificaciones cuentan. Las dos se comprobaron con el resultado exacto al cerrar el grupo.
- **Orientación de 1d en `story-delivery`:** el bloque de bloqueo usa `<línea de orientación>` y la regla debajo enumera las dos variantes literales de la interfaz (D-03).
- **Eval TC-045:** `type: edge-case`; sin `maintainer_answers`, como fija el diseño.
- **`story-complete`:** solo cambia su Posicionamiento y TC-003; el motor no cambia.

---

## Cumplimiento DoD — Fase IMPLEMENT

| # | Criterio | Estado | Evidencia / Justificación |
|---|---|---|---|
| 1 | Todos los escenarios Gherkin de `story.md` pasan | ⚠️ | AC-1 a AC-8 tienen evidencia en los evals actualizados y en las verificaciones de las tareas. Los evals de comportamiento (V-12) son manuales y no se ejecutaron |
| 2 | Los criterios no funcionales están verificados | ✓ | CNF-1: `cmp` de T003 y 8/8 en la prueba de la plantilla. CNF-2: `npm test` 623/623 y `verify:repository` con código 0. CNF-3: grep de T026 |
| 3 | El comportamiento coincide con `design.md` | ✓ | Interfaces y mapeo de evals aplicados literalmente. Única desviación registrada como CR-004 |
| 4 | No hay regresiones | ✓ | `npm test` 623/623 (la prueba de tiempo `S097-UT-011` falló una vez por carga y pasa aislada y en la 2.ª ejecución completa) |
| 5 | Convenciones de `constitution.md` | ✓ | Español, UTF-8 sin BOM, LF conservado (T027) |
| 6 | Sin código comentado ni `TODO` sin issue | ✓ | El diff no añade comentarios de código muerto ni `TODO` |
| 7 | Sin variables, imports ni funciones sin usar | ✓ | Solo se quitaron entradas de mapas y arrays; la prueba nueva usa `read`, `CENTRAL` y `GATES` existentes |
| 8 | Linter y formateador sin errores | ⚠️ | El repositorio no configura linter. `verify:repository` valida la sintaxis de 57 archivos JavaScript y los `evals.json` parsean |
| 9 | Sin dependencias nuevas | ✓ | `package.json` sin cambios |
| 10 | `skill-master` para skills nuevos | ✓ | No aplica: no se crea ningún skill |
| 11 | Ruta de un skill nuevo en `files` de `package.json` | ✓ | No aplica: se retira un skill, y `files` publica `skills/` entero |
| 12 | Se cumple [[gr-ai-security-checklist]] | ⚠️ | No se evaluó contra el checklist. El cambio reduce la superficie: `epic-validate` lee un reporte menos de la historia |
| 13 | Se cumple [[gr-code-security-checklist]] | ⚠️ | No se evaluó contra el checklist. El código cambiado son dos entradas de mapas y una prueba, sin entradas externas nuevas |
| 14 | Se cumple [[gr-skill-creation-checklist]] | ⚠️ | No se crea ningún skill. Los skills modificados no se revisaron contra el checklist |
| 15 | Los skills críticos tienen `evals/evals.json` | ✓ | Los cinco skills modificados con evals los actualizan. El inventario de evals pasa (42 skills) |
| 16 | Casos de prueba evaluados automáticamente (sin evals LLM) | ✓ | Verificaciones deterministas de T010 a T025 (parseo, estados, nombres y cantidad de casos). Los evals LLM quedan para el humano |
| 17 | `tasks.md` con todas las tareas `[x]` | ✓ | 29/29 `[x]` |
| 18 | README o docs actualizados si cambian APIs o contratos | ⚠️ | Los contratos de esta historia están actualizados. `skills/story-delivery/README.md` lo actualiza STORY-220, y las guías y diagramas STORY-222. Entrega conjunta, según la épica |
| 19 | Decisiones no previstas documentadas en `design.md` | ✓ | CR-004 |
| 20 | CHANGELOG actualizado si aplica | ✓ | No aplica: lo escribe `/epic-ship` con STORY-219 y STORY-220 (Non-Goal del diseño) |
| 21 | El build de CI pasa | ✓ | `npm run verify:repository`, el mismo gate que `quality.yml`, termina con código 0 |
| 22 | Sin secrets ni credenciales expuestos | ✓ | El diff solo cambia Markdown, JSON de evals y dos archivos JS de verificación |
| 23 | Variables de entorno documentadas | ✓ | No se añade ninguna |
| 24 | Despliegue reversible sin pérdida de datos | ✓ | Todo el cambio está versionado en git (también el borrado del skill); no hay datos |

**Resumen:** 18/24 criterios ✓ · 6 ⚠️ · 0 ❌

---

## Nota sobre los Tests Generados

Los tests generados deben ejecutarse manualmente con el runner del proyecto.
Este skill genera el código pero no ejecuta ni verifica que los tests pasen.

En esta ejecución sí se corrieron `npm test` y `npm run verify:repository` como verificación de T028 y T029 (ver «Pruebas ejecutadas»).

Pasos recomendados:
1. Ejecutar el suite de tests del proyecto
2. Si algún test falla, revisar el código generado y ajustar manualmente
3. Consultar `design.md` para verificar que la implementación respeta las interfaces definidas
4. Ejecutar a criterio humano los evals de V-12: `npm run test:eval -- story-delivery`, `story-verify`, `story-complete`, `epic-validate` y `story-code-review`
