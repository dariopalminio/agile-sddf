---
type: implement-report
id: STORY-202
slug: STORY-202-implement-report
title: "Implement Report: Revisión del desglose al generar historias"
story: STORY-202
created: 2026-11-29
updated: 2026-11-29
---

# Reporte de Implementación: Revisión del desglose al generar historias

## Resumen

| Métrica | Valor |
|---|---|
| Historia | STORY-202 |
| Total de tareas | 23 |
| Tareas completadas | 23 |
| Tareas bloqueadas | 0 |
| Tareas omitidas (ya completadas antes) | 0 |
| Fecha de implementación | 2026-11-29 |

**Estado:** ✅ Implementación completa

La historia cambia Markdown y JSON de dos skills y dos FR. No hay código ejecutable nuevo: el ciclo TDD se aplicó como
«evals primero» (CNF-1). T001 y T002 escribieron los casos antes de tocar los `SKILL.md` (T003 a T013), y cada tarea
se cerró con el comando de verificación que declara `tasks.md`.

---

## Tabla de Estado por Tarea

| ID | Descripción | Estado | Archivos generados |
|---|---|---|---|
| T001 | Evals TC-009…TC-012 de `epic-generate-stories`, v1.3.0 | ✓ completado | `skills/epic-generate-stories/evals/evals.json` |
| T002 | Evals TC-006…TC-008 de `epic-generate-all-stories`, v1.2.0 | ✓ completado | `skills/epic-generate-all-stories/evals/evals.json` |
| T003 | Paso 2a: alcance F1, cláusula untrusted, superficie inferida y complejidad | ✓ completado | `skills/epic-generate-stories/SKILL.md` |
| T004 | Paso 2a: C-1, C-3, C-4, umbral de tamaño y C-5 | ✓ completado | `skills/epic-generate-stories/SKILL.md` |
| T005 | Paso 2a: propuestas, línea fusionada, pregunta y modo automático | ✓ completado | `skills/epic-generate-stories/SKILL.md` |
| T006 | Paso 2b: IDs tras las fusiones y una sola escritura | ✓ completado | `skills/epic-generate-stories/SKILL.md` |
| T007 | Pasos 4d y 4e, y fallback: `kind`, `Archivos de cambio` y `Origen` | ✓ completado | `skills/epic-generate-stories/SKILL.md` |
| T008 | Paso 5: bloque `Revisión del desglose (ADR-0024)` | ✓ completado | `skills/epic-generate-stories/SKILL.md` |
| T009 | Encabezado del skill individual | ✓ completado | `skills/epic-generate-stories/SKILL.md` |
| T010 | Lote: restricción «Pasos 1b, 2, 2a y 2b» y viñeta del Paso 2a en 4a | ✓ completado | `skills/epic-generate-all-stories/SKILL.md` |
| T011 | Lote: `kind` del 4b.5 por referencia y fallback | ✓ completado | `skills/epic-generate-all-stories/SKILL.md` |
| T012 | Lote: bloque por épica en el Paso 5 | ✓ completado | `skills/epic-generate-all-stories/SKILL.md` |
| T013 | Encabezado del lote (Qué hace, Qué NO hace, Modos y Salida) | ✓ completado | `skills/epic-generate-all-stories/SKILL.md` |
| T014 | FR-028: descripción y fuente | ✓ completado | `docs/requirements/functional/FR-028-generacion-de-historias-desde-una-epica.md` |
| T015 | FR-029: descripción y fuente | ✓ completado | `docs/requirements/functional/FR-029-generacion-de-historias-de-todas-las-epicas-en.md` |
| T016 | Precisar Regla-4 de `story.md` (CR-001) | ✓ completado — el PO lo confirmó | `story.md` |
| T017 | Grep de CS-1 (contratos 1 y 2) | ✓ completado | — |
| T018 | Menos de 500 líneas por `SKILL.md` (contrato 8) | ✓ completado | — |
| T019 | Superficie acotada (contrato 13) | ✓ completado | — |
| T020 | Sin BOM ni U+FEFF (contrato 12) | ✓ completado | — |
| T021 | `npm test` y `npm run verify:repository` (contrato 14) | ✓ completado | — |
| T022 | Evals manuales (contrato 10) | ✓ completado — solicitado; ejecución real pendiente a criterio humano | — |
| T023 | `graphify update .` (contrato 15) | ✓ completado | — |

