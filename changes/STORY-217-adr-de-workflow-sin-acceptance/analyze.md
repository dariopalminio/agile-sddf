---
type: analyze
id: STORY-217
slug: STORY-217-analyze-report
title: "Analyze: ADR de workflow sin ACCEPTANCE"
story: STORY-217
design: STORY-217
tasks: STORY-217
verdict: APPROVED
created: 2026-12-08
updated: 2026-12-08
related:
  - STORY-217-adr-de-workflow-sin-acceptance
---

<!-- Referencias -->
[[STORY-217-adr-de-workflow-sin-acceptance]]

# Reporte de Coherencia: ADR de workflow sin ACCEPTANCE

## Veredicto

**Veredicto:** `APPROVED` — sin inconsistencias

## Resumen Ejecutivo

| Métrica | Estado | Detalle |
|---|---|---|
| Cobertura de ACs en design.md | ✓ | 3/3 criterios cubiertos |
| Cobertura de ACs en testcases.md | ℹ️ | No aplica — kind: docs (ADR-0024) |
| Alineación tareas → diseño | ✓ | 19/19 tareas con diseño |
| Cobertura diseño → tareas | ✓ | 9/9 elementos con tarea (4 componentes, 5 interfaces) |
| Comando de verificación por tarea | ✓ | 19/19 tareas con comando |
| Alineación con la épica EPIC-033-retirar-estado-acceptance | ✓ | Historia listada, objetivo alineado con CS-1, sin exclusiones abordadas |
| Cumplimiento DoD — Fase PLAN | ✓ | 7/7 criterios ✓ |

---

## Cobertura de Criterios de Aceptación

| AC | Descripción | Cubierto en design.md | Elemento de diseño |
|---|---|---|---|
| AC-1 | ADR-0025 registrado en el índice; ADR-0022 `SUPERSEDED` con `superseded-by: ADR-0025` y cuerpo intacto | ✓ | C-1 a C-4, D-01, D-08, interfaces de frontmatter e índice, V-1 a V-5, V-10 |
| AC-2 | El ADR fija workflow, rework de dos gates, `fix-directives.md` con dos escritores, aceptación del PO en el DoD de DELIVER, mitigación de ADR-0021, ventanas de legado y reafirma épica, rework sin estado y ronda | ✓ | D-02 a D-06, D-10, «Esquema de datos» (`## Decisión`), V-6 a V-8 |
| AC-3 | Con una decisión abierta sin resolver: ADR-0025 `PROPOSED`, ADR-0022 intacto y las resueltas con opción y motivo | ✓ | D-09 (tabla «Decisiones abiertas de la épica» y regla de registro), D-05, D-06, D-07, D-10, D-11, V-4, V-9 |

Reglas: Regla-1 → D-08, V-3; Regla-2 → D-02, D-03, V-8; Regla-3 → D-09, V-9.

---

## Alineación Tareas ↔ Diseño

| Tarea | Descripción | Elemento de diseño asociado | Estado |
|---|---|---|---|
| T001 | Crear ADR-0025: frontmatter, referencias, título y seis `##` | C-1, interfaz «Frontmatter de ADR-0025», D-01, V-2 | ✓ |
| T002 | `## Contexto y problema` con evidencia de uso y cinco decisiones abiertas | C-1, «Esquema de datos» (Contexto) | ✓ |
| T003 | `### Workflows` de historia y épica, precondición de `/story-delivery` | D-02, V-6, V-8 | ✓ |
| T004 | `### Rework y contrato de fix-directives.md con dos escritores` | D-03, V-6 | ✓ |
| T005 | Regla de la ronda y `fix-directives.md` legado de aceptación | D-03 (ronda, P7), V-8 | ✓ |
| T006 | Aceptación del PO en el DoD de DELIVER y mitigación de ADR-0021 | D-04, D-05, V-7 | ✓ |
| T007 | Valores legados y ventanas (7.0.0–8.0.0, cierre de `READY-FOR-IMPLEMENT`) | D-06, D-10, V-7 | ✓ |
| T008 | Tabla «Decisiones abiertas de la épica» (5 filas) | D-09, V-9 | ✓ |
| T009 | `## Rationale` y `## Alternativas consideradas` | «Esquema de datos», rechazadas de D-02 a D-07, D-10, D-11 | ✓ |
| T010 | `## Consecuencias` y `## Referencias` | «Esquema de datos», D-11 (consecuencia verificada) | ✓ |
| T011 | Fijar `status` ACCEPTED/PROPOSED | D-09, interfaz «Frontmatter de ADR-0025», V-1 | ✓ |
| T012 | Dos campos de ADR-0022 | C-2, D-08, V-3 | ✓ |
| T013 | Fila de ADR-0025 y celda de ADR-0022 en el índice de ADRs | C-3, interfaces del índice, V-5 | ✓ |
| T014 | Línea en `docs/index.md` | C-4, V-10 | ✓ |
| T015 | Solo cambian C-1 a C-4 | Non-Goals, V-13 | ✓ |
| T016 | `memory-system check` sin problemas de ADR-0022/ADR-0025 | «Risks» (wikilinks), V-1 | ✓ |
| T017 | UTF-8 sin BOM, sin CR, con salto final | V-12 | ✓ |
| T018 | `npm test` | V-11 | ✓ |
| T019 | `npm run verify:repository` | V-11 | ✓ |

