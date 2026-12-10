---
type: analyze
id: STORY-218
slug: STORY-218-analyze-report
title: "Analyze: Dominio, requisitos y máquina de estados sin ACCEPTANCE"
story: STORY-218
design: STORY-218
tasks: STORY-218
verdict: APPROVED
created: 2026-12-08
updated: 2026-12-08
related:
  - STORY-218-dominio-requisitos-y-maquina-de-estados-sin-acceptance
---

<!-- Referencias -->
[[STORY-218-dominio-requisitos-y-maquina-de-estados-sin-acceptance]]

# Reporte de Coherencia: Dominio, requisitos y máquina de estados sin ACCEPTANCE

## Veredicto

**Veredicto:** `APPROVED` — sin inconsistencias

## Resumen Ejecutivo

| Métrica | Estado | Detalle |
|---|---|---|
| Cobertura de ACs en design.md | ✓ | 3/3 criterios cubiertos |
| Cobertura de ACs en testcases.md | ℹ️ | No aplica — kind: docs (ADR-0024) |
| Alineación tareas → diseño | ✓ | 27/27 tareas con diseño |
| Cobertura diseño → tareas | ✓ | 13/13 componentes y 14/14 interfaces con tarea |
| Comando de verificación por tarea | ✓ | 27/27 tareas con comando |
| Alineación con la épica EPIC-033-retirar-estado-acceptance | ✓ | listada, objetivo alineado, sin exclusiones abordadas |
| Cumplimiento DoD — Fase PLAN | ✓ | 7/7 criterios ✓ |

---

## Cobertura de Criterios de Aceptación

| AC | Descripción | Cubierto en design.md | Elemento de diseño |
|---|---|---|---|
| AC-1 | Máquina de estados y los cinco dominios describen `SPECIFY → … → VERIFY → DELIVER → COMPLETED`, con `VERIFY/DONE → DELIVER` por `/story-delivery` y sin `story-acceptance` vigente | ✓ | C-1 a C-6; Interfaces «Pipeline literal», «Diagramas Mermaid», «Tabla de transiciones por skill», «Nota de estado retirado», «Rework», «Fila nueva de `story-delivery`», «Fila de `epic-validate`»; D-01 a D-05, D-11; V-1 a V-5, V-10 |
| AC-2 | NFR-006/017/018, FR-004 y FR-040 a FR-046 sin `ACCEPTANCE`; categoría 2.1.7 y su encabezado terminan en `DELIVER`; FR-045 `deprecated` remitiendo a ADR-0025 | ✓ | C-7 a C-13; Interfaces «Categoría 2.1.7», «Frontmatter de FR-045», «Nota de FR-045», «Entrada de FR-045 en C-13»; D-06 a D-08; V-6 a V-8 |
| AC-3 | `domain.md` enumera `specify` … `verify` más `dod-story-deliver.md`, sin `dod-story-acceptance.md` ni `dod-story-release.md` | ✓ | C-5; Interface «Fila del DoD en `domain.md`»; D-09; V-9 |

Reglas: Regla-1 → D-02, D-11 (T002, T004, T005, T008-T011, T022); Regla-2 → D-06, D-07 (T018, T019); Regla-3 → D-08, D-09 (T012, T013, T015). CNF-1 → D-03, D-10, V-1 (T020).

---

## Alineación Tareas ↔ Diseño

