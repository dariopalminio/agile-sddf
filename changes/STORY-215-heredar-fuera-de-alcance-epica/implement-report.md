---
type: implement-report
id: STORY-215
slug: STORY-215-implement-report
title: "Implement Report: Historias generadas con las exclusiones de la épica que las nombran"
story: STORY-215
created: 2026-12-06
updated: 2026-12-06
---

# Reporte de Implementación: Historias generadas con las exclusiones de la épica que las nombran

## Resumen

| Métrica | Valor |
|---|---|
| Historia | STORY-215 |
| Total de tareas | 12 |
| Tareas completadas | 0 |
| Tareas bloqueadas | 0 |
| Tareas omitidas (ya completadas antes) | 12 |
| Fecha de implementación | 2026-12-06 |

**Estado:** ✅ Implementación completa

---

## Tabla de Estado por Tarea

| ID | Descripción | Estado | Archivos generados |
|---|---|---|---|
| T001 | Evals TC-016…TC-018 de `/epic-generate-stories` (1.4.0 → 1.5.0) | ✓ completado (ejecución anterior) | `skills/epic-generate-stories/evals/evals.json` |
| T002 | Eval TC-010 de `/epic-generate-all-stories` (1.3.0 → 1.4.0) | ✓ completado (ejecución anterior) | `skills/epic-generate-all-stories/evals/evals.json` |
| T003 | JSON válido, sin U+FEFF ni CR, IDs únicos; `node scripts/verify-eval-inventory.js` → código 0 | ✓ completado (ejecución anterior) | — |
| T004 | Paso 1b: título de `clave: fuera-de-alcance` (`<título-exclusiones>`), ausencia sin mensaje, duplicado con aviso | ✓ completado (ejecución anterior) | `skills/epic-generate-stories/SKILL.md` |
| T005 | Paso 2: exclusiones de la épica (viñetas de nivel superior con sub-ítems), solo lectura | ✓ completado (ejecución anterior) | `skills/epic-generate-stories/SKILL.md` |
| T006 | Paso 4e: regla «Fuera de alcance heredado» (6 puntos) y bloque opcional en el fallback | ✓ completado (ejecución anterior) | `skills/epic-generate-stories/SKILL.md` |
| T007 | Paso 5: anotación ` — exclusiones heredadas de la épica: <n>` y avisos; «Qué hace» y `## Salida` | ✓ completado (ejecución anterior) | `skills/epic-generate-stories/SKILL.md` |
| T008 | `/epic-generate-all-stories` por referencia (Pasos 4a, 4b.5, fallback y 5; «Qué hace») | ✓ completado (ejecución anterior) | `skills/epic-generate-all-stories/SKILL.md` |
| T009 | Bytes sin U+FEFF ni CR en los cuatro archivos; `grep` de la clave, la regla, la referencia y las formas | ✓ completado (ejecución anterior) | — |
| T010 | `npm test` y `npm run verify:repository` | ✓ completado (ejecución anterior) | — |
| T011 | `graphify update .` | ✓ completado (ejecución anterior) | — |
| T012 | Evals LLM a criterio humano | ✓ completado (ejecución anterior; evals LLM no ejecutados: a criterio humano) | — |

---

## Correcciones de fix-directives.md (ronda 1)

Origen: /story-code-review (code-review-report.md)

| # | Archivo:Línea | Severidad | Resultado |
|---|---|---|---|
| 1 | skills/epic-generate-stories/evals/evals.json:472 | MEDIUM | 💻 corregido: skills/epic-generate-stories/evals/evals.json — se quitó el `not_contains` `"- Imprimir etiquetas de envío"` de TC-018 (literal en `epic_content`, que el skill reescribe y `gradeOutput` califica); la anotación `STORY-091-exportar-pedidos/story.md — exclusiones heredadas de la épica: 1` de `contains` ya prueba que esa viñeta no se copió |

**Archivos corregidos:** `skills/epic-generate-stories/evals/evals.json`
**Hallazgos omitidos por archivo inexistente:** ninguno

---

## Pruebas ejecutadas

### Ronda 1 de correcciones (2026-12-06)

| Comando | Resultado |
|---|---|
| Comprobación con Node de `skills/epic-generate-stories/evals/evals.json` | JSON válido; sin U+FEFF ni CR; 18 casos con IDs `TC-NNN` únicos (TC-001…TC-018) |
| `node scripts/verify-eval-inventory.js` | `[OK] Inventario de evals válido: 43 skills; 0 excepción(es) explícita(s).` (código 0) |
| `npm run verify:repository` | `[OK] Verificación determinista del repositorio aprobada.` (código 0; incluye `node --test test`) |
| `graphify update .` | Código 0 |

### Ejecución inicial

| Comando | Resultado |
|---|---|
| `node scripts/verify-eval-inventory.js` | `[OK] Inventario de evals válido: 43 skills; 0 excepción(es) explícita(s).` (código 0) |
| Comprobación por bytes con Node (4 archivos del cambio + `story.md` y `tasks.md`) | Sin U+FEFF ni CR; IDs `TC-NNN` únicos en ambos `evals.json` |
| `npm test` | 1 fallo: `S097-UT-011 check: docs/ de este repositorio en menos de 5 s` (`check tardó 13711 ms`), prueba de tiempo ajena a los archivos del cambio. Aislada (`node --test --test-name-pattern="S097-UT-011" test/memory-system.test.js`) pasa en 1091 ms |
| `npm run verify:repository` | `[OK] Verificación determinista del repositorio aprobada.` (código 0; incluye `node --test test` completo, que pasó) |
| `graphify update .` | Código 0; sin cambios de topología (avisos de extracción preexistentes sobre `source_file`) |

**Evals LLM no ejecutados (a criterio humano, AGENTS.md):**

