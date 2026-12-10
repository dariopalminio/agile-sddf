---
type: analyze
id: STORY-219
slug: STORY-219-analyze-report
title: "Analyze: Entrega desde VERIFY/DONE sin story-acceptance"
story: STORY-219
design: STORY-219
tasks: STORY-219
verdict: APPROVED
created: 2026-12-08
updated: 2026-12-08
related:
  - STORY-219-entrega-desde-verify-done-sin-story-acceptance
---

<!-- Referencias -->
[[STORY-219-entrega-desde-verify-done-sin-story-acceptance]]

# Reporte de Coherencia: Entrega desde VERIFY/DONE sin story-acceptance

## Veredicto

**Veredicto:** `APPROVED` — sin inconsistencias

## Resumen Ejecutivo

| Métrica | Estado | Detalle |
|---|---|---|
| Cobertura de ACs en design.md | ✓ | 8/8 criterios cubiertos (y Regla-1 a Regla-4, CNF-1 a CNF-3) |
| Cobertura de ACs en testcases.md | ⚠️ | testcases.md no presente (`--only-tasks`); la evidencia es `node --test`, `verify:repository` y los evals |
| Alineación tareas → diseño | ✓ | 29/29 tareas con diseño |
| Cobertura diseño → tareas | ✓ | 15/15 componentes con tarea |
| Comando de verificación por tarea | ℹ️ | No aplica — kind: feat (aun así, 29/29 tareas declaran su verificación) |
| Alineación con la épica EPIC-033-retirar-estado-acceptance | ✓ | Listada, objetivo alineado y sin elementos de «Fuera de alcance» |
| Cumplimiento DoD — Fase PLAN | ✓ | 7/7 criterios ✓ (el de testcases.md, por no aplicar) |

---

## Cobertura de Criterios de Aceptación

| AC | Descripción | Cubierto en design.md | Elemento de diseño |
|---|---|---|---|
| AC-1 | Entrega directa desde `VERIFY/DONE` a `DELIVER/DONE`, que después `/story-complete` acepta | ✓ | C-2, C-3, C-9; Interfaces «Precondición de `story-delivery`», «Resultado de la entrega»; D-02; Flujo 1 |
| AC-2 | `ACCEPTANCE/DONE` rechazado sin `--force`, nombrando `VERIFY/DONE`, y `story.md` sin cambios | ✓ | C-2, C-3; Interfaz «Bloqueo de estado en `interactivo`»; D-02, D-03, D-09 (TC-002); Flujo 2 |
| AC-3 | `story-verify` con `APPROVED` sugiere `/story-delivery` y no `/story-acceptance` | ✓ | C-4, C-5; Interfaz «Resumen de `story-verify` con `APPROVED`»; D-05, D-11 |
| AC-4 | Skill borrado; `fix-directives-template.md` con dos escritores; política sin la fila del skill ni `PENDING` | ✓ | C-1, C-6, C-12, C-13, C-14; D-01, D-06, D-07, D-12 |
| AC-5 | `epic-validate --mode manual` toma la evidencia solo de `verify-report.md` | ✓ | C-11; Interfaz «Evidencia manual de `epic-validate`»; D-08 (TC-045); Flujo 4 |
| AC-6 | La advertencia de `story-code-review` remite a `/story-delivery`, no cambia el veredicto y no remite a `/story-acceptance` | ✓ | C-7, C-8; Interfaz «Advertencia 2d.2»; D-04, D-11; CR-001; Flujo 5 |
| AC-7 | CS-2: precondición única `VERIFY/DONE` que `--force` omite, rechazo de `ACCEPTANCE/DONE` y sugerencia de `story-verify` | ✓ | C-2, C-3, C-4; Interfaces «Aviso de `--force`» y «Tabla de gates»; D-09 (TC-013) |
| AC-8 | SMOKE-1: `VERIFY/DONE` → `DELIVER/DONE` → `COMPLETED/DONE` archivada | ✓ | C-2, C-9; Flujo 1; V-12 (evals manuales) |

Reglas: Regla-1 → D-02, D-09 (TC-013); Regla-2 → D-02, D-03 (sin alias); Regla-3 → tabla «Evals: mapeo de estados», D-09, D-11; Regla-4 → D-04. CNF-1 → C-6, C-14, V-4; CNF-2 → C-13, C-15, D-10, V-1, V-2; CNF-3 → D-12, V-11.

---

## Alineación Tareas ↔ Diseño

