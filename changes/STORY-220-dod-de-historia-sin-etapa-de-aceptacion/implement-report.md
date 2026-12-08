---
type: implement-report
id: STORY-220
slug: STORY-220-dod-de-historia-sin-etapa-de-aceptacion-implement-report
title: "Implement Report: DoD de historia sin etapa de aceptación"
story: STORY-220
created: 2026-12-08
updated: 2026-12-08
---

# Reporte de Implementación: DoD de historia sin etapa de aceptación

## Resumen

| Métrica | Valor |
|---|---|
| Historia | STORY-220 |
| Total de tareas | 25 |
| Tareas completadas | 25 |
| Tareas bloqueadas | 0 |
| Tareas omitidas (ya completadas antes) | 1 (T001, ejecución anterior) |
| Fecha de implementación | 2026-12-08 |

**Estado:** ✅ Implementación completa

---

## Tabla de Estado por Tarea

| ID | Descripción | Estado | Archivos generados |
|---|---|---|---|
| T001 | Precondición: STORY-219 implementada (sin `skills/story-acceptance/`, sin `ACCEPTANCE/DONE` en `SKILL.md` de `story-delivery`, sin fila de `story-acceptance` en E2E-002) | ✓ completado (ejecución anterior) | — |
| T002 | Pruebas de la tabla de etapas en rojo (STAGE_SLUGS, UT-001/002/005, IT-002/003/008) | ✓ completado | `test/dod-story.test.js` |
| T003 | Pruebas del legado y del mapeo (UT-018c/018e/019, UT-019b nueva, UT-023) | ✓ completado | `test/dod-story.test.js` |
| T004 | Retirar `acceptance` de `DOD_STAGES` | ✓ completado | `skills/memory-system/scripts/dod-story.js` |
| T005 | Quitar la sección `ACCEPTANCE` de los fixtures (D-02) | ✓ completado | `skills/memory-system/examples/dod-{monolithic,legacy,custom}/…` |
| T006 | `dod-rules.md`: tabla, transición, tokens, nota del legado | ✓ completado | `skills/memory-system/references/dod-rules.md` |
| T007 | Evals de `memory-system`: seis `[CREADO]`, `creados: 6` | ✓ completado | `skills/memory-system/evals/evals.json` |
| T008 | Quitar `acceptance:` de `sddf.config.yaml` y sus plantillas | ✓ completado | `sddf.config.yaml`, `skills/sddf-init/assets/sddf.config.yaml.{template,example}` |
| T009 | Suite DoD en verde | ✓ completado | — |
| T010 | Prueba de `sddf-constitution` en rojo + UT-003 (cinco plantillas) | ✓ completado | `test/sddf-constitution.test.js` |
| T011 | `git rm` de la plantilla retirada | ✓ completado | `skills/sddf-constitution/assets/dod-story/dod-story-acceptance.md` |
| T012 | SKILL.md de `sddf-constitution`: cinco etapas, salida | ✓ completado | `skills/sddf-constitution/SKILL.md` |
| T013 | README y evals de `sddf-constitution` | ✓ completado | `skills/sddf-constitution/{README.md,evals/evals.json}` |
| T014 | Informe de ejemplo de `sddf-init` sin la sexta plantilla | ✓ completado | `skills/sddf-init/SKILL.md` |
| T015 | `docs/guardrails/README.md`: lista de skills, tabla, cinco etapas, subsección «Aceptación del PO en el DoD de entrega» | ✓ completado | `docs/guardrails/README.md` |
| T016 | `git rm` del guardrail; índice deprecado sin la etapa retirada | ✓ completado | `docs/guardrails/dod-story-acceptance.md`, `docs/guardrails/dod-story-checklist.md` |
| T017 | Regenerar el índice de la wiki | ✓ completado | `docs/index.md` |
| T018 | DoD de entrega intacto y sin la nota | ✓ completado | — |
| T019 | README de `story-delivery`: `VERIFY/DONE`, `story-verify`, `--force` | ✓ completado | `skills/story-delivery/README.md` |
| T020 | README de `story-delivery`: fila de bloqueo del PO y sección `## Aceptación del PO` | ✓ completado | `skills/story-delivery/README.md` |
| T021 | Trazabilidad AC-2/AC-4 en este reporte | ✓ completado | `implement-report.md` |
| T022 | NFR-1: sin literal `dod-story-acceptance` en los árboles del gate | ✓ completado | — |
| T023 | UTF-8 sin BOM en los 22 archivos modificados/creados | ✓ completado | — |
| T024 | Suite completa | ✓ completado (625/625) | — |
| T025 | Gate del repositorio + `graphify update .` | ✓ completado | `graphify-out/` |

