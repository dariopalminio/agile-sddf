---✓✓✓✓✓✓✓✓✓✓✓✓✓✓✓✓✓✓ completado (ejecución anterior) | — |
type: implement-report
id: STORY-217
slug: STORY-217-implement-report
title: "Implement Report: ADR de workflow sin ACCEPTANCE"
story: STORY-217
created: 2026-12-08
updated: 2026-12-08
---

<!-- Referencias -->
[[STORY-217-adr-de-workflow-sin-acceptance]]

# Reporte de Implementación: ADR de workflow sin ACCEPTANCE

## Resumen

| Métrica | Valor |
|---|---|
| Historia | STORY-217 |
| Total de tareas | 19 |
| Tareas completadas | 1 (T019, reprocesada tras fallar su re-comprobación) |
| Tareas bloqueadas | 0 |
| Tareas omitidas (ya completadas antes) | 18 (re-comprobadas con ✓) |
| Fecha de implementación | 2026-12-08 |

**Estado:** ✅ Implementación completa

Rework de la ronda 1 (origen: `/story-code-review`, `code-review-report.md`): se fechó la medición de uso de
ADR-0025 en «Contexto y problema» y en el argumento 1 de «Rationale» (ver «Correcciones de fix-directives.md»).
Tras la corrección se volvieron a comprobar las 19 tareas.

ADR-0025 quedó `ACCEPTED` (las cinco decisiones abiertas de la épica tienen opción elegida y motivo), así que se tomó
la rama `ACCEPTED` de D-09: ADR-0022 pasó a `SUPERSEDED` con `superseded-by: ADR-0025` y su celda del índice cambió.

---

## Tabla de Estado por Tarea

| ID | Descripción | Estado | Archivos generados |
|---|---|---|---|
| T001 | Crear ADR-0025 desde la plantilla (frontmatter, referencias, título, seis `##`) | ✓ completado | `docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md` |
| T002 | `## Contexto y problema` con la evidencia de uso y las cinco decisiones abiertas | ✓ completado | `docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md` |
| T003 | `### Workflows` (historia, épica, reglas comunes) | ✓ completado | `docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md` |
| T004 | `### Rework y contrato de fix-directives.md con dos escritores` | ✓ completado | `docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md` |
| T005 | Regla de la ronda y `fix-directives.md` legado de aceptación | ✓ completado | `docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md` |
| T006 | `### Aceptación del PO en el DoD de DELIVER` y `### Mitigación de ADR-0021` | ✓ completado | `docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md` |
| T007 | `### Valores legados y ventanas` | ✓ completado | `docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md` |
| T008 | `### Decisiones abiertas de la épica` (5 filas) | ✓ completado | `docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md` |
| T009 | `## Rationale` y `## Alternativas consideradas` | ✓ completado | `docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md` |
| T010 | `## Consecuencias` y `## Referencias` | ✓ completado | `docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md` |
| T011 | Fijar `status` según D-09 → `ACCEPTED` | ✓ completado | `docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md` |
| T012 | ADR-0022: `status: SUPERSEDED` y `superseded-by: ADR-0025` | ✓ completado | `docs/decisions/ADR-0022-workflows-sin-estados-buffer.md` |
| T013 | Índice de ADRs: fila ADR-0025 y celda de ADR-0022 | ✓ completado | `docs/decisions/README.md` |
| T014 | Línea de ADR-0025 en el índice wiki | ✓ completado | `docs/index.md` |
| T015 | Solo cambian C-1 a C-4 | ✓ completado | — |
| T016 | `memory-system check` sin problemas de ADR-0022/0025 | ✓ completado | — |
| T017 | Sin BOM, U+FEFF ni CR y con salto final | ✓ completado | — |
| T018 | `npm test` | ✓ completado | — |
| T019 | `npm run verify:repository` | ✓ completado (re-comprobación ❌ → bucle ✓) | — |

---

## Verificación por tarea

