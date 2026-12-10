---
type: finvest-evaluation
story-id: STORY-217
finvest-score: 4.33
verdict: APPROVED
evaluated: 2026-12-08
---
# Evaluación FINVEST

## Veredicto

**Veredicto:** `APPROVED` — FINVEST 4.33 ≥ 4.0, sin dimensiones críticas

## Historia evaluada

> **Como** mantenedor de Agile-SDDF que va a retirar el estado `ACCEPTANCE` y el skill `story-acceptance`
> **Quiero** registrar ADR-0025, que reemplaza a ADR-0022 y fija el workflow de historia sin `ACCEPTANCE`
> **Para** que las historias de EPIC-033 que cambian skills, DoD y documentación partan de una decisión aceptada y no de supuestos

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | `# 📖 Historia:` + `## Narrativa` con rol real, acción concreta y beneficio específico |
| Criterios de aceptación | 5 | Sección `## ✅ Criterios de aceptación (escenarios Gherkin)` con dos escenarios principales y uno alternativo nombrados como `###` |
| Escenarios Gherkin | 5 | Tres bloques ` ```gherkin ` con `Dado/Cuando/Entonces/Y`; el alternativo usa `Pero` |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 — se evalúa INVEST.

---

## Fase 2: Evaluación INVEST

_(Solo se completa si F_score ≥ 2.5)_

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 4 | No depende de ninguna historia; las demás de EPIC-033 dependen de ella, así que fija el orden pero no se bloquea |
| **N** – Negociable | 4 | AC-2 agrupa el contenido del ADR por temas y AC-3 exige registrar la opción elegida y su motivo sin predecir cuál; la redacción del ADR queda abierta |
| **V** – Valiosa | 3 | Valor claro para el mantenedor y los agentes que implementan la épica, pero indirecto para el practitioner y no medible |
| **E** – Estimable | 4 | Redactar un ADR y actualizar dos archivos más; la incertidumbre se limita a cerrar las cinco decisiones abiertas, que ya tienen propuesta |
| **S** – Small | 3 | Tres escenarios y tres archivos de cambio; AC-2 tiene tres pasos `Y` |
| **T** – Testeable | 4 | AC-1 y AC-3 se verifican sobre el frontmatter de los ADR, el índice y `git diff`; AC-2 exige leer el ADR; incluye escenario alternativo con `Pero` |

**INVEST_Score = (4 + 4 + 3 + 4 + 3 + 4) / 6 = 3.67 / 5.0**

---

## Resultado Final

**F – Formato:** 5.00 / 5.0
**I – Independencia:** 4 / 5
**N – Negociable:** 4 / 5
**V – Valiosa:** 3 / 5
**E – Estimable:** 4 / 5
**S – Small:** 3 / 5
**T – Testeable:** 4 / 5

**FINVEST Score:** 4.33 / 5.0

---

## Comentarios y Recomendaciones

- **V – Valiosa (3):** el `Para` puede nombrar el efecto observable para el practitioner: que el pipeline de historia tenga una única fuente de autoridad sin `ACCEPTANCE` antes de que cambien skills y DoD, de modo que la documentación y los skills no se contradigan durante la épica.
- **S – Small (3):** tres escenarios con 16 pasos en total. No conviene dividirla: un ADR es una unidad de decisión y la superficie son tres archivos.
- **Cobertura de reglas:** las tres reglas tienen un escenario que las ejercita (Regla-1 → AC-1, Regla-2 → AC-2, Regla-3 → AC-3).
- **Notas — Archivos de cambio:** el nombre de ADR-0025 es una propuesta; si cambia su slug al redactarlo, actualizar la línea.
