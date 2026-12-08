---
type: finvest-evaluation
story-id: STORY-221
finvest-score: 4.02
verdict: APPROVED
evaluated: 2026-12-08
---
# Evaluación FINVEST

## Veredicto

**Veredicto:** `APPROVED` — FINVEST 4.02 ≥ 4.0, sin dimensiones críticas

## Historia evaluada

> **Como** practitioner que actualiza su proyecto a Agile-SDDF 7.0.0 con historias en valores de estado legados
> **Quiero** que `/skill-preflight` me avise de cada historia en `ACCEPTANCE/*` con su destino `VERIFY/DONE` y que los skills dejen de aceptar `READY-FOR-IMPLEMENT`
> **Para** saber qué historias editar a mano sin que ningún skill las migre ni las procese con un estado retirado

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | `# 📖 Historia:` + `## Narrativa` con rol real (practitioner que actualiza a 7.0.0), acción concreta y beneficio observable. |
| Criterios de aceptación | 5 | Un escenario principal (AC-1) y cuatro alternativos (AC-2 a AC-5), nombrados como `###`. |
| Escenarios Gherkin | 4 | Cinco bloques ` ```gherkin ` bien formados con `Dado/Cuando/Entonces/Y`; ninguno usa `Pero` ni `Ejemplos`. |

**F_score = (5 × 0.4) + (5 × 0.3) + (4 × 0.3) = 4.70 / 5.0**

✅ F_score ≥ 2.5 — se evalúa INVEST.

---

## Fase 2: Evaluación INVEST

_(Solo se completa si F_score ≥ 2.5)_

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 2 | Sigue dependiendo de STORY-217 (ADR-0025), no entregada, para la ventana del aviso de `ACCEPTANCE`. El tratamiento en `epic-analyze` ya lo decidió el PO. El acoplamiento con STORY-219 (misma versión 7.0.0) está declarado. |
| **N** – Negociable | 4 | Los escenarios describen comportamiento observable. La redacción del aviso queda abierta, y las comprobaciones de repositorio pasaron a NFR. |
| **V** – Valiosa | 4 | Valor claro para el practitioner que migra: sabe qué historias editar y ningún skill procesa un estado retirado. |
| **E** – Estimable | 4 | `Archivos de cambio` completo (17 rutas, 5 `SKILL.md`), las dos decisiones abiertas que la afectaban quedaron fijadas por el PO y las dependencias están identificadas. |
| **S** – Small | 2 | 5 escenarios y 20 pasos; 5 `SKILL.md` y 17 archivos de cambio no índice, en el límite del umbral de ADR-0024 para `SKILL.md`. |
| **T** – Testeable | 4 | AC-4 define el resultado en positivo (MAD-03 y nota de valor legado), AC-5 cubre el origen de rework retirado, y NFR-1 a NFR-3 dan comandos concretos. |

**INVEST_Score = (2 + 4 + 4 + 4 + 2 + 4) / 6 = 3.33 / 5.0**

---

## Resultado Final

**F – Formato:** 4.70 / 5.0
**I – Independencia:** 2 / 5
**N – Negociable:** 4 / 5
**V – Valiosa:** 4 / 5
**E – Estimable:** 4 / 5
**S – Small:** 2 / 5
**T – Testeable:** 4 / 5

**FINVEST Score:** 4.02 / 5.0

---

## Comentarios y Recomendaciones

- **I – Independencia (2):** la dependencia de STORY-217 es estructural en la épica y está declarada. No planificar antes de que STORY-217 esté en `COMPLETED`; entregar en la misma versión que STORY-219. Conviene añadir `STORY-219-entrega-desde-verify-done-sin-story-acceptance` a `related:`.
- **S – Small (2):** está justo en el límite de 5 `SKILL.md` de ADR-0024. Si en el planning aparece otro `SKILL.md` (por ejemplo, el de `epic-refine`), volver a contar y registrar la vía de ADR-0024 o dividir por skill (aviso de `skill-preflight` / rechazo en los skills de implementación).
- **Cobertura Regla ↔ AC:**
  - Regla-1 → AC-1: cubierta (`Y no escribe ningún archivo`).
  - Regla-2 → AC-2: cubierta (historia archivada sin aviso).
  - Regla-3 → AC-1: el eval codifica el caso de AC-1; se verifica en el planning con los casos de `skill-preflight`.
  - Regla-4 → AC-4: cubierta (hija en `READY-FOR-IMPLEMENT` → MAD-03; hija en `ACCEPTANCE` → nota de valor legado).
  - Regla-5 → AC-5 y NFR-2: cubierta.
- **Formato (Gherkin 4), observación:** AC-3 podría añadir `Pero story.md no cambia` en lugar de `Y` para llegar a 5; no afecta al veredicto.
- **Coherencia con la épica:** NFR-1 permite casos de rechazo de los evals en el grep de `READY-FOR-*`; CS-6 de EPIC-033 aún no los permite y debe ajustarse (decisión del PO del 2026-12-08).
