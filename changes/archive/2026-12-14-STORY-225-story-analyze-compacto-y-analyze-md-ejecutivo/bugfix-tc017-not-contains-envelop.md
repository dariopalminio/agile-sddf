---
type: bugfix-plan
id: STORY-225
slug: STORY-225-bugfix-tc017-not-contains-envelop
title: "Plan: corrección del alcance de los not_contains de TC-017 (story-analyze)"
story: STORY-225
created: 2026-12-14
updated: 2026-12-14
related:
  - STORY-225-story-analyze-compacto-y-analyze-md-ejecutivo
---

# Plan de solución — fallo TC-017 (story-analyze)

## Contexto

Corrida 2026-12-14: `npm run test:eval -- story-analyze --only TC-017 --eval-runner opencode --timeout 3600 --report` → FAIL con 3 `not_contains` violados: `"Descarga exitosa"`, `"No tienes datos para exportar"`, `"spinner bloqueado"`. Los 16 `contains` del caso coincidieron (`report-20261214.md`: «Missing contains: —»).

## Causa raíz

Los tres `not_contains` violados son **descripciones de los escenarios Gherkin de la fixture `examples/input/story.md`** (STORY-099): `### Escenario principal – Descarga exitosa` (l. 22), `Entonces la aplicación muestra el mensaje "No tienes datos para exportar"` (l. 36) y `Y el estado de la interfaz permanece consistente (sin spinner bloqueado)` (l. 45).

El grader aplica `expected.not_contains` a **todo el bloque entre `=== CONSOLE ===` y `=== END ===`** (`findConsoleBlocks` + `gradeOutput`, `scripts/run-evals.js:1034-1106`), que incluye todos los bloques `=== FILE: … ===` que el modelo emite. En la salida real (`.tmp/skill-test-evals/story-analyze/runs/TC-017.txt`):

- Bloque `=== FILE: …/analyze.md ===` (l. 29-116): **0** ocurrencias de los tres needles → el skill produjo un `analyze.md` correcto, en forma ejecutiva (los 12 `##` en orden, `### INC-001 [WARNING]`, líneas de conteo `✓ 3/3` y `✓ 20/20`).
- Bloque `=== FILE: …/story.md ===` (l. 117-168): contiene los tres needles (l. 139, 153, 162) porque el modelo **ecoó la fixture que modificó** (`substatus: IN-PROGRESS → DONE`), comportamiento legítimo de un skill que muestra lo que escribió.

Conclusión: la aserción de TC-017 —«`analyze.md` no copia las descripciones de los AC»— se aplicaba en el **alcance equivocado**: sobre el envolvente de consola (que incluye el eco de `story.md`) en lugar que sobre el archivo `analyze.md`. El caso se contradice a sí mismo: falla siempre que el modelo muestre el `story.md` modificado, y los tres needles son ineludibles en ese archivo por ser la entrada de la propia fixture.

**Origen:** TC-017 nació en `36d19032` (rework de la ronda 2, 2026-12-13). La revisión ya lo advirtió como LOW sin bloquear (`code-review-report.md:44`): «Si la lee y escribe entero el bloque `FILE` de `story.md`, el caso fallaría aunque el skill sea correcto». La mitigación propuesta (que el bloque `FILE` de `story.md` muestre solo el frontmatter) dependía de la voluntad del modelo; la corrida la invalidó. La auditoría de needles de `bugfix-evals-legacy-needles.md` no lo cubría: esos needles no son obsoletos, están mal acotados.

## Corrección

Convertir TC-017 a **modo sandbox** (mecanismo existente, ya usado por `epic-format-validation` TC-016 y `epic-refine`): el escenario se materializa en un fixture y las aserciones sobre `analyze.md` se califican **sobre el archivo en disco** con `expected.files`, donde los tres needles son correctos y seguros (el `story.md` en disco puede contener lo que sea; solo se restringe `analyze.md`).