| Tarea | Descripción | Elemento de diseño asociado | Estado |
|---|---|---|---|
| T001 | Prueba de la plantilla: dos `GATES`, dos `REPORTS` y la prueba de escritores (RED) | C-14, D-12 | ✓ |
| T002 | Reescribir la plantilla central con dos escritores y ADR-0025 | C-6, D-06 | ✓ |
| T003 | Copiar la plantilla sobre las dos semillas | C-6, CNF-1 | ✓ |
| T004 | Política §2/§3: `PENDING`, G-04, G-05 | C-12, D-07 | ✓ |
| T005 | Política §4/§5: fila, columna «Valores sin rama», invariante y equivalencias | C-12, D-07 | ✓ |
| T006 | Política §7, versión 2.0.0 e historial | C-12, D-07 | ✓ |
| T007 | `REPORT_TEMPLATES` y `REPORTS` sin `story-acceptance` | C-13 | ✓ |
| T008 | Fila de E2E-002 y título «ocho» | C-15, D-10, CR-003 | ✓ |
| T009 | `git rm -r skills/story-acceptance/` | C-1, D-01 | ✓ |
| T010 | Evals de `story-delivery`: casos válidos con `VERIFY/DONE` | C-3, D-09 | ✓ |
| T011 | TC-002 → `estado-acceptance-done-no-entrega` | C-3, D-03, D-09 | ✓ |
| T012 | TC-011/012/014/015 → `CODE-REVIEW/DONE`; TC-013 → `ACCEPTANCE/DONE` con `--force` | C-3, D-09 | ✓ |
| T013 | `story-delivery`: descripción, objetivo y posicionamiento | C-2, D-02 | ✓ |
| T014 | `story-delivery`: `--force`, Restricciones y Paso 1d con orientación por estado | C-2, D-02, D-03 | ✓ |
| T015 | `story-delivery`: Pasos 2, 5a, 5b, 6b, 7 y Salida | C-2 | ✓ |
| T016 | Eval TC-001 de `story-verify` | C-5, D-11, CR-002 | ✓ |
| T017 | `story-verify`: descripción, posicionamiento, 7b, regla de ronda y Salida | C-4, D-05, D-06 | ✓ |
| T018 | Eval TC-029 de `story-code-review` | C-8, D-11, CR-002 | ✓ |
| T019 | `story-code-review`: advertencia 2d.2, l. 340, regla de ronda y tabla | C-7, D-04, D-06 | ✓ |
| T020 | `story-complete`: posicionamiento y TC-003 | C-9 | ✓ |
| T021 | `story-testcases:70` | C-10 | ✓ |
| T022 | Evals de `epic-validate`: fixtures con `verify-report.md` | C-11, D-08 | ✓ |
| T023 | Eval nuevo TC-045 | C-11, D-08 | ✓ |
| T024 | `epic-validate` SKILL.md y `story-sources.md` §6.5 | C-11, D-08 | ✓ |
| T025 | Evals parsean y solo TC-002/TC-013 usan `ACCEPTANCE` | V-10 | ✓ |
| T026 | Grep de CNF-3 | V-11 | ✓ |
| T027 | Sin BOM ni U+FEFF | CNF-1 (encoding) | ✓ |
| T028 | `npm test` | V-1 | ✓ |
| T029 | `npm run verify:repository` | V-2 | ✓ |

---

## Cobertura Diseño → Tareas

| Componente / Interfaz | Sección en design.md | Tarea que lo implementa | Estado |
|---|---|---|---|
| C-1 Skill `story-acceptance` | Componentes afectados | T009 | ✓ |
| C-2 `story-delivery/SKILL.md` | Componentes, Interfaces | T013, T014, T015 | ✓ |
| C-3 Evals de `story-delivery` | Evals: mapeo de estados | T010, T011, T012 | ✓ |
| C-4 `story-verify/SKILL.md` | Interfaces | T017 | ✓ |
| C-5 Eval TC-001 de `story-verify` | Evals: mapeo de estados | T016 | ✓ |
| C-6 Plantilla común y semillas | Interfaz «Plantilla común» | T002, T003 | ✓ |
| C-7 `story-code-review/SKILL.md` | Interfaces | T019 | ✓ |
| C-8 Eval TC-029 de `story-code-review` | Evals: mapeo de estados | T018 | ✓ |
| C-9 `story-complete` | Componentes, Evals | T020 | ✓ |
| C-10 `story-testcases` | Componentes | T021 | ✓ |
| C-11 `epic-validate` | Interfaz «Evidencia manual» y evals | T022, T023, T024 | ✓ |
| C-12 Política v2.0.0 | Interfaz «Política v2.0.0» | T004, T005, T006 | ✓ |
| C-13 Verificador y su prueba | Interfaces | T007 | ✓ |
| C-14 Prueba de la plantilla | Interfaces | T001 | ✓ |
| C-15 E2E-002 | Interfaces | T008 | ✓ |
| V-1 a V-11 | Contratos de verificación | T025 a T029, junto con las verificaciones por tarea | ✓ |