---

## Cobertura Diseño → Tareas

| Componente / Interfaz | Sección en design.md | Tarea que lo implementa | Estado |
|---|---|---|---|
| C-1 ADR de workflow sin ACCEPTANCE | Componentes afectados | T001 a T011 | ✓ |
| C-2 Frontmatter de ADR-0022 | Componentes afectados | T012 | ✓ |
| C-3 Índice de ADRs | Componentes afectados | T013 | ✓ |
| C-4 Índice wiki | Componentes afectados | T014 | ✓ |
| Frontmatter de ADR-0025 | Interfaces | T001, T011 | ✓ |
| Frontmatter de ADR-0022 tras el cambio | Interfaces | T012 | ✓ |
| Fila nueva en `docs/decisions/README.md` | Interfaces | T013 | ✓ |
| Celda `Estado` de ADR-0022 | Interfaces | T013 | ✓ |
| Línea en `docs/index.md` | Interfaces | T014 | ✓ |

---

## Comando de Verificación por Tarea

| Tarea | Línea | Comando | Esperado | Estado |
|---|---|---|---|---|
| T001 | 28 | `grep -cE "^(id: ADR-0025\|…\|Referencias))$" <ADR-0025>` | `11` | ✓ |
| T002 | 29 | `grep -cF "de 197 historias archivadas, solo 2 tienen" <ADR-0025>` | `1` | ✓ |
| T003 | 30 | `grep -qF` de los dos workflows y `ACCEPTANCE/DONE` | `código 0` | ✓ |
| T004 | 31 | `grep -cE` de las filas `story-code-review` / `story-verify` | `2` | ✓ |
| T005 | 32 | `grep -qF` de la regla de la ronda y `based-on: acceptance-report.md` | `código 0` | ✓ |
| T006 | 33 | `grep -qF` de las dos subsecciones y `dod-story-deliver.md` | `código 0` | ✓ |
| T007 | 34 | `grep -qF` del aviso legado, `READY-FOR-IMPLEMENT`, `7.0.0` y `MAD-03` | `código 0` | ✓ |
| T008 | 35 | `grep -cE "^\| [1-5] \| " <ADR-0025>` | `5` | ✓ |
| T009 | 36 | `grep -c "descartada" <ADR-0025>` | `≥ 10` | ✓ |
| T010 | 37 | `grep -oE` de los wikilinks STORY-218 a STORY-222, `sort -u`, `wc -l` | `5` | ✓ |
| T011 | 38 | `node -e` coherencia `Sin resolver` ↔ `status` | `"ok"` | ✓ |
| T012 | 42 | `git diff -U0` (4 líneas) y `grep -qx` de los dos campos | `código 0` | ✓ |
| T013 | 43 | `grep -qF` de la fila y de la celda `SUPERSEDED → [ADR-0025]` | `código 0` | ✓ |
| T014 | 44 | `grep -cF -e "- [[workflow-de-historia-sin-acceptance]] …" docs/index.md` | `1` | ✓ |
| T015 | 48 | `git status --porcelain … \| grep -vcE <C-1..C-4>` | `0` | ✓ |
| T016 | 49 | `node …/memory-system.js check --root docs \| grep -cE "ADR-002[25]"` | `0` | ✓ |
| T017 | 50 | `node -e` BOM, U+FEFF, CR y salto final de los 4 archivos | `"ok"` | ✓ |
| T018 | 51 | `npm test` | `código 0` | ✓ |
| T019 | 52 | `npm run verify:repository` | `código 0` | ✓ |

