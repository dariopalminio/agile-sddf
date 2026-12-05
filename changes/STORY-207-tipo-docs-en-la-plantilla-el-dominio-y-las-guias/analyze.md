---
type: analyze
id: STORY-207
slug: STORY-207-analyze-report
title: "Analyze: Tipo docs en la plantilla, el dominio y las guías"
story: STORY-207
design: STORY-207
testcases: STORY-207
tasks: STORY-207
verdict: APPROVED
created: 2026-11-28
updated: 2026-11-28
related:
  - STORY-207-tipo-docs-en-la-plantilla-el-dominio-y-las-guias
---

<!-- Referencias -->
[[STORY-207-tipo-docs-en-la-plantilla-el-dominio-y-las-guias]]

# Reporte de Coherencia: Tipo docs en la plantilla, el dominio y las guías

## Veredicto

**Veredicto:** `APPROVED` — sin inconsistencias

## Resumen Ejecutivo

| Métrica | Estado | Detalle |
|---|---|---|
| Cobertura de ACs en design.md | ✓ | 4/4 criterios cubiertos |
| Cobertura de ACs en testcases.md | ✓ | 4/4 ACs con caso de prueba |
| Alineación tareas → diseño | ✓ | 25/25 tareas con diseño |
| Cobertura diseño → tareas | ✓ | 17/17 componentes con tarea o de solo lectura (ADR-0024) |
| Alineación con la épica EPIC-031-optimizar-desglose-de-epicas | ✓ | Listada (`epic.md:28`); cubre CS-1, salvo las líneas de STORY-202, y CS-7 para sus dos skills |
| Cumplimiento DoD — Fase PLAN | ✓ | 7/7 criterios ✓ |

INC-001 del análisis anterior queda resuelto por `/story-fix-plan` (`fix-plan-report.md`, C-01…C-05), y REC-2 por
C-06. Se verificó contra el repositorio el 2026-11-28:

- El grep de AC-1 devuelve hoy **13 líneas en 11 archivos**, ninguna con `docs`, las mismas de la tabla de
  `design.md:31-43`. Con el grep de CS-1, sin las exclusiones de STORY-202, son 15 líneas, como dice `story.md:100`.
- Con el texto planificado, `skills/story-creation/SKILL.md` aporta 3 líneas, las tres con `docs`: la fila 1 de D-5
  (`design.md:153`, 29 caracteres entre `chore` y `hotfix`), la pregunta fija (`design.md:167`) y la línea del resumen
  de D-6 (`design.md:171`). La línea de D-11 (`design.md:254`) también entra al grep con `docs`. La viñeta Docs y las
  filas `PLAN` e `IMPLEMENT` de D-9 (`design.md:215-217`) no entran. Total: 13 − 1 + 3 = **15**, el valor del contrato 2
  (`design.md:365`), de T020 (`tasks.md:63`) y de E2E-001 (`testcases.md:34`). Las verificaciones de T007 y T008
  (`→ 1`) aseguran que la pregunta y el resumen aparecen una sola vez.
- Los puntos de partida del diseño coinciden con el repositorio: `flight-leves-model.md:40-47`,
  `domain-story-lifecycle.md:133-134` (filas que empiezan por `` | `PLAN` `` y `` | `IMPLEMENT` ``, como exige el
  contrato 4), `branching-strategy-sddf-git-flow.md:68` y `:71`, `story-template.md:77-81`, las versiones de los
  `evals.json` (1.1.0 y 1.2.0, TC-001…TC-005), el campo `environment.user_choice` de TC-002 de `header-aggregation`
  y `test/memory-system.test.js:476-477`. `updated:` solo existe en `constitution.md`, `domain.md` y NFR-009.
  `STORY-903` no se usa en ningún otro fixture. Ningún script ni prueba nombra `hotfix`.

---

## Cobertura de Criterios de Aceptación