| Tarea | Descripción | Elemento de diseño asociado | Estado |
|---|---|---|---|
| T001 | Diagrama Mermaid de story sin `ACCEPTANCE`, `VERIFY --> DELIVER` | C-1; Interface «Diagramas Mermaid»; D-04 | ✓ |
| T002 | Happy path, nota de estado retirado, rework de dos gates | C-1; «Pipeline literal», «Nota de estado retirado»; D-02, D-03 | ✓ |
| T003 | Tablas de estados y de transiciones; precondición de `story-delivery` | C-1; «Tabla de transiciones por skill»; D-04 | ✓ |
| T004 | Citas de ADR-0022 → fuente vigente en C-1; `updated` | C-1; D-02, D-10 | ✓ |
| T005 | Glosario, `StoryStatus` 8 estados, `ReworkEvent` | C-2; «Rework»; D-02 | ✓ |
| T006 | §4.1-§4.3: pipeline, nota, diagrama, rutas | C-2; «Pipeline literal», «Diagramas Mermaid», «Nota de estado retirado»; D-03, D-04 | ✓ |
| T007 | §5, §6, invariante 5, §8, §9 | C-2; Esquema de datos (C-2); D-04 | ✓ |
| T008 | Fuente vigente en invariante 6, §10, §11 | C-2; D-02 | ✓ |
| T009 | `domain-state-management.md` completo | C-3; «Rework»; D-02, D-05 | ✓ |
| T010 | `domain-skills-map.md`: `epic-validate`, `story-verify`, fila `story-delivery` | C-4; «Fila nueva de `story-delivery`», «Fila de `epic-validate`»; D-02, D-05 | ✓ |
| T011 | `domain.md`: State Models, Flow Catalog, changelog | C-5; «Pipeline literal»; D-02, D-10 | ✓ |
| T012 | `domain.md`: fila del DoD | C-5; «Fila del DoD en `domain.md`»; D-09 | ✓ |
| T013 | `domain-knowledge-artifacts.md`: fila DoD | C-6; «Fila DoD en C-6»; D-09 | ✓ |
| T014 | NFR-006 | C-7; «Pipeline literal»; D-02 | ✓ |
| T015 | NFR-017 | C-8; D-08 | ✓ |
| T016 | NFR-018 y FR-004 | C-9, C-10; D-08 | ✓ |
| T017 | Categoría de FR-040…044, FR-046; fuente en FR-043/044 | C-11; «Categoría 2.1.7»; D-02 | ✓ |
| T018 | FR-045 deprecado | C-12; «Frontmatter de FR-045», «Nota de FR-045»; D-06, D-07 | ✓ |
| T019 | `docs/requirements/README.md` | C-13; «Categoría 2.1.7», «Entrada de FR-045 en C-13» | ✓ |
| T020 | Grep de CNF-1 | V-1 | ✓ |
| T021 | Restos implícitos | V-3, V-5, V-6 | ✓ |
| T022 | ADR-0022 solo en registros históricos | V-10; D-02; CR-001 | ✓ |
| T023 | `memory-system check` sin problemas de los archivos tocados | Risks (wikilinks); V-11 | ✓ |
| T024 | Solo cambian C-1 a C-13 | V-13 | ✓ |
| T025 | Sin BOM, U+FEFF ni CR | V-12 | ✓ |
| T026 | `npm test` | V-11 | ✓ |
| T027 | `npm run verify:repository` | V-11 | ✓ |

---

## Cobertura Diseño → Tareas

