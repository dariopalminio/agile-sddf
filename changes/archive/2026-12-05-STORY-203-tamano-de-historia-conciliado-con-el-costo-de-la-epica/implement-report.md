---
type: implement-report
id: STORY-203
slug: STORY-203-implement-report
title: "Implement Report: Tamaño de historia conciliado con el costo de la épica"
story: STORY-203
created: 2026-11-29
updated: 2026-11-29
---

# Reporte de Implementación: Tamaño de historia conciliado con el costo de la épica

## Resumen

| Métrica | Valor |
|---|---|
| Historia | STORY-203 |
| Total de tareas | 20 |
| Tareas completadas | 0 |
| Tareas bloqueadas | 0 |
| Tareas omitidas (ya completadas antes) | 20 |
| Correcciones de `fix-directives.md` (ronda 1) | 1 corregida, 0 omitidas |
| Fecha de implementación | 2026-11-29 |

**Estado:** ✅ Implementación completa

La historia cambia Markdown y JSON de tres skills, las dos copias de la plantilla de historia y tres FR. No hay código
ejecutable nuevo: el ciclo TDD se aplicó como «evals primero» (CNF-1). T002 a T004 escribieron los casos antes de tocar
los `SKILL.md` (T005 a T011), y cada tarea se cerró con el comando de verificación que declara `tasks.md`.

Esta ejecución es el rework de la ronda 1 que pidió `/story-code-review` (`NEEDS-CHANGES`). Las 20 tareas venían
completadas de la ejecución anterior, así que esta ejecución solo aplicó la corrección de `fix-directives.md`.

---

## Tabla de Estado por Tarea

| ID | Descripción | Estado | Archivos generados |
|---|---|---|---|
| T001 | Precondición CR-001: línea `Tamaño (ADR-0024)` de STORY-207 en la plantilla | ✓ completado (ejecución anterior) | — |
| T002 | Evals TC-012…TC-015 de `story-evaluation`, v1.3.0 | ✓ completado (ejecución anterior) | `skills/story-evaluation/evals/evals.json` |
| T003 | Evals TC-004 y TC-005 de `story-split`, v1.1.0 | ✓ completado (ejecución anterior) | `skills/story-split/evals/evals.json` |
| T004 | Evals TC-010 y TC-011 de `story-specify`, v1.2.0 | ✓ completado (ejecución anterior) | `skills/story-specify/evals/evals.json` |
| T005 | Rúbrica de S: un Esquema con `Ejemplos` cuenta como un escenario (D-5) | ✓ completado (ejecución anterior) | `skills/story-evaluation/SKILL.md` |
| T006 | Paso 3b «Conciliar el tamaño (ADR-0024)» (D-1, D-2, D-3) | ✓ completado (ejecución anterior) | `skills/story-evaluation/SKILL.md` |
| T007 | Regla crítica 2, fila 3 del Paso 4, ítem 10 del Paso 5 y «Qué hace» (D-4) | ✓ completado (ejecución anterior) | `skills/story-evaluation/SKILL.md` |
| T008 | Marcador `{conciliacion_tamano}` en la plantilla del reporte (D-9) | ✓ completado (ejecución anterior) | `skills/story-evaluation/assets/evaluation-output-template.md` |
| T009 | Paso 7b «Criterios de costo (ADR-0024)» y `--dry-run` al final del 7b (D-7) | ✓ completado (ejecución anterior) | `skills/story-split/SKILL.md` |
| T010 | Over-splitting, «Qué hace», «Qué NO hace», «Modos», «Manejo de errores» y «Salida» | ✓ completado (ejecución anterior) | `skills/story-split/SKILL.md` |
| T011 | Pasos 3, 4 y 5B: no invocar el split con conciliación (D-6) | ✓ completado (ejecución anterior) | `skills/story-specify/SKILL.md` |
| T012 | Anotación `escritor:` de `Tamaño (ADR-0024)` y copia por bytes (D-8) | ✓ completado (ejecución anterior) | `docs/templates/story-template.md`, `skills/story-creation/assets/story-template.md` |
| T013 | FR-031: salvedad de conciliación y Esquema como un escenario (D-10) | ✓ completado (ejecución anterior) | `docs/requirements/functional/FR-031-evaluacion-de-calidad-con-rubrica-finvest.md` |
| T014 | FR-032: C-1 a C-4 antes de escribir (D-10) | ✓ completado (ejecución anterior) | `docs/requirements/functional/FR-032-division-de-historias-grandes-story-splitting.md` |
| T015 | FR-034: no invocar la división con conciliación (D-10) | ✓ completado (ejecución anterior) | `docs/requirements/functional/FR-034-orquestacion-del-ciclo-de-especificacion-con-gate.md` |
| T016 | Sin BOM, U+FEFF ni CR en los 12 archivos de cambio | ✓ completado (ejecución anterior) | — |
| T017 | CNF-2: rúbricas F, I, N, V, E, T y filas 1, 2, 4, 5, 6 sin cambios | ✓ completado (ejecución anterior); comando ajustado (CR-002.4) | — |
| T018 | `npm test` y `npm run verify:repository` (contrato 9) | ✓ completado (ejecución anterior) | — |
| T019 | Evals manuales (contrato 10) | ✓ completado (ejecución anterior): solicitado; la ejecución real queda a criterio humano | — |
| T020 | `graphify update .` | ✓ completado (ejecución anterior) | — |

