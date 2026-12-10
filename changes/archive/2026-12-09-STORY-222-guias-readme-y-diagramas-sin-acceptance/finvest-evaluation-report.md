---
type: finvest-evaluation
story-id: STORY-222
finvest-score: 4.25
verdict: APPROVED
evaluated: 2026-12-08
---
# Evaluación FINVEST

## Veredicto

**Veredicto:** `APPROVED` — FINVEST 4.25 ≥ 4.0, sin dimensiones críticas

## Historia evaluada

> **Como** practitioner que aprende el pipeline de historia con las guías, los diagramas y el README de Agile-SDDF
> **Quiero** que dejen de mencionar el estado `ACCEPTANCE` y el skill `story-acceptance`
> **Para** seguir el flujo real `VERIFY → DELIVER` sin buscar un skill que ya no existe

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | `# 📖 Historia:` + `## Narrativa` con rol real (practitioner que aprende el pipeline), acción concreta y beneficio observable. |
| Criterios de aceptación | 5 | Dos escenarios principales (AC-1, AC-2) y uno alternativo (AC-3), nombrados como `###`. |
| Escenarios Gherkin | 5 | Tres bloques ` ```gherkin ` con `Dado/Cuando/Entonces/Y`; AC-3 usa `Pero`. |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 — se evalúa INVEST.

---

## Fase 2: Evaluación INVEST

_(Solo se completa si F_score ≥ 2.5)_

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 2 | Depende de STORY-217 (ADR-0025), no entregada. AC-2 solo se cumple con STORY-218 a STORY-221 implementadas. La dependencia está declarada y la nota recomienda implementarla al final, pero es real. |
| **N** – Negociable | 4 | Los escenarios describen el resultado observable (pipeline sin `ACCEPTANCE`, grep de cierre) y dejan abierto cómo redactar cada guía y diagrama. |
| **V** – Valiosa | 4 | Valor claro para quien aprende el pipeline: no busca un skill que no existe. El grep de AC-2 lo hace observable. |
| **E** – Estimable | 4 | `Archivos de cambio` completo (14 rutas, todas de documentación). Los archivos del grep de AC-2 que ninguna historia hermana declara (las dos plantillas de historia y `docs/templates/README.md`) quedan asignados a esta historia, y la entrada `[[dod-story-acceptance]]` de `docs/index.md` queda como supuesto: desaparece al regenerar el índice tras STORY-220. |
| **S** – Small | 3 | 3 escenarios y 12 pasos; 0 `SKILL.md` y 14 archivos de cambio no índice, dentro del umbral de ADR-0024. |
| **T** – Testeable | 4 | AC-1 exige `npm run verify:repository`. AC-2 es un comando `git grep` con resultado esperado concreto. AC-3 tiene una restricción `Pero` verificable. La parte «muestran el pipeline VERIFY → DELIVER» de AC-1 se verifica por inspección. |

**INVEST_Score = (2 + 4 + 4 + 4 + 3 + 4) / 6 = 3.50 / 5.0**

---

## Resultado Final

**F – Formato:** 5.00 / 5.0
**I – Independencia:** 2 / 5
**N – Negociable:** 4 / 5
**V – Valiosa:** 4 / 5
**E – Estimable:** 4 / 5
**S – Small:** 3 / 5
**T – Testeable:** 4 / 5

**FINVEST Score:** 4.25 / 5.0

---

## Comentarios y Recomendaciones

- **I – Independencia (2):** la dependencia de STORY-217 y de STORY-218 a STORY-221 es estructural en la épica (el grep de cierre de CS-6 cubre a todas) y ya está declarada. No planificar esta historia hasta que STORY-217 esté en `COMPLETED`, y dejarla para el final de la épica, como dice su nota.
- **S – Small (3):** con 14 archivos de cambio queda margen ante el umbral de 20 de ADR-0024. Si en el planning aparecen más archivos con `ACCEPTANCE` (por ejemplo, otras guías), volver a contar.
- **Cobertura Regla ↔ AC:**
  - Regla-1 → AC-3: cubierta. El paso `Pero` admite los registros históricos sin reescribirlos.
  - Regla-2 → AC-1: cubierta por el paso `Y npm run verify:repository pasa`.
- **T – Testeable (4), observación:** AC-1 dice «muestran el pipeline VERIFY → DELIVER». Para que sea comprobable sin interpretación, puede añadirse un grep acotado a esos archivos (p. ej. `git grep -niE "acceptance"` sobre la lista de `Archivos de cambio`) que no devuelva coincidencias salvo las permitidas.