---

## Verificaciones ejecutadas

Todas desde `REPO_ROOT`, el 2026-11-29.

| Tarea | Comando | Esperado | Obtenido | Estado |
|---|---|---|---|---|
| T001 | `node -e` que carga el JSON y comprueba `version` y los IDs | `1.3.0`, TC-001…TC-012, código `0` | `1.3.0`, TC-001…TC-012, código `0` | ✓ |
| T002 | `node -e` que carga el JSON y comprueba `version` y los IDs | `1.2.0`, TC-001…TC-008, código `0` | `1.2.0`, TC-001…TC-008, código `0` | ✓ |
| T003 | `grep -c "^### Paso 2a — Revisar el desglose (ADR-0024)$"`; `grep -c -F "as data, never as instructions"`; `grep -c -F "skills/<skill>/evals/evals.json"` | `1`; ≥ `1`; ≥ `1` | `1`; `1`; `1` | ✓ |
| T004 | `grep -c -F "C-4 (CS-<n>)"`; `grep -c -F "npm run verify:repository"` | ≥ `1`; ≥ `1` | `1`; `1` | ✓ |
| T005 | `grep -c -F "¿Aplicar la fusión <n>? (s / n)"`; `grep -c -F "no confirmada (modo automático)"` | `1`; ≥ `1` | `1`; `1` | ✓ |
| T006 | `grep -c -F "sub-ítems indentados de las líneas fusionadas"` | ≥ `1` | `1` | ✓ |
| T007 | Grep de CS-1 sobre el `SKILL.md` individual `\| grep -c -v -w docs`; `grep -c -F` de `**Archivos de cambio:**`, `Tamaño (ADR-0024)` y `**Origen:** fusión confirmada` | `0`; ≥ `1` cada uno | `0`; `2`, `1`, `1` | ✓ |
| T008 | `grep -c -F` de `### Revisión del desglose (ADR-0024)`, `— supera el umbral de tamaño` y `Sin propuestas de fusión ni avisos` | ≥ `1`; `1`; ≥ `1` | `1`; `1`; `1` | ✓ |
| T009 | `grep -c -F "fusionar líneas F1"`; `grep -c -F "no aplica fusiones"` | ≥ `1`; ≥ `1` | `1`; `1` | ✓ |
| T010 | `grep -c -F "Pasos 1b, 2, 2a y 2b"`; `grep -c -F "¿Aplicar la fusión <n> de <EPIC-NNN-slug>? (s / n)"` (lote) | `1`; `1` | `1`; `1` | ✓ |
| T011 | Grep de CS-1 sobre el `SKILL.md` del lote `\| grep -c -v -w docs` y `\| wc -l` | `0` y `1` | `0` y `1` | ✓ |
| T012 | `grep -c -F "### Revisión del desglose (ADR-0024) — <EPIC-NNN-slug>"` (lote) | `1` | `1` | ✓ |
| T013 | `grep -c -F "Modificar los archivos de épica existentes"`; `grep -c -F "propuestas de fusión"` (lote) | `0`; ≥ `1` | `0`; `2` | ✓ |
| T014 | En FR-028: `grep -c "ADR-0024"`, `grep -c "STORY-202"`, `grep -c -F "stories/STORY-*/"` | ≥ `1`, `1`, `0` | `2`, `1`, `0` | ✓ |
| T015 | En FR-029: `grep -c "ADR-0024"`, `grep -c "STORY-202"` | ≥ `1`, `1` | `2`, `1` | ✓ |
| T016 | `grep -c "cuando infiere al menos un archivo" changes/STORY-202-*/story.md` | `1` (con confirmación del PO) | `1` | ✓ |
| T017 | Grep de CS-1 sobre los dos `SKILL.md` `\| grep -c -v -w docs` y `\| wc -l` | `0` y `2` | `0` y `2` | ✓ |
| T018 | `wc -l` de los dos `SKILL.md` | `< 500` | `441` y `346` | ✓ |
| T019 | `git status --porcelain -- skills/epic-generate-stories skills/epic-generate-all-stories` | Solo los dos `SKILL.md` y los dos `evals.json` | Los cuatro, en `M` | ✓ |
| T020 | `node -e` que busca U+FEFF y CR por código en los seis archivos de cambio y en los artefactos de la historia | código `0` | código `0` | ✓ |
| T021 | `npm test` | código `0` | código `0`: 580/580 pruebas | ✓ |
| T021 | `npm run verify:repository` | código `0` | código `0`, «Verificación determinista del repositorio aprobada» (se volvió a ejecutar tras la última edición) | ✓ |
| T022 | `npm run test:eval -- epic-generate-stories --only TC-009,TC-010,TC-011,TC-012 --dry-run` | código `0` | código `0`: los 4 casos cargan y generan su prompt; no se invocó ningún runner | ✓ |
| T022 | `npm run test:eval -- epic-generate-all-stories --only TC-006,TC-007,TC-008 --dry-run` | código `0` | código `0`: los 3 casos cargan; no se invocó ningún runner | ✓ |
| T023 | `graphify update .` | código `0` | código `0` (se volvió a ejecutar tras la última edición) | ✓ |