| Componente / Interfaz | Sección en design.md | Tarea que lo implementa | Estado |
|---|---|---|---|
| C-1 `state-machine.md` | Componentes afectados | T001-T004 | ✓ |
| C-2 `domain-story-lifecycle.md` | Componentes afectados | T005-T008 | ✓ |
| C-3 `domain-state-management.md` | Componentes afectados | T009 | ✓ |
| C-4 `domain-skills-map.md` | Componentes afectados | T010 | ✓ |
| C-5 `domain.md` | Componentes afectados | T011, T012 | ✓ |
| C-6 `domain-knowledge-artifacts.md` | Componentes afectados | T013 | ✓ |
| C-7 NFR-006 | Componentes afectados | T014 | ✓ |
| C-8 NFR-017 | Componentes afectados | T015 | ✓ |
| C-9 NFR-018 | Componentes afectados | T016 | ✓ |
| C-10 FR-004 | Componentes afectados | T016 | ✓ |
| C-11 FR-040…044, FR-046 | Componentes afectados | T017 | ✓ |
| C-12 FR-045 | Componentes afectados | T018 | ✓ |
| C-13 `requirements/README.md` | Componentes afectados | T019 | ✓ |
| Pipeline literal | Interfaces | T002, T005, T006, T011, T014 | ✓ |
| Diagramas Mermaid | Interfaces | T001, T006 | ✓ |
| Tabla de transiciones por skill | Interfaces | T003 | ✓ |
| Nota de estado retirado | Interfaces | T002, T006 | ✓ |
| Rework | Interfaces | T002, T005, T009 | ✓ |
| Fila nueva de `story-delivery` | Interfaces | T010 | ✓ |
| Fila de `epic-validate` | Interfaces | T010 | ✓ |
| Fila del DoD en `domain.md` | Interfaces | T012 | ✓ |
| Fila DoD en C-6 | Interfaces | T013 | ✓ |
| Categoría 2.1.7 | Interfaces | T017, T018, T019 | ✓ |
| Frontmatter de FR-045 | Interfaces | T018 | ✓ |
| Nota de FR-045 | Interfaces | T018 | ✓ |
| Entrada de FR-045 en C-13 | Interfaces | T019 | ✓ |
| `updated:` | Interfaces | T004, T010, T011, T014-T019 (regla general del preámbulo) | ✓ |
| Fuente vigente (ADR-0025) | Interfaces / D-02 | T002, T004, T005, T006, T008-T011, T014, T017 | ✓ |

---

## Comando de Verificación por Tarea

