---
type: finvest-evaluation
story-id: STORY-219
finvest-score: 4.00
verdict: APPROVED
evaluated: 2026-12-08
---
# Evaluación FINVEST

## Veredicto

**Veredicto:** `APPROVED` — FINVEST 4.00 ≥ 4.0, sin dimensiones críticas

## Historia evaluada

> **Como** desarrollador que termina de verificar una historia con `/story-verify`
> **Quiero** entregarla directamente con `/story-delivery` desde `VERIFY/DONE`
> **Para** no repetir la verificación ni sumar una tercera confirmación humana seguida antes de entregar

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | `# 📖 Historia:` + `## Narrativa` con rol real, acción concreta y beneficio observable. |
| Criterios de aceptación | 5 | Sección completa con cuatro escenarios principales y un escenario alternativo nombrados como `###`. |
| Escenarios Gherkin | 5 | Cinco bloques ` ```gherkin ` con `Dado/Cuando/Entonces/Y`; AC-5 usa `Pero`. |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 — se evalúa INVEST.

---

## Fase 2: Evaluación INVEST

_(Solo se completa si F_score ≥ 2.5)_

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 2 | Depende de STORY-217 (ADR-0025), que todavía no está entregada: ese ADR decide dónde queda la mitigación de ADR-0021 y qué pasa con las filas de §5 de `validation-contract-policy.md`. También está acoplada a STORY-220, porque la clave `acceptance` de `sddf.config.yaml` y el guardrail siguen existiendo mientras el skill se borra. |
| **N** – Negociable | 3 | Fija el qué y el por qué con datos (2 de 197 historias), pero prescribe bastante superficie: copias idénticas byte a byte, comandos exactos y archivos concretos. Queda poco margen para negociar el cómo. |
| **V** – Valiosa | 4 | Valor claro y respaldado con datos: elimina una confirmación humana redundante que casi nadie usó. |
| **E** – Estimable | 3 | Se puede estimar en tallas (T-shirt), pero con incertidumbre por el acoplamiento entre skills, scripts y tests. La línea `Archivos de cambio` no existe, y la mitigación de ADR-0021 que debe pasar a `/story-delivery` no tiene escenario. |
| **S** – Small | 2 | 5 escenarios y 22 pasos. La superficie real toca 7 `SKILL.md`: `story-acceptance` (borrado), `story-delivery`, `story-verify`, `story-code-review`, `story-complete`, `story-testcases` y `epic-validate`. Eso supera el umbral de 5 `SKILL.md` de ADR-0024. |
| **T** – Testeable | 4 | Camino feliz, rechazo de la historia legada y comandos de gate concretos (`npm test`, `npm run verify:repository`). AC-4 agrupa cuatro verificaciones distintas bajo un `Cuando` que no es una acción del usuario. |

**INVEST_Score = (2 + 3 + 4 + 3 + 2 + 4) / 6 = 3.00 / 5.0**

---

## Resultado Final

**F – Formato:** 5.00 / 5.0
**I – Independencia:** 2 / 5
**N – Negociable:** 3 / 5
**V – Valiosa:** 4 / 5
**E – Estimable:** 3 / 5
**S – Small:** 2 / 5
**T – Testeable:** 4 / 5

**FINVEST Score:** 4.00 / 5.0

---

## Comentarios y Recomendaciones

- **Veredicto en el límite:** 4.00 es exactamente el umbral. Bajar un punto en cualquier dimensión INVEST deja la historia en `NEEDS-REFINEMENT`.
- **I – Independencia (2):** declarar en `## 🔗 Notas adicionales` que la historia se planifica cuando STORY-217 esté en `COMPLETED`. Declarar también el orden con STORY-220: el skill y la etapa `acceptance` del DoD deben retirarse en la misma versión para que `verify:repository` no quede referenciando un skill borrado.
- **E – Estimable (3):**
  - Falta un escenario para la mitigación de ADR-0021. `skills/story-code-review/SKILL.md:340` dice que si la historia rebaja su propio listón «lo decide el humano en `/story-acceptance`». Según el alcance de la épica, esa decisión pasa a la confirmación de `/story-delivery`, pero ningún AC lo exige.
  - Agregar la línea `- **Archivos de cambio:**` con rutas completas para dimensionar la superficie.
- **S – Small (2):**
  - Con 7 `SKILL.md`, la historia supera el umbral de ADR-0024. Hoy no obliga a dividir porque S = 2, pero si el refinamiento agrega el escenario de la mitigación, S puede bajar a 1.
  - Hay un split natural por superficie: (a) entrega desde `VERIFY/DONE`, con `story-delivery`, `story-verify`, `story-complete` y la mitigación de ADR-0021; (b) retiro del skill y contratos de dos gates, con el borrado, `fix-directives` (plantilla, semillas y test), la política, `verify-validation-contract.js` y `epic-validate`.
  - La alternativa es registrar en `## 🔗 Notas adicionales` una decisión del PO o una excepción según ADR-0024.
- **N – Negociable (3):** mover a `## ⚙️ Criterios no funcionales` las verificaciones de repositorio que hoy ocupan AC-4 (copias byte a byte, `npm test`, `verify:repository`). Así los escenarios quedan centrados en el comportamiento y la sección deja de decir `[Por completar]`.
- **T – Testeable (4), observación:** dividir AC-4 o reescribir su `Cuando` como una acción, por ejemplo «Cuando el mantenedor busca el skill y los escritores de `fix-directives.md`». Además, el `Y` de AC-1 sobre `/story-complete` verifica otro skill. Conviene acotarlo a que `/story-complete` acepta la historia entregada.