| Tarea | Comando | Esperado | Obtenido | Estado |
|---|---|---|---|---|
| T001 | `grep -cE "^(id: ADR-0025\|slug: workflow-de-historia-sin-acceptance\|supersedes: ADR-0022\|superseded-by: null\|# ADR-0025: Workflow de historia sin ACCEPTANCE\|## (Contexto y problema\|Decisión\|Rationale\|Alternativas consideradas\|Consecuencias\|Referencias))$" docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md` | 11 | 11 | ✓ |
| T002 | `grep -cF "de 197 historias archivadas, solo 2 tienen" docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md` | 1 | 1 | ✓ |
| T003 | `grep -qF "SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → DELIVER → COMPLETED" docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md && grep -qF "DEFINE → PLAN → DEVELOP → VALIDATE → SHIP → COMPLETED" docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md && grep -qF "ACCEPTANCE/DONE" docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md` | código 0 | código 0 | ✓ |
| T004 | `grep -cE "^\| .story-(code-review\|verify). \| .(code-review\|verify)-report\.md. \|" docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md` | 2 | 2 | ✓ |
| T005 | `grep -qF "round = ronda previa + 1" docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md && grep -qF "## Ciclo de corrección — ronda N" docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md && grep -qF "based-on: acceptance-report.md" docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md` | código 0 | código 0 | ✓ |
| T006 | `grep -qF "### Aceptación del PO en el DoD de DELIVER" docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md && grep -qF "### Mitigación de ADR-0021" docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md && grep -qF "dod-story-deliver.md" docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md` | código 0 | código 0 | ✓ |
| T007 | `grep -qF "VERIFY/DONE (ADR-0025, la ventana termina en 8.0.0)" docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md && grep -qF "READY-FOR-IMPLEMENT" docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md && grep -qF "7.0.0" docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md && grep -qF "MAD-03" docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md` | código 0 | código 0 | ✓ |
| T008 | `grep -cE "^\| [1-5] \| " docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md` | 5 | 5 | ✓ |
| T009 | `grep -c "descartada" docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md` | ≥ 10 | 19 | ✓ |
| T010 | `grep -oE "\[\[STORY-2(1[89]\|2[0-2])-[a-z0-9-]+\]\]" docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md \| sort -u \| wc -l` | 5 | 5 | ✓ |
| T011 | `node -e "const s=require('fs').readFileSync('docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md','utf8');const open=/Sin resolver/.test(s);const st=(s.match(/^status: (\w+)$/m)\|\|[])[1];console.log((open?st==='PROPOSED':st==='ACCEPTED')?'ok':'mal:'+st)"` | "ok" | "ok" | ✓ |
| T012 | `test "$(git diff -U0 -- docs/decisions/ADR-0022-workflows-sin-estados-buffer.md \| grep -vE '^(\+\+\+\|---) ' \| grep -cE '^[-+]')" = 4 && grep -qx "status: SUPERSEDED" docs/decisions/ADR-0022-workflows-sin-estados-buffer.md && grep -qx "superseded-by: ADR-0025" docs/decisions/ADR-0022-workflows-sin-estados-buffer.md` | código 0 | código 0 | ✓ |
| T013 | `grep -qF "\| [ADR-0025](ADR-0025-workflow-de-historia-sin-acceptance.md) \| Workflow de historia sin ACCEPTANCE \| ACCEPTED \|" docs/decisions/README.md && grep -qF "SUPERSEDED → [ADR-0025](ADR-0025-workflow-de-historia-sin-acceptance.md)" docs/decisions/README.md` | código 0 | código 0 | ✓ |
| T014 | `grep -cF -e "- [[workflow-de-historia-sin-acceptance]] — [ADR-0025-workflow-de-historia-sin-acceptance.md](decisions/ADR-0025-workflow-de-historia-sin-acceptance.md) — Workflow de historia sin ACCEPTANCE" docs/index.md` | 1 | 1 | ✓ |
| T015 | `git status --porcelain -- docs skills scripts test README.md sddf.config.yaml package.json CHANGELOG.md \| grep -vcE "docs/decisions/(ADR-0025-workflow-de-historia-sin-acceptance\|ADR-0022-workflows-sin-estados-buffer\|README)\.md$\|docs/index\.md$"` | 0 | 0 | ✓ |
| T016 | `node skills/memory-system/scripts/memory-system.js check --root docs \| grep -cE "ADR-002[25]"` | 0 | 0 | ✓ |
| T017 | `node -e "const fs=require('fs');const bad=['docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md','docs/decisions/ADR-0022-workflows-sin-estados-buffer.md','docs/decisions/README.md','docs/index.md'].filter(f=>{const s=fs.readFileSync(f,'utf8');return s.includes(String.fromCharCode(65279))\|\|s.includes(String.fromCharCode(13))\|\|!s.endsWith(String.fromCharCode(10))});console.log(bad.length?bad.join(','):'ok')"` | "ok" | "ok" | ✓ |
| T018 | `npm test` | código 0 | código 0 | ✓ |
| T019 | `npm run verify:repository` | código 0 | código 0 | ✓ |

