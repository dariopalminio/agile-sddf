---
type: implement-report
id: STORY-208
slug: STORY-208-implement-report
title: "Implement Report: Agrupar las historias de la épica por feature"
story: STORY-208
created: 2026-12-05
updated: 2026-12-05
---

# Reporte de Implementación: Agrupar las historias de la épica por feature

## Resumen

| Métrica | Valor |
|---|---|
| Historia | STORY-208 |
| Total de tareas | 23 |
| Tareas completadas | 0 |
| Tareas bloqueadas | 0 |
| Tareas omitidas (ya completadas antes) | 23 |
| Fecha de implementación | 2026-12-05 |

**Estado:** ✅ Implementación completa

Esta ejecución aplica la ronda 3 de `fix-directives.md` (origen: `/story-code-review`,
`code-review-report.md`). Todas las tareas ya estaban completadas. El renombrado de CR-006 había alcanzado también
el título `## Historias de la épica` del **reporte** de `epic-validate`, que no es la sección de clave `historias` de
`epic.md`: su template seed lo declara con `clave: historias-epica` y STORY-208 no lo cambia. Se restaura
`## Historias de la épica` en las seis líneas de TC-018, TC-042 y TC-043; el resto del renombrado de CR-006 queda
como estaba.

---

## Tabla de Estado por Tarea

| ID | Descripción | Estado | Archivos generados |
|---|---|---|---|
| T001 | Evals TC-017 (agrupada) y TC-018 (plana) de `epic-format-validation` | ✓ completado (ejecución anterior) | — |
| T002 | Evals TC-019 y TC-020; versión 3.1.0 | ✓ completado (ejecución anterior) | — |
| T003 | Evals TC-043 y TC-044 de `epic-analyze`; versión 1.9.0 | ✓ completado (ejecución anterior) | — |
| T004 | `V2_HEADINGS`, UT-003b y UT-006 con `Features/Historias` | ✓ completado (ejecución anterior) | — |
| T005 | UT-003d y prueba de §9 | ✓ completado (ejecución anterior) | — |
| T006 | RED: `node --test test/epic-template.test.js` | ✓ completado (ejecución anterior) | — |
| T007 | Bloque de D-1 en el template central | ✓ completado (ejecución anterior) | — |
| T008 | Copia byte a byte al seed | ✓ completado (ejecución anterior) | — |
| T009 | §9 de `domain-epic-lifecycle` | ✓ completado (ejecución anterior) | — |
| T010 | Título nuevo en los cinco `expected.md` de migración v1 | ✓ completado (ejecución anterior) | — |
| T011 | Título nuevo en EPIC-032 | ✓ completado (ejecución anterior) | — |
| T012 | GREEN: `node --test test/epic-template.test.js` | ✓ completado (ejecución anterior) | — |
| T013 | Paso 4c en 4c.1 y 4c.2 | ✓ completado (ejecución anterior) | — |
| T014 | Paso 5: tipos `formato-feature` y `feature-sin-historias` | ✓ completado (ejecución anterior) | — |
| T015 | `description`, «Qué hace» y «Contrato fijo de dominio» | ✓ completado (ejecución anterior) | — |
| T016 | Comentario de `## Defectos` del template del reporte | ✓ completado (ejecución anterior) | — |
| T017 | «What it does» del README | ✓ completado (ejecución anterior) | — |
| T018 | Frase de D-6 en el Paso 3 de `epic-analyze` | ✓ completado (ejecución anterior) | — |
| T019 | FR-027 | ✓ completado (ejecución anterior) | — |
| T020 | Comprobación de bytes | ✓ completado (ejecución anterior) | — |
| T021 | `npm test` y `npm run verify:repository` | ✓ completado (ejecución anterior) | — |
| T022 | `git status` y `graphify update .` | ✓ completado (ejecución anterior) | — |
| T023 | Validación manual a criterio humano | ✓ completado (ejecución anterior) | — |

---

## Correcciones de fix-directives.md (ronda 3)

Origen: `/story-code-review` (`code-review-report.md`).

| # | Archivo:Línea | Severidad | Resultado |
|---|---|---|---|
| 1 | skills/epic-validate/evals/evals.json:1594 | MEDIUM | 💻 corregido: `## Historias de la épica` restaurado en las líneas 1547, 1594, 4458, 4503, 4673 y 4721 (TC-018, TC-042, TC-043) |

**Archivos corregidos:** `skills/epic-validate/evals/evals.json`

**Hallazgos omitidos por archivo inexistente:** ninguno

**Revisión de otros reemplazos:** el único template de reporte con un título que contiene «Historias» es
`skills/epic-validate/assets/epic-validate-report-template.md:44`, y no existe template central de ese reporte. Las
demás apariciones de `Features/Historias` seguidas de texto en `skills/`, `docs/` y `test/` se refieren a la sección
de `epic.md` (nombre de TC-018 de `epic-format-validation`, descripción de TC-002 de `epic-generate-stories` y la
ubicación `tras ## Features/Historias` de tres reportes de ejemplo de `epic-improve`): se conservan.