---

## Correcciones de fix-directives.md (ronda 1)

Origen: `/story-code-review` (`code-review-report.md`).

| # | Archivo:Línea | Severidad | Resultado |
|---|---|---|---|
| 1 | skills/story-evaluation/examples/example-rechazar.md:161 | MEDIUM | 💻 corregido: skills/story-evaluation/examples/example-rechazar.md |

En el Caso B, S se puntúa ahora con la rúbrica de D-5. Hay 3 escenarios, porque el Esquema con 6 filas de `Ejemplos`
cuenta como uno, lo que da nivel 3, y la tabla baja S a 2. Cambios en el ejemplo:

- La fila S de la Fase 2 pasa de `⚠️ 1` a `2`.
- `INVEST_Score` sube de 10 / 6 = 1.67 a 11 / 6 = 1.83.
- En `#### Resultado Final`, `**S – Small:**` pasa a `2 / 5` y pierde la marca de crítico. `FINVEST Score` sube de 3.1
  a 3.2, y la nota de veto cuenta 2 dimensiones con score 1, no 3.
- El veredicto sigue siendo `NEEDS-REFINEMENT` (`dimensión crítica: I, E = 1`).
- La recomendación de S explica que las filas son datos de un mismo escenario (ADR-0024). Va después de N para que las
  recomendaciones sigan ordenadas por score.

Con aprobación humana, porque estaban fuera de la lista blanca, también se actualizaron:

- `skills/story-evaluation/SKILL.md`: en la lista de ejemplos, el Caso B pasa a «fila 2: I, E = 1».
- `skills/story-evaluation/evals/evals.json`: `description` y `context` de TC-008 pasan a I = 1, E = 1 y S = 2.
  `id`, `name`, `contains`, `not_contains` y `version` (1.3.0) no cambian.

Registrado como CR-003 en `design.md`.

**Archivos corregidos:** `skills/story-evaluation/examples/example-rechazar.md`, `skills/story-evaluation/SKILL.md`,
`skills/story-evaluation/evals/evals.json`
**Hallazgos omitidos por archivo inexistente:** ninguno

---

## Verificaciones ejecutadas

Todas desde `REPO_ROOT`, el 2026-11-29.

### Rework, ronda 1

| Comprobación | Comando | Esperado | Obtenido | Estado |
|---|---|---|---|---|
| Sin S = 1 en el ejemplo | `grep -n -F "S = 1" skills/story-evaluation/examples/example-rechazar.md` | ninguna línea | ninguna línea | ✓ |
| Sin referencia antigua | `grep -c -F "I, E, S = 1" skills/story-evaluation/SKILL.md` | `0` | `0` | ✓ |
| JSON válido | `node -e` que carga `skills/story-evaluation/evals/evals.json` | `1.3.0`, 15 IDs sin duplicados | `1.3.0`, 15 IDs sin duplicados | ✓ |
| Bytes | `node -e` que lee por bytes los archivos editados y `design.md` en busca de BOM, U+FEFF y CR | ninguno | ninguno | ✓ |
| Pruebas | `npm test` | código `0` | código `0`: 580/580 pruebas | ✓ |
| Gate | `npm run verify:repository` | código `0` | código `0`, «Verificación determinista del repositorio aprobada» | ✓ |
| Grafo | `graphify update .` | código `0` | código `0` (19.096 nodos, 21.170 aristas) | ✓ |

### Ejecución anterior

