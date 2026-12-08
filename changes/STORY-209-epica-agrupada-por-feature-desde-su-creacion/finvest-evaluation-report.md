---
type: finvest-evaluation
story-id: STORY-209
finvest-score: 4.33
verdict: APPROVED
evaluated: 2026-12-05
---
# Evaluación FINVEST

## Veredicto

**Veredicto:** `APPROVED` — FINVEST 4.33 ≥ 4.0, sin dimensiones críticas

## Historia evaluada

> **Como** Product Owner que crea una épica con `/epic-creation`
> **Quiero** que, al listar las historias, me pregunte el dominio, la capacidad y la feature de cada una y escriba cada historia planificada bajo el encabezado de su feature
> **Para** no tener que agrupar a mano el índice de la épica después de crearla

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | `# 📖 Historia:` + `## Narrativa` con rol real (PO que crea una épica con `/epic-creation`), acción concreta (preguntar la feature y escribir cada historia bajo su encabezado) y beneficio observable (no reagrupar el índice a mano). |
| Criterios de aceptación | 5 | Sección `## ✅ Criterios de aceptación (escenarios Gherkin)` con escenario principal (AC-1) y escenario alternativo/error (AC-2) nombrados como `###`. |
| Escenarios Gherkin | 5 | Dos bloques ` ```gherkin ` con `Dado/Y/Cuando/Entonces`; AC-2 es un Esquema del escenario con tabla `Ejemplos` y `Pero`. |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 — se evalúa INVEST.

---

## Fase 2: Evaluación INVEST

_(Solo se completa si F_score ≥ 2.5)_

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 2 | Depende de STORY-208 (en `SPECIFY/DONE`, no entregada): la última aserción de AC-1 exige que `/epic-format-validation` apruebe la sección agrupada, regla que introduce STORY-208. La escritura agrupada y la repregunta de AC-2 se pueden implementar y probar sin ella; la dependencia está declarada en las notas. |
| **N** – Negociable | 4 | Fija el formato del encabezado, que es contrato de STORY-208, pero deja abierto cómo se pregunta la feature (un solo dato o tres) y cómo se redacta la repregunta. |
| **V** – Valiosa | 4 | Valor claro y observable para el PO: toda épica nueva nace agrupada y no hay que reorganizar el índice antes de `/epic-generate-stories`. |
| **E** – Estimable | 4 | Superficie acotada y declarada: `skills/epic-creation/SKILL.md` y su `evals.json` (1 `SKILL.md`, 2 archivos de cambio). |
| **S** – Small | 3 | 2 escenarios (el Esquema de AC-2 cuenta como uno; sus 3 filas son datos) con 11 pasos en total (AC-1 con 6, AC-2 con 5). Tamaño adecuado para una entrega. |
| **T** – Testeable | 5 | Condiciones exactas y automatizables: encabezados literales, orden y unicidad de cada encabezado, reparto de historias por feature y tabla `Ejemplos` con una parte faltante, una parte vacía y cuatro partes. |

**INVEST_Score = (2 + 4 + 4 + 4 + 3 + 5) / 6 = 3.67 / 5.0**

---

## Resultado Final

**F – Formato:** 5.00 / 5.0
**I – Independencia:** 2 / 5
**N – Negociable:** 4 / 5
**V – Valiosa:** 4 / 5
**E – Estimable:** 4 / 5
**S – Small:** 3 / 5
**T – Testeable:** 5 / 5

**FINVEST Score:** 4.33 / 5.0

---

## Comentarios y Recomendaciones

- **I – Independencia (2):** la dependencia de STORY-208 es intrínseca a la épica (la plantilla y la regla de forma son su entregable). Planificar e implementar STORY-209 después de entregar STORY-208; no conviene quitar de AC-1 la aserción de `APPROVED`, porque es el criterio de salida CS-3 de EPIC-032.
- **S – Small (3):** el tamaño es correcto; no hace falta dividir. AC-1 concentra 3 `Y`; si en PLAN resulta pesado, la aserción de `/epic-format-validation` puede pasar a la verificación de la épica (SMOKE-1), que ya la cubre.
- **Cobertura Regla↔AC:** las cuatro reglas tienen un escenario que las ejercita. Regla-2 la cubre la asignación intercalada de AC-1 («cada uno una sola vez», «en ese orden») y Regla-4 las tres filas de `Ejemplos` de AC-2.
