---
alwaysApply: false
type: tasks
id: STORY-203
slug: STORY-203-tamano-de-historia-conciliado-con-el-costo-de-la-epica-tasks
title: "Tasks: Tamaño de historia conciliado con el costo de la épica"
status: PLAN
substatus: IN-PROGRESS
parent: null
story: STORY-203
design: STORY-203
created: 2026-11-29
updated: 2026-11-29
related:
  - STORY-203-tamano-de-historia-conciliado-con-el-costo-de-la-epica
---

<!-- Referencias -->
[[STORY-203-tamano-de-historia-conciliado-con-el-costo-de-la-epica]]

Los comandos se ejecutan desde `REPO_ROOT`. Las referencias D-n y «contrato n» remiten a `design.md`. Ningún texto
nuevo en `skills/` o `docs/` usa «Aprobada» ni «APROBADA» (reglas L-1/L-2 de `verify-validation-contract.js`).

## 1. Precondición (CR-001)

- [x] T001 Comprobar que STORY-207 ya entregó la línea `Tamaño (ADR-0024)` en la plantilla. Si falta, detener la implementación e informarlo: esta historia no crea la línea (su escritor es STORY-207). Verificación: `grep -c -F "**Tamaño (ADR-0024):**" docs/templates/story-template.md` → `1` y `grep -F "**Tamaño (ADR-0024):**" docs/templates/story-template.md` contiene `escritor: autoría manual`. // AC-3, CNF-3

## 2. Evals primero (CNF-1)

- [x] T002 [P] En `skills/story-evaluation/evals/evals.json`, añadir TC-012 (umbral), TC-013 (decisión del PO), TC-014 (sin vía → `SPLIT`) y TC-015 (Esquema con 6 filas cuenta como un escenario) con las entradas, `contains` y `not_contains` de la tabla de D-11, `threshold: 0.9`, y subir la versión menor de `version`. Cada `description` empieza por `[STORY-203 AC-<n>]`. No tocar TC-001…TC-011. Verificación: `node -e` que carga el JSON y comprueba los ids TC-001…TC-015 sin duplicados → código `0`. // AC-1, AC-2, AC-4, CNF-1
- [x] T003 [P] En `skills/story-split/evals/evals.json`, añadir TC-004 (corte con dos hermanas con cambios locales en el mismo `SKILL.md`; el usuario responde `s`) y TC-005 (corte sin archivos compartidos → divide como hoy), con los `contains`/`not_contains` de D-11, y subir la versión menor. Cada `description` empieza por `[STORY-203 AC-3]` o `[STORY-203 Regla-4]`. Verificación: `node -e` que comprueba los ids TC-001…TC-005 → código `0`. // AC-3, CNF-1
- [x] T004 [P] En `skills/story-specify/evals/evals.json`, añadir TC-010 (reporte `NEEDS-REFINEMENT` con `S – Small: 1 / 5` y línea de conciliación por umbral) y TC-011 (historia con `Tamaño (ADR-0024): decisión del PO`), con los `contains`/`not_contains` de D-11, y subir la versión menor. No tocar TC-009. Verificación: `node -e` que comprueba los ids TC-001…TC-011 → código `0`. // AC-1, CNF-1

## 3. `/story-evaluation`