| Tarea | Comando | Esperado | Obtenido | Estado |
|---|---|---|---|---|
| T001 | `grep -c -F "**Tamaño (ADR-0024):**" docs/templates/story-template.md`; la línea contiene `escritor: autoría manual` | `1`; sí | `1` (línea 83); sí | ✓ |
| T002 | `node -e` que carga el JSON y comprueba `version` y los IDs sin duplicados | `1.3.0`, TC-001…TC-015, código `0` | `1.3.0`, TC-001…TC-015, código `0` | ✓ |
| T003 | `node -e` que carga el JSON y comprueba `version` y los IDs | `1.1.0`, TC-001…TC-005, código `0` | `1.1.0`, TC-001…TC-005, código `0` | ✓ |
| T004 | `node -e` que carga el JSON y comprueba `version` y los IDs | `1.2.0`, TC-001…TC-011, código `0` | `1.2.0`, TC-001…TC-011, código `0` | ✓ |
| T005 | `grep -c -F "incluyendo filas de Scenario Outline"`; `grep -c -F "nunca lleva S a 1 por sí sola"` | `0`; `1` | `0`; `1` | ✓ |
| T006 | `grep -c -F "### Paso 3b — Conciliar el tamaño (ADR-0024)"`; `grep -c -F "**Conciliación de tamaño (ADR-0024):** umbral — <n> SKILL.md y <m> archivos de cambio"` | `1`; `1` | `1`; `1` | ✓ |
| T007 | `grep -c -F "S – Small = 1 sin conciliación de tamaño"`; filas `^\| [1-6] \|` de la sección del Paso 4 | ≥ `1`; `6` | `1`; `6` | ✓ |
| T008 | `grep -c -F "{conciliacion_tamano}"` en la plantilla del reporte; `node scripts/verify-validation-contract.js` | `1`; código `0` | `1`; código `0` (8 templates, 6 ejemplos, 714 archivos) | ✓ |
| T009 | `grep -c -F "### Paso 7b — Criterios de costo (ADR-0024)"`; `grep -c -F "✓ excepción C-<k> registrada"` | `1`; `1` | `1`; `1` | ✓ |
| T010 | `grep -c "Paso 7b" skills/story-split/SKILL.md` | ≥ `3` | `6` | ✓ |
| T011 | `grep -c -F "no se invoca story-split"`; `grep -c -F "Conciliación de tamaño (ADR-0024)"` | ≥ `1`; ≥ `1` | `1`; `2` | ✓ |
| T012 | `git diff --no-index --quiet` entre las dos plantillas; `grep -c -F "story-split (solo «excepción C-<n>»"` | código `0`; `1` | código `0`; `1` | ✓ |
| T013 | `grep -c "ADR-0024"` en FR-031 | ≥ `1` | `1` | ✓ |
| T014 | `grep -c "C-1 a C-4"` en FR-032 | `1` | `1` | ✓ |
| T015 | `grep -c "conciliación de tamaño"` en FR-034 | `1` | `1` | ✓ |
| T016 | `node -e` que lee por bytes los 12 archivos y busca BOM, `0xFEFF` y `0x0D` | código `0` | código `0`: 12 archivos, 0 con BOM, U+FEFF o CR | ✓ |
| T017 | `git diff -U0 -- skills/story-evaluation/SKILL.md \| grep -c -E "^[-+]\| [12456] \|"` | `0` | `2`: las dos líneas son la fila de score 1 de la rúbrica de S, que D-5 cambia (CR-002.4) | ✓ |
| T017 | Filas `^\| [1-6] \|` de la sección del Paso 4 y cabeceras `@@` del diff | Filas 1, 2, 4, 5 y 6 intactas; fragmentos solo en «Qué hace», Pasos 3 a 5 y rúbrica de S | Así | ✓ |
| T018 | `npm test` | código `0` | código `0`: 580/580 pruebas | ✓ |
| T018 | `npm run verify:repository` | código `0` | código `0`, «Verificación determinista del repositorio aprobada» (se volvió a ejecutar tras la última edición) | ✓ |
| T019 | `npm run test:eval -- story-evaluation --only TC-012,TC-013,TC-014,TC-015 --dry-run` | código `0` | código `0`: los 4 casos cargan y generan su prompt; no se invocó ningún runner | ✓ |
| T019 | `npm run test:eval -- story-split --only TC-004,TC-005 --dry-run` | código `0` | código `0`: los 2 casos cargan; no se invocó ningún runner | ✓ |
| T019 | `npm run test:eval -- story-specify --only TC-010,TC-011 --dry-run` | código `0` | código `0`: los 2 casos cargan; no se invocó ningún runner | ✓ |
| T020 | `graphify update .` | código `0` | código `0` (19.068 nodos, 21.142 aristas) | ✓ |