La versión de `skills/epic-validate/evals/evals.json` se mantiene en 1.7.1: sigue incluyendo los renombrados de CR-006
sobre `epic.md`. En el diff contra `HEAD` ya no aparece ninguna línea con `Historias de la épica`. El texto de CR-006
en `design.md` sigue siendo exacto («en las líneas de `epic.md`, las declaraciones del template y los `expected`») y
queda fuera de la lista blanca, así que no se modifica. `tasks.md`, `fix-directives.md`, su ronda y los reportes de
code review se conservan sin cambios; `/story-code-review` vuelve a evaluar la corrección.

---

## Pruebas ejecutadas

| Comando | Resultado |
|---|---|
| Comprobación determinista con Node: título de `clave: historias-epica` del template seed frente a TC-018, TC-042 y TC-043 | RED antes de la corrección (0 apariciones del título del template y 2 del erróneo por caso); GREEN después (2 y 0 por caso) |
| Comprobación de bytes con Node | JSON válido; sin BOM, U+FEFF, U+FFFD ni U+200B; 200 rayas U+2014, igual que en `HEAD`; fin de línea LF y salto final conservados |
| `npm test` | 585/585 pruebas ✓ |
| `npm run verify:repository` | código 0; 14/14 pasos ✓, incluido el contenido publicable y el smoke del tarball en 4 runtimes |
| `graphify update .` | código 0 |

Los evals LLM no se ejecutaron porque quedan a criterio humano. Comandos manuales:
`npm run test:eval -- epic-validate --only TC-018` (y `TC-042`, `TC-043`).

**Checklist de épica:** STORY-208 ya estaba marcada `[x]` en `EPIC-032/epic.md`; se conserva la marca y su fecha
`updated: 2026-12-05`.

---

## Cumplimiento DoD — Fase IMPLEMENT

| # | Criterio | Estado | Evidencia / Justificación |
|---|---|---|---|
| 1 | Todos los escenarios Gherkin de `story.md` pasan | ⚠️ | AC-1 en verde (`test/epic-template.test.js`). AC-2, AC-3 y los casos de `epic-validate` corregidos dependen de evals LLM, que se ejecutan a criterio humano |
| 2 | Criterios no funcionales verificados | ✓ | La historia no declara criterios no funcionales |
| 3 | Comportamiento coincide con `design.md` | ✓ | D-1…D-10; CR-006 se limita ahora a la sección de `epic.md`, como su texto indica |
| 4 | Sin regresiones | ✓ | `npm test` 585/585 |
| 5 | Convenciones de `constitution.md` | ✓ | Solo datos de evals en JSON; textos en español |
| 6 | Sin código comentado ni `TODO` | ✓ | Ninguno |
| 7 | Sin variables, imports ni funciones sin usar | ✓ | Sin código de producción nuevo |
| 8 | Linter y formateador sin errores | ✓ | JSON válido y controles estáticos del gate aprobados |
| 9 | Sin dependencias nuevas | ✓ | `package.json` sin cambios |
| 10 | `skill-master` para skills nuevos | ✓ | No se crea ningún skill |
| 11 | Ruta de skill nuevo en `package.json › files` | ✓ | No se crea ningún skill |
| 12 | Se cumple gr-ai-security-checklist | ✓ | Sin instrucciones nuevas; sin caracteres invisibles |
| 13 | Se cumple gr-code-security-checklist | ✓ | Sin código de producción; sin secretos |
| 14 | Se cumple gr-skill-creation-checklist | ⚠️ | Los cambios no introducen incumplimientos. Ya existían antes en `epic-format-validation`: la clave `triggers` y la `description` sin `>-` |
| 15 | Skills críticos con `evals/evals.json` | ✓ | `epic-validate/evals/evals.json` válido, versión 1.7.1; se conservan todos sus casos |
| 16 | Casos de prueba ejecutados automáticamente (evals LLM no requeridos ahora) | ✓ | `npm test` incluye la validación de esquema de los evals |
| 17 | `tasks.md` con todas las tareas `[x]` | ✓ | 23/23 |
| 18 | README o docs de contratos actualizados | ✓ | Sin cambios de contrato: los evals vuelven a coincidir con el template del reporte vigente |
| 19 | Decisiones de diseño no previstas documentadas en `design.md` | ✓ | Sin decisiones nuevas: la corrección deja el cambio dentro del alcance que ya describe CR-006 |
| 20 | CHANGELOG si aplica | ✓ | No aplica: lo escribe `/epic-ship` |
| 21 | Build de CI pasa | ✓ | `npm run verify:repository` local con código 0 (14/14 pasos); CI remota no ejecutada |
| 22 | Sin secretos ni credenciales | ✓ | Ninguno |
| 23 | Variables de entorno documentadas | ✓ | No se añaden |
| 24 | Despliegue reversible | ✓ | Solo cambios en datos de prueba; se revierten con git |

**Resumen:** 22/24 criterios ✓ (2 ⚠️, 0 ❌)

---

## Nota sobre los Tests Generados

Los tests generados deben ejecutarse manualmente con el runner del proyecto. En esta ronda se corrigieron
expectativas de evals existentes; no se crearon tests nuevos. La suite determinista pasó 585/585 y el gate de
repositorio completó sus 14 pasos. Los evals LLM quedan para ejecución manual a criterio humano.

Siguiente paso: `/story-code-review STORY-208`.
