---
type: analyze
id: STORY-211
slug: STORY-211-analyze-report
title: "Analyze: Fusión de historias dentro de una misma feature"
story: STORY-211
design: STORY-211
tasks: STORY-211
verdict: APPROVED
created: 2026-12-05
updated: 2026-12-05
related:
  - STORY-211-fusion-de-historias-dentro-de-una-misma-feature
---

<!-- Referencias -->
[[STORY-211-fusion-de-historias-dentro-de-una-misma-feature]]

# Reporte de Coherencia: Fusión de historias dentro de una misma feature

## Veredicto

**Veredicto:** `APPROVED` — sin ERROR; WARNING de tipo D

## Resumen Ejecutivo

| Métrica | Estado | Detalle |
|---|---|---|
| Cobertura de ACs en design.md | ✓ | 2/2 criterios cubiertos (Regla-1…Regla-4 trazadas) |
| Cobertura de ACs en testcases.md | ⚠️ | testcases.md no presente (`--only-tasks`) — cobertura de pruebas no evaluada; los casos viven como evals en T001–T004 |
| Alineación tareas → diseño | ✓ | 19/19 tareas con diseño |
| Cobertura diseño → tareas | ✓ | 12/12 elementos con tarea |
| Comando de verificación por tarea | ℹ️ | No aplica — kind: feat |
| Alineación con la épica EPIC-032-agrupar-historias-por-feature | ⚠️ | Listada (F2) y alineada con CS-5 y CS-7; 1 WARNING D (superficie de story.md sin FR-028/FR-029) |
| Cumplimiento DoD — Fase PLAN | ✓ | 7/7 criterios ✓ |

---

## Cobertura de Criterios de Aceptación

| AC | Descripción | Cubierto en design.md | Elemento de diseño |
|---|---|---|---|
| AC-1 | Asignar IDs (F1 → F2) en una épica agrupada conserva los encabezados de feature byte a byte, cada historia bajo el suyo, y la épica aprueba `/epic-format-validation` | ✓ | D-1 (feature de una línea), D-4 (Paso 2b conserva `###`), D-6 (texto del SKILL.md), D-7 (TC-013), D-8 (FR-028); Interfaz «Escritura de `epic.md`»; Flujo F-1; Contratos 1 y 2 |
| AC-2 | La fusión por archivo compartido solo se propone dentro de una feature (fila 1: propuesta y aplicada bajo su encabezado; filas 2–3: no propuesta y línea `Fusión no propuesta · … — features distintas` en `/epic-generate-stories` y `/epic-generate-all-stories`) | ✓ | D-2 (filtro antes de unir parejas), D-3 (línea de resumen), D-5 (lote por referencia), D-7 (TC-014, TC-015, TC-009 del lote), D-8 (FR-028/FR-029); Interfaces «Pareja no propuesta», «Línea de resumen», «Referencia batch → individual»; Flujos F-2 y F-3; Contratos 3–5 |

Reglas: Regla-1 (D-4), Regla-2 (D-2, D-3), Regla-3 (D-1, D-2), Regla-4 (D-5) — todas trazadas. Non-Goals («mover
historia a otra feature», «C-1…C-5 sin cambios en lista plana») respetados por D-1 (sección plana) y el contrato 6.

---

## Alineación Tareas ↔ Diseño

