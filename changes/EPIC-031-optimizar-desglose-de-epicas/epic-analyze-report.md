---
type: epic-analyze
id: EPIC-031
slug: EPIC-031-optimizar-desglose-de-epicas-analyze-report
title: "Epic analyze: Optimizar el desglose de épicas en historias"
epic: EPIC-031
verdict: APPROVED
errors: 0
warnings: 0
created: 2026-11-28
updated: 2026-11-28
related:
  - EPIC-031-optimizar-desglose-de-epicas
---
<!-- Referencias -->
[[EPIC-031-optimizar-desglose-de-epicas]]

# Análisis de épica: Optimizar el desglose de épicas en historias

## Veredicto
**Veredicto:** `APPROVED` — sin hallazgos ERROR y 0 WARNING (umbral: 3)
Informativo: este análisis no cambia el estado de la épica.

## Resumen

| Métrica | Valor |
|---|---|
| Épica | EPIC-031 (`changes/EPIC-031-optimizar-desglose-de-epicas/epic.md`) |
| Hallazgos ERROR | 0 |
| Hallazgos WARNING | 0 |
| Contrato de salida | Contrato de salida: 12/12 cubiertos |
| Madurez de historias hijas | Madurez de historias hijas: 6/6 listas |
| Fecha | 2026-11-28 |
| Template de épica | `docs/templates/epic-template.md` |
| Template de reporte | `.claude/skills/epic-analyze/assets/epic-analyze-report-template.md` (seed) |

## Índice de historias

| ID | Línea(s) en epic.md | En índice | story.md | parent | Estado |
|---|---|---|---|---|---|
| STORY-202 | 29 | sí | `changes/STORY-202-revision-del-desglose-al-generar-historias/story.md` | `EPIC-031-optimizar-desglose-de-epicas` | ✓ |
| STORY-203 | 30 | sí | `changes/STORY-203-tamano-de-historia-conciliado-con-el-costo-de-la-epica/story.md` | `EPIC-031-optimizar-desglose-de-epicas` | ✓ |
| STORY-204 | 31 | sí | `changes/STORY-204-aviso-de-sobre-desglose-en-epic-analyze/story.md` | `EPIC-031-optimizar-desglose-de-epicas` | ✓ |
| STORY-205 | 32 | sí | `changes/STORY-205-planificacion-de-historias-docs-sin-testcases-md/story.md` | `EPIC-031-optimizar-desglose-de-epicas` | ✓ |
| STORY-206 | 33 | sí | `changes/STORY-206-implementacion-y-verificacion-de-historias-docs-sin-tdd/story.md` | `EPIC-031-optimizar-desglose-de-epicas` | ✓ |
| STORY-207 | 28 | sí | `changes/STORY-207-tipo-docs-en-la-plantilla-el-dominio-y-las-guias/story.md` | `EPIC-031-optimizar-desglose-de-epicas` | ✓ |

## Cobertura del contrato de salida