- [x] T005 En `skills/story-evaluation/SKILL.md`, «#### S – Small (Tamaño)»: aplicar D-5 (frase de señal primaria con «Un Esquema del escenario con `Ejemplos` cuenta como **un** escenario», cabecera `N° escenarios`, quitar «Tablas con ≥ 4 filas» de la fila de score 1 y añadir bajo la tabla la regla «baja S un nivel como máximo … nunca lleva S a 1 por sí sola»). Depende de T002. Verificación: `grep -c -F "incluyendo filas de Scenario Outline" skills/story-evaluation/SKILL.md` → `0`; `grep -c -F "nunca lleva S a 1 por sí sola" skills/story-evaluation/SKILL.md` → `1`. // AC-4 (Regla-3)
- [x] T006 En `skills/story-evaluation/SKILL.md`, después del Paso 3, añadir `### Paso 3b — Conciliar el tamaño (ADR-0024)`: solo con S = 1; detección de las líneas dentro de `## 🔗 Notas adicionales` (D-2, incluido el aviso de forma no válida); orden umbral → excepción → decisión del PO con el umbral `> 5 SKILL.md` o `> 20` archivos no índice, la lista de archivos índice y la cota superior de complejidad (D-3); y las tres formas literales de la línea de D-1, incluida la regla de escribirla también cuando decide la fila 2. Depende de T005. Verificación: `grep -c -F "### Paso 3b — Conciliar el tamaño (ADR-0024)" skills/story-evaluation/SKILL.md` → `1`; `grep -c -F "**Conciliación de tamaño (ADR-0024):** umbral — <n> SKILL.md y <m> archivos de cambio" skills/story-evaluation/SKILL.md` → `1`. // AC-1, AC-2 (Regla-1)
- [x] T007 En `skills/story-evaluation/SKILL.md`, aplicar D-4: reescribir la regla crítica 2 del Paso 3 con la salvedad de conciliación; cambiar la condición de la fila 3 del Paso 4 a «S – Small = 1 sin conciliación de tamaño (Paso 3b)», sin añadir filas ni cambiar las demás; y añadir al Paso 5 el ítem que escribe la línea de conciliación tras `**S – Small:** 1 / 5` y cita la vía en los comentarios de S. Actualizar el bullet «Emite un veredicto» de «Qué hace» si menciona la fila 3. Depende de T006. Verificación: `grep -c -F "S – Small = 1 sin conciliación de tamaño" skills/story-evaluation/SKILL.md` → ≥ `1`; la tabla del Paso 4 sigue teniendo 6 filas de datos (`sed -n '/^### Paso 4/,/^### Paso 5/p' skills/story-evaluation/SKILL.md | grep -c "^| [1-6] |"` → `6`). // AC-1, AC-2 (Regla-2), CNF-2
- [x] T008 En `skills/story-evaluation/assets/evaluation-output-template.md`, añadir tras `**S – Small:** {S} / 5` el marcador `{conciliacion_tamano}` con el comentario de D-9; frontmatter y `verdict` sin cambios. Depende de T006. Verificación: `grep -c -F "{conciliacion_tamano}" skills/story-evaluation/assets/evaluation-output-template.md` → `1`; `node scripts/verify-validation-contract.js` → código `0`. // AC-1, AC-2

## 4. `/story-split`

- [x] T009 En `skills/story-split/SKILL.md`, añadir `### Paso 7b — Criterios de costo (ADR-0024)` entre el Paso 7 y el Paso 8 (D-7): superficie del corte desde la línea `Archivos de cambio` con la clasificación de complejidad y el aviso si falta la línea; tabla C-1…C-4; propuesta de forma fija con las opciones `s`/`d`/`c`; la escritura con `s` (solo la línea `- **Tamaño (ADR-0024):** excepción C-<k> — <motivo> (<YYYY-MM-DD>)` al final de `## 🔗 Notas adicionales` y `updated:`, sin directorios nuevos ni cambio de `status`) y el mensaje `✓ excepción C-<k> registrada`; la pregunta también en modo orquestado y el aviso sin humano. Mover la línea de `--dry-run` del Paso 7 al final del Paso 7b. Depende de T003. Verificación: `grep -c -F "### Paso 7b — Criterios de costo (ADR-0024)" skills/story-split/SKILL.md` → `1`; `grep -c -F "✓ excepción C-<k> registrada" skills/story-split/SKILL.md` → `1`. // AC-3 (Regla-4)
- [x] T010 En `skills/story-split/SKILL.md`, hacer que el anti-patrón «Over-splitting» (l. 90) remita al Paso 7b, añadir a «Qué NO hace» «Dividir un corte que viola C-1 a C-4 de ADR-0024 sin confirmación humana», añadir a «Manejo de errores» la fila de propuesta sin confirmar y a «Salida» la variante «excepción registrada, sin historias nuevas». Depende de T009. Verificación: `grep -c "Paso 7b" skills/story-split/SKILL.md` → ≥ `3`. // AC-3

## 5. `/story-specify`

