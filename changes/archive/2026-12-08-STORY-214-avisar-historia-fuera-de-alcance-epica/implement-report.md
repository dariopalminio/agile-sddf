---
type: implement-report
id: STORY-214
slug: STORY-214-implement-report
title: "Implement Report: Aviso de historia que aborda lo que la épica deja fuera de alcance"
story: STORY-214
created: 2026-12-06
updated: 2026-12-06
---

# Reporte de Implementación: Aviso de historia que aborda lo que la épica deja fuera de alcance

## Resumen

| Métrica | Valor |
|---|---|
| Historia | STORY-214 |
| Total de tareas | 16 |
| Tareas completadas | 16 |
| Tareas bloqueadas | 0 |
| Tareas omitidas (ya completadas antes) | 0 |
| Fecha de implementación | 2026-12-06 |

**Estado:** ✅ Implementación completa

---

## Tabla de Estado por Tarea

| ID | Descripción | Estado | Archivos generados |
|---|---|---|---|
| T001 | Eval TC-012 `fuera-de-alcance-abordado-emite-d` (AC-1, Regla-2) | ✓ completado | `skills/story-analyze/evals/evals.json` |
| T002 | Evals TC-013, TC-014 y TC-015 sin aviso (AC-2, Regla-3, Regla-4) | ✓ completado | `skills/story-analyze/evals/evals.json` |
| T003 | Eval TC-016 `titulo-personalizado-por-clave` (Regla-1) | ✓ completado | `skills/story-analyze/evals/evals.json` |
| T004 | `version` 1.4.0, `description` con STORY-214, JSON sin BOM, IDs únicos, inventario de evals con código 0 | ✓ completado | `skills/story-analyze/evals/evals.json` |
| T005 | Paso 0 con `CLI_ROOT` y template de épica en `## Entrada` | ✓ completado | `skills/story-analyze/SKILL.md` |
| T006 | Paso 2: reglas `Regla-N` y ámbito comparado | ✓ completado | `skills/story-analyze/SKILL.md` |
| T007 | Paso 5b: bloque «Exclusiones de la épica» por clave | ✓ completado | `skills/story-analyze/SKILL.md` |
| T008 | Paso 5c: pregunta, definición de «abordar», evidencia clara y formato del detalle | ✓ completado | `skills/story-analyze/SKILL.md` |
| T009 | Correlación 4: un D WARNING por elemento abordado, nunca ERROR | ✓ completado | `skills/story-analyze/SKILL.md` |
| T010 | Viñeta en «Qué hace este skill» | ✓ completado | `skills/story-analyze/SKILL.md` |
| T011 | Fila en «Manejo de errores» | ✓ completado | `skills/story-analyze/SKILL.md` |
| T012 | Sin U+FEFF ni CR; `grep -c "## Fuera de alcance"` = 0; `fuera-de-alcance` en el Paso 5b | ✓ completado | — |
| T013 | Revisión de F-1…F-5 y de D = WARNING en la tabla de severidad | ✓ completado | `skills/story-analyze/SKILL.md` (aclaración «Solo si `epic.md` existe» en 5b, F-5) |
| T014 | `npm test` y `npm run verify:repository` | ✓ completado (con nota) | — |
| T015 | `graphify update .` | ✓ completado | `graphify-out/` |
| T016 | Proponer `npm run test:eval -- story-analyze` | ✓ completado | — |

### Nota sobre T014

- `npm test`: 615/615, código 0.
- `npm run verify:repository`: código 1 en el paso «pruebas deterministas» por un único test de rendimiento, `S097-UT-011 check: docs/ de este repositorio en menos de 5 s` (`test/memory-system.test.js:894`), que tardó 6832 ms y 7077 ms en dos ejecuciones del gate. Ejecutado aislado pasa (4910 ms, al borde del límite). Esta historia no toca `docs/` ni `memory-system`: el fallo es de tiempo de ejecución del entorno, previo a este cambio.
- El gate es fail-fast, así que los 13 pasos restantes se ejecutaron uno a uno: sintaxis, layout fijo, perfiles, runtimes, configuración YAML, inventario de evals, contrato de validación, enlaces, cadena de suministro, workflow de seguridad, release, `npm pack --dry-run` y smoke del tarball; todos con código 0.