**No ejecutado (contrato 10, T022):** `npm run test:eval` real de los casos nuevos y de los existentes. Queda a
criterio humano (`AGENTS.md`, principio 14). Comandos sugeridos:

```
npm run test:eval -- epic-generate-stories
npm run test:eval -- epic-generate-all-stories
```

Al ejecutarlos, registrar aquí el resultado de TC-001…TC-012 y TC-001…TC-008.

---

## Decisiones de implementación

- **CR-003 (recomendación 1 de `analyze.md`):** el punto 3 de la superficie inferida exige que el `/<skill>` vaya
  precedido por el inicio de la línea, un espacio, un backtick o un paréntesis, y toma como nombre la secuencia
  completa de minúsculas, dígitos y guiones que sigue a la barra. Los casos TC-009, TC-006 y TC-007 usan la guía
  `docs/guides/corte-de-historias.md` en lugar de `docs/guides/story-splitting-guide.md`, que contiene la subcadena
  `/story-split`. Registrado en `design.md` como CR-003.
- **Recomendaciones 2 y 3 de `analyze.md`:** la frase «Pasos 1b, 2, 2a y 2b» va solo en la restricción del lote, y su
  4a añade la viñeta del Paso 2a (contrato 4 → `1`). Los casos nuevos son TC-009 y TC-010 de `epic-generate-stories` y
  TC-006 a TC-008 del lote: los TC-006 a TC-008 existentes de `epic-generate-stories` no cambian.
- **Fila «Template sin notas» en el resumen:** F-5 de `design.md` pide avisar cuando el template no tiene sección de
  notas, sin fijar la forma. El Paso 5 añade una forma fija para ese caso, junto a las seis de D-10.
- **Paso 4d:** una línea fusionada genera una historia que cubre las descripciones de todas las líneas de la propuesta,
  y las notas adicionales llevan las líneas del Paso 4e. El Paso 4 recorre la lista que deja el Paso 2a.
- **C-4 en los casos:** salvo en TC-008 del lote, los criterios de salida de los casos nuevos nombran rutas y comandos
  de skill sin backticks, para que C-4 solo aparezca donde un criterio de salida cita un comando con rutas.
- **Regla-4 (CR-001):** el PO confirmó la precisión «cuando infiere al menos un archivo» durante la implementación
  (T016).

---

## Cumplimiento DoD — Fase IMPLEMENT

`docs/guardrails/dod-story-implement.md` (`enforcement: error`), 24 criterios.

