---
alwaysApply: false
type: tasks
id: STORY-223
slug: STORY-223-guia-de-redaccion-lean-de-skills-y-reportes-tasks
title: "Tasks: Guía de redacción lean de skills y reportes"
story: STORY-223
design: STORY-223
status: PLAN
substatus: IN-PROGRESS
parent: EPIC-034-compactar-skills-criticos-y-reportes
created: 2026-12-12
updated: 2026-12-12
related:
  - STORY-223-guia-de-redaccion-lean-de-skills-y-reportes
---

<!-- Referencias -->
[[STORY-223-guia-de-redaccion-lean-de-skills-y-reportes]]

## 1. Línea base

- [x] T001 Medir la línea base de los dos archivos de cambio con `git ls-files --eol` (debe mostrar `i/lf w/lf`), `wc -c` y `wc -l`, y anotarla para el implement-report (I-4, D-06). Verificación: `git ls-files --eol docs/guides/best-practices-for-skills.md docs/guardrails/gr-skill-creation-checklist.md` → "i/lf"

## 2. Sección de redacción lean en la guía (C-1)

- [x] T002 Insertar en `docs/guides/best-practices-for-skills.md`, entre `### Skills en Claude` y `## Modelo de delegación`, el encabezado `## Redacción lean de skills, agentes y reportes` y la subsección `### Alcance`: SKILL.md, agentes locales (`agents/*.agent.md`, `assets/agents/`) y plantillas y reglas de reportes; menos bytes sin cambiar conducta ni contratos (C-1, I-1, D-01; AC-1). Verificación: `grep -c '^## Redacción lean de skills, agentes y reportes$' docs/guides/best-practices-for-skills.md` → 1
- [x] T003 Escribir `### Anclas que se conservan`: definición de ancla, tabla Familia · Qué leen · Ejemplo · Lector con las cuatro familias (tests, gates, evals con `contains`, `not_contains` y `output_contains`, consumidores con secciones, claves y numeración de pasos), los cuatro ejemplos de AC-4 como filas con su lector, la regla «se conserva el literal y se compacta el resto de la sección» y el procedimiento de inventario de I-2 (`git grep -nF '<literal>' -- test scripts skills docs/guides` y la tabla `## Inventario de anclas` con columnas Ancla · Familia · Lector) (I-1, I-2, D-04; AC-1, AC-4, Regla-1, Regla-2). Verificación: `grep -cF -e '## DoD aplicable' -e 'SDDF-FIXED-LAYOUT: v1' -e 'Entrega bloqueada: criterios incumplidos del DoD' -e 'Ciclo de corrección — ronda N' -e 'output_contains' -e 'Inventario de anclas' docs/guides/best-practices-for-skills.md` → ≥ 6
- [x] T004 Escribir `### Qué se elimina`: secciones que repiten el flujo («Qué hace este skill», «Arquitectura de delegación», `## Salida` que repite los pasos), diagramas de posicionamiento, trazabilidad histórica que no cambia la conducta (STORY-NNN, D-N, hashes), filosofía genérica, la clave `triggers:` y ejemplos que repiten una regla; cada eliminación pasa antes por el inventario (I-1; AC-1). Verificación: `grep -c '^### Qué se elimina$' docs/guides/best-practices-for-skills.md` → 1
- [x] T005 Escribir `### Cómo se reescribe`: una instrucción por línea; tablas para parámetros, errores y transiciones; el porqué solo cuando cambia la conducta; y el párrafo de conciliación con la regla semántica del guardrail que pide explicar el porqué, con el criterio de D-03 (excepción, orden que importa o riesgo → se explica; repetición o historia → se elimina) (I-1, D-03; AC-1, AC-3). Verificación: `grep -cF -e 'una instrucción por línea' -e 'gr-skill-creation-checklist' docs/guides/best-practices-for-skills.md` → ≥ 2
- [x] T006 Escribir `### Reportes ejecutivos` con las reglas R-1 a R-5 de I-3: presupuesto como comentario de una línea `<!-- Presupuesto: ≤ N líneas -->` tras el título (compatible con G-02), remisión por ID (`AC-N`, `T-NN`, `C-N`, `D-NN`, `TC-NN`), detalle solo de hallazgos, bloqueos y criterios incumplidos con una línea de resumen para lo que pasa, comando + exit code + una línea en lugar de la salida, y conservación de las secciones y claves de los consumidores con `## Veredicto` como primera sección de `analyze.md`, `code-review-report.md` y `verify-report.md` (I-3, D-05; AC-2). Verificación: `grep -cF -e 'Presupuesto: ≤ N líneas' -e '## Veredicto' -e 'exit code' docs/guides/best-practices-for-skills.md` → ≥ 3
- [x] T007 Escribir `### Medición` con los tres pasos de I-4: `git ls-files --eol` → `i/lf w/lf`, `wc -c` y `wc -l` antes y después, y la tabla antes/después/variación en el reporte de la historia con la meta de ≥ 30 % de bytes (I-4, D-06; AC-1). Verificación: `grep -cF -e 'git ls-files --eol' -e 'wc -c' -e 'wc -l' docs/guides/best-practices-for-skills.md` → ≥ 3