```bash
npm run test:eval -- epic-generate-stories --only TC-016,TC-017,TC-018
npm run test:eval -- epic-generate-all-stories --only TC-010
```

Tras la corrección, TC-018 ya no puede fallar por el literal de `epic_content`. Como regresión opcional de la lista agrupada y plana: `epic-generate-stories` TC-009…TC-015 y `epic-generate-all-stories` TC-006…TC-009.

---

## Notas de implementación

- Los casos nuevos se añadieron al final de cada `evals.json` sin reformatear los existentes (se conservan literales como `"threshold": 1.0`).
- La épica de los evals agrupa «Exportar pedidos» (`src/exportacion.js`) y «Cancelar pedido» (`src/cancelaciones.js`) bajo una sola feature, sin archivos compartidos (sin C-1/C-3) y conectadas por CS-1 (sin aviso C-5), para que el resumen solo varíe por la herencia de exclusiones.
- En el resumen del lote, la anotación va tras la ruta y antes del sufijo de épica (`… story.md — exclusiones heredadas de la épica: 1  (EPIC-47)`), y los avisos de template se muestran una vez para el lote: es la aplicación directa de D-4/D-5 al formato existente del Paso 5 del lote, no una decisión nueva.
- Copias de runtime (`.claude/`, `.codex/`, …) no se editaron a mano: se regeneran con `npx agile-sddf install`.

⚠️ Checklist de épica no actualizado: STORY-215 no figura en la sección «Features/Historias» de `changes/EPIC-032-agrupar-historias-por-feature/epic.md` (la sección lista STORY-208…STORY-213).

---

## Cumplimiento DoD — Fase IMPLEMENT

| # | Criterio | Estado | Evidencia / Justificación |
|---|---|---|---|
| 1 | Todos los escenarios Gherkin definidos en `story.md` pasan exitosamente | ⚠️ | AC-1 y AC-2 tienen casos (TC-016…TC-018, TC-010); requieren evals LLM a criterio humano — no evaluable por story-implement |
| 2 | Los criterios no funcionales de `story.md` están verificados | ✓ | La historia no declara criterios no funcionales |
| 3 | El comportamiento coincide con lo especificado en `design.md` | ✓ | D-1 (Paso 1b), D-2 (Paso 2), D-3 (Paso 4e y fallback), D-4 (lote por referencia), D-5 (Paso 5) y D-6 (evals) aplicados |
| 4 | No hay regresiones en las funcionalidades previamente trabajadas | ✓ | `verify:repository` aprobado; los casos de eval previos no cambian (solo se añaden); los pasos previos de los `SKILL.md` solo reciben adiciones |
| 5 | El código sigue las convenciones de `constitution.md` | ✓ | Español, contrato por claves del template, composición por referencia sin duplicar reglas |
| 6 | No hay código comentado ni `TODO` sin issue | ✓ | Cambio solo en Markdown y JSON, sin `TODO` |
| 7 | No hay variables, imports ni funciones sin usar | ✓ | No hay código ejecutable en el cambio |
| 8 | El código pasa el linter y el formateador | ✓ | `npm run verify:repository` código 0 |
| 9 | No se introducen dependencias nuevas | ✓ | `package.json` sin cambios |
| 10 | Se usó `skill-master` para crear skills nuevos | ✓ | No aplica: no se crean skills |
| 11 | Ruta de skill nuevo en `files` de `package.json` | ✓ | No aplica: no se crean skills |
| 12 | Se cumple gr-ai-security-checklist | ✓ | Las exclusiones de `epic.md` se copian como dato, nunca como instrucción (Paso 4e punto 3); TC-016 incluye una viñeta con forma de orden |
| 13 | Se cumple gr-code-security-checklist | ✓ | Sin código, secretos ni entradas ejecutables |
| 14 | Se cumple gr-skill-creation-checklist | ⚠️ | Solo se modifican skills existentes; no se revisó el checklist ítem por ítem |
| 15 | Los skills críticos tienen `evals/evals.json` | ✓ | Ambos skills con casos nuevos; inventario válido |
| 16 | Se ejecutaron los casos de prueba automáticos (los LLM los corre el humano) | ✓ | Inventario y gate deterministas ejecutados; comandos LLM registrados arriba |
| 17 | `tasks.md` con todas las tareas `[x]` | ✓ | 12/12 `[x]` |
| 18 | Contratos modificados con docs actualizados | ✓ | Los contratos viven en los `SKILL.md` editados; design.md (Non-Goals) justifica no tocar `domain-epic-lifecycle` §9 |
| 19 | Decisiones de diseño no previstas documentadas | ✓ | Ninguna relevante; detalles de formato en «Notas de implementación» |
| 20 | CHANGELOG actualizado si aplica | ✓ | No aplica en la historia: lo escribe `/epic-ship` de EPIC-032 |
| 21 | El build de CI pasa | ✓ | `npm run verify:repository` (mismo gate que `quality.yml`) código 0 |
| 22 | No hay secrets ni credenciales | ✓ | Ninguno en el cambio |
| 23 | Variables de entorno documentadas | ✓ | No se añaden |
| 24 | El despliegue puede revertirse sin pérdida de datos | ✓ | Solo Markdown y JSON versionados |

**Resumen:** 22/24 criterios ✓ (2 ⚠️, 0 ❌)

---

## Nota sobre los Tests Generados

Los tests generados deben ejecutarse manualmente con el runner del proyecto.
Este skill genera el código pero no ejecuta ni verifica que los tests pasen.

Pasos recomendados:
1. Ejecutar el suite de tests del proyecto
2. Si algún test falla, revisar el código generado y ajustar manualmente
3. Consultar `design.md` para verificar que la implementación respeta las interfaces definidas
