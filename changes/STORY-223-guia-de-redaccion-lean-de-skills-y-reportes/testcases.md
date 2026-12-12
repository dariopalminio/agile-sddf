---
type: testcases
id: STORY-223
slug: STORY-223-guia-de-redaccion-lean-de-skills-y-reportes-testcases
title: "Test Cases: Guía de redacción lean de skills y reportes"
story: STORY-223
created: 2026-12-12
updated: 2026-12-12
related:
  - STORY-223-guia-de-redaccion-lean-de-skills-y-reportes
---

<!-- Referencias -->
[[STORY-223-guia-de-redaccion-lean-de-skills-y-reportes]]

# Casos de Prueba: Guía de redacción lean de skills y reportes

## Resumen de cobertura

| Tipo | Cantidad |
|------|----------|
| UT   | 0 |
| CT   | 0 |
| IT   | 4 |
| API  | 0 |
| E2E  | 4 |
| EV   | 0 |

## Tabla de casos

| ID | Tipo | Escenario | Dado | Cuando | Entonces | Ref |
|----|------|-----------|------|--------|----------|-----|
| E2E-001 | End-to-End | La guía cubre la redacción lean de SKILL.md y agentes locales | `docs/guides/best-practices-for-skills.md` con la sección C-1 | Se lee `## Redacción lean de skills, agentes y reportes` | `### Alcance` nombra SKILL.md, agentes locales y reportes; `### Anclas que se conservan` tiene las cuatro familias (tests, gates, evals con `contains`, `not_contains` y `output_contains`, consumidores) y el procedimiento de inventario (`git grep -nF`, tabla `## Inventario de anclas`); `### Qué se elimina` y `### Cómo se reescribe` nombran lo eliminable, una instrucción por línea, tablas para parámetros, errores y transiciones y el porqué solo cuando cambia la conducta; `### Medición` usa `git ls-files --eol`, `wc -c` y `wc -l` sobre LF | AC-1, Regla-1, I-1, I-2, I-4, T002-T007 |
| E2E-002 | End-to-End | Reglas de reporte ejecutivo | La sección C-1 | Se lee `### Reportes ejecutivos` | Contiene R-1 a R-5: presupuesto `<!-- Presupuesto: ≤ N líneas -->` tras el título, remisión por ID a story.md, design.md o tasks.md, detalle solo de hallazgos, bloqueos y criterios incumplidos con resumen de lo que pasa, sin salida de comandos (comando + exit code + una línea), y conservación de secciones y claves de consumidores con `## Veredicto` como primera sección de los reportes de validación | AC-2, I-3, D-05, T006 |
| E2E-003 | End-to-End | Regla semántica que remite a la guía | `gr-skill-creation-checklist.md` con la viñeta C-3 | Se lee la lista `### Semantic rules (AI / human review)` | Hay exactamente una viñeta nueva, en inglés, tras la regla del *why*, que enlaza `../guides/best-practices-for-skills.md#redaccion-lean-de-skills-agentes-y-reportes` sin copiar listas de anclas, eliminaciones ni reglas de reporte; la guía tiene el párrafo de conciliación con la regla del porqué; la regla del *why* y las reglas deterministas no cambian | AC-3, Regla-3, I-5, D-02, D-03, T005, T009 |
| E2E-004 | End-to-End | Texto redundante que es un ancla (cuatro ejemplos) | Una sección aparentemente redundante con `## DoD aplicable` (`test/dod-story.test.js`), `SDDF-FIXED-LAYOUT: v1` (`scripts/verify-fixed-layout.js`), `❌ Entrega bloqueada: criterios incumplidos del DoD` (`skills/story-delivery/evals/evals.json`) o `## Ciclo de corrección — ronda N` (story-code-review y story-verify en implement-report.md) | Se aplica la guía para decidir si se elimina | Los cuatro literales figuran en la tabla de anclas con su lector, y la guía dice que el literal se conserva y el resto de la sección puede compactarse mientras el literal no cambie | AC-4, Regla-2, I-1, T003 |
| IT-001 | Integration | El enlace del guardrail resuelve el ancla de la guía | C-3 enlaza `#redaccion-lean-de-skills-agentes-y-reportes` y C-2 enlaza la misma ancla local | Se ejecuta `node scripts/check-doc-links.js` | Exit code 0, sin `Missing anchor` | AC-3, I-5, I-6, T008, T009, T011 |
| IT-002 | Integration | El texto nuevo no dispara los gates de texto | La guía modificada, incluida en `ACTIVE_DOCS` y en el escaneo de `docs/` | Se ejecutan `node scripts/verify-validation-contract.js` y `node scripts/verify-fixed-layout.js` | Ambos con exit code 0: sin frases de preflight automático ni variantes L-1 a L-4 | AC-3, Risks, T010 |
| IT-003 | Integration | Gate completo y pruebas unitarias | Los dos archivos de cambio editados, en LF y sin BOM ni U+FEFF | Se ejecutan `npm run verify:repository` y `npm test` | Ambos con exit code 0 | AC-3, V-7, V-8, T012, T016 |
| IT-004 | Integration | Alcance del diff | La historia implementada | Se ejecuta `git diff --quiet -- test skills scripts` | Exit code 0: ningún test, skill ni script cambia; las mediciones antes/después de ambos archivos quedan en implement-report.md | AC-1, CS-6, T001, T013, T015 |

## Notas de cobertura

- La historia solo cambia dos documentos Markdown: no hay funciones, componentes UI, endpoints ni skills que probar, por eso no hay UT, CT, API ni EV. CS-6 prohíbe además cambiar `test/` en esta épica, así que los casos se ejecutan como comandos de verificación y revisión de contenido, no como tests nuevos.
- E2E-004 cubre el esquema de AC-4 completo: sus cuatro filas de `Ejemplos` se comprueban en un mismo caso porque comparten la regla (Regla-2) y la tabla de anclas (I-1).
- `tasks.md` se usó como enriquecimiento: las Ref `T0NN` enlazan cada caso con la tarea que lo produce o lo verifica.
- Sin gaps: los cuatro AC y las tres reglas tienen al menos un caso.

## Test Cases Progress for STORY-223

<!-- Generado automáticamente por story-testcases. Actualizado por story-implement en fase GREEN.
     [x] = test pasó | [ ] = pendiente | [!] = test falló -->
- [ ] E2E-001: La guía cubre la redacción lean de SKILL.md y agentes locales
- [ ] E2E-002: Reglas de reporte ejecutivo
- [ ] E2E-003: Regla semántica que remite a la guía
- [ ] E2E-004: Texto redundante que es un ancla (cuatro ejemplos)
- [ ] IT-001: El enlace del guardrail resuelve el ancla de la guía
- [ ] IT-002: El texto nuevo no dispara los gates de texto
- [ ] IT-003: Gate completo y pruebas unitarias
- [ ] IT-004: Alcance del diff