| AC | Descripción | Cubierto en design.md | Elemento de diseño |
|---|---|---|---|
| AC-1 | Los documentos que enumeran `kind` nombran `docs`; «Tipos de Story» define Docs; filas `PLAN`/`IMPLEMENT` del dominio | ✓ | D-1, D-5 (fila 1) y D-6 en `story-creation`, D-8, D-9, D-11; contratos 1–4 y 9 |
| AC-2 | La plantilla admite `docs` y las dos líneas de ADR-0024; dos copias idénticas | ✓ | D-1, D-2, D-3; contratos 5–8 |
| AC-3 | `/story-creation` ofrece y propone `docs` para una necesidad de `docs/guides/` | ✓ | D-4, D-5 (fila 3), D-6, D-7, D-10 (TC-006) |
| AC-4 | Necesidad fuera del límite: ofrece `docs`, no lo propone, propone `feat` | ✓ | D-5 (fila 2), D-6, D-10 (TC-007, TC-008) |

Reglas y CNF: Regla-1 (D-1, D-8, D-9, D-11), Regla-2 (D-5 fila 2, D-9 «Tipos de Story»), Regla-3 (D-9, contrato 9),
Regla-4 (D-4, D-5 fila 1, TC-009), Regla-5 (D-3, contrato 7), CNF-1 (D-10, contratos 10 y 11), CNF-2 (D-12,
contrato 13), CNF-3 (contratos 8, 12 y 14).

---

## Alineación Tareas ↔ Diseño

| Tarea | Descripción | Elemento de diseño asociado | Estado |
|---|---|---|---|
| T001 | Evals TC-006…TC-009 de `story-creation`, v1.2.0 | D-10; componente «Evals del tipo `docs`» | ✓ |
| T002 | Fixture `STORY-903-fixture-kind-docs` | D-10, CR-001; componente «Fixture de eval» | ✓ |
| T003 | Eval TC-006 de `header-aggregation`, v1.3.0 | D-10; componente «Eval de preservación» | ✓ |
| T004 | Seed de la plantilla: `kind` y las dos líneas | D-1, D-2; componente «Seed de la plantilla» | ✓ |
| T005 | Copia por bytes a `docs/templates/` | D-3; componente «Plantilla del proyecto» | ✓ |
| T006 | `story-creation` Paso 3: identificar archivos de cambio | D-4 | ✓ |
| T007 | `story-creation` Paso 7: tabla de propuesta y pregunta fija | D-5, D-6 | ✓ |
| T008 | `story-creation`: línea `Archivos de cambio` y resumen del tipo | D-6, D-7 | ✓ |
| T009 | `header-aggregation:23` | D-8 | ✓ |
| T010 | Constitución §7 y §8, y `updated:` | D-9 | ✓ |
| T011 | `skill-structural-pattern` | D-9 | ✓ |
| T012 | `domain.md` BR-007, y `updated:` | D-9 | ✓ |
| T013 | NFR-009, y `updated:` | D-9 | ✓ |
| T014 | `domain-story-lifecycle`, filas `PLAN`/`IMPLEMENT` | D-9 | ✓ |
| T015 | «Tipos de Story» | D-9 | ✓ |
| T016 | Guía de ramas | D-9 (Regla-3) | ✓ |
| T017 | `organization-of-artifacts` | D-9 | ✓ |
| T018 | `README.md:518` | D-11 | ✓ |
| T019 | Proponer al PO la ruta del fixture en `Archivos de cambio` | CR-001 | ✓ |
| T020 | Grep de AC-1: `0` sin `docs` y `15` líneas | Contratos 1 y 2 | ✓ |
| T021 | Sin BOM ni U+FEFF | Contrato 8 | ✓ |
| T022 | Cambio aditivo | Contrato 13, D-12 | ✓ |
| T023 | `npm test` y `verify:repository` | Contrato 12 | ✓ |
| T024 | Evals manuales | Contrato 11 | ✓ |
| T025 | `graphify update .` | Contrato 14 | ✓ |

---

## Cobertura Diseño → Tareas