**Cobertura por criterio:** AC-1 → T001 ✓, T002 ✓, T009 ✓, T010 ✓, T011 ✓, T012 ✓, T013 ✓, T014 ✓, T015 ✓, T016 ✓, T017 ✓, T018 ✓, T019 ✓ · AC-2 → T003 ✓, T004 ✓, T005 ✓, T006 ✓, T007 ✓, T010 ✓, T019 ✓ · AC-3 → T002 ✓, T008 ✓, T009 ✓, T011 ✓, T013 ✓, T019 ✓
**Resultado:** 19/19 comandos con el resultado esperado

Notas de ejecución:

- Ronda 1: las 18 tareas T001–T018 se re-comprobaron con ✓ tras la corrección; T002 sigue en 1 porque la medición
  conserva sus cifras y solo se fecha.
- T019: la re-comprobación salió con código 1 por la prueba de tiempo `S097-UT-011` (`memory-system check` de `docs/`
  en 6339 ms, límite 5 s; la misma prueba pasó en `npm test` de T018). Volvió a `[ ]` y en el bucle salió con código 0
  (623/623 pruebas); su fila muestra el resultado final.

- T015: `grep -vc` sin líneas sobrantes escribe `0` y sale con código 1; en la forma numérica el código no cuenta.
- T016: la salida completa de `memory-system check` mantiene la línea base previa (18 problemas, ninguno de ADR-0022
  ni ADR-0025).
- T018: 623 pruebas, 623 pasan.

---

## Correcciones de fix-directives.md (ronda 1)

Origen: `/story-code-review` (`code-review-report.md`).

| # | Archivo:Línea | Severidad | Resultado |
|---|---|---|---|
| 1 | docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md:26-27 | MEDIUM | 💻 corregido: docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md |

Se tomó la segunda opción de la acción requerida: fechar la medición en lugar de cambiar las cifras. «Contexto y
problema» dice ahora «En el recuento de `changes/archive/` hecho al definir EPIC-033 (2026-12-08), de 197 historias
archivadas, solo 2 tienen…», y el argumento 1 de «Rationale» dice «Al definir EPIC-033, dos historias de 197 archivadas
usaron `ACCEPTANCE`». Las cifras coinciden con la fuente (`epic.md` y `mejora-simplificar-story-acceptance.md` de
EPIC-033), así que la verificación de T002 en `tasks.md` y `design.md` siguen alineadas sin tocar archivos fuera de la
lista blanca. Recuento actual, como referencia: 206 historias archivadas, 2 `acceptance-report.md`, 102
`code-review-report.md` y 60 `verify-report.md`.

**Archivos corregidos:** `docs/decisions/ADR-0025-workflow-de-historia-sin-acceptance.md`
**Hallazgos omitidos por archivo inexistente:** ninguno

---

## Cumplimiento DoD — Fase IMPLEMENT

