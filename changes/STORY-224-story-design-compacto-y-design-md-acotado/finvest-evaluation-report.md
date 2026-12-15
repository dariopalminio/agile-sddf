---
type: finvest-evaluation
story-id: STORY-224
finvest-score: 4.33
verdict: APPROVED
evaluated: 2026-12-12
---
# Evaluación FINVEST

## Veredicto

**Veredicto:** `APPROVED` — FINVEST 4.33 ≥ 4.0, sin dimensiones críticas

## Historia evaluada

> **Como** mantenedor de Agile-SDDF que planifica cada historia con `/story-design`
> **Quiero** que `skills/story-design/SKILL.md` ocupe al menos un 30 % menos de bytes y que `design.md` tenga un presupuesto de líneas, sin repetir `story.md` ni la plantilla
> **Para** que cada historia pague menos tokens al cargar el skill y al releer `design.md`, la salida más grande del pipeline

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | `# 📖 Historia:` + `## Narrativa` con rol real, entregable concreto (−30 % de bytes y presupuesto de líneas) y beneficio medible en tokens |
| Criterios de aceptación | 5 | Sección `## ✅ Criterios de aceptación (escenarios Gherkin)` con dos escenarios principales y uno alternativo/error nombrados como `###` |
| Escenarios Gherkin | 5 | Tres bloques ` ```gherkin ` con `Dado/Y/Cuando/Entonces`; AC-3 es un escenario de error con `Pero` |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 — se evalúa INVEST.

---

## Fase 2: Evaluación INVEST

_(Solo se completa si F_score ≥ 2.5)_

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 3 | Depende de STORY-223 (guía de redacción lean), aún en SPECIFY, y de que exista la referencia de SMOKE-2; el acoplamiento es suave porque los criterios de la guía ya están en CS-5 de la épica y la referencia la guarda la propia historia si va antes que STORY-225 |
| **N** – Negociable | 4 | Fija la meta (−30 %, presupuesto de líneas, remitir por ID) y deja abiertos qué texto se recorta, la forma del inventario de anclas y el valor del presupuesto |
| **V** – Valiosa | 4 | Ahorro medible de tokens en cada historia: −30 % del skill (AC-1) y −30 % de `design.md` (CNF-2), que releen hasta seis skills; el beneficio es para el practitioner que ejecuta el pipeline |
| **E** – Estimable | 4 | Un `SKILL.md` conocido (561 líneas, 24 324 bytes, verificados) y su plantilla de 40 líneas; la incertidumbre está en inventariar las anclas de tests, gates, evals y consumidores |
| **S** – Small | 3 | Tres escenarios (señal primaria: banda 2–3), con 17 pasos y varios `Y` en AC-1 y AC-2; la superficie es un skill y su plantilla |
| **T** – Testeable | 4 | AC-1 tiene umbrales exactos (≤ 17 026 bytes, < 500 líneas, ≤ 350 caracteres, sin `triggers:`) y comandos; AC-3 es verificable; AC-2 depende de un presupuesto de líneas que la historia no cuantifica |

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

- **I – Independencia (3):** la dependencia de STORY-223 es de orden, no de código: aceptable dentro de la épica. Para que la historia pueda empezar aunque la guía se retrase, basta con anotar en la línea `Dependencia` que, sin la guía, se aplica CS-5 de la épica como criterio de recorte.
- **S – Small (3):** no conviene dividirla. AC-1 (el skill) y AC-2 (su salida) son dos caras del mismo recorte; separarlos dejaría `design.md` acotado por un skill que aún no se compactó. Para aligerarla, AC-1 puede agrupar en un solo paso los cuatro umbrales de tamaño.
- **T – Testeable (4):** AC-2 dice «no supera el presupuesto de líneas declarado» sin decir dónde se declara ni cuánto vale. Conviene nombrar dónde vive (p. ej. la plantilla `assets/design-template.md` o el cuerpo de `SKILL.md`) para que el paso sea comprobable.
- **Cobertura de reglas:** Regla-2 → AC-2 y Regla-3 → AC-2 son reales. Regla-1 → AC-1, AC-3 es parcial: AC-3 verifica un solo mensaje y AC-1 lo cubre indirectamente vía `npm test` y evals; los estados y flags no tienen un paso propio. AC-3 podría citar el literal `❌ No se encontró story.md en: <ruta>` (tabla de errores de `SKILL.md`, línea 489) en lugar de «el mismo mensaje que con la versión original».
