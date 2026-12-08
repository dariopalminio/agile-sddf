---
type: implement-report
id: STORY-218
slug: STORY-218-implement-report
title: "Implement Report: Dominio, requisitos y máquina de estados sin ACCEPTANCE"
story: STORY-218
created: 2026-12-08
updated: 2026-12-08
---

# Reporte de Implementación: Dominio, requisitos y máquina de estados sin ACCEPTANCE

## Resumen

| Métrica | Valor |
|---|---|
| Historia | STORY-218 |
| Total de tareas | 27 |
| Tareas completadas | 27 |
| Tareas bloqueadas | 0 |
| Tareas omitidas (ya completadas antes) | 0 |
| Fecha de implementación | 2026-12-08 |

**Estado:** ✅ Implementación completa

Vía ligera (`kind: docs`, ADR-0024), sin salida del límite: todos los archivos cambiados son `.md` de `docs/architecture/`, `docs/domains/` y `docs/requirements/` (más los artefactos de la historia). La historia tiene 27 tareas, más que el umbral de 20 de 2d; se continuó porque la historia documenta la excepción de tamaño C-4 de ADR-0024 y 8 de las tareas son solo comprobaciones.

---

## Tabla de Estado por Tarea

| ID | Descripción | Estado | Archivos generados |
|---|---|---|---|
| T001 | Diagrama Mermaid de story: `VERIFY --> DELIVER : /story-delivery (confirmación humana)`, sin transiciones de `ACCEPTANCE` | ✓ completado | `docs/architecture/state-machine.md` |
| T002 | Happy path, nota de estado retirado y fuente vigente del rework de dos gates | ✓ completado | `docs/architecture/state-machine.md` |
| T003 | Sin fila `ACCEPTANCE` ni `story-acceptance`; `story-delivery` desde `VERIFY/DONE` | ✓ completado | `docs/architecture/state-machine.md` |
| T004 | Citas de ADR-0022 → ADR-0025 en la sección épica y «Fuentes de verdad»; `updated` | ✓ completado | `docs/architecture/state-machine.md` |
| T005 | Glosario (pipeline, rework), `StoryStatus` 8 estados, `ReworkEvent` (revisión/verificación) | ✓ completado | `docs/domains/domain-story-lifecycle.md` |
| T006 | §4.1 con nota, diagrama §4.2 y rutas §4.3 | ✓ completado | `docs/domains/domain-story-lifecycle.md` |
| T007 | §5, §6, invariante 5, gate «Aceptación del PO» en `DELIVER` y §9 sin `acceptance-report.md` | ✓ completado | `docs/domains/domain-story-lifecycle.md` |
| T008 | Fuente vigente en invariante 6 y §10; §11 con ADR-0025 y ADR-0022 «reemplazado por ADR-0025» | ✓ completado | `docs/domains/domain-story-lifecycle.md` |
| T009 | Gestión de estados: QUALITY, §5.3 de dos gates, §6, fuentes y §9 | ✓ completado | `docs/domains/domain-state-management.md` |
| T010 | Mapa de skills: `epic-validate`, frase de sección, `story-verify`, fila nueva de `story-delivery`; `updated` | ✓ completado | `docs/domains/domain-skills-map.md` |
| T011 | Dominio general: State Models, Flow Catalog, changelog y `updated` | ✓ completado | `docs/domains/domain.md` |
| T012 | Fila del DoD: `specify` … `verify` más `dod-story-deliver.md` | ✓ completado | `docs/domains/domain.md` |
| T013 | Fila DoD en artefactos de conocimiento: `guardrails/` y estados vigentes | ✓ completado | `docs/domains/domain-knowledge-artifacts.md` |
| T014 | NFR-006: pipeline en una línea y fuente vigente | ✓ completado | `docs/requirements/non-functional/NFR-006-control-de-ciclo-de-vida-con-status-substatus.md` |
| T015 | NFR-017: ruta `docs/guardrails/dod-story-<etapa>.md` y `story-delivery` (DELIVER) | ✓ completado | `docs/requirements/non-functional/NFR-017-definition-of-done-como-gate-ejecutable.md` |
| T016 | NFR-018 y FR-004 sin `acceptance-report.md` | ✓ completado | `docs/requirements/non-functional/NFR-018-verificacion-demostrada-no-declarada.md`, `docs/requirements/functional/FR-004-organizacion-de-artefactos-por-work-item.md` |
| T017 | Categoría 2.1.7 `IMPLEMENT → DELIVER` en FR-040…044 y FR-046; fuente vigente en FR-043 y FR-044 | ✓ completado | `docs/requirements/functional/FR-040-…`, `FR-041-…`, `FR-042-…`, `FR-043-…`, `FR-044-…`, `FR-046-…` |
| T018 | FR-045 `status: deprecated`, nota bajo el título y categoría | ✓ completado | `docs/requirements/functional/FR-045-aceptacion-humana-final-fase-acceptance.md` |
| T019 | Encabezado §2.1.7 y entrada de FR-045 `· deprecado (ADR-0025)` | ✓ completado | `docs/requirements/README.md` |
| T020 | Comprobación CNF-1 | ✓ completado | — |
| T021 | Sin restos implícitos del estado retirado | ✓ completado | — |
| T022 | ADR-0022 solo en registros históricos | ✓ completado | — |
| T023 | `memory-system check` sin problemas en los archivos tocados | ✓ completado | — |
| T024 | Solo cambian C-1 a C-13 | ✓ completado | — |
| T025 | UTF-8 sin BOM ni U+FEFF, sin CR y con salto final | ✓ completado | — |
| T026 | `npm test` (623 pruebas, 0 fallos) | ✓ completado | — |
| T027 | `npm run verify:repository` | ✓ completado | — |

