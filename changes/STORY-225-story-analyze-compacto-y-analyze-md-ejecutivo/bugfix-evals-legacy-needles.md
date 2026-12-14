---
type: bugfix-plan
id: STORY-225
slug: STORY-225-bugfix-evals-legacy-needles
title: "Plan: corrección de needles legados en evals de story-analyze"
story: STORY-225
created: 2026-12-13
updated: 2026-12-13
related:
  - STORY-225-story-analyze-compacto-y-analyze-md-ejecutivo
---

# Plan de solución — fallo TC-001 (story-analyze)

## Contexto

Corrida 2026-12-13: `npm run test:eval -- story-analyze --only TC-001 --eval-runner opencode --timeout 3600 --report` → FAIL (612 s) con 4 needles ausentes: "Cobertura de Criterios de Aceptacion", "Alineacion Tareas", "Cobertura Diseno", "Via de Implementacion Disponible".

## Causa raíz

Los needles `expected.contains` de TC-001 (y TC-003/TC-004/TC-005) fijan nombres de sección **sin tilde** que no existen en el contrato canónico del skill. El grader usa coincidencia de subcadena exacta (sensible a acentos): `scripts/run-evals.js:1082` (`block.includes(s)`), semántica documentada en el protocolo E3c de `skill-test-evals` ("búsqueda de subcadena, case-sensitive").

La salida simulada es correcta y fiel a la plantilla (`.tmp/skill-test-evals/story-analyze/runs/TC-001.txt:80-109`): los 4 encabezados aparecen con tilde, como los define `skills/story-analyze/assets/analyze-report-template.md:65,73,83,129`.

Origen: TC-001 nació en `9b7b456b` (2026-06-14, "test: generates evals") con needles sin tilde; la plantilla de esa fecha ya tenía los encabezados con tilde. No es regresión de la compactación de STORY-225: las formas con tilde preexisten a `36d19032` y el TC-017 nuevo ya usa las formas canónicas (evals.json:435-443).

## Superficie de impacto

| Caso | Needle obsoleto | Ubicación | Consecuencia |
|---|---|---|---|
| TC-001 | "Cobertura de Criterios de Aceptacion" | evals.json:22 | FAIL (observado) |
| TC-001 | "Alineacion Tareas" | evals.json:23 | FAIL (observado) |
| TC-001 | "Cobertura Diseno" | evals.json:24 | FAIL (observado) |
| TC-001 | "Via de Implementacion Disponible" | evals.json:27 | FAIL (observado) |
| TC-003 | "Analisis rechazado" | evals.json:80 | FAIL (threshold 1) |
| TC-004 | "Cobertura de Criterios de Aceptacion" | evals.json:114 | FAIL (0.909 < 0.92) |
| TC-005 | "Via de Implementacion Disponible" | evals.json:148 | FAIL (0.857 < 0.92) |
| TC-001/TC-005 | `not_contains` "Analisis rechazado" (34, 152) y "Entorno invalido" (35) | guards muertos: nunca pueden violarse |

## Fase 1 — Corrección (esta historia)

Alinear los needles con las formas canónicas de plantilla/SKILL.md (formas ancladas `## …`, como TC-017):

- TC-001 → `## Cobertura de Criterios de Aceptación`, `## Alineación Tareas ↔ Diseño`, `## Cobertura Diseño → Tareas`, `## Vía de Implementación Disponible`; `not_contains` → `Análisis rechazado`, `Entorno inválido`.
- TC-003 → `Análisis rechazado`.
- TC-004 → `## Cobertura de Criterios de Aceptación`.
- TC-005 → `## Vía de Implementación Disponible`; `not_contains` → `Análisis rechazado`.

Justificación frente a AC-1 ("sin cambios en los casos existentes de evals.json"): la corrección alinea datos de prueba obsoletos con el contrato vigente; no altera estados, mensajes, flags ni conducta del skill (Regla-1).

## Fase 2 — Endurecimiento del harness (seguimiento, fuera de alcance de esta historia)

- Normalizar acentos en `gradeOutput` (`scripts/run-evals.js:1082`) + tests en `test/run-evals.test.js` + doc E3c de `skill-test-evals`.
- Auditoría one-shot de `skills/*/evals/evals.json`: marcar needles que no aparecen ni en el `SKILL.md` ni en `assets/` del skill (detectaría guards muertos).

## Checklist de progreso

- [x] Análisis de causa raíz con evidencia (salida, plantilla, grader, origen git)
- [x] Guardar este plan en la carpeta de la historia
- [x] Corregir needles de TC-001 (4 contains + 2 not_contains)
- [x] Corregir needle de TC-003 ("Analisis rechazado")
- [x] Corregir needle de TC-004 ("Cobertura de Criterios de Aceptacion")
- [x] Corregir needles de TC-005 (1 contains + 1 not_contains)
- [x] Validar JSON de `evals.json` y ausencia de needles sin tilde remanentes
- [x] Re-ejecutar `npm run test:eval -- story-analyze --only TC-001,TC-003 --eval-runner opencode --timeout 3600 --report` → TC-001 PASS (872 s) · TC-003 PASS (186 s) · 100% (2026-12-13 21:54–22:09, informe `.tmp/skill-test-evals/story-analyze/report-20261214.md`)
- [x] `npm test` (625/625, exit 0) y `npm run verify:repository` (aprobada)
- [x] Registrar resultado en `verify-report.md` (criterio 3 DoD VERIFY → ✓, DoD 5/5)
