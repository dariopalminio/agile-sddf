---
type: analyze
id: STORY-203
slug: STORY-203-analyze-report
title: "Analyze: Tamaño de historia conciliado con el costo de la épica"
story: STORY-203
design: STORY-203
tasks: STORY-203
verdict: APPROVED
created: 2026-11-29
updated: 2026-11-29
related:
  - STORY-203-tamano-de-historia-conciliado-con-el-costo-de-la-epica
---

<!-- Referencias -->
[[STORY-203-tamano-de-historia-conciliado-con-el-costo-de-la-epica]]

# Reporte de Coherencia: Tamaño de historia conciliado con el costo de la épica

## Veredicto

**Veredicto:** `APPROVED` — sin ERROR; WARNING de tipo C, D

## Resumen Ejecutivo

| Métrica | Estado | Detalle |
|---|---|---|
| Cobertura de ACs en design.md | ✓ | 4/4 criterios cubiertos |
| Alineación tareas → diseño | ✓ | 20/20 tareas con diseño |
| Cobertura diseño → tareas | ⚠️ | 15/16 elementos con tarea completa (INC-001) |
| Alineación con la épica EPIC-031-optimizar-desglose-de-epicas | ⚠️ | alineada; dependencia de orden con STORY-207 (INC-002) |
| Cumplimiento DoD — Fase PLAN | ✓ | 7/7 criterios ✓ |

⚠️ testcases.md no encontrado — la cobertura de ACs en casos de prueba se omite (modo `--only-tasks`).

---

## Cobertura de Criterios de Aceptación

| AC | Descripción | Cubierto en design.md | Elemento de diseño |
|---|---|---|---|
| AC-1 | Historia grande conciliada por umbral o decisión del PO; sin `SPLIT`, conserva `S – Small: 1 / 5`, registra la línea de conciliación y `/story-specify` no invoca `/story-split` | ✓ | D-1 (l. 74), D-2 (l. 101), D-3 (l. 122), D-4 (l. 141), D-6 (l. 176), D-9, D-10, D-11 (TC-012, TC-013, TC-010, TC-011); flujos F-1 y F-2 |
| AC-2 | Sin vía de conciliación → `verdict: SPLIT` y sin línea de conciliación | ✓ | D-1 («Sin vía aplicable no se escribe ninguna línea»), D-3, D-4 (fila 3 condicionada), D-11 (TC-014 y regresión TC-004); flujo F-3 |
| AC-3 | `/story-split` no divide un corte que comparte archivos; con confirmación registra `Tamaño (ADR-0024): excepción C-1` sin crear directorios | ✓ | D-7 (l. 194), D-8 (l. 245), D-10 (FR-032), D-11 (TC-004, TC-005); flujo F-4 |
| AC-4 | Las filas de `Ejemplos` no cuentan como escenarios; la tabla baja S un nivel como máximo y nunca a 1 | ✓ | D-5 (l. 158), D-10 (FR-031), D-11 (TC-015); flujo F-5 |

Reglas y CNF: Regla-1 → D-1/D-2/D-3; Regla-2 → D-4; Regla-3 → D-5; Regla-4 → D-7; Regla-5 → D-6 (Paso 5B);
CNF-1 → D-11; CNF-2 → D-4/D-5 y T017; CNF-3 → D-8 y T012; CNF-4 → contrato 9 y T018.

---

## Alineación Tareas ↔ Diseño