| Tarea | Descripción | Elemento de diseño asociado | Estado |
|---|---|---|---|
| T001 | Eval TC-013 (AC-1) en `epic-generate-stories` | D-7 · Evals de la generación individual | ✓ |
| T002 | Eval TC-014 (AC-2 fila 1) | D-7 · Evals de la generación individual | ✓ |
| T003 | Eval TC-015 (AC-2 fila 2) y versión 1.4.0 | D-7 · Evals de la generación individual | ✓ |
| T004 | Eval TC-009 del lote (AC-2 fila 3) y versión 1.3.0 | D-7 · Evals del lote | ✓ |
| T005 | Validar ambos manifiestos y `test/run-evals.test.js` | D-7 · Contrato 8 | ✓ |
| T006 | «Qué hace» y nota de terminología | D-6 · Generación individual | ✓ |
| T007 | Regla «solo modifica» con los encabezados | D-6 · Generación individual | ✓ |
| T008 | Paso 2: feature de cada línea | D-1 · Interfaz «Feature de una línea» | ✓ |
| T009 | Paso 2a: filtro de features distintas (C-1, C-3, C-4) | D-2 · Interfaz «Pareja no propuesta» | ✓ |
| T010 | Paso 2b: encabezados byte a byte y posición de las líneas | D-4 · Interfaz «Escritura de `epic.md`» | ✓ |
| T011 | Paso 5: fila «Features distintas» | D-3 · Interfaz «Línea de resumen» | ✓ |
| T012 | `epic-generate-all-stories`: «Qué hace», Paso 4a y Paso 5 | D-5 · Generación en lote | ✓ |
| T013 | FR-028 | D-8 · Requisito de la generación individual (CR-001) | ✓ |
| T014 | FR-029 | D-8 · Requisito del lote (CR-001) | ✓ |
| T015 | Evals nuevos y de regresión a criterio humano | Contratos 1, 3–6 | ✓ |
| T016 | `/epic-format-validation` sobre la salida de TC-013 | Contrato 2 (requiere STORY-208) | ✓ |
| T017 | Encoding por bytes (sin BOM, U+FEFF ni CR) | Componentes afectados (todos) | ✓ |
| T018 | `npm test` y `npm run verify:repository` | Contrato 8 | ✓ |
| T019 | `graphify update .` | AGENTS.md (mantenimiento del grafo) | ✓ |

---

## Cobertura Diseño → Tareas

| Componente / Interfaz | Sección en design.md | Tarea que lo implementa | Estado |
|---|---|---|---|
| `skills/epic-generate-stories/SKILL.md` | Componentes afectados · D-1…D-4, D-6 | T006–T011 | ✓ |
| `skills/epic-generate-stories/evals/evals.json` | Componentes afectados · D-7 | T001–T003, T005 | ✓ |
| `skills/epic-generate-all-stories/SKILL.md` | Componentes afectados · D-5 | T012 | ✓ |
| `skills/epic-generate-all-stories/evals/evals.json` | Componentes afectados · D-7 | T004, T005 | ✓ |
| FR-028 | Componentes afectados · D-8 | T013 | ✓ |
| FR-029 | Componentes afectados · D-8 | T014 | ✓ |
| Feature de una línea (Paso 2) | Interfaces | T008 | ✓ |
| Pareja no propuesta (Paso 2a → Paso 5) | Interfaces | T009, T011 | ✓ |
| Línea de resumen «features distintas» | Interfaces | T011, T012 | ✓ |
| Pregunta de fusión (sin cambios, solo misma feature) | Interfaces | T009 (el filtro restringe qué propuestas llegan a la pregunta) | ✓ |
| Escritura de `epic.md` (Paso 2b) | Interfaces | T010 | ✓ |
| Referencia batch → individual | Interfaces | T012 | ✓ |

---

## Comando de Verificación por Tarea

ℹ️ No aplica — kind: feat

---

## Alineación con la Épica

**Épica padre:** EPIC-032-agrupar-historias-por-feature

| Criterio | Estado | Detalle |
|---|---|---|
| Historia listada en la épica | ✓ | `changes/EPIC-032-agrupar-historias-por-feature/epic.md` § Historias: `- [ ] **STORY-211** — Fusión de historias dentro de una misma feature` |
| Objetivo de la historia alineado con la épica | ✓ | «que ninguna feature quede vacía ni una historia acabe bajo una feature que no implementa» realiza CS-5 (sin fusión entre features distintas; encabezados byte a byte iguales al asignar IDs) y el Alcance «Escritura y corrección» |
| Restricciones de la épica respetadas | ⚠️ | CS-7 exige que FR-028 y FR-029 describan el agrupamiento y evals escritos antes del `SKILL.md`: el plan lo cumple (D-7, D-8; T001–T005 antes de T006–T012; T013–T014), pero la línea `Archivos de cambio` de story.md no incluye los dos FR (INC-001). La lista plana sigue válida (Non-Goal respetado por D-1) |

---

## Inconsistencias Detectadas

### INC-001 [WARNING]

