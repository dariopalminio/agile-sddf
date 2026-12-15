---
type: testcases
id: STORY-224
slug: STORY-224-story-design-compacto-y-design-md-acotado-testcases
title: "Test Cases: story-design compacto y design.md acotado"
story: STORY-224
created: 2026-12-12
updated: 2026-12-12
related:
  - STORY-224-story-design-compacto-y-design-md-acotado
---

<!-- Referencias -->
[[STORY-224-story-design-compacto-y-design-md-acotado]]

# Casos de Prueba: story-design compacto y design.md acotado

## Resumen de cobertura

| Tipo | Cantidad |
|------|----------|
| UT   | 0 |
| CT   | 0 |
| IT   | 5 |
| API  | 0 |
| E2E  | 3 |
| EV   | 2 |

## Tabla de casos

| ID | Tipo | Escenario | Dado | Cuando | Entonces | Ref |
|----|------|-----------|------|--------|----------|-----|
| E2E-001 | End-to-End | SKILL.md compactado sin perder anclas | `skills/story-design/SKILL.md` en la línea base (24 324 B, 561 l) y el inventario de anclas del design.md | El mantenedor lo compacta según la guía lean | `wc -c` ≤ 17 026 y `wc -l` < 500 en LF; sin `triggers:`; descripción ≤ 350 caracteres con las cinco frases de invocación; todos los literales del inventario y `### Paso 0` a `### Paso 9` y `### Paso 3b` presentes | AC-1, Regla-1, I-1, I-2, D-03, T006-T013 |
| E2E-002 | End-to-End | design.md acotado y sin copias | La copia `changes/STORY-219-smoke-2-copia/story.md` (de `d3a1a97d^`) y el skill compactado reinstalado | Se ejecuta `/story-design changes/STORY-219-smoke-2-copia` | `wc -l` ≤ 200; los diez encabezados `##` de I-3 en orden, con `### D-` y `satisface: AC-`; ningún `<!--`; ninguna línea Gherkin; ninguna línea ≥ 40 caracteres de story.md copiada literalmente | AC-2, Regla-2, Regla-3, I-3, I-4, D-01, D-05, T004, T018 |
| E2E-003 | End-to-End | Rechazo sin story.md, igual que el original | Un directorio de historia sin story.md | Se ejecuta `/story-design` sobre él con el skill compactado | Se detiene con `❌ No se encontró story.md en: <ruta>`, que es idéntico al de la línea base y está en la misma fila de `### Manejo de errores`, y no se escribe design.md | AC-3, Regla-1, T010, T020 |
| IT-001 | Integration | Tests y gates intactos | C-1 a C-4 editados | Se ejecutan `npm test` y `npm run verify:repository`, y luego `git diff --quiet -- test skills/story-design/evals/evals.json` | Los tres con exit code 0. Siguen pasando `## DoD aplicable` (`test/dod-story.test.js`), `sddf-constitution` (`test/sddf-constitution.test.js`), el bloque `SDDF-FIXED-LAYOUT: v1` (`verify-fixed-layout.js`) y las rutas de config (`verify-config-contract.js`) | AC-1, V-4, T014, T016 |
| IT-002 | Integration | La plantilla y el fallback declaran la misma estructura | C-2 reescrita y el fallback de `## Salida` de C-1 | Se comparan sus encabezados `##` | Ambos tienen los diez encabezados de I-3 en el mismo orden; la plantilla tiene un único comentario `<!-- Presupuesto: ≤ 200 líneas. … -->` y no tiene `## Goals / Non-Goals` ni `## Open Questions` | AC-2, Regla-3, I-3, D-02, D-04, T004, T011 |
| IT-003 | Integration | Planning más corto que la referencia | `smoke-2-reference.md` (C-4) con `design.md` de STORY-219 en `d3a1a97d` = 36 426 B | Se mide el design.md de E2E-002 con `wc -c` | ≤ 25 498 B (≥ 30 % menos); cifras en verify-report.md y la copia borrada (`test -d` → código 1) | CNF-2, D-06, I-5, T003, T018 |
| IT-004 | Integration | Codificación y remisión de assets | C-1 a C-4 escritos | Se ejecuta la comprobación por bytes con `node` y `grep -c 'docs/templates/design-template.md' skills/story-design/assets/README.md` | Sin BOM, U+FEFF ni CR; el README remite a `assets/design-template.md` (0 coincidencias de la ruta inexistente) | V-10, C-3, T005, T015 |
| IT-005 | Integration | Copias locales actualizadas | El skill compactado en `skills/story-design/` | Se ejecuta `node scripts/cli.js install --target claude-code --force` y `--target github-copilot --force` | `.claude/skills/story-design/SKILL.md` y `.github/skills/story-design/SKILL.md` son idénticos a la fuente | AC-2, T017 |
| EV-001 | Eval | Camino feliz del skill compactado | Los casos que elige el humano según CR-001 (TC-004, o TC-001 aceptando su fallo previo) | Se ejecuta `npm run test:eval -- story-design --only <caso>` | El caso pasa su umbral (TC-004: `fallback`, `type: design`, `id: STORY-057`, `satisface: AC-`) y el resultado queda en verify-report.md | CNF-1, CR-001, T019 |
| EV-002 | Eval | Fail-fast del skill compactado | TC-003 (directorio sin story.md) | Se ejecuta `npm run test:eval -- story-design --only TC-003` | Pasa: la salida contiene `story.md` y no contiene `type: design`, `satisface: AC-` ni `Checklist de principios`; queda en verify-report.md | CNF-1, AC-3, T019 |

## Notas de cobertura

- Se usó tasks.md: las referencias `T0NN` trazan cada caso a su tarea.
- Los tres AC tienen un E2E 1-a-1. CNF-1 y CNF-2 tienen casos propios (EV-001, EV-002 e IT-003).
- No hay UT, CT ni API: el cambio es Markdown sin funciones nuevas. Las comprobaciones de V-7 se hacen con comandos efímeros (D-07) y no se versionan pruebas nuevas (CS-6).
- Los EV consumen cuota: se ejecutan a mano, con los casos que elige el humano (AGENTS.md). CR-001 deja abierta la elección del camino feliz.
- E2E-002 depende de que T017 se haya ejecutado antes: la sesión debe cargar el skill compactado.

## Test Cases Progress for STORY-224

<!-- Generado automáticamente por story-testcases. Actualizado por story-implement en fase GREEN.
     [x] = test pasó | [ ] = pendiente | [!] = test falló -->
- [ ] E2E-001: SKILL.md compactado sin perder anclas
- [ ] E2E-002: design.md acotado y sin copias
- [ ] E2E-003: Rechazo sin story.md, igual que el original
- [ ] IT-001: Tests y gates intactos
- [ ] IT-002: La plantilla y el fallback declaran la misma estructura
- [ ] IT-003: Planning más corto que la referencia
- [ ] IT-004: Codificación y remisión de assets
- [ ] IT-005: Copias locales actualizadas
- [ ] EV-001: Camino feliz del skill compactado
- [ ] EV-002: Fail-fast del skill compactado