---

## Cumplimiento DoD — Fase IMPLEMENT

| # | Criterio | Estado | Evidencia / Justificación |
|---|---|---|---|
| 1 | Todos los escenarios Gherkin de `story.md` pasan | ⚠️ | AC-1 y AC-2 cubiertos por TC-012…TC-016; son evals con LLM que ejecuta el humano (`npm run test:eval -- story-analyze`) |
| 2 | Criterios no funcionales verificados | ✓ | La historia no declara criterios no funcionales |
| 3 | El comportamiento coincide con `design.md` | ✓ | Paso 0, Entrada, Paso 2, 5b, 5c, Correlación 4, Qué hace y Manejo de errores según D-1…D-6; tabla de severidad y veredicto sin cambios |
| 4 | Sin regresiones | ⚠️ | `npm test` 615/615; los evals TC-001…TC-011 requieren ejecución con LLM |
| 5 | Convenciones de `constitution.md` | ✓ | Español, Markdown, contrato por claves de §9 sin título literal |
| 6 | Sin código comentado ni `TODO` | ✓ | Cambios solo en Markdown y JSON, sin `TODO` |
| 7 | Sin variables, imports ni funciones sin usar | ✓ | No se cambió código |
| 8 | Linter y formateador | ✓ | `verify-syntax` código 0; `evals.json` reescrito con `JSON.stringify(…, null, 2)`, mismo formato |
| 9 | Sin dependencias nuevas | ✓ | `package.json` sin cambios |
| 10 | `skill-master` para skills nuevos | ⚠️ no aplica | No se crea ningún skill |
| 11 | Ruta de skill nuevo en `files` de `package.json` | ⚠️ no aplica | No se crea ningún skill |
| 12 | [[gr-ai-security-checklist]] | ✓ | El skill sigue siendo de solo lectura; el contenido de `epic.md` se trata como datos a comparar |
| 13 | [[gr-code-security-checklist]] | ✓ | Sin código ni secretos |
| 14 | [[gr-skill-creation-checklist]] | ✓ | `SKILL.md` en 784 líneas (< 1000), frontmatter sin cambios, evals ampliados primero |
| 15 | Skills críticos con `evals/evals.json` | ✓ | TC-001…TC-016; `verify-eval-inventory` código 0 |
| 16 | Evals ejecutados automáticamente (los que necesitan LLM los corre el humano) | ⚠️ | TC-012…TC-016 requieren LLM; propuestos al humano |
| 17 | `tasks.md` con todas las tareas `[x]` | ✓ | 16/16 |
| 18 | README o docs actualizados si cambian contratos | ✓ | Cambio interno del contrato del skill; `README.md` no describe los pasos de `story-analyze` (D-5) |
| 19 | Decisiones no previstas en `design.md` | ✓ | Ninguna; la aclaración de 5b explicita F-5 del diseño |
| 20 | CHANGELOG si aplica | ⚠️ | Se escribe al liberar la épica (`/epic-ship`) |
| 21 | Build de CI pasa | ⚠️ | Ver «Nota sobre T014»: falla solo el test de tiempo S097-UT-011, ajeno al cambio; el resto del gate pasa |
| 22 | Sin secrets ni credenciales | ✓ | Ninguno |
| 23 | Variables de entorno documentadas | ✓ | No se añaden |
| 24 | Despliegue reversible | ✓ | Cambio de texto en dos archivos, reversible con git |

**Resumen:** 17/24 criterios ✓ (7 ⚠️, 0 ❌)

⚠️ Checklist de épica no actualizado: STORY-214 no figura en la sección «Features/Historias» de `changes/EPIC-032-agrupar-historias-por-feature/epic.md`

---

## Nota sobre los Tests Generados

Esta historia cambia el contrato Markdown de `/story-analyze`: sus pruebas son los evals TC-012…TC-016 de `skills/story-analyze/evals/evals.json` (escritos antes del `SKILL.md`, principio 11), no tests unitarios.

Pasos recomendados:
1. Ejecutar `npm run test:eval -- story-analyze` (a criterio humano, por cuota)
2. Si algún caso falla, revisar el Paso 5b/5c del `SKILL.md`
3. Consultar `design.md` para verificar que la implementación respeta las interfaces definidas
