---
type: finvest-evaluation
story-id: STORY-231
finvest-score: 4.25
verdict: APPROVED
evaluated: 2026-12-12
---
# Evaluación FINVEST

## Veredicto

**Veredicto:** `APPROVED` — FINVEST 4.25 ≥ 4.0, sin dimensiones críticas

## Historia evaluada

> **Como** mantenedor de Agile-SDDF que entrega cada historia verificada con `/story-delivery`
> **Quiero** que `skills/story-delivery/SKILL.md` ocupe al menos un 30 % menos de bytes y menos de 500 líneas, con la descripción en 350 caracteres o menos
> **Para** que la entrega cueste menos tokens y que su descripción, que se paga en cada sesión, siga activando el skill con las mismas frases

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | `# 📖 Historia:` + `## Narrativa` del template actual; rol real, acción concreta y beneficio medible (≥ 30 % de bytes, < 500 líneas, ≤ 350 caracteres) |
| Criterios de aceptación | 5 | Sección presente con tres escenarios principales (AC-1 a AC-3) y un escenario alternativo/error (AC-4), nombrados como `###` |
| Escenarios Gherkin | 5 | Cuatro escenarios en bloques ` ```gherkin ` bien formados, con `Y`; AC-4 es un escenario de error con `Pero` |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 — se evalúa INVEST.

---

## Fase 2: Evaluación INVEST

_(Solo se completa si F_score ≥ 2.5)_

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 3 | AC-1 compacta «según la guía de redacción lean», que define STORY-223 (SPECIFY/DONE, no entregada). Es una dependencia de orden, no un bloqueo: los umbrales de AC-1 y AC-2 están fijados en la propia historia |
| **N** – Negociable | 4 | Fija resultados (≤ 24 423 bytes, < 500 líneas, ≤ 350 caracteres, siete frases de invocación) y deja abierto cómo compactar |
| **V** – Valiosa | 4 | Valor claro y medible en bytes del skill y en caracteres de la descripción, que se cargan en cada sesión; los bytes son un sustituto de los tokens |
| **E** – Estimable | 4 | Un solo archivo con línea base verificada (528 líneas, 34 891 bytes, descripción de 606 caracteres, sin `triggers:`); AC-3 y AC-4 exigen corridas de LLM de costo menos predecible |
| **S** – Small | 2 | 4 escenarios (rango 4–5 de la rúbrica) y 17 pasos en total; AC-1 concentra 6 pasos con 3 `Y`. Ninguna tabla de `Ejemplos` |
| **T** – Testeable | 4 | AC-1 y AC-2 son deterministas (`wc -c`, `wc -l`, conteo de caracteres, búsqueda de literales); AC-3 y AC-4 comparan contra «la versión original» y AC-4 no nombra la condición `enforcement: error` de la que depende el bloqueo |

**INVEST_Score = (3 + 4 + 4 + 4 + 2 + 4) / 6 = 3.50 / 5.0**

---

## Resultado Final

**F – Formato:** 5.00 / 5.0
**I – Independencia:** 3 / 5
**N – Negociable:** 4 / 5
**V – Valiosa:** 4 / 5
**E – Estimable:** 4 / 5
**S – Small:** 2 / 5
**T – Testeable:** 4 / 5

**FINVEST Score:** 4.25 / 5.0

---

## Comentarios y Recomendaciones

- **Veracidad (verificada):** las cifras de la historia coinciden con el filesystem. `skills/story-delivery/SKILL.md` tiene 34 891 bytes y 528 líneas, y su descripción plegada tiene 606 caracteres. El 70 % de 34 891 es 24 423,7, así que el umbral «24 423 bytes o menos» es correcto. La precondición `VERIFY/DONE` (`skills/story-delivery/SKILL.md:199`) y el mensaje de bloqueo que sugiere `--force` (`skills/story-delivery/SKILL.md:379`) existen como los describen AC-3 y AC-4.
- **I – Independencia (3):** desacoplar AC-1 de STORY-223. Reemplazar «Cuando el mantenedor lo compacta según la guía de redacción lean» por «Cuando el mantenedor lo compacta» y dejar la guía solo como dependencia de orden en `## 🔗 Notas adicionales`, donde ya figura.
- **S – Small (2):** con 4 escenarios, la historia queda en el rango «Grande» de la rúbrica. Hay dos formas de bajarla a 3 sin dividirla:
  - Mover el último paso de AC-1 («`npm test` y `npm run verify:repository` pasan, sin cambios en `test/` ni en los casos existentes de `evals.json`») a una regla o al DoD. AC-1 bajaría de 6 a 5 pasos.
  - Fusionar AC-3 y AC-4 en un Esquema del escenario con `Ejemplos` (DoD cumplido → `DELIVER/DONE`; criterio incumplido → bloqueo y `story.md` sin cambios). Cuenta como un escenario, así que la historia quedaría en 3.

  Dividirla no aporta: es un solo archivo, y AC-2 (descripción) no se entrega con valor separado de AC-1.
- **T – Testeable (4):**
  - En AC-4, nombrar la condición del bloqueo: «Dado una historia en VERIFY/DONE con un criterio incumplido del DoD de entrega con `enforcement: error`». Con `enforcement: warn` el skill solo advierte y sigue a la pregunta final (`skills/story-delivery/SKILL.md:367`). El DoD actual del repositorio declara `error`, así que el escenario se cumple hoy, pero la condición queda implícita.
  - En AC-3 y AC-4, nombrar el resultado esperado en lugar de compararlo con «la versión original». Por ejemplo, en AC-4: «Entonces se muestra `❌ Entrega bloqueada: criterios incumplidos del DoD` y la sugerencia `/story-delivery {story_id} --force`».
- **Cobertura de reglas (observación):** Regla-2 incluye los flags `--dry-run` y `--force`, pero ningún AC los ejercita: AC-4 solo comprueba que el mensaje sugiere `--force`. Conviene indicar en AC-1 que las anclas inventariadas incluyen estados, flags y mensajes de error, o marcar Regla-2 como cubierta también por AC-1.