**No ejecutado (contrato 10, T019):** `npm run test:eval` real de los casos nuevos y de las regresiones. Queda a
criterio humano (`AGENTS.md`, principio 14). Comandos sugeridos:

```
npm run test:eval -- story-evaluation
npm run test:eval -- story-split
npm run test:eval -- story-specify
```

Al ejecutarlos, registrar aquí el resultado de los casos nuevos y de las regresiones:

- story-evaluation: TC-012…TC-015, la regresión TC-004 (7 escenarios distintos sin líneas → `SPLIT`) y TC-008, cuyo
  `context` cambió en el rework (Caso B con S = 2 → `NEEDS-REFINEMENT` por la fila 2).
- story-split: TC-004 y TC-005.
- story-specify: TC-010, TC-011 y la regresión TC-009 (I = 1 y S = 1 sin conciliación → invoca `story-split`).

| Skill | Casos | Resultado |
|---|---|---|
| story-evaluation | TC-012…TC-015, regresión TC-004 y TC-008 | pendiente |
| story-split | TC-004, TC-005 | pendiente |
| story-specify | TC-010, TC-011 y regresión TC-009 | pendiente |

---

## Decisiones de implementación

Registradas en `design.md`:

1. **TC-011 de story-specify (CR-002):** `not_contains` usa `dividida en historias derivadas` en vez de `historias
   derivadas`, porque el resumen final del Paso 7 siempre escribe `Historias derivadas creadas: [lista]`.
2. **Aviso de conciliación (CR-002):** `/story-specify` lo muestra en el resumen del Paso 3 con cualquier veredicto,
   porque con la conciliación el veredicto puede ser `APPROVED` y esa rama no llega al Paso 4.
3. **`/story-split` con texto libre (CR-002):** la opción `s` muestra la línea de la excepción para copiarla a mano;
   «Modos de ejecución» exceptúa del modo automático la confirmación del Paso 7b.
4. **Comando de T017 (CR-002):** su expresión también coincide con la fila de score 1 de la rúbrica de S que D-5
   cambia; CNF-2 se comprobó sobre la sección del Paso 4.
5. **Ejemplo de referencia del Caso B (CR-003):** «Componentes afectados» no lo incluía. Se puntuó S con la rúbrica de
   D-5 y se alinearon la lista de ejemplos de `SKILL.md` y TC-008. TC-008 ya no tiene S = 1, así que deja de probar la
   precedencia de la fila 2 sobre la fila 3 y prueba solo la fila 2. Ningún eval de `story-evaluation` combina ahora
   una dimensión distinta de S con score 1 y S = 1 sin conciliación. TC-009 de story-specify parte de un reporte ya
   generado con I = 1 y S = 1, así que no pone a prueba esa precedencia en `/story-evaluation`. Cubrir el hueco exige
   un caso nuevo, que queda fuera de esta corrección.

---

## Cumplimiento DoD — Fase IMPLEMENT

`docs/guardrails/dod-story-implement.md` (`enforcement: error`), 24 criterios.