| Tarea | Línea | Comando | Esperado | Estado |
|---|---|---|---|---|
| T001 | 29 | `grep -qF "VERIFY --> DELIVER : /story-delivery (confirmación humana)" docs/architecture/state-machine.md && ! grep -qE "ACCEPTANCE -->\|--> ACCEPTANCE" docs/architecture/state-machine.md` | código 0 | ✓ |
| T002 | 30 | `grep -qF "SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → DELIVER → COMPLETED" docs/architecture/state-machine.md && grep -qF "se retiraron en 7.0.0 (ADR-0025" docs/architecture/state-machine.md && grep -qF "rework de los dos gates" docs/architecture/state-machine.md` | código 0 | ✓ |
| T003 | 31 | `! grep -qE "^\\| .(ACCEPTANCE\|story-acceptance). \\|" docs/architecture/state-machine.md && grep -qE "^\\| .story-delivery. \\| .VERIFY/DONE. \(.--force. la omite\)" docs/architecture/state-machine.md` | código 0 | ✓ |
| T004 | 32 | `grep -c "workflows-sin-estados-buffer\\|ADR-0022" docs/architecture/state-machine.md` | 0 | ✓ |
| T005 | 36 | `grep -qF "Conjunto cerrado de 8 estados" docs/domains/domain-story-lifecycle.md && grep -qF "origen (revisión/verificación)," docs/domains/domain-story-lifecycle.md && grep -qE "de .CODE-REVIEW. o .VERIFY.\." docs/domains/domain-story-lifecycle.md` | código 0 | ✓ |
| T006 | 37 | `test "$(grep -cF "SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → DELIVER → COMPLETED" docs/domains/domain-story-lifecycle.md)" = 3 && grep -qF "VERIFY --> DELIVER : /story-delivery (confirmación humana)" docs/domains/domain-story-lifecycle.md && grep -qE "omite la precondición .VERIFY/DONE." docs/domains/domain-story-lifecycle.md && ! grep -qE "en aceptación\|por aceptación" docs/domains/domain-story-lifecycle.md` | código 0 | ✓ |
| T007 | 38 | `grep -c "ACCEPTANCE\\|acceptance-report" docs/domains/domain-story-lifecycle.md` | 1 | ✓ |
| T008 | 39 | `test "$(grep -c "workflows-sin-estados-buffer" docs/domains/domain-story-lifecycle.md)" = 1 && grep -q "workflows-sin-estados-buffer.*reemplazado por ADR-0025" docs/domains/domain-story-lifecycle.md && test "$(grep -c "workflow-de-historia-sin-acceptance" docs/domains/domain-story-lifecycle.md)" -ge 5` | código 0 | ✓ |
| T009 | 43 | `! grep -qE "ACCEPTANCE\|story-acceptance\|acceptance-report\|tres gates\|o aceptación rechaza" docs/domains/domain-state-management.md && grep -q "dod-story-deliver.md" docs/domains/domain-state-management.md && test "$(grep -c "workflows-sin-estados-buffer" docs/domains/domain-state-management.md)" = 1` | código 0 | ✓ |
| T010 | 44 | `! grep -qE "story-acceptance\|acceptance-report\|ADR-0022\|tres gates" docs/domains/domain-skills-map.md && grep -qE "^\\| .story-delivery. \\| .VERIFY/DONE., tras .story-verify." docs/domains/domain-skills-map.md` | código 0 | ✓ |
| T011 | 48 | `grep -qF "SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → DELIVER → COMPLETED" docs/domains/domain.md && ! grep -qE "workflows-sin-estados-buffer\|verify o acceptance\|evidencia de aceptación" docs/domains/domain.md && grep -qF "Workflow de historia sin ACCEPTANCE (ADR-0025)" docs/domains/domain.md` | código 0 | ✓ |
| T012 | 49 | `! grep -qE "dod-story-(acceptance\|release)\|… .acceptance." docs/domains/domain.md && grep -qE "\(.specify. … .verify.\) más .dod-story-deliver\.md. \(entrega\)" docs/domains/domain.md` | código 0 | ✓ |
| T013 | 50 | `! grep -q "ACCEPTANCE" docs/domains/domain-knowledge-artifacts.md && grep -qE "^\\| \*\*Definition of Done \(DoD\)\*\* \\| DOD- \\| .guardrails/. \\|.*\(SPECIFY, PLAN, IMPLEMENT, CODE-REVIEW, VERIFY, DELIVER\)" docs/domains/domain-knowledge-artifacts.md` | código 0 | ✓ |
| T014 | 54 | `grep -qF "SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → DELIVER → COMPLETED" docs/requirements/non-functional/NFR-006-control-de-ciclo-de-vida-con-status-substatus.md && ! grep -qE "ACCEPTANCE\|workflows-sin-estados-buffer" docs/requirements/non-functional/NFR-006-control-de-ciclo-de-vida-con-status-substatus.md` | código 0 | ✓ |
| T015 | 55 | `! grep -qE "ACCEPTANCE\|story-acceptance\|docs/policies/dod-story" docs/requirements/non-functional/NFR-017-definition-of-done-como-gate-ejecutable.md && grep -qF "docs/guardrails/dod-story-<etapa>.md" docs/requirements/non-functional/NFR-017-definition-of-done-como-gate-ejecutable.md && grep -qE "story-delivery. \(DELIVER\)" docs/requirements/non-functional/NFR-017-definition-of-done-como-gate-ejecutable.md` | código 0 | ✓ |
| T016 | 56 | `cat docs/requirements/non-functional/NFR-018-verificacion-demostrada-no-declarada.md docs/requirements/functional/FR-004-organizacion-de-artefactos-por-work-item.md \| grep -c "acceptance-report\\|delivery-report"` | 0 | ✓ |
| T017 | 57 | `test "$(cat docs/requirements/functional/FR-04[0-4]-*.md docs/requirements/functional/FR-046-*.md \| grep -cF "nivel L1 · IMPLEMENT → DELIVER)")" = 6 && ! cat docs/requirements/functional/FR-043-*.md docs/requirements/functional/FR-044-*.md \| grep -qE "workflows-sin-estados-buffer\|ADR-0022"` | código 0 | ✓ |
| T018 | 58 | `grep -qx "status: deprecated" docs/requirements/functional/FR-045-aceptacion-humana-final-fase-acceptance.md && grep -qx 'title: "Aceptación humana final (fase ACCEPTANCE)"' docs/requirements/functional/FR-045-aceptacion-humana-final-fase-acceptance.md && grep -qE "^> \*\*Deprecado \(7\.0\.0\)\.\*\*.*\[\[workflow-de-historia-sin-acceptance\]\].*dod-story-deliver\.md" docs/requirements/functional/FR-045-aceptacion-humana-final-fase-acceptance.md && grep -qF "nivel L1 · IMPLEMENT → DELIVER)" docs/requirements/functional/FR-045-aceptacion-humana-final-fase-acceptance.md && ! grep -q "^superseded-by" docs/requirements/functional/FR-045-aceptacion-humana-final-fase-acceptance.md` | código 0 | ✓ |
| T019 | 59 | `grep -qxF "#### 2.1.7 Implementación y quality gates (nivel L1 · IMPLEMENT → DELIVER)" docs/requirements/README.md && grep -qF "Aceptación humana final (fase ACCEPTANCE) · deprecado (ADR-0025)" docs/requirements/README.md` | código 0 | ✓ |
| T020 | 63 | `git grep -nE "ACCEPTANCE\|story-acceptance\|acceptance-report\|dod-story-release" -- docs/architecture/state-machine.md docs/domains docs/requirements \| grep -vcE "^docs/requirements/functional/FR-045-\|^docs/requirements/index\.md:\|^docs/requirements/README\.md:.*FR-045\|se retiraron en 7\.0\.0 \(ADR-0025\|Workflow de historia sin ACCEPTANCE \(ADR-0025\)"` | 0 | ✓ |
| T021 | 64 | `git grep -nE "story-acceptance\|tres gates\|9 estados\|verify o acceptance\|o aceptación rechaza\|IMPLEMENT → ACCEPTANCE" -- docs/architecture/state-machine.md docs/domains docs/requirements \| grep -vcE "^docs/requirements/functional/FR-045-\|se retiraron en 7\.0\.0 \(ADR-0025"` | 0 | ✓ |
| T022 | 65 | `git grep -n "workflows-sin-estados-buffer" -- docs/architecture/state-machine.md docs/domains docs/requirements \| grep -vcE "domain-epic-lifecycle\.md\|^docs/requirements/functional/FR-045-\|reemplazado por ADR-0025"` | 0 | ✓ |
| T023 | 66 | `node skills/memory-system/scripts/memory-system.js check --root docs \| grep -cE "state-machine\|domain-(story-lifecycle\|state-management\|skills-map\|knowledge-artifacts)\.md\|domains/domain\.md\|NFR-0(06\|17\|18)\|FR-0(04\|4[0-6])\|requirements/README"` | 0 | ✓ |
| T024 | 67 | `git status --porcelain -- docs skills scripts test README.md sddf.config.yaml package.json CHANGELOG.md \| grep -vcE "docs/architecture/state-machine\.md$\|docs/domains/domain(-story-lifecycle\|-state-management\|-skills-map\|-knowledge-artifacts)?\.md$\|docs/requirements/README\.md$\|docs/requirements/(non-)?functional/(NFR-0(06\|17\|18)\|FR-0(04\|4[0-6]))-"` | 0 | ✓ |
| T025 | 68 | `node -e "const fs=require('fs');const cp=require('child_process');const files=cp.execSync('git diff --name-only -- docs').toString().split('\n').filter(Boolean);const bad=files.filter(f=>{const s=fs.readFileSync(f,'utf8');return s.includes(String.fromCharCode(65279))\|\|s.includes(String.fromCharCode(13))\|\|!s.endsWith(String.fromCharCode(10))});console.log(bad.length?bad.join(','):'ok')"` | "ok" | ✓ |
| T026 | 69 | `npm test` | código 0 | ✓ |
| T027 | 70 | `npm run verify:repository` | código 0 | ✓ |