| Tarea | Descripción | Elemento de diseño asociado | Estado |
|---|---|---|---|
| T001 | Precondición: la línea `Tamaño (ADR-0024)` de STORY-207 existe | CR-001, Riesgos «Dependencia de STORY-207» | ✓ |
| T002 | Evals TC-012…TC-015 de story-evaluation | D-11 | ✓ |
| T003 | Evals TC-004, TC-005 de story-split | D-11 | ✓ |
| T004 | Evals TC-010, TC-011 de story-specify | D-11 | ✓ |
| T005 | Rúbrica de S | D-5 | ✓ |
| T006 | Paso 3b de story-evaluation | D-1, D-2, D-3 | ✓ |
| T007 | Regla crítica 2, fila 3 y Paso 5 | D-4 | ✓ |
| T008 | Marcador `{conciliacion_tamano}` | D-9 | ✓ |
| T009 | Paso 7b de story-split | D-7 | ✓ |
| T010 | Anti-patrón, «Qué NO hace», errores y salida de story-split | D-7 (último párrafo) | ✓ |
| T011 | Pasos 3, 4 y 5B de story-specify | D-6 | ✓ |
| T012 | Anotación `escritor:` y copia por bytes de la plantilla | D-8 | ✓ |
| T013 | FR-031 | D-10 | ✓ |
| T014 | FR-032 | D-10 | ✓ |
| T015 | FR-034 | D-10 | ✓ |
| T016 | Sin BOM ni CR en los 12 archivos | Componentes afectados, CNF-4 | ✓ |
| T017 | CNF-2: rúbricas y filas 1, 2, 4-6 intactas | D-4, Non-Goals | ✓ |
| T018 | `npm test` y `npm run verify:repository` | Contrato 9 | ✓ |
| T019 | Evals manuales (principio 14) | Contrato 10 | ✓ |
| T020 | `graphify update .` | Convención del repositorio (AGENTS.md) | ✓ |

---

## Cobertura Diseño → Tareas

| Componente / Interfaz | Sección en design.md | Tarea que lo implementa | Estado |
|---|---|---|---|
| Rúbrica de S | Componentes afectados / D-5 | T005 | ✓ |
| Regla crítica 2, Paso 3b, fila 3, Paso 5 | D-1…D-4 | T006, T007 | ✓ |
| Marcador `{conciliacion_tamano}` | D-9 | T008 | ✓ |
| Casos TC-012…TC-015 | D-11 | T002 | ✓ |
| Paso 7b, anti-patrón, «Qué NO hace» | D-7 | T009, T010 | ⚠️ parcial (INC-001) |
| Casos TC-004, TC-005 (story-split) | D-11 | T003 | ✓ |
| Pasos 3, 4 y 5B de story-specify | D-6 | T011 | ✓ |
| Casos TC-010, TC-011 (story-specify) | D-11 | T004 | ✓ |
| Anotación `escritor:` (dos copias) | D-8 | T012 | ✓ |
| FR-031, FR-032, FR-034 | D-10 | T013, T014, T015 | ✓ |
| `story.md` → `/story-evaluation` | Interfaces | T006 | ✓ |
| `/story-evaluation` → reporte | Interfaces | T006, T007, T008 | ✓ |
| Reporte → `/story-specify` | Interfaces | T011 | ✓ |
| `/story-split` → `story.md` | Interfaces | T009 | ✓ |
| `/story-split` → `/story-specify` (re-evaluación única) | Interfaces | T011 | ✓ |
| Contratos de verificación 1-10 | Contratos de verificación | T005-T019 (verificaciones por tarea) | ✓ |

---

## Alineación con la Épica

**Épica padre:** EPIC-031-optimizar-desglose-de-epicas

| Criterio | Estado | Detalle |
|---|---|---|
| Historia listada en la épica | ✓ | `changes/EPIC-031-optimizar-desglose-de-epicas/epic.md:30` |
| Objetivo de la historia alineado con la épica | ✓ | Cubre CS-3 (`epic.md:39`) y SMOKE-2 (`epic.md:55`); de CS-6, FR-031/FR-032/FR-034 (T013-T015); de CS-7, los tres `evals.json` antes de los `SKILL.md` (T002-T004 preceden a T005, T009, T011) |
| Restricciones de la épica respetadas | ⚠️ | No relaja FINVEST ni crea veredictos (D-4, CNF-2). La dependencia con STORY-207 (PLAN/DONE, sin implementar) obliga a implementar después de su plantilla: INC-002 |

---

## Inconsistencias Detectadas

### INC-001 [WARNING]

