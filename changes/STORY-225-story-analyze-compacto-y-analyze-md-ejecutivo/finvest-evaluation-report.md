---
type: finvest-evaluation
story-id: STORY-225
finvest-score: 4.33
verdict: APPROVED
evaluated: 2026-12-12
---
# Evaluación FINVEST

## Veredicto

**Veredicto:** `APPROVED` — FINVEST 4.33 ≥ 4.0, sin dimensiones críticas

## Historia evaluada

> **Como** mantenedor de Agile-SDDF que audita el planning de cada historia con `/story-analyze`
> **Quiero** que `skills/story-analyze/SKILL.md` ocupe al menos un 30 % menos de bytes y que `analyze.md` detalle solo hallazgos y criterios incumplidos y resuma las comprobaciones superadas
> **Para** que el gate de PLAN cueste menos tokens sin perder lo que leen `story-fix-plan`, `story-plan`, `story-refine` y `epic-analyze`

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | `# 📖 Historia:` + `## Narrativa` con rol real, entregable concreto (−30 % de bytes y `analyze.md` ejecutivo) y beneficio medible en tokens sin romper consumidores |
| Criterios de aceptación | 5 | Sección `## ✅ Criterios de aceptación (escenarios Gherkin)` con dos escenarios principales y uno alternativo/error nombrados como `###` |
| Escenarios Gherkin | 5 | Tres bloques ` ```gherkin ` con `Dado/Y/Cuando/Entonces`; AC-3 es un escenario de error con `Pero` |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 — se evalúa INVEST.

---

## Fase 2: Evaluación INVEST

_(Solo se completa si F_score ≥ 2.5)_

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 3 | Depende de STORY-223 (guía lean, en SPECIFY/DONE, sin implementar) y comparte con STORY-224 la referencia de SMOKE-2, que debe guardarse antes de compactar cualquiera de los dos skills; el acoplamiento es de orden, no de código |
| **N** – Negociable | 4 | Fija la meta (−30 %, sin `triggers:`, hallazgos detallados y aprobados resumidos) y deja abiertos qué se recorta, la forma del inventario de anclas y el presupuesto de líneas; los non-goals protegen códigos y severidades |
| **V** – Valiosa | 4 | Ahorro medible: −30 % del skill (AC-1) y −30 % de `analyze.md` (CNF-2), con mediana de 10 483 bytes sobre 83 historias; beneficio directo para quien ejecuta el gate de PLAN |
| **E** – Estimable | 4 | Línea base verificada (784 líneas, 39 246 bytes, `triggers:` en la línea 8) y plantilla de 3 851 bytes; la incertidumbre está en inventariar las anclas de cuatro consumidores y de `verify-validation-contract.js` |
| **S** – Small | 3 | Tres escenarios (señal primaria: banda 2–3), 17 pasos con varios `Y` en AC-1 y AC-2; la superficie es un skill y su plantilla |
| **T** – Testeable | 4 | AC-1 tiene umbrales exactos (≤ 27 472 bytes = 70 % de 39 246, ≤ 350 caracteres, sin `triggers:`) y comandos; AC-2 depende de un presupuesto de líneas no cuantificado y AC-3 de «el mismo error» sin literal |

**INVEST_Score = (3 + 4 + 4 + 4 + 3 + 4) / 6 = 3.67 / 5.0**

---

## Resultado Final

**F – Formato:** 5.00 / 5.0
**I – Independencia:** 3 / 5
**N – Negociable:** 4 / 5
**V – Valiosa:** 4 / 5
**E – Estimable:** 4 / 5
**S – Small:** 3 / 5
**T – Testeable:** 4 / 5

**FINVEST Score:** 4.33 / 5.0

---

## Comentarios y Recomendaciones

- **I – Independencia (3):** la dependencia de STORY-223 es aceptable dentro de la épica. Para que la historia no quede bloqueada si la guía se retrasa, conviene anotar en `Dependencia` que, sin la guía, se aplica CS-5 de la épica como criterio de recorte. El `Supuesto` sobre SMOKE-2 debería decir qué historia guarda la referencia (la primera de STORY-224/STORY-225 que llegue a IMPLEMENT).
- **S – Small (3):** no conviene dividirla: AC-1 (el skill) y AC-2 (su salida) son el mismo recorte. Para aligerarla, AC-1 puede agrupar en un solo paso los umbrales de tamaño y frontmatter.
- **T – Testeable (4):** AC-2 dice «no supera el presupuesto de líneas declarado» sin decir dónde se declara ni cuánto vale; conviene nombrar dónde vive (p. ej. `assets/analyze-report-template.md` o el cuerpo de `SKILL.md`).
- **⚠️ Literal de AC-3:** la versión original tiene dos textos para el mismo rechazo: `❌ Análisis rechazado: no se encontró ningún artefacto de implementación.` (flujo, línea 315) y `❌ Análisis rechazado: sin artefacto de implementación` (tabla de errores, línea 634). «El mismo error que con la versión original» es ambiguo; conviene que AC-3 cite el literal elegido y que la compactación unifique ambos en uno, sin que eso cuente como cambio de conducta (Regla-1).
- **Cobertura de reglas:** Regla-2 → AC-2 y Regla-3 → AC-2 son reales. Regla-1 → AC-1, AC-3 es parcial: AC-3 verifica un solo mensaje y AC-1 cubre el resto solo indirectamente vía `npm test` y evals; estados y flags no tienen un paso propio.