---

## Trazabilidad AC-2 y AC-4 (D-05, V-9)

AC-2 no cambia código: su evidencia es la traza del criterio literal por la tabla 4a del Paso 4 de
`skills/story-delivery/SKILL.md`. El criterio que el equipo agrega al final de
`docs/guardrails/dod-story-deliver.md` es:

```text
- [ ] El Product Owner aceptó la historia contra sus criterios de aceptación
```

Clasificación por la tabla 4a (primera fila que coincide):

| Fila | Señal | ¿Coincide? |
|---|---|---|
| 1 | Exige el paquete publicado o el incremento desplegado | No: el texto no cita publicación ni despliegue |
| 2 | Cita un comando ejecutable entre backticks | No: no hay backticks ni comando |
| 3 | Cita un archivo o campo del repo | No: no hay ruta ni campo |
| 4 | Ninguna de las anteriores → `confirmación` | **Sí: cae en la fila 4** |

Comportamiento resultante (Paso 4b, `confirmación` y Paso 5):

- El skill pregunta `¿Se cumple «El Product Owner aceptó la historia contra sus criterios de aceptación»? (s/n)`.
- «n» → ❌ (no es cancelación: es un incumplido).
- Con `enforcement: error` (frontmatter de `dod-story-deliver.md`), el Paso 5 detiene la entrega listando
  los incumplidos, sin pedir la confirmación final y **sin escribir `story.md`**.
- `--force` es el único override: omite el DoD incumplido con aviso, deja el override en
  `delivery-report.md` y conserva la confirmación final.

AC-4 es el mismo escenario como cierre del contrato de salida: la ejecución de punta a punta es
**SMOKE-3 de EPIC-033** («Aceptación del PO en el DoD de entrega»), la ejecuta `/epic-validate --mode manual`
y la registra `/story-verify` con STORY-219 al menos en `VERIFY/DONE` (nota de `story.md`, «Orden de VERIFY
(SMOKE-3)»): esa `verify-report.md` es la evidencia que toma el gate de la épica.

---

## Deriva previa del índice (D-07)

`docs/index.md` estaba generado antes de que varias historias se archivaran; T017 lo regeneró y arrastró
la deriva (D-07: «revisar el diff y anotarlo»):

- Entradas nuevas de épicas y historias archivadas: `EPIC-031` (con `intent.md`, `test-plan.md` y el smoke
  report `SMOKE-4`), `EPIC-032`, `STORY-201`…`STORY-216` y `EPIC-033` en «Épicas» y «Historias de usuario».
- `domains/glossary.md` (⚠️ sin frontmatter) y conteos de nodos (486 → 517).
- `updated:` de `docs/index.md` y de `docs/requirements/index.md` (2026-11-28 → 2026-12-08).
- Causa raíz corregida: el template archivado
  `changes/archive/2026-11-28-STORY-201-template-historia-narrativa-contexto-reglas/story-new-template.md`
  llevaba un comentario inline en la línea `slug:` que rompía el detector `PLACEHOLDER_SLUG` del índice y
  generaba un wikilink roto (`verify:links`). Se retiró solo ese comentario: el archivo ahora se renderiza
  como los demás templates (`⚠️ slug placeholder`), sin wikilink.

---

## Cumplimiento DoD — Fase IMPLEMENT