## 3. Remisiones (C-2, C-3)

- [x] T008 [P] Añadir al final de la l. 111 de la guía (párrafo «Mantener un cuerpo conciso…») la remisión de I-6 a `#redaccion-lean-de-skills-agentes-y-reportes`, sin cambiar el resto del texto (C-2, I-6; AC-1). Verificación: `grep -c '](#redaccion-lean-de-skills-agentes-y-reportes)' docs/guides/best-practices-for-skills.md` → 1
- [x] T009 [P] Insertar en `docs/guardrails/gr-skill-creation-checklist.md`, justo después de la regla semántica del *why* (l. 81), la viñeta en inglés de I-5 que enlaza `../guides/best-practices-for-skills.md#redaccion-lean-de-skills-agentes-y-reportes` y no copia listas de anclas, eliminaciones ni reglas de reporte; las reglas deterministas y la l. 81 no cambian (C-3, I-5, D-02; AC-3, Regla-3). Verificación: `grep -c 'best-practices-for-skills.md#redaccion-lean-de-skills-agentes-y-reportes' docs/guardrails/gr-skill-creation-checklist.md` → 1

## 4. Verificación

- [x] T010 Revisar la sección contra los gates de texto: ninguna frase de preflight automático (`verify-fixed-layout.js`), ninguna variante L-1 a L-4 (`APROBADA`, `Aprobada`, `review-status`, `approved` en minúscula tras `` ` ``, `:` o `|`) y `APPROVED` solo en mayúsculas (Risks; AC-3). Verificación: `node scripts/verify-validation-contract.js && node scripts/verify-fixed-layout.js` → código 0
- [x] T011 Comprobar que el ancla de la regla del guardrail resuelve y que no hay enlaces rotos (I-5, V-5; AC-3). Verificación: `node scripts/check-doc-links.js` → código 0
- [x] T012 Comprobar por bytes que ambos archivos siguen en LF, sin BOM ni U+FEFF (V-8). Verificación: `node -e "for (const f of ['docs/guides/best-practices-for-skills.md','docs/guardrails/gr-skill-creation-checklist.md']) { const b=require('fs').readFileSync(f); if (b.includes(13) || b[0]===0xEF || b.toString('utf8').includes(String.fromCharCode(0xFEFF))) process.exit(1) }"` → código 0
- [x] T013 Comprobar que el diff de la historia toca solo los dos archivos de cambio (más los artefactos de `changes/STORY-223-*`) y ningún archivo de `test/` ni de `skills/` (Non-Goals; CS-6). Verificación: `git diff --quiet -- test skills scripts` → código 0
- [x] T014 Revisar a mano los escenarios: AC-1 (alcance, anclas, inventario, eliminación, reescritura, medición), AC-2 (cinco reglas de reporte), AC-3 (remisión sin duplicar y conciliación) y AC-4 (las cuatro filas del esquema clasificadas como anclas que se conservan con el resto compactable) (V-1 a V-6; AC-1, AC-2, AC-3, AC-4). Verificación: `grep -c '^### ' docs/guides/best-practices-for-skills.md` → ≥ 6
- [x] T015 Medir los dos archivos tras el cambio con `wc -c` y `wc -l` y registrar en implement-report.md la tabla antes/después (I-4; AC-1). Verificación: `wc -l docs/guides/best-practices-for-skills.md docs/guardrails/gr-skill-creation-checklist.md` → "total"
- [x] T016 Ejecutar el gate completo y las pruebas unitarias (V-7; AC-3). Verificación: `npm run verify:repository && npm test` → código 0
