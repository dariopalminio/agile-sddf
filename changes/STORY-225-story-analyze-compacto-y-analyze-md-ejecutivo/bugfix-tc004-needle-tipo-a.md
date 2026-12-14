---
type: bugfix-plan
id: STORY-225
slug: STORY-225-bugfix-tc004-needle-tipo-a
title: "Plan: corrección del needle legado 'Tipo: A' de TC-004 (story-analyze)"
story: STORY-225
created: 2026-12-13
updated: 2026-12-13
related:
  - STORY-225-story-analyze-compacto-y-analyze-md-ejecutivo
---

# Plan de solución — fallo TC-004 (story-analyze)

## Contexto

Corrida 2026-12-13 23:28: `npm run test:eval -- story-analyze --only TC-004 --eval-runner opencode --timeout 3600 --report` → FAIL (1148 s) con un único needle ausente: `"Tipo: A"` (11/12 = 0.9167 < threshold 0.92). Informe: `.tmp/skill-test-evals/story-analyze/report-20261214.md`.

## Causa raíz

El needle `expected.contains` `"Tipo: A"` de TC-004 (`skills/story-analyze/evals/evals.json:111`) no es subcadena del formato canónico del hallazgo que define el contrato del skill:

```markdown
- **Tipo:** A: AC sin cobertura en design.md
```

Forma canónica fijada por:

- Plantilla: `skills/story-analyze/assets/analyze-report-template.md:42`
- Fallback interno: `skills/story-analyze/SKILL.md:439`

El grader usa coincidencia de subcadena exacta, sensible a mayúsculas y al markdown de la línea (`scripts/run-evals.js:1082`, `block.includes(s)`). La salida real del skill contiene `- **Tipo:** A: AC sin cobertura` (`.tmp/skill-test-evals/story-analyze/runs/TC-004.txt:72`): tras `"Tipo:"` vienen `**`, no `" A"`, de modo que `"Tipo: A"` (sin negrita) nunca coincide.

**La conducta del skill es correcta y completa**: detecta AC-3 sin cobertura, emite `INC-001 [ERROR]` tipo A, veredicto `NEEDS-CHANGES`, conserva `story.md` en `PLAN/IN-PROGRESS` y los otros 11 needles del caso coinciden. El fallo es de datos de prueba (needle legado), no del skill ni de la compactación de STORY-225.

**Origen:** el needle nació en `9b7b456b` (2026-06-14, "test: generates evals") junto con los evals iniciales, cuando la plantilla ya usaba el formato con negrita (línea 81 del template en ese commit). Es el único needle `Tipo` sin negrita de todo el repo: los de TC-008/TC-009/TC-013/TC-015 usan la forma canónica `**Tipo:** G` / `**Tipo:** D` (`evals.json:223,244,272,341,363,386`).

**Relación con STORY-225:** `bugfix-evals-legacy-needles.md` auditó y corrigió los needles sin tilde de TC-001/TC-003/TC-004/TC-005 y re-ejecutó solo TC-001 y TC-003 (ambos PASS). El segundo needle legado de TC-004 — una discordancia de negrita, no de acento — quedó fuera de esa auditoría y esta corrida lo expone. La auditoría de Fase 2 de ese plan («marcar needles que no aparecen ni en `SKILL.md` ni en `assets/` del skill») lo habría detectado.

## Superficie de impacto

| Caso | Needle obsoleto | Ubicación | Consecuencia |
|---|---|---|---|
| TC-004 | `"Tipo: A"` | `evals.json:111` | FAIL (0.9167 < 0.92) — observado |

Sin más afectados: `grep -rn '"Tipo: ' skills/*/evals/evals.json` devuelve solo esta ocurrencia.

## Corrección

- `evals.json:111`: `"Tipo: A"` → `"**Tipo:** A"` (forma canónica, alineada con TC-009 y con la plantilla).

Justificación frente a AC-1 / Regla-1 de STORY-225: alinea un dato de prueba obsoleto con el contrato vigente; no altera estados, mensajes, flags ni la conducta del skill.

## Verificación

1. `node -e "JSON.parse(require('fs').readFileSync('skills/story-analyze/evals/evals.json','utf8'))"` → JSON válido.
2. `npm test` → sin regresiones.
3. Re-ejecución (manual, a criterio humano por cuota): `npm run test:eval -- story-analyze --only TC-004 --eval-runner opencode --timeout 3600 --report` → esperado PASS 12/12.

## Endurecimiento (seguimiento, fuera de esta corrección)

Ya quedó registrado como Fase 2 de `bugfix-evals-legacy-needles.md`: normalizar acentos en el grader y auditoría one-shot de needles ausentes en `SKILL.md`/`assets/` del skill (detectaría needles legados y guards muertos).

## Checklist de progreso

- [x] Causa raíz con evidencia (salida, plantilla, SKILL.md, grader, origen git)
- [x] Plan guardado en la carpeta de la historia
- [x] Corregir needle de TC-004 (`"Tipo: A"` → `"**Tipo:** A"`)
- [x] Validar JSON de `evals.json`
- [ ] Re-ejecutar TC-004 (manual, por cuota) → PASS