- **Tipo:** D — desalineación con la épica (superficie declarada)
- **Descripción:** CS-7 de EPIC-032 y STORY-208 D-10 asignan a STORY-211 la actualización de FR-028 y FR-029; el
  diseño la incluye (D-8, CR-001) y el plan la ejecuta (T013, T014), pero `story.md` § «🔗 Notas adicionales», línea
  `**Archivos de cambio:**`, lista solo los dos `SKILL.md` y sus `evals.json`.
- **Archivo afectado:** `changes/STORY-211-fusion-de-historias-dentro-de-una-misma-feature/story.md` — sección
  «🔗 Notas adicionales (Dependencias, supuestos y notas)»
- **Acción requerida:** el PO añade `docs/requirements/functional/FR-028-generacion-de-historias-desde-una-epica.md` y
  `docs/requirements/functional/FR-029-generacion-de-historias-de-todas-las-epicas-en.md` a `Archivos de cambio`
  (CR-001 de design.md). No bloquea: el plan ya los cubre.

### Observaciones (no son hallazgos)

1. **Dependencia de STORY-208:** T016 (contrato 2, última cláusula de AC-1) solo puede ejecutarse con STORY-208
   implementada; hoy está en PLAN/DONE. Los evals T001–T004 llevan `template_content` propio y no dependen de ella.
2. **testcases.md ausente** por el modo `--only-tasks`: la evidencia de AC-1 y AC-2 son los evals TC-013…TC-015 y TC-009
   del lote, ejecutados a criterio humano (T015).
3. **Decisión sobre ADR-0024** (D-8): el límite de feature se documenta en FR-028/FR-029 sin ADR nuevo, porque no
   cambia C-1…C-5 en la lista plana. Si el PO prefiere un ADR, debe redactarse antes de T006.

---

## Recomendaciones

1. (INC-001) Añadir FR-028 y FR-029 a la línea `**Archivos de cambio:**` de `story.md` antes de implementar, para que
   la superficie declarada coincida con el plan.
2. Implementar STORY-208 antes de cerrar STORY-211, o dejar T016 pendiente con nota en el implement-report.
3. Ejecutar T001–T005 (RED) antes de editar cualquier `SKILL.md` (principio 11).

---

## Cobertura de ACs en Testcases

⚠️ testcases.md no presente — cobertura de pruebas no evaluada (pipeline `--only-tasks`; los escenarios de AC-1 y
AC-2 se cubren con los evals de T001–T004).

---

## Vía de Implementación Disponible

| Artefacto | Presente | Skill habilitado |
|---|---|---|
| testcases.md | ❌ | `/story-implement STORY-211` no disponible |
| tasks.md | ✓ | `/story-implement-tasks STORY-211` |

---

## Cumplimiento DoD — Fase PLAN

| Criterio DoD | Estado | Severidad | Evidencia |
|---|---|---|---|
| story.md tiene criterios de aceptación en formato Gherkin (Dado/Cuando/Entonces) que cubren los escenarios principales | ✓ | — | AC-1 (escenario) y AC-2 (Esquema del escenario con tres ejemplos) en bloques `gherkin` |
| design.md existe y cubre todos los ACs de story.md con al menos un elemento de diseño por criterio | ✓ | — | AC-1 → D-1, D-4, D-7; AC-2 → D-2, D-3, D-5, D-7 |
| Todos los elementos de diseño en design.md tienen trazabilidad explícita al AC que satisfacen (`// satisface: AC-N`) | ✓ | — | D-1…D-8 con `// satisface:`; tablas de Componentes e Interfaces con columna «AC que satisface» |
| No hay decisiones de arquitectura aplazadas — toda ambigüedad técnica está resuelta en design.md o registrada como CR | ✓ | — | «Open Questions: Ninguna»; CR-001 registrado; C-3, orden y deduplicación de la línea de resumen fijados |
| DEBE existir tasks.md o testcases.md o ambos | ✓ | — | tasks.md presente (19 tareas) |
| Si tasks.md existe DEBE contener únicamente tareas atómicas para todos los escenarios principales de story.md | ✓ | — | AC-1 → T001, T008, T010, T016; AC-2 filas 1–3 → T002–T004, T009, T011, T012; cada tarea toca un archivo o un paso |
| Si testcases.md existe DEBE contener pruebas definidas para todos los escenarios principales de story.md | ✓ | — | No aplica: testcases.md no existe (`--only-tasks`) |