- [x] T011 En `skills/story-specify/SKILL.md`, aplicar D-6: el Paso 3 extrae la línea de conciliación de `## Resultado Final`; la condición del Paso 4 exige que no exista `**Conciliación de tamaño (ADR-0024):**`, con el mensaje `ℹ️ Tamaño conciliado (ADR-0024): <vía> — <evidencia>; no se invoca story-split.` y el paso al 5A; la rama «excepción C-<k> registrada» vuelve una sola vez al Paso 3; y el Paso 5B prohíbe al rol `product-owner` escribir o editar la línea `Tamaño (ADR-0024)`. Depende de T004. Verificación: `grep -c -F "no se invoca story-split" skills/story-specify/SKILL.md` → ≥ `1`; `grep -c -F "Conciliación de tamaño (ADR-0024)" skills/story-specify/SKILL.md` → ≥ `1`. // AC-1 (Regla-5)

## 6. Plantilla y requisitos

- [x] T012 En `docs/templates/story-template.md`, cambiar la anotación de la línea `Tamaño (ADR-0024)` a `<!-- línea opcional · escritor: autoría manual · story-split (solo «excepción C-<n>», con confirmación humana) -->` (D-8) y copiarla por bytes (`cp`) a `skills/story-creation/assets/story-template.md`. Depende de T001 y T009. Verificación: `git diff --no-index --quiet docs/templates/story-template.md skills/story-creation/assets/story-template.md` → código `0`; `grep -c -F "story-split (solo «excepción C-<n>»" docs/templates/story-template.md` → `1`. // AC-3, CNF-3
- [x] T013 [P] En `docs/requirements/functional/FR-031-evaluacion-de-calidad-con-rubrica-finvest.md`, añadir a `## Descripción` las dos frases SHALL de D-10 (salvedad de conciliación en S = 1 → `SPLIT`; Esquema como un escenario) y actualizar `updated:`. Verificación: `grep -c "ADR-0024" docs/requirements/functional/FR-031-evaluacion-de-calidad-con-rubrica-finvest.md` → ≥ `1`. // AC-1, AC-4
- [x] T014 [P] En `docs/requirements/functional/FR-032-division-de-historias-grandes-story-splitting.md`, añadir la frase SHALL de D-10 (C-1 a C-4 antes de escribir, excepción con confirmación) y actualizar `updated:`. Verificación: `grep -c "C-1 a C-4" docs/requirements/functional/FR-032-division-de-historias-grandes-story-splitting.md` → `1`. // AC-3
- [x] T015 [P] En `docs/requirements/functional/FR-034-orquestacion-del-ciclo-de-especificacion-con-gate.md`, añadir la frase SHALL NOT de D-10 y actualizar `updated:`. Verificación: `grep -c "conciliación de tamaño" docs/requirements/functional/FR-034-orquestacion-del-ciclo-de-especificacion-con-gate.md` → `1`. // AC-1

## 7. Verificación

- [x] T016 [P] Comprobar que ninguno de los 12 archivos de «Componentes afectados» de `design.md` contiene U+FEFF ni BOM ni CR (`node -e` que lee cada ruta por bytes y busca `0xFEFF` y `0x0D`) → código `0`. Depende de T002…T015. // CNF-4
- [x] T017 [P] Comprobar que CNF-2 se cumple: `git diff -- skills/story-evaluation/SKILL.md` no toca las secciones de las rúbricas F, I, N, V, E y T ni las filas 1, 2, 4, 5 y 6 de la tabla de veredicto (`git diff -U0 -- skills/story-evaluation/SKILL.md | grep -c -E "^[-+]\| [12456] \|"` → `0`). Depende de T007. // CNF-2
- [x] T018 Ejecutar `npm test` y `npm run verify:repository` → código `0` (contrato 9). Depende de T001…T017. // CNF-4
- [x] T019 Pedir al humano que ejecute `npm run test:eval -- story-evaluation`, `npm run test:eval -- story-split` y `npm run test:eval -- story-specify` (principio 14) y registrar en `implement-report.md` el resultado de TC-012…TC-015, TC-004/TC-005, TC-010/TC-011 y de las regresiones TC-004 (story-evaluation) y TC-009 (story-specify) (contrato 10). // AC-1, AC-2, AC-3, AC-4, CNF-1
- [x] T020 Ejecutar `graphify update .` para actualizar el grafo tras los cambios → código `0`. Depende de T002…T015. // CNF-4