| Componente / Interfaz | Sección en design.md | Tarea que lo implementa | Estado |
|---|---|---|---|
| Seed de la plantilla de historia | Componentes afectados | T004 | ✓ |
| Plantilla del proyecto | Componentes afectados | T005 | ✓ |
| `story-creation/SKILL.md` | Componentes afectados | T006, T007, T008 | ✓ |
| Evals de `story-creation` | Componentes afectados | T001 | ✓ |
| `header-aggregation/SKILL.md` | Componentes afectados | T009 | ✓ |
| Evals de `header-aggregation` | Componentes afectados | T003 | ✓ |
| Fixture de eval | Componentes afectados | T002 | ✓ |
| Constitución §7 y §8 | Componentes afectados | T010 | ✓ |
| BR-007 | Componentes afectados | T012 | ✓ |
| Filas `PLAN` e `IMPLEMENT` | Componentes afectados | T014 | ✓ |
| NFR-009 | Componentes afectados | T013 | ✓ |
| Guía de migración (`README.md`) | Componentes afectados | T018 | ✓ |
| «Tipos de Story» | Componentes afectados | T015 | ✓ |
| Nombres de ramas | Componentes afectados | T016 | ✓ |
| Campos recomendados | Componentes afectados | T017 | ✓ |
| Espejo de §7 y §8 | Componentes afectados | T011 | ✓ |
| ADR-0024 (solo lectura) | Componentes afectados | — (no requiere tarea) | ✓ |
| Regla de `updated:` de D-9 (tres archivos) | Decisions → D-9, último párrafo | T010, T012, T013 | ✓ |
| Contrato 14 (grafo) | Contratos de verificación | T025 | ✓ |
| Interfaces (plantilla, seed↔copia, necesidad, pregunta, `story.md`, vía ligera) | Interfaces | T001–T008, T014 | ✓ |

---

## Alineación con la Épica

**Épica padre:** EPIC-031-optimizar-desglose-de-epicas

| Criterio | Estado | Detalle |
|---|---|---|
| Historia listada en la épica | ✓ | `changes/EPIC-031-optimizar-desglose-de-epicas/epic.md:28`, primera del índice |
| Objetivo de la historia alineado con la épica | ✓ | El «Para» (historias de documentación que declaran desde su creación el tipo de la vía ligera) sirve al objetivo de que las historias de documentación no paguen `testcases.md` ni TDD (`epic.md:18`) |
| Restricciones de la épica respetadas | ✓ | Cubre CS-1 (`epic.md:37`) salvo las dos líneas de STORY-202, como declara su fuera de alcance, y CS-7 para `story-creation` y `header-aggregation`, con los evals antes de los `SKILL.md` (T001–T003 preceden a T006–T009); va primero («Orden y coordinación», `epic.md:99`); ninguno de sus `SKILL.md` figura en la línea `Archivos de cambio` de STORY-202…206, y la plantilla que comparte con STORY-203 está declarada en sus notas; no edita ADR-0005, `changes/archive/` ni `CHANGELOG.md` (D-12, contrato 13) |

---

## Inconsistencias Detectadas

Sin inconsistencias detectadas.

---

## Recomendaciones

Observaciones sin tipo: no son hallazgos A–F y no afectan al veredicto.

1. **D-5, fila 1, frente a Regla-4 y TC-009 (EV-004 puede fallar sin un defecto real).** La fila 1 (`design.md:153`)
   admite proponer `chore` «si es una tarea técnica». Regla-4 (`story.md:77`), en cambio, fija esa propuesta en `feat`,
   y TC-009 (`design.md:236`, EV-004) exige `kind: feat`. La necesidad de TC-009 («Mejorar la documentación de ramas»,
   sin citar archivos) es trabajo de documentación, y «Tipos de Story» define Chore como «Tarea técnica no funcional»
   (`docs/guides/flight-leves-model.md:46`). Si el modelo propone `chore`, EV-004 falla aunque no proponga `docs`, que
   es lo que el caso comprueba. **Acción:** en D-5, fila 1, usar `fix`, `chore` u `hotfix` solo cuando la necesidad lo
   declare. Por ejemplo: «`feat`, salvo que la necesidad declare una corrección (`fix`), una tarea técnica (`chore`) o
   una urgencia en producción (`hotfix`), como hoy; no propone `docs`». Esa redacción sigue dentro del grep de AC-1 y
   nombra `docs` (comprobado), así que el contrato 2 sigue en 15 y T007 no cambia.
2. **La jerarquía de ramas de la guía de ramas no nombra `docs/`.** `docs/guides/branching-strategy-sddf-git-flow.md:35`
   enumera las ramas de historia que cuelgan de `epic/` (`` `feat/`/`fix`/`chore` ``). El grep de AC-1 no la devuelve
   porque no nombra `hotfix`, y ni D-9 ni T016 la mencionan. Tras T016, la línea 68 nombrará `docs/` y la 35 no, aunque
   una historia `docs` de una épica también cuelga de `epic/`. Una lectura literal de Regla-1 («cada documento … que
   enumera los valores de `kind`») podría marcar esa línea en code-review. **Acción:** que la fila de la guía de ramas
   de D-9 decida si la línea 35 añade `docs/`, y en ese caso T016 lo aplica con su verificación, o que explique por qué
   queda igual.