Todos los comandos son de solo lectura y se ejecutan desde `REPO_ROOT`; cada línea tiene un único sufijo `Verificación:`. Este análisis no los ejecuta: declara su contrato.

---

## Alineación con la Épica

**Épica padre:** EPIC-033-retirar-estado-acceptance

| Criterio | Estado | Detalle |
|---|---|---|
| Historia listada en la épica | ✓ | `epic.md` › «Features/Historias» › «Pipeline-Ciclo de vida-Workflow sin ACCEPTANCE»: STORY-217 |
| Objetivo de la historia alineado con la épica | ✓ | Cubre la primera viñeta de «Alcance» y CS-1; cierra las cinco «Decisiones abiertas para ADR-0025» de «Notas» |
| Restricciones de la épica respetadas | ✓ | Ninguna exclusión de «Fuera de alcance» abordada: la historia no crea un mecanismo de aceptación, no añade alias de `ACCEPTANCE/DONE` ni migración automática, y solo cambia dos campos de ADR-0022 (no reescribe registros históricos). Respeta la restricción de la nota del PO fuera de las líneas `- [ ]` del DoD (D-04) |

---

## Inconsistencias Detectadas

Sin inconsistencias detectadas.

---

## Recomendaciones

Sin acciones obligatorias. Observaciones para la implementación (no son hallazgos):

1. **Rama `PROPOSED` (AC-3).** Las verificaciones de T012 y T013 están escritas para el camino esperado (`ACCEPTED`). Si T011 deja `PROPOSED`, T012 no se ejecuta y T013 se comprueba sin la celda de ADR-0022 y con `PROPOSED` en la fila; registrarlo en `implement-report.md` como indica T011.
2. **T015 y sesiones concurrentes.** `git status --porcelain` también ve cambios de otras sesiones en el working tree; si sale distinto de `0`, revisar qué archivos son antes de tratarlo como fallo de la historia.
3. **Revisión de las decisiones (2026-12-08).** Tras este análisis, design.md confirma las opciones 1, 2 y 4, precisa la 3 y corrige la 5 a MAD-03 (D-05, D-10); tasks.md T006 y T007 se ajustaron. La cobertura, la trazabilidad y los comandos siguen válidos, así que el veredicto no cambia.
4. **CR-001 de design.md.** Se aplica AC-1 y no se añade la nota visible de reemplazo bajo el título de ADR-0022, aunque la convención de `docs/decisions/README.md` la pida; es el mismo criterio que STORY-186.

---

## Cobertura de ACs en Testcases

ℹ️ No aplica — kind: docs (ADR-0024)

---

## Vía de Implementación Disponible

| Artefacto | Presente | Skill habilitado |
|---|---|---|
| testcases.md | ❌ (no aplica, kind: docs) | `/story-implement STORY-217` no disponible |
| tasks.md | ✓ | `/story-implement-tasks STORY-217` |

kind: docs — la evidencia son los comandos de tasks.md (ADR-0024)

---

## Cumplimiento DoD — Fase PLAN

| Criterio DoD | Estado | Severidad | Evidencia |
|---|---|---|---|
| story.md tiene criterios de aceptación en formato Gherkin que cubren los escenarios principales | ✓ | — | AC-1 a AC-3 con Dado/Cuando/Entonces (principal, principal y alternativo) |
| design.md existe y cubre todos los ACs con al menos un elemento de diseño por criterio | ✓ | — | Tabla «Cobertura de Criterios de Aceptación»: 3/3 |
| Todos los elementos de diseño tienen trazabilidad explícita al AC (`// satisface: AC-N`) | ✓ | — | D-01 a D-11 y «Esquema de datos» con `// satisface:`; componentes, interfaces y contratos con columna `Satisface`/`Origen` |
| No hay decisiones de arquitectura aplazadas | ✓ | — | «Open Questions: Ninguna»; la única ambigüedad está registrada como CR-001 |
| DEBE existir tasks.md o testcases.md o ambos | ✓ | — | `tasks.md` presente (kind: docs) |
| Si tasks.md existe, solo tareas atómicas para todos los escenarios principales | ✓ | — | AC-1: T001, T012–T014; AC-2: T003–T007, T010; AC-3: T008, T011; una acción y un comando por tarea |
| Si testcases.md existe, pruebas para todos los escenarios principales | ✓ | — | No existe `testcases.md`; no aplica en kind: docs (ADR-0024) |