| Elemento | Texto o nombre | Línea en epic.md | Cubierto por | Evidencia | Estado |
|---|---|---|---|---|---|
| CS-1 | `` `git grep -n -i -E "chore.{0,40}hotfix" -- README.md docs skills ':!docs/decisions' ':!docs/index.md' ':!**/evals.json'` (hoy 15 líneas en 13 archivos) solo devuelve líneas que nombran también `docs`; «Tipos de Story» de `docs/guides/flight-leves-model.md` define el tipo Docs, `/story-creation` lo ofrece al preguntar el tipo de la historia y `domain-story-lifecycle` describe la vía ligera en las etapas `PLAN` e `IMPLEMENT`. `` | 37 | STORY-202<br>STORY-207 | STORY-202: mención · story.md:88 `` - Cubre **CS-2** y **SMOKE-1** de la épica; de **CS-1**, las dos líneas de `kind` de estos skills, que su grep también devuelve; de **CS-6**, FR-028 y FR-029; y de **CS-7**, los `evals.json` de `epic-generate-stories` y `epic-generate-all-stories`. ``<br>STORY-207: mención · story.md:30 `` ADR-0024 añade `docs` a `kind` y define dos líneas de forma fija para las notas de `story.md`: `Archivos de cambio` y `Tamaño (ADR-0024)`. Hoy el grep de **CS-1** devuelve 15 líneas en 13 archivos que enumeran `feat`, `fix`, `chore` y `hotfix` sin `docs`, «Tipos de Story» no define el tipo y `domain-story-lifecycle` no describe la vía ligera. Las demás historias dependen de ese vocabulario: STORY-202 genera historias `kind: docs` y escribe `Archivos de cambio`, STORY-203 lee `Tamaño (ADR-0024)`, y STORY-205 y STORY-206 recorren la vía ligera que activa `docs`. Como lo verifica un mismo grep, va en una sola historia (C-4 de ADR-0024). `` | ✓ |
| CS-2 | `` Antes de asignar IDs (F1 → F2), `/epic-generate-stories` y `/epic-generate-all-stories` proponen fusionar las líneas F1 que, según el ADR, cambian los mismos archivos, son micro-historias o son documentación que se valida en conjunto, y avisan si la épica mezcla objetivos; la fusión solo se escribe en `epic.md` con confirmación humana y, sin ella, las líneas quedan byte a byte iguales y las propuestas van al resumen; las historias que solo cambian documentación se generan con `kind: docs`. `` | 38 | STORY-202 | STORY-202: mención · story.md:88 `` - Cubre **CS-2** y **SMOKE-1** de la épica; de **CS-1**, las dos líneas de `kind` de estos skills, que su grep también devuelve; de **CS-6**, FR-028 y FR-029; y de **CS-7**, los `evals.json` de `epic-generate-stories` y `epic-generate-all-stories`. `` | ✓ |
| CS-3 | `` `/story-evaluation` no emite `SPLIT` para una historia que cumple la conciliación del ADR: aplica las demás filas de su tabla de veredicto, conserva el score de S y deja la excepción en `finvest-evaluation-report.md`, sin valores de veredicto nuevos (G-03 de `validation-contract-policy`); la rúbrica de S distingue las filas de datos de un mismo escenario de los escenarios independientes; `/story-split` evalúa los criterios de costo del ADR-0024 antes de escribir y, si el corte los viola, propone no dividir y no crea archivos sin confirmación; y `/story-specify` no invoca `/story-split` sobre una historia con la decisión del PO registrada. `` | 39 | STORY-203 | STORY-203: mención · story.md:93 `` - Cubre **CS-3** y **SMOKE-2** de la épica; de **CS-6**, FR-031, FR-032 y FR-034; y de **CS-7**, los `evals.json` de `story-evaluation`, `story-split` y `story-specify`. `` | ✓ |
| CS-4 | `` `/epic-analyze` emite, en una familia de hallazgos nueva, un WARNING de sobre-desglose por cada archivo de cambio que citan dos o más historias hijas, con el archivo y las historias, sin modificar `epic.md` ni los `story.md` y sin cambiar las reglas de las familias INT, SAL y MAD. `` | 40 | STORY-204 | STORY-204: mención · story.md:83 `` - Cubre **CS-4** y **SMOKE-3** de la épica, y de **CS-7**, el `evals.json` de `epic-analyze`. Los requisitos que nombra la épica no incluyen uno de `/epic-analyze`: ninguno de `docs/requirements/` lo describe. `` | ✓ |
| CS-5 | `` Para una historia `kind: docs`: `/story-plan` ejecuta `story-design → story-tasking → story-analyze` sin generar `testcases.md`; cada tarea de `tasks.md` declara su comando de verificación; `/story-analyze` aprueba la planificación sin casos de prueba; `/story-implement-tasks` no crea archivos de test y registra en `implement-report.md` el comando y el resultado de cada tarea; `/story-implement` no ejecuta la fase RED; `/story-verify` ejecuta los comandos declarados como evidencia; y una tarea fuera del alcance que fija el ADR-0024 para `docs` saca la historia de la vía ligera con un aviso. Una historia con otro `kind` conserva el recorrido actual. `` | 41 | STORY-205<br>STORY-206 | STORY-205: mención · story.md:81 `` - Cubre la parte de planificación de **CS-5** y de **SMOKE-4**, y **SMOKE-5**, de la épica; de **CS-6**, FR-036, FR-038 y FR-039; y de **CS-7**, los `evals.json` de `story-plan`, `story-tasking` y `story-analyze`. ``<br>STORY-206: mención · story.md:95 `` - Cubre la parte de implementación y verificación de **CS-5** y de **SMOKE-4** de la épica; de **CS-6**, FR-040, FR-042 y FR-044; y de **CS-7**, los `evals.json` de `story-implement-tasks`, `story-implement` y `story-verify`. `` | ✓ |
| CS-6 | `Los requisitos de los skills que cambian describen el comportamiento nuevo: FR-028, FR-029, FR-031, FR-032, FR-034, FR-036, FR-038, FR-039, FR-040, FR-042 y FR-044.` | 42 | STORY-202<br>STORY-203<br>STORY-205<br>STORY-206 | STORY-202: mención · story.md:88 `` - Cubre **CS-2** y **SMOKE-1** de la épica; de **CS-1**, las dos líneas de `kind` de estos skills, que su grep también devuelve; de **CS-6**, FR-028 y FR-029; y de **CS-7**, los `evals.json` de `epic-generate-stories` y `epic-generate-all-stories`. ``<br>STORY-203: mención · story.md:93 `` - Cubre **CS-3** y **SMOKE-2** de la épica; de **CS-6**, FR-031, FR-032 y FR-034; y de **CS-7**, los `evals.json` de `story-evaluation`, `story-split` y `story-specify`. ``<br>STORY-205: mención · story.md:81 `` - Cubre la parte de planificación de **CS-5** y de **SMOKE-4**, y **SMOKE-5**, de la épica; de **CS-6**, FR-036, FR-038 y FR-039; y de **CS-7**, los `evals.json` de `story-plan`, `story-tasking` y `story-analyze`. ``<br>STORY-206: mención · story.md:95 `` - Cubre la parte de implementación y verificación de **CS-5** y de **SMOKE-4** de la épica; de **CS-6**, FR-040, FR-042 y FR-044; y de **CS-7**, los `evals.json` de `story-implement-tasks`, `story-implement` y `story-verify`. `` | ✓ |
| CS-7 | `` Los `evals.json` de los skills modificados incluyen casos de las reglas nuevas, escritos antes de cambiar su `SKILL.md` (principio 11 de la constitución), y `npm test` y `npm run verify:repository` pasan. `` | 43 | STORY-202<br>STORY-203<br>STORY-204<br>STORY-205<br>STORY-206<br>STORY-207 | STORY-202: mención · story.md:88 `` - Cubre **CS-2** y **SMOKE-1** de la épica; de **CS-1**, las dos líneas de `kind` de estos skills, que su grep también devuelve; de **CS-6**, FR-028 y FR-029; y de **CS-7**, los `evals.json` de `epic-generate-stories` y `epic-generate-all-stories`. ``<br>STORY-203: mención · story.md:93 `` - Cubre **CS-3** y **SMOKE-2** de la épica; de **CS-6**, FR-031, FR-032 y FR-034; y de **CS-7**, los `evals.json` de `story-evaluation`, `story-split` y `story-specify`. ``<br>STORY-204: mención · story.md:83 `` - Cubre **CS-4** y **SMOKE-3** de la épica, y de **CS-7**, el `evals.json` de `epic-analyze`. Los requisitos que nombra la épica no incluyen uno de `/epic-analyze`: ninguno de `docs/requirements/` lo describe. ``<br>STORY-205: mención · story.md:81 `` - Cubre la parte de planificación de **CS-5** y de **SMOKE-4**, y **SMOKE-5**, de la épica; de **CS-6**, FR-036, FR-038 y FR-039; y de **CS-7**, los `evals.json` de `story-plan`, `story-tasking` y `story-analyze`. ``<br>STORY-206: mención · story.md:95 `` - Cubre la parte de implementación y verificación de **CS-5** y de **SMOKE-4** de la épica; de **CS-6**, FR-040, FR-042 y FR-044; y de **CS-7**, los `evals.json` de `story-implement-tasks`, `story-implement` y `story-verify`. ``<br>STORY-207: mención · story.md:96 `` - Cubre **CS-1** de la épica, salvo las dos líneas de `kind` que su grep devuelve en `epic-generate-stories` y `epic-generate-all-stories` (STORY-202), y de **CS-7**, los `evals.json` de `story-creation` y `header-aggregation`. `` | ✓ |
| SMOKE-1 | `Reagrupar historias planificadas que cambian el mismo skill` | 47 | STORY-202 | STORY-202: mención · story.md:88 `` - Cubre **CS-2** y **SMOKE-1** de la épica; de **CS-1**, las dos líneas de `kind` de estos skills, que su grep también devuelve; de **CS-6**, FR-028 y FR-029; y de **CS-7**, los `evals.json` de `epic-generate-stories` y `epic-generate-all-stories`. `` | ✓ |
| SMOKE-2 | `Historia grande por decisión del PO` | 55 | STORY-203 | STORY-203: mención · story.md:93 `` - Cubre **CS-3** y **SMOKE-2** de la épica; de **CS-6**, FR-031, FR-032 y FR-034; y de **CS-7**, los `evals.json` de `story-evaluation`, `story-split` y `story-specify`. `` | ✓ |
| SMOKE-3 | `Aviso de sobre-desglose` | 63 | STORY-204 | STORY-204: mención · story.md:83 `` - Cubre **CS-4** y **SMOKE-3** de la épica, y de **CS-7**, el `evals.json` de `epic-analyze`. Los requisitos que nombra la épica no incluyen uno de `/epic-analyze`: ninguno de `docs/requirements/` lo describe. `` | ✓ |
| SMOKE-4 | `Historia docs por la vía ligera` | 71 | STORY-205<br>STORY-206 | STORY-205: mención · story.md:81 `` - Cubre la parte de planificación de **CS-5** y de **SMOKE-4**, y **SMOKE-5**, de la épica; de **CS-6**, FR-036, FR-038 y FR-039; y de **CS-7**, los `evals.json` de `story-plan`, `story-tasking` y `story-analyze`. ``<br>STORY-206: mención · story.md:95 `` - Cubre la parte de implementación y verificación de **CS-5** y de **SMOKE-4** de la épica; de **CS-6**, FR-040, FR-042 y FR-044; y de **CS-7**, los `evals.json` de `story-implement-tasks`, `story-implement` y `story-verify`. `` | ✓ |
| SMOKE-5 | `Historia feat con el recorrido completo` | 79 | STORY-205 | STORY-205: mención · story.md:81 `` - Cubre la parte de planificación de **CS-5** y de **SMOKE-4**, y **SMOKE-5**, de la épica; de **CS-6**, FR-036, FR-038 y FR-039; y de **CS-7**, los `evals.json` de `story-plan`, `story-tasking` y `story-analyze`. `` | ✓ |

## Hallazgos

Sin hallazgos.

## Notas del análisis

Sin notas.