Además de los contratos de `design.md`, y según D-01 (corregir también las menciones implícitas en los archivos de cambio), se ajustaron dos frases sin `ACCEPTANCE` en mayúsculas: el glosario de `domain-state-management.md` («rechazo en revisión o verificación») y el alcance de `domain.md` («revisión, verificación y entrega de historias»).

---

## Verificación por tarea

| Tarea | Comando | Esperado | Obtenido | Estado |
|---|---|---|---|---|
| T001 | `grep -qF "VERIFY --> DELIVER : /story-delivery (confirmación humana)" docs/architecture/state-machine.md && ! grep -qE "ACCEPTANCE -->\|--> ACCEPTANCE" docs/architecture/state-machine.md` | código 0 | código 0 | ✓ |
| T002 | `grep -qF "SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → DELIVER → COMPLETED" docs/architecture/state-machine.md && grep -qF "se retiraron en 7.0.0 (ADR-0025" docs/architecture/state-machine.md && grep -qF "rework de los dos gates" docs/architecture/state-machine.md` | código 0 | código 0 | ✓ |
| T003 | `! grep -qE "^\\| .(ACCEPTANCE\|story-acceptance). \\|" docs/architecture/state-machine.md && grep -qE "^\\| .story-delivery. \\| .VERIFY/DONE. \(.--force. la omite\)" docs/architecture/state-machine.md` | código 0 | código 0 | ✓ |
| T004 | `grep -c "workflows-sin-estados-buffer\\|ADR-0022" docs/architecture/state-machine.md` | 0 | 0 | ✓ |
| T005 | `grep -qF "Conjunto cerrado de 8 estados" docs/domains/domain-story-lifecycle.md && grep -qF "origen (revisión/verificación)," docs/domains/domain-story-lifecycle.md && grep -qE "de .CODE-REVIEW. o .VERIFY.\." docs/domains/domain-story-lifecycle.md` | código 0 | código 0 | ✓ |
| T006 | `test "$(grep -cF "SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → DELIVER → COMPLETED" docs/domains/domain-story-lifecycle.md)" = 3 && grep -qF "VERIFY --> DELIVER : /story-delivery (confirmación humana)" docs/domains/domain-story-lifecycle.md && grep -qE "omite la precondición .VERIFY/DONE." docs/domains/domain-story-lifecycle.md && ! grep -qE "en aceptación\|por aceptación" docs/domains/domain-story-lifecycle.md` | código 0 | código 0 | ✓ |
| T007 | `grep -c "ACCEPTANCE\\|acceptance-report" docs/domains/domain-story-lifecycle.md` | 1 | 1 | ✓ |
| T008 | `test "$(grep -c "workflows-sin-estados-buffer" docs/domains/domain-story-lifecycle.md)" = 1 && grep -q "workflows-sin-estados-buffer.*reemplazado por ADR-0025" docs/domains/domain-story-lifecycle.md && test "$(grep -c "workflow-de-historia-sin-acceptance" docs/domains/domain-story-lifecycle.md)" -ge 5` | código 0 | código 0 | ✓ |
| T009 | `! grep -qE "ACCEPTANCE\|story-acceptance\|acceptance-report\|tres gates\|o aceptación rechaza" docs/domains/domain-state-management.md && grep -q "dod-story-deliver.md" docs/domains/domain-state-management.md && test "$(grep -c "workflows-sin-estados-buffer" docs/domains/domain-state-management.md)" = 1` | código 0 | código 0 | ✓ |
| T010 | `! grep -qE "story-acceptance\|acceptance-report\|ADR-0022\|tres gates" docs/domains/domain-skills-map.md && grep -qE "^\\| .story-delivery. \\| .VERIFY/DONE., tras .story-verify." docs/domains/domain-skills-map.md` | código 0 | código 0 | ✓ |
| T011 | `grep -qF "SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → DELIVER → COMPLETED" docs/domains/domain.md && ! grep -qE "workflows-sin-estados-buffer\|verify o acceptance\|evidencia de aceptación" docs/domains/domain.md && grep -qF "Workflow de historia sin ACCEPTANCE (ADR-0025)" docs/domains/domain.md` | código 0 | código 0 | ✓ |
| T012 | `! grep -qE "dod-story-(acceptance\|release)\|… .acceptance." docs/domains/domain.md && grep -qE "\(.specify. … .verify.\) más .dod-story-deliver\.md. \(entrega\)" docs/domains/domain.md` | código 0 | código 0 | ✓ |
| T013 | `! grep -q "ACCEPTANCE" docs/domains/domain-knowledge-artifacts.md && grep -qE "^\\| \*\*Definition of Done \(DoD\)\*\* \\| DOD- \\| .guardrails/. \\|.*\(SPECIFY, PLAN, IMPLEMENT, CODE-REVIEW, VERIFY, DELIVER\)" docs/domains/domain-knowledge-artifacts.md` | código 0 | código 0 | ✓ |
| T014 | `grep -qF "SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → DELIVER → COMPLETED" docs/requirements/non-functional/NFR-006-control-de-ciclo-de-vida-con-status-substatus.md && ! grep -qE "ACCEPTANCE\|workflows-sin-estados-buffer" docs/requirements/non-functional/NFR-006-control-de-ciclo-de-vida-con-status-substatus.md` | código 0 | código 0 | ✓ |
| T015 | `! grep -qE "ACCEPTANCE\|story-acceptance\|docs/policies/dod-story" docs/requirements/non-functional/NFR-017-definition-of-done-como-gate-ejecutable.md && grep -qF "docs/guardrails/dod-story-<etapa>.md" docs/requirements/non-functional/NFR-017-definition-of-done-como-gate-ejecutable.md && grep -qE "story-delivery. \(DELIVER\)" docs/requirements/non-functional/NFR-017-definition-of-done-como-gate-ejecutable.md` | código 0 | código 0 | ✓ |
| T016 | `cat docs/requirements/non-functional/NFR-018-verificacion-demostrada-no-declarada.md docs/requirements/functional/FR-004-organizacion-de-artefactos-por-work-item.md \| grep -c "acceptance-report\\|delivery-report"` | 0 | 0 | ✓ |
| T017 | `test "$(cat docs/requirements/functional/FR-04[0-4]-*.md docs/requirements/functional/FR-046-*.md \| grep -cF "nivel L1 · IMPLEMENT → DELIVER)")" = 6 && ! cat docs/requirements/functional/FR-043-*.md docs/requirements/functional/FR-044-*.md \| grep -qE "workflows-sin-estados-buffer\|ADR-0022"` | código 0 | código 0 | ✓ |
| T018 | `grep -qx "status: deprecated" docs/requirements/functional/FR-045-aceptacion-humana-final-fase-acceptance.md && grep -qx 'title: "Aceptación humana final (fase ACCEPTANCE)"' docs/requirements/functional/FR-045-aceptacion-humana-final-fase-acceptance.md && grep -qE "^> \*\*Deprecado \(7\.0\.0\)\.\*\*.*\[\[workflow-de-historia-sin-acceptance\]\].*dod-story-deliver\.md" docs/requirements/functional/FR-045-aceptacion-humana-final-fase-acceptance.md && grep -qF "nivel L1 · IMPLEMENT → DELIVER)" docs/requirements/functional/FR-045-aceptacion-humana-final-fase-acceptance.md && ! grep -q "^superseded-by" docs/requirements/functional/FR-045-aceptacion-humana-final-fase-acceptance.md` | código 0 | código 0 | ✓ |
| T019 | `grep -qxF "#### 2.1.7 Implementación y quality gates (nivel L1 · IMPLEMENT → DELIVER)" docs/requirements/README.md && grep -qF "Aceptación humana final (fase ACCEPTANCE) · deprecado (ADR-0025)" docs/requirements/README.md` | código 0 | código 0 | ✓ |
| T020 | `git grep -nE "ACCEPTANCE\|story-acceptance\|acceptance-report\|dod-story-release" -- docs/architecture/state-machine.md docs/domains docs/requirements \| grep -vcE "^docs/requirements/functional/FR-045-\|^docs/requirements/index\.md:\|^docs/requirements/README\.md:.*FR-045\|se retiraron en 7\.0\.0 \(ADR-0025\|Workflow de historia sin ACCEPTANCE \(ADR-0025\)"` | 0 | 0 | ✓ |
| T021 | `git grep -nE "story-acceptance\|tres gates\|9 estados\|verify o acceptance\|o aceptación rechaza\|IMPLEMENT → ACCEPTANCE" -- docs/architecture/state-machine.md docs/domains docs/requirements \| grep -vcE "^docs/requirements/functional/FR-045-\|se retiraron en 7\.0\.0 \(ADR-0025"` | 0 | 0 | ✓ |
| T022 | `git grep -n "workflows-sin-estados-buffer" -- docs/architecture/state-machine.md docs/domains docs/requirements \| grep -vcE "domain-epic-lifecycle\.md\|^docs/requirements/functional/FR-045-\|reemplazado por ADR-0025"` | 0 | 0 | ✓ |
| T023 | `node skills/memory-system/scripts/memory-system.js check --root docs \| grep -cE "state-machine\|domain-(story-lifecycle\|state-management\|skills-map\|knowledge-artifacts)\.md\|domains/domain\.md\|NFR-0(06\|17\|18)\|FR-0(04\|4[0-6])\|requirements/README"` | 0 | 0 | ✓ |
| T024 | `git status --porcelain -- docs skills scripts test README.md sddf.config.yaml package.json CHANGELOG.md \| grep -vcE "docs/architecture/state-machine\.md$\|docs/domains/domain(-story-lifecycle\|-state-management\|-skills-map\|-knowledge-artifacts)?\.md$\|docs/requirements/README\.md$\|docs/requirements/(non-)?functional/(NFR-0(06\|17\|18)\|FR-0(04\|4[0-6]))-"` | 0 | 0 | ✓ |
| T025 | `node -e "const fs=require('fs');const cp=require('child_process');const files=cp.execSync('git diff --name-only -- docs').toString().split('\n').filter(Boolean);const bad=files.filter(f=>{const s=fs.readFileSync(f,'utf8');return s.includes(String.fromCharCode(65279))\|\|s.includes(String.fromCharCode(13))\|\|!s.endsWith(String.fromCharCode(10))});console.log(bad.length?bad.join(','):'ok')"` | "ok" | "ok" | ✓ |
| T026 | `npm test` | código 0 | código 0 | ✓ |
| T027 | `npm run verify:repository` | código 0 | código 0 | ✓ |