| # | Criterio | Estado | Evidencia / Justificación |
|---|---|---|---|
| 1 | Todos los escenarios Gherkin definidos en `story.md` pasan exitosamente | ✓ | Todas las filas de «Verificación por tarea» son ✓ (19/19), con cobertura de AC-1, AC-2 y AC-3 |
| 2 | Los criterios no funcionales de `story.md` están verificados | ✓ | `story.md` no define criterios no funcionales («[Por completar]»); V-12 (codificación) verificado en T017 |
| 3 | El comportamiento coincide con lo especificado en `design.md` | ✓ | Componentes C-1 a C-4 y las interfaces de «Interfaces» aplicados literalmente; D-01 a D-11 reflejadas en ADR-0025 |
| 4 | No hay regresiones en las funcionalidades previamente trabajadas | ✓ | T018 (`npm test`, 623/623) y T019 (`verify:repository`, en el bucle) en verde |
| 5 | El código sigue las convenciones de `constitution.md` | ✓ | ADR en español, estructura de `adr-template.md` sin comentarios `escritor:`, como los ADR aceptados |
| 6 | No hay código comentado ni `TODO` sin issue asociado | ✓ | Solo documentos Markdown; sin `TODO` |
| 7 | No hay variables, imports ni funciones sin usar | ⚠️ | no aplica — kind: docs (ADR-0024), sin código |
| 8 | El código pasa el linter y el formateador | ✓ | `verify:repository` incluye los linters de Markdown y enlaces; código 0 |
| 9 | No se introducen dependencias nuevas sin aprobación | ✓ | `package.json` sin cambios (T015) |
| 10 | Se usó `skill-master` para crear skills nuevos | ⚠️ | no aplica — kind: docs (ADR-0024) |
| 11 | Ruta de skill nuevo en `files` de `package.json` | ⚠️ | no aplica — kind: docs (ADR-0024) |
| 12 | Se cumple [[gr-ai-security-checklist]] | ✓ | Sin prompts ni código ejecutable nuevo; los comandos de verificación son de solo lectura |
| 13 | Se cumple [[gr-code-security-checklist]] | ✓ | Sin código ni secretos |
| 14 | Se cumple [[gr-skill-creation-checklist]] | ⚠️ | no aplica — kind: docs (ADR-0024), no se crea ni modifica ningún skill |
| 15 | Los skills críticos tienen `evals/evals.json` | ⚠️ | no aplica — kind: docs (ADR-0024) |
| 16 | Se ejecutaron los casos de prueba según `skill-master` | ⚠️ | no aplica — kind: docs (ADR-0024) |
| 17 | `tasks.md` tiene todas las tareas marcadas `[x]` | ✓ | 19/19 `[x]` |
| 18 | README o docs actualizados si cambian APIs o contratos | ✓ | `docs/decisions/README.md` y `docs/index.md` actualizados (T013, T014); el resto lo aplican STORY-218 a STORY-222 |
| 19 | Decisiones de diseño no previstas documentadas en `design.md` | ✓ | Ninguna decisión nueva: el ADR sigue D-01 a D-11 |
| 20 | CHANGELOG actualizado si aplica | ⚠️ | No aplica en esta historia (Non-Goal de `design.md`); se escribe con `/epic-ship` en 7.0.0 |
| 21 | El build de CI pasa sin errores | ✓ | `npm run verify:repository` (el gate de `quality.yml`) código 0 |
| 22 | No hay secrets ni credenciales expuestos | ✓ | Solo Markdown de decisiones |
| 23 | Variables de entorno documentadas | ⚠️ | no aplica — sin variables de entorno nuevas |
| 24 | El despliegue puede revertirse sin pérdida de datos | ✓ | Cambio solo documental, revertible con git |

**Resumen:** 16/24 criterios ✓ (8 ⚠️ no aplica, 0 ❌)

---

Vía ligera (kind: docs, ADR-0024): no se generaron tests; la evidencia es la tabla «Verificación por tarea».