3. **La precondición de E2E-001 cuenta 11 archivos.** «Los 11 archivos de D-9/D-11 y `header-aggregation`»
   (`testcases.md:34`) repite el conteo que C-06 corrigió en F-4: sin `README.md`, D-9 nombra 8 documentos, y con D-11 y
   `header-aggregation` son 10. Además, para obtener 15 líneas con `docs` también deben estar editadas las plantillas y
   `skills/story-creation/SKILL.md`. **Acción:** cambiar el «Dado» por «Las tareas T004, T005 y T007…T018 aplicadas»,
   que son las dependencias de T020.
4. **La regla de `updated:` de D-9 no es exacta para las plantillas.** «Los demás usan `date:` o no tienen ese campo»
   (`design.md:221`) no vale para las dos copias de la plantilla, que tienen `updated: <YYYY-MM-DD>` (línea 12) como
   placeholder de la historia. La lista cerrada («Son tres») ya evita el error. **Acción:** aclarar que ese
   placeholder no se toca.

Si se aplican con `/story-fix-plan STORY-207`, volver a ejecutar `/story-analyze STORY-207`.

---

## Cobertura de ACs en Testcases

| AC | Descripción | Cubierto en testcases.md | Escenario |
|---|---|---|---|
| AC-1 | Enumeraciones con `docs`, «Tipos de Story», dominio | ✓ | E2E-001, EV-005, IT-002, IT-004 |
| AC-2 | Plantilla con `docs` y las líneas de ADR-0024 | ✓ | E2E-002, IT-001, IT-005, CON-001 |
| AC-3 | `/story-creation` propone `docs` | ✓ | E2E-003, EV-001, CON-002 |
| AC-4 | Necesidad fuera del límite (2 filas de `Ejemplos`) | ✓ | E2E-004, E2E-005, EV-002, EV-003, CON-002 |

---

## Vía de Implementación Disponible

| Artefacto | Presente | Skill habilitado |
|---|---|---|
| testcases.md | ✓ | `/story-implement STORY-207` |
| tasks.md | ✓ | `/story-implement-tasks STORY-207` |

---

## Cumplimiento DoD — Fase PLAN

`docs/guardrails/dod-story-plan.md` (`enforcement: error`), 7 criterios.

| Criterio DoD | Estado | Severidad | Evidencia |
|---|---|---|---|
| story.md tiene criterios de aceptación en formato Gherkin (Dado/Cuando/Entonces) que cubren los escenarios principales | ✓ | — | AC-1…AC-4 en bloques `gherkin`; AC-4 es un Esquema del escenario con 2 filas |
| design.md existe y cubre todos los ACs de story.md con al menos un elemento de diseño por criterio | ✓ | — | 4/4; en `skills/story-creation/SKILL.md`, la fila 1 de D-5 y D-6 cierran la cobertura de AC-1 (INC-001 resuelto) |
| Todos los elementos de diseño en design.md tienen trazabilidad explícita al AC que satisfacen (`// satisface: AC-N`) | ✓ | — | D-1…D-11 con `// satisface: AC-N`; D-12 traza a CNF-2, y F-5 y F-6 a los principios P7 y P6; las tablas de componentes, interfaces y contratos tienen columna de AC |
| No hay decisiones de arquitectura aplazadas — toda ambigüedad técnica está resuelta en design.md o registrada como CR | ✓ | — | «Open Questions: Ninguna»; CR-001 (fixture, T019) y CR-002 (rutas literales, TC-006) registrados |
| DEBE existir tasks.md o testcases.md o ambos | ✓ | — | Existen ambos |
| Si tasks.md existe DEBE contener únicamente tareas atómicas para todos los escenarios principales de story.md | ✓ | — | 25 tareas, cada una sobre un archivo o un comando y con su verificación; AC-1…AC-4 trazados |
| Si testcases.md existe DEBE contener pruebas definidas para todos los escenarios principales de story.md | ✓ | — | 17 casos; ver «Cobertura de ACs en Testcases» |