---

## Alineación con la Épica

**Épica padre:** EPIC-033-retirar-estado-acceptance

| Criterio | Estado | Detalle |
|---|---|---|
| Historia listada en la épica | ✓ | `epic.md` § Historias: «STORY-218 — Dominio, requisitos y máquina de estados sin ACCEPTANCE … (docs)» |
| Objetivo de la historia alineado con la épica | ✓ | «no recibir de la fuente de autoridad un estado y un skill que ya no existen» desarrolla el alcance «Documentación» de la épica y CS-5 |
| Restricciones de la épica respetadas | ✓ | No aborda ningún elemento de «Fuera de alcance»: no reescribe ADR aceptados ni historias archivadas (D-02 conserva las filas históricas de `domain.md` y el cuerpo de FR-045), no crea mecanismo de aceptación ni migración automática |

---

## Inconsistencias Detectadas

Sin inconsistencias detectadas.

---

## Recomendaciones

Sin acciones obligatorias. Observaciones para la implementación, que no son hallazgos:

1. **T011 (`tasks.md:48`):** «evidencia de aceptación» está partida entre las líneas 141 y 142 de `docs/domains/domain.md`, así que `! grep -qE "…|evidencia de aceptación"` no detecta si el texto se dejó sin cambiar. Al implementar, comprobar a ojo la frase del Flow Catalog 3 o escribir «evidencia de verificación» en una sola línea.
2. **CR-002 de `design.md`:** STORY-217 sigue en `CODE-REVIEW/DONE`. ADR-0025 ya está `ACCEPTED` y es inmutable, así que la planificación es válida; conviene cerrar STORY-217 antes de implementar esta para respetar la nota de dependencia de la historia.
3. **D-11 de `design.md`:** tras implementar, la documentación describirá `VERIFY/DONE → DELIVER` antes de que STORY-219 cambie `story-delivery`. Es un desfase aceptado dentro de la épica; no liberar esta historia sola.