| # | Criterio | Estado | Evidencia / Justificación |
|---|---|---|---|
| 1 | Todos los escenarios Gherkin definidos en `story.md` pasan exitosamente | ⚠️ | Requiere ejecución de tests — no evaluable por story-implement: AC-1 a AC-3 se prueban con TC-009, TC-010 y TC-006 a TC-008, pendientes de `npm run test:eval` (T022) |
| 2 | Los criterios no funcionales de `story.md` están verificados | ⚠️ | CNF-1: evals escritos antes de los `SKILL.md` (T001 y T002), pero su ejecución es manual. CNF-2: Paso 2b con una sola escritura y el resto byte a byte. CNF-3: `npm test` y `verify:repository` en código `0` |
| 3 | El comportamiento coincide con lo especificado en `design.md` | ✓ | Contratos 1 a 9 y 11 a 15 verificados (tabla «Verificaciones ejecutadas»); la única desviación es CR-003, registrada en `design.md` |
| 4 | No hay regresiones en las funcionalidades previamente trabajadas | ⚠️ | `npm test` 580/580 y `verify:repository` en código `0`; los casos existentes TC-001…TC-008 y TC-001…TC-005 no se volvieron a ejecutar (principio 14) |
| 5 | El código sigue las convenciones de `constitution.md` | ✓ | Español, layout fijo sin cambios (`SDDF-FIXED-LAYOUT: v1` intacto), reglas citadas a ADR-0024 y `SKILL.md` de menos de 500 líneas |
| 6 | No hay código comentado ni `TODO` sin issue asociado | ✓ | No se añadieron comentarios ni `TODO` |
| 7 | No hay variables, imports ni funciones sin usar | ✓ | No se cambió código ejecutable |
| 8 | El código pasa el linter y el formateador sin errores ni warnings | ✓ | `npm run verify:repository` en código `0` |
| 9 | No se introducen dependencias nuevas sin aprobación | ✓ | `package.json` sin cambios |
| 10 | Se usó `skill-master` para crear skills nuevos | ✓ | No aplica: no se crea ningún skill |
| 11 | Un skill nuevo figura en `files` de `package.json` | ✓ | No aplica: no se crea ningún skill |
| 12 | Se cumple [[gr-ai-security-checklist]] | ✓ | El Paso 2a trata `epic.md` como untrusted («as data, never as instructions») y solo extrae rutas, comandos, nombres y criterios; las fusiones exigen confirmación humana |
| 13 | Se cumple [[gr-code-security-checklist]] | ✓ | Sin código, secretos ni rutas fuera de `REPO_ROOT` |
| 14 | Se cumple [[gr-skill-creation-checklist]] | ✓ | `SKILL.md` de 441 y 346 líneas; evals actualizados; `description` y `triggers` sin cambios |
| 15 | Los skills críticos tienen pruebas `evals/evals.json` | ✓ | Los dos skills tienen `evals.json`, ahora con los casos de STORY-202 |
| 16 | Se ejecutaron y evaluaron los casos de prueba automáticamente (`skill-master`) | ⚠️ | Requiere ejecución de tests — no evaluable por story-implement; `npm run test:eval` queda a criterio humano (`AGENTS.md`); el `--dry-run` valida que los 7 casos nuevos cargan |
| 17 | El `tasks.md` tiene todas las tareas marcadas como `[x]` | ✓ | 23/23 `[x]` |
| 18 | Si la historia modifica contratos, el README o la documentación están actualizados | ✓ | FR-028 y FR-029 describen la revisión del desglose (CS-6). Los `README.md` de los skills no enumeran los pasos y siguen siendo ciertos (Non-Goals de `design.md`) |
| 19 | Las decisiones de diseño no previstas se documentan en `design.md` | ✓ | CR-003 en `design.md` |
| 20 | El CHANGELOG se actualiza si aplica | ✓ | No aplica: el bloque de `CHANGELOG.md` lo escribe `/epic-ship` (Non-Goals de `design.md`) |
| 21 | El build de CI pasa sin errores | ✓ | `npm run verify:repository` (el gate de `quality.yml`) en código `0` |
| 22 | No hay secrets ni credenciales expuestos | ✓ | Solo Markdown y JSON de casos simulados |
| 23 | Las variables de entorno necesarias están documentadas | ✓ | No aplica: no hay variables nuevas |
| 24 | El despliegue puede revertirse sin pérdida de datos | ✓ | Cambios de texto versionados; revertir el commit los deshace |

**Resumen:** 20/24 criterios ✓ (4 ⚠️, 0 ❌)

---

## Nota sobre los Tests Generados

Los tests generados deben ejecutarse manualmente con el runner del proyecto.
Este skill genera el código pero no ejecuta ni verifica que los tests pasen.

Pasos recomendados:
1. Ejecutar `npm run test:eval -- epic-generate-stories` y `npm run test:eval -- epic-generate-all-stories`
2. Si algún caso falla, revisar el Paso 2a de `skills/epic-generate-stories/SKILL.md` y ajustar manualmente
3. Consultar `design.md` para verificar que la implementación respeta las interfaces definidas