- **Tipo:** C: diseño sin tarea
- **Descripción:** D-7.5 (`design.md:229`) decide que `/story-split` pregunta la confirmación de no dividir también cuando lo invoca un orquestador. La sección `## Modos de ejecución` de `skills/story-split/SKILL.md:73-76` dice que el modo automático «reporta resultado sin interacción». T009 implementa la pregunta en el Paso 7b y T010 cubre el anti-patrón, «Qué NO hace», errores y salida, pero ninguna tarea ajusta `## Modos de ejecución`, que quedaría contradiciendo el Paso 7b.
- **Archivo afectado:** `tasks.md` — sección "4. `/story-split`" (T010, l. 44)
- **Acción requerida:** añadir a T010 que la línea «Automático» de `## Modos de ejecución` nombra la excepción del Paso 7b (la propuesta de no dividir siempre pide confirmación humana).

### INC-002 [WARNING]

- **Tipo:** D: desalineación con la épica
- **Descripción:** la épica fija la dependencia STORY-207 → STORY-203 (notas de `story.md`), y STORY-207 está en `PLAN/DONE` sin implementar: la plantilla aún no tiene la línea `Tamaño (ADR-0024)` que T012 edita. El plan lo trata con CR-001 y la precondición T001, que detiene la implementación si falta.
- **Archivo afectado:** `design.md` — sección "Registro de Cambios (CR)", CR-001 (l. 429); `tasks.md` — T001 (l. 26)
- **Acción requerida:** implementar STORY-207 (al menos T004/T005 de su `tasks.md`) antes de iniciar `/story-implement-tasks STORY-203`. No requiere cambios en el plan.

---

## Recomendaciones

1. INC-001: en `tasks.md` T010, añadir «actualizar la línea **Automático** de `## Modos de ejecución` de `skills/story-split/SKILL.md` para nombrar la excepción del Paso 7b», con verificación `grep -c "Paso 7b" skills/story-split/SKILL.md` → ≥ `4`. Se puede aplicar con `/story-fix-plan STORY-203`.
2. INC-002: secuenciar la implementación de STORY-207 antes que la de STORY-203; T001 ya actúa como guardia.
3. (Sin hallazgo) Los `contains` de TC-015 (`3 escenarios`) y de TC-010/TC-011 dependen de prosa del modelo más que los de líneas literales; si los evals manuales de T019 dan falsos negativos, anclar esos casos a la línea `**S – Small:** <n> / 5` o a los mensajes de forma fija de D-6.

---

## Vía de Implementación Disponible

| Artefacto | Presente | Skill habilitado |
|---|---|---|
| testcases.md | ❌ | `/story-implement STORY-203` (no disponible) |
| tasks.md | ✓ | `/story-implement-tasks STORY-203` |

---

## Cumplimiento DoD — Fase PLAN

`enforcement: error` (`docs/guardrails/dod-story-plan.md`).

| Criterio DoD | Estado | Severidad | Evidencia |
|---|---|---|---|
| story.md tiene criterios de aceptación en formato Gherkin que cubren los escenarios principales | ✓ | — | AC-1…AC-4 en bloques `gherkin`, con Dado/Cuando/Entonces |
| design.md existe y cubre todos los ACs con al menos un elemento de diseño por criterio | ✓ | — | 4/4 (tabla de cobertura) |
| Todos los elementos de diseño tienen trazabilidad `// satisface: AC-N` | ✓ | — | D-1…D-11 con `// satisface:`; Componentes e Interfaces con columna AC |
| No hay decisiones de arquitectura aplazadas | ✓ | — | `## Open Questions`: ninguna; la dependencia está registrada como CR-001 |
| Existe tasks.md o testcases.md o ambos | ✓ | — | tasks.md presente |
| Si tasks.md existe, contiene solo tareas atómicas para todos los escenarios principales | ✓ | — | 20 tareas de un archivo o una comprobación cada una, con verificación; AC-1…AC-4 trazados |
| Si testcases.md existe, contiene pruebas para todos los escenarios principales | ✓ | — | No aplica: testcases.md ausente (`--only-tasks`); la cobertura de pruebas la dan los evals de T002-T004 |