1. **Fixture nueva** `skills/story-analyze/evals/fixtures/tc-017/` (`target: "."`), materializando el `context` anterior:
   - `changes/STORY-099-exportar-datos-csv/story.md` — igual a `examples/input/story.md` + `kind: feat` (la vía ligera no aplica; Correlación 7 `ℹ️ no aplica`).
   - `changes/STORY-099-exportar-datos-csv/design.md` — igual al input + fila `ExportAuditLogger | crear | src/services/export-audit.logger.ts | AC-1` (el WARNING de tipo C sembrado; ninguna tarea lo implementa).
   - `changes/STORY-099-exportar-datos-csv/tasks.md` — igual al input (20 tareas; 0 menciones a `ExportAuditLogger`).
   - `changes/STORY-099-exportar-datos-csv/testcases.md` — nueva; un caso E2E por AC (AC-1, AC-2, AC-3).
   - `changes/EPIC-10-data-management/epic.md` — nueva; objetivo «permitir a los usuarios exportar y gestionar sus datos» (alineado), `STORY-099` en su índice de historias, sin sección de fuera de alcance.
   - `docs/guardrails/dod-story-plan.md` — copia fijada del DoD actual (7 criterios), para que la evaluación DoD sea determinista y no dependa del repo anfitrión.
2. **TC-017 en `evals.json`**: añade `sandbox: { fixture, target: "." }`; las aserciones de forma ejecutiva (12 `##`, `### INC-001 [WARNING]`, `**Tipo:** C`, `ExportAuditLogger`, líneas de conteo, `<!--`/filas copiadas y los tres needles de AC) pasan a `expected.files.contains/not_contains` acotados a `changes/STORY-099-exportar-datos-csv/analyze.md`; `expected.files.written` fija el conjunto exacto de escrituras (`analyze.md` + `story.md`); `story.md` se verifica en `PLAN/DONE` con `substatus: IN-PROGRESS` ausente. El `not_contains` del console queda solo con señales de veredicto (`Análisis rechazado`, `verdict: NEEDS-CHANGES`, `⛔ Se encontraron`) y el `contains` del console con las líneas canónicas de Pasos 9b/10. Se añade `**Tipo:** C` + `ExportAuditLogger` (cierra el LOW de `code-review-report.md:52`: antes no se comprobaba que el INC fuera de tipo C).

Justificación frente a AC-2 / Regla-2 / Regla-3 de STORY-225: protege exactamente la misma regla (forma ejecutiva, remisión a AC por ID) con más precisión (archivo real en disco, conjunto exacto de escrituras, estado final de `story.md`), sin alterar la conducta del skill.

## Verificación

1. `node -e "JSON.parse(…)"` de `evals.json` → JSON válido; 17 casos.
2. `npm run test:eval -- story-analyze --only TC-017 --eval-runner opencode --dry-run` → plan sandbox correcto (`[sandbox] …fixtures/tc-017 → ./ · escritos esperados: 2`).
3. `npm test` → 625/625 PASS.
4. `npm run verify:repository` → OK (incluye smoke del tarball: los 6 archivos del fixture viajan en el paquete).
5. Re-ejecución (manual, a criterio humano por cuota): `npm run test:eval -- story-analyze --only TC-017 --eval-runner opencode --timeout 3600 --report` → esperado PASS (console 5/5 + files completos).

## Checklist de progreso

- [x] Causa raíz con evidencia (salida l. 29-116 vs l. 117-168, grader `run-evals.js:1034-1106`, LOW previo `code-review-report.md:44`)
- [x] Fixture `evals/fixtures/tc-017/` (6 archivos)
- [x] TC-017 sandbox con `expected.files` (assertions acotadas a `analyze.md`)
- [x] JSON válido · dry-run correcto · `npm test` 625/625 · `verify:repository` OK · fixture en tarball
- [ ] Re-ejecutar TC-017 (manual, por cuota) → PASS