**Cobertura por criterio:** AC-1 → T001 ✓, T002 ✓, T003 ✓, T004 ✓, T005 ✓, T006 ✓, T007 ✓, T008 ✓, T009 ✓, T010 ✓, T011 ✓, T013 ✓, T020 ✓, T021 ✓, T022 ✓, T023 ✓, T024 ✓, T025 ✓, T026 ✓, T027 ✓ · AC-2 → T014 ✓, T015 ✓, T016 ✓, T017 ✓, T018 ✓, T019 ✓, T020 ✓, T021 ✓, T023 ✓, T024 ✓, T025 ✓, T027 ✓ · AC-3 → T012 ✓, T024 ✓, T025 ✓, T027 ✓
**Resultado:** 27/27 comandos con el resultado esperado

---

## Cumplimiento DoD — Fase IMPLEMENT

| # | Criterio | Estado | Evidencia / Justificación |
|---|---|---|---|
| 1 | Todos los escenarios Gherkin definidos en `story.md` pasan exitosamente | ✓ | 27/27 filas ✓ en «Verificación por tarea»; AC-1, AC-2 y AC-3 tienen tareas ✓ |
| 2 | Los criterios no funcionales de `story.md` están verificados | ✓ | CNF-1 verificado por T020 (grep devuelve solo líneas permitidas) |
| 3 | El comportamiento coincide con lo especificado en `design.md` | ✓ | Contratos de «Interfaces» aplicados literalmente; extras dentro de D-01 |
| 4 | No hay regresiones en las funcionalidades previamente trabajadas | ✓ | `npm test`: 623 pass, 0 fail (T026) |
| 5 | El código sigue las convenciones definidas en `constitution.md` | ✓ | Documentos en español, wikilinks resueltos (`check-doc-links` en T027) |
| 6 | No hay código comentado ni `TODO` sin issue asociado | ✓ | Solo cambios de Markdown, sin `TODO` |
| 7 | No hay variables, imports ni funciones sin usar | ⚠️ | no aplica — kind: docs (ADR-0024), sin código |
| 8 | El código pasa el linter y el formateador sin errores ni warnings | ✓ | `npm run verify:repository` código 0 (T027) |
| 9 | No se introducen dependencias nuevas sin aprobación del equipo | ✓ | `package.json` sin cambios (T024) |
| 10 | Se usó el skill `skill-master` para crear skills nuevos | ⚠️ | no aplica — kind: docs (ADR-0024) |
| 11 | Ruta de skill nuevo en `files` de `package.json` | ⚠️ | no aplica — kind: docs (ADR-0024) |
| 12 | Se cumple [[gr-ai-security-checklist]] | ✓ | Sin instrucciones ejecutables ni prompts nuevos; solo documentación de autoridad |
| 13 | Se cumple [[gr-code-security-checklist]] | ✓ | Sin código ni secretos |
| 14 | Se cumple [[gr-skill-creation-checklist]] | ⚠️ | no aplica — kind: docs (ADR-0024), no se crea ni modifica ningún skill |
| 15 | Los skills críticos deben tener pruebas `evals/evals.json` | ⚠️ | no aplica — kind: docs (ADR-0024) |
| 16 | Se ejecutaron los casos de prueba según «Test Cases» de `skill-master` | ⚠️ | no aplica — kind: docs (ADR-0024) |
| 17 | El `tasks.md` de la historia tiene todas las tareas marcadas como `[x]` | ✓ | 27/27 `[x]` |
| 18 | README o docs relevantes actualizados si cambian APIs o contratos | ✓ | El cambio es la propia documentación de autoridad |
| 19 | Decisiones de diseño no previstas documentadas en `design.md` | ✓ | Sin decisiones nuevas; los dos ajustes extra aplican D-01 |
| 20 | El CHANGELOG se actualiza si aplica | ⚠️ | Lo escribe `epic-ship` al liberar EPIC-033 (7.0.0) |
| 21 | El build de CI pasa sin errores | ✓ | `npm run verify:repository` código 0, el mismo gate de `quality.yml` |
| 22 | No hay secrets ni credenciales expuestos | ✓ | Solo Markdown de documentación |
| 23 | Las variables de entorno necesarias están documentadas | ✓ | No se introducen variables de entorno |
| 24 | El despliegue puede revertirse sin pérdida de datos | ✓ | Cambios de documentación reversibles con git |

**Resumen:** 17/24 criterios ✓ (7 ⚠️, 0 ❌)

Vía ligera (kind: docs, ADR-0024): no se generaron tests; la evidencia es la tabla «Verificación por tarea».