---

## Comando de Verificación por Tarea

ℹ️ No aplica — kind: feat

---

## Alineación con la Épica

**Épica padre:** EPIC-033-retirar-estado-acceptance

| Criterio | Estado | Detalle |
|---|---|---|
| Historia listada en la épica | ✓ | `epic.md:62` (STORY-219) |
| Objetivo de la historia alineado con la épica | ✓ | «Entrega desde `VERIFY/DONE`» del Alcance; CS-2 y SMOKE-1 (AC-7, AC-8) |
| Restricciones de la épica respetadas | ✓ | Ningún elemento de «Fuera de alcance» queda abordado: no hay alias de `ACCEPTANCE/DONE` (Regla-2), ni mecanismo nuevo de aceptación, ni reescritura de registros históricos, ni unión de `story-delivery` con `story-complete` |

---

## Inconsistencias Detectadas

Sin inconsistencias detectadas.

---

## Recomendaciones

Observaciones no bloqueantes para la implementación:

1. **T015:** el esperado `1` de `grep -cE "ACCEPTANCE/DONE|STORY-160|story-acceptance"` supone que, tras T014, `ACCEPTANCE/DONE` aparece en una sola línea de `skills/story-delivery/SKILL.md` (la precondición de 1d). Si la redacción final lo reparte en más líneas, hay que ajustar el esperado en `tasks.md`, no el texto del skill.
2. **T026:** el filtro excluye todos los `evals.json`. Los evals tocados por esta historia se revisan con T025 y con las verificaciones de T010 a T023; en `implement-report.md`, anotar a mano qué casos de rechazo quedan.
3. **Dependencia de STORY-217:** está en `CODE-REVIEW/DONE`, no en `COMPLETED` como pide la nota de la historia. ADR-0025 ya está `ACCEPTED` y el diseño lo registra en Risks. Si la verificación de STORY-217 cambiara el ADR, hay que revisar el diseño antes de implementar.
4. **CR-003:** al planificar STORY-220, partir de E2E-002 sin la fila de `story-acceptance`.

---

## Cobertura de ACs en Testcases

⚠️ testcases.md no presente — cobertura de pruebas no evaluada. La historia se planificó con `--only-tasks`. Los contratos de verificación V-1 a V-12 y las tareas T001, T010 a T012, T016, T018, T020, T022, T023 y T025 a T029 dan la evidencia por AC.

---

## Vía de Implementación Disponible

| Artefacto | Presente | Skill habilitado |
|---|---|---|
| testcases.md | ❌ | `/story-implement STORY-219` no disponible |
| tasks.md | ✓ | `/story-implement-tasks STORY-219` |

---

## Cumplimiento DoD — Fase PLAN

| Criterio DoD | Estado | Severidad | Evidencia |
|---|---|---|---|
| story.md tiene criterios de aceptación en formato Gherkin que cubren los escenarios principales | ✓ | — | AC-1 a AC-8 en bloques `gherkin` Dado/Cuando/Entonces |
| design.md existe y cubre todos los ACs con al menos un elemento de diseño por criterio | ✓ | — | 8/8 (tabla de cobertura) |
| Todos los elementos de diseño tienen trazabilidad explícita al AC (`// satisface: AC-N`) | ✓ | — | D-01 a D-12 con `// satisface:`; columnas «Satisface» en Componentes e Interfaces |
| No hay decisiones de arquitectura aplazadas | ✓ | — | «Open Questions: Ninguna»; CR-001 a CR-003 registrados (CR-001 ya aplicado en story.md) |
| DEBE existir tasks.md o testcases.md o ambos | ✓ | — | tasks.md presente |
| Si tasks.md existe, DEBE contener tareas atómicas para todos los escenarios principales | ✓ | — | 29 tareas, cada una con verificación; AC-1 a AC-8 trazados |
| Si testcases.md existe, DEBE contener pruebas para todos los escenarios principales | ✓ | — | No aplica: testcases.md ausente (`--only-tasks`) |