---

## Vía de Implementación Disponible

| Artefacto | Presente | Skill habilitado |
|---|---|---|
| testcases.md | ❌ (ℹ️ no aplica — kind: docs, ADR-0024) | `/story-implement STORY-218` |
| tasks.md | ✓ | `/story-implement-tasks STORY-218` |

kind: docs — la evidencia son los comandos de tasks.md (ADR-0024).

---

## Cumplimiento DoD — Fase PLAN

| Criterio DoD | Estado | Severidad | Evidencia |
|---|---|---|---|
| story.md tiene criterios de aceptación en formato Gherkin que cubren los escenarios principales | ✓ | — | AC-1 a AC-3 en bloques `gherkin` con Dado/Cuando/Entonces |
| design.md existe y cubre todos los ACs con al menos un elemento de diseño por criterio | ✓ | — | Tabla «Cobertura de Criterios de Aceptación»: 3/3 |
| Todos los elementos de diseño tienen trazabilidad explícita al AC (`// satisface: AC-N`) | ✓ | — | Columna «Satisface» en Componentes e Interfaces; `// satisface:` en Goals, D-01 a D-11 y Esquema de datos |
| No hay decisiones de arquitectura aplazadas | ✓ | — | `## Open Questions`: «Ninguna»; dependencias registradas como CR-001 y CR-002 |
| DEBE existir tasks.md o testcases.md o ambos | ✓ | — | `tasks.md` presente (kind: docs) |
| Si tasks.md existe, contiene solo tareas atómicas para todos los escenarios principales | ✓ | — | 27 tareas de una línea, cada una con un archivo o comprobación; AC-1 (T001-T013, T020-T022), AC-2 (T014-T019, T020-T021), AC-3 (T012) |
| Si testcases.md existe, contiene pruebas para todos los escenarios principales | ✓ | — | No aplica: `testcases.md` no existe (kind: docs) |