| # | Criterio | Estado | Evidencia / Justificación |
|---|---|---|---|
| 1 | Todos los escenarios Gherkin de `story.md` pasan | ✓ | AC-1: suite `node --test` 625/625 + NFR-1 (grep exit 1). AC-2/AC-4: traza D-05 (arriba) + SMOKE-3 de EPIC-033 en `epic-validate`. AC-3: greps de T015/T018/T020 |
| 2 | Los criterios no funcionales están verificados | ✓ | NFR-1: `git grep -n "dod-story-acceptance" -- skills scripts test docs/guardrails sddf.config.yaml` → exit 1. NFR-2: `npm test` 625/625 y `npm run verify:repository` → exit 0 |
| 3 | El comportamiento coincide con `design.md` | ✓ | D-01…D-07 aplicados en orden; el comportamiento legado (clave «etapa desconocida», sección `[NO MIGRADO]`) queda fijado por UT-018c/UT-023 |
| 4 | No hay regresiones | ✓ | Suite completa 625/625 (unit, eval runner, installer) |
| 5 | El código sigue las convenciones de `constitution.md` | ✓ | Ediciones quirúrgas sobre archivos existentes; sin estilo nuevo |
| 6 | Sin código comentado ni `TODO` sin issue | ✓ | Solo retiradas; sin comentarios nuevos |
| 7 | Sin variables, imports ni funciones sin usar | ✓ | Solo retiradas de tablas/configs; sin símbolos huérfanos |
| 8 | Pasa linter y formateador sin errores | ✓ | `verify:repository` (sintaxis Node + gates deterministas, el mismo gate de `quality.yml`) → exit 0; el repo no declara linter/formateador aparte |
| 9 | Sin dependencias nuevas | ✓ | `package.json` sin cambios |
| 10 | `skill-master` para skills nuevos | ⚠️ n/a | No se creó ningún skill |
| 11 | Skill nuevo incluido en `files` de `package.json` | ⚠️ n/a | No se creó ningún skill |
| 12 | Se cumple `gr-ai-security-checklist` | ⚠️ n/a | Sin cambios en integraciones de IA ni prompts (docs, tests y tablas) |
| 13 | Se cumple `gr-code-security-checklist` | ✓ | Sin secrets ni credenciales en los cambios |
| 14 | Se cumple `gr-skill-creation-checklist` | ⚠️ n/a | No se creó ningún skill |
| 15 | Los skills críticos tienen `evals/evals.json` | ✓ | Inventario de evals verificado por el gate (42 skills, 0 excepciones) |
| 16 | Se ejecutaron los casos de prueba; evals con LLM los corre el humano | ✓ | `npm test` 625/625; `npm run test:eval` a criterio humano (AGENTS.md) |
| 17 | `tasks.md` con todas las tareas `[x]` | ✓ | 25/25 |
| 18 | README o docs actualizados al cambiar contratos | ✓ | T012–T020: SKILL/README/evals de `sddf-constitution` y `sddf-init`, `docs/guardrails/README.md`, README de `story-delivery` |
| 19 | Decisiones no previstas documentadas en `design.md` | ⚠️ | La única reparación no prevista (comentario inline del `slug:` del template archivado) queda anotada en «Deriva previa del índice» arriba; no es una decisión de diseño |
| 20 | CHANGELOG actualizado si aplica | ⚠️ n/a | El bloque de CHANGELOG de EPIC-033 lo escribe `/epic-ship` (dueño: la épica) |
| 21 | El build de CI pasa | ✓ | `verify:repository` (el mismo gate de `quality.yml`) → exit 0 |
| 22 | Sin secrets expuestos | ✓ | Revisión de diff; sin credenciales |
| 23 | Variables de entorno documentadas | ⚠️ n/a | Sin variables nuevas |
| 24 | El despliegue puede revertirse | ✓ | Vía git: `git revert`/restore del conjunto de archivos |

**Resumen:** 18/24 criterios ✓, 6 ⚠️ n/a, 0 ❌ — con `enforcement: error` la transición a
`IMPLEMENT/DONE` no está bloqueada.

---

## Nota sobre los Tests Generados

Los tests ajustados (`test/dod-story.test.js`, `test/sddf-constitution.test.js`) ya se ejecutaron en la
suite completa: 625/625. Los evals que necesitan LLM (`skills/*/evals/evals.json`) no se ejecutan en esta
etapa: los corre el humano a criterio de cuota (AGENTS.md).