| # | Criterio | Estado | Evidencia / Justificación |
|---|---|---|---|
| 1 | Todos los escenarios Gherkin definidos en `story.md` pasan exitosamente | ⚠️ | Requiere ejecución de tests — no evaluable por story-implement: AC-1 a AC-4 se prueban con TC-012…TC-015, TC-004/TC-005 (story-split) y TC-010/TC-011, pendientes de `npm run test:eval` (T019) |
| 2 | Los criterios no funcionales de `story.md` están verificados | ⚠️ | CNF-1: evals escritos antes de los `SKILL.md` (T002 a T004), pero su ejecución es manual. CNF-2: filas 1, 2, 4, 5 y 6 y rúbricas F, I, N, V, E, T sin cambios (T017); el rework no toca las rúbricas ni la tabla de veredicto. CNF-3: plantillas idénticas (T012). CNF-4: `npm test` y `verify:repository` en código `0` tras el rework |
| 3 | El comportamiento coincide con lo especificado en `design.md` | ✓ | Contratos 1 a 9 verificados (tabla «Verificaciones ejecutadas»); el ejemplo de referencia del Caso B ya aplica D-5 (CR-003) |
| 4 | No hay regresiones en las funcionalidades previamente trabajadas | ⚠️ | `npm test` 580/580 y `verify:repository` en código `0`; las regresiones TC-004 y TC-008 (story-evaluation) y TC-009 (story-specify) no se volvieron a ejecutar (principio 14) |
| 5 | El código sigue las convenciones de `constitution.md` | ✓ | Español, layout fijo sin cambios (`SDDF-FIXED-LAYOUT: v1` intacto), umbral y criterios citados de ADR-0024, `SKILL.md` de 406, 494 y 327 líneas |
| 6 | No hay código comentado ni `TODO` sin issue asociado | ✓ | Solo se añadió el comentario-instrucción del marcador `{conciliacion_tamano}` (D-9), que el skill retira al generar el reporte; ningún `TODO` |
| 7 | No hay variables, imports ni funciones sin usar | ✓ | No se cambió código ejecutable |
| 8 | El código pasa el linter y el formateador sin errores ni warnings | ✓ | `npm run verify:repository` en código `0` tras el rework |
| 9 | No se introducen dependencias nuevas sin aprobación | ✓ | `package.json` sin cambios |
| 10 | Se usó `skill-master` para crear skills nuevos | ✓ | No aplica: no se crea ningún skill |
| 11 | Un skill nuevo figura en `files` de `package.json` | ✓ | No aplica: no se crea ningún skill |
| 12 | Se cumple [[gr-ai-security-checklist]] | ✓ | Las líneas de `story.md` se leen con forma fija y solo dentro de `## 🔗 Notas adicionales`; una forma no válida no concilia. `/story-split` no escribe la excepción sin la confirmación `s`, y el rol `product-owner` no escribe la decisión del PO |
| 13 | Se cumple [[gr-code-security-checklist]] | ✓ | Sin código, secretos ni rutas fuera de `REPO_ROOT` |
| 14 | Se cumple [[gr-skill-creation-checklist]] | ✓ | `SKILL.md` de menos de 500 líneas; evals actualizados con versión menor; `description` y `triggers` sin cambios |
| 15 | Los skills críticos tienen pruebas `evals/evals.json` | ✓ | Los tres skills tienen `evals.json`, ahora con los casos de STORY-203 |
| 16 | Se ejecutaron y evaluaron los casos de prueba automáticamente (`skill-master`) | ⚠️ | Requiere ejecución de tests — no evaluable por story-implement; `npm run test:eval` queda a criterio humano (`AGENTS.md`); el `--dry-run` valida que los 8 casos nuevos cargan |
| 17 | El `tasks.md` tiene todas las tareas marcadas como `[x]` | ✓ | 20/20 `[x]` |
| 18 | Si la historia modifica contratos, el README o la documentación están actualizados | ✓ | FR-031, FR-032 y FR-034 describen la conciliación (CS-6); la plantilla de historia nombra a `story-split` como escritor (CNF-3); el ejemplo de referencia de `story-evaluation` aplica la rúbrica nueva de S |
| 19 | Las decisiones de diseño no previstas se documentan en `design.md` | ✓ | CR-002 y CR-003 en `design.md` |
| 20 | El CHANGELOG se actualiza si aplica | ✓ | No aplica: el bloque de `CHANGELOG.md` lo escribe `/epic-ship` |
| 21 | El build de CI pasa sin errores | ✓ | `npm run verify:repository` (el gate de `quality.yml`) en código `0` tras el rework |
| 22 | No hay secrets ni credenciales expuestos | ✓ | Solo Markdown y JSON de casos simulados |
| 23 | Las variables de entorno necesarias están documentadas | ✓ | No aplica: no hay variables nuevas |
| 24 | El despliegue puede revertirse sin pérdida de datos | ✓ | Cambios de texto versionados; revertir el commit los deshace |

**Resumen:** 20/24 criterios ✓ (4 ⚠️, 0 ❌)

---

## Nota sobre los Tests Generados

Los tests generados deben ejecutarse manualmente con el runner del proyecto.
Este skill genera el código pero no ejecuta ni verifica que los tests pasen.

Pasos recomendados:
1. Ejecutar `npm run test:eval -- story-evaluation`, `npm run test:eval -- story-split` y
   `npm run test:eval -- story-specify`
2. Si algún caso falla, revisar el Paso 3b de `skills/story-evaluation/SKILL.md`, el Paso 7b de
   `skills/story-split/SKILL.md` o el Paso 4 de `skills/story-specify/SKILL.md` y ajustar manualmente
3. Consultar `design.md` para verificar que la implementación respeta las interfaces definidas
