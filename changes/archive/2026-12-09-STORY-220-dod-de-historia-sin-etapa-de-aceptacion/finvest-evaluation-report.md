---
type: finvest-evaluation
story-id: STORY-220
finvest-score: 4.25
verdict: APPROVED
evaluated: 2026-12-08
---
# Evaluación FINVEST

## Veredicto

**Veredicto:** `APPROVED` — FINVEST 4.25 ≥ 4.0, sin dimensiones críticas

## Historia evaluada

> **Como** equipo que adopta SDDF y configura su Definition of Done por etapa
> **Quiero** que el DoD de historia no tenga etapa `acceptance` y que la documentación explique cómo exigir la aceptación del PO en el DoD de entrega
> **Para** que `sddf-init` y `sddf-constitution` no me siembren un guardrail que ningún skill lee y, si mi equipo exige la aceptación del PO, expresarla con un solo criterio en `dod-story-deliver.md`

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | `# 📖 Historia:` + `## Narrativa` con rol real, acción concreta y beneficio observable desde el equipo adoptante. |
| Criterios de aceptación | 5 | Dos escenarios principales y uno alternativo/error (AC-2), nombrados como `###`. |
| Escenarios Gherkin | 5 | Tres bloques ` ```gherkin ` con `Dado/Cuando/Entonces/Y`; AC-3 usa `Pero`. |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 — se evalúa INVEST.

---

## Fase 2: Evaluación INVEST

_(Solo se completa si F_score ≥ 2.5)_

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 2 | Se planifica después de STORY-217 (ADR-0025), que todavía no está entregada. AC-2 se verifica de punta a punta tras STORY-219. El orden con STORY-219 (misma versión) y el archivo compartido quedan declarados, pero la dependencia sigue siendo real. |
| **N** – Negociable | 4 | Los escenarios describen comportamiento observable. Las verificaciones de repositorio pasaron a NFR y la redacción de la nota de aceptación del PO queda abierta. |
| **V** – Valiosa | 4 | Valor claro y observable para el equipo adoptante: no se siembra un guardrail sin lector y la aceptación del PO se exige con un solo criterio. |
| **E** – Estimable | 4 | `Archivos de cambio` completo (17 rutas). El comportamiento con la etapa legada en proyectos consumidores quedó decidido por el PO, y los archivos compartidos con STORY-219 y STORY-222 están identificados. |
| **S** – Small | 3 | 3 escenarios y 13 pasos; 2 `SKILL.md` y 17 archivos de cambio no índice, dentro del umbral de ADR-0024. |
| **T** – Testeable | 4 | El `Cuando` de AC-1 es una acción del usuario, AC-2 cubre el camino de bloqueo y AC-3 exige el criterio literal con una restricción `Pero` verificable. NFR-1 y NFR-2 dan comandos concretos. |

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

- **I – Independencia (2):** la dependencia de STORY-217 es estructural en la épica (el ADR gobierna el workflow) y ya está declarada. No planificar esta historia antes de que STORY-217 esté en `COMPLETED`, y entregarla en la misma versión que STORY-219.
- **S – Small (3):** con 17 archivos de cambio queda margen ante el umbral de 20 de ADR-0024. Si en el planning aparecen más archivos (por ejemplo, evals de `sddf-constitution` o de `sddf-init`), volver a contar.
- **Cobertura Regla ↔ AC:**
  - Regla-1 → AC-3: cubierta por el paso `Pero`.
  - Regla-2 → AC-1 y NFR-1: AC-1 cubre la clave de `sddf.config.yaml` y las etapas; NFR-1 cubre `dod-rules.md`, los ejemplos `dod-*` y el índice deprecado. `test/dod-story.test.js` queda cubierto implícitamente por NFR-2 (`npm test`).
- **T – Testeable (4), observación:** AC-1 encadena `/sddf-init` y `/sddf-constitution` en un mismo `Cuando`. En el planning, conviene decidir qué skill siembra cada guardrail para trazar cada paso a su caso de prueba.
