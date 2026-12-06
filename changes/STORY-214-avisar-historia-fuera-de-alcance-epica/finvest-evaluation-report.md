---
type: finvest-evaluation
story-id: STORY-214
finvest-score: 4.42
verdict: APPROVED
evaluated: 2026-12-06
---
# Evaluación FINVEST

## Veredicto

**Veredicto:** `APPROVED` — FINVEST 4.42 ≥ 4.0, sin dimensiones críticas

## Historia evaluada

> **Como** Product Owner que planifica una historia de una épica con sección «Fuera de alcance»
> **Quiero** que `/story-analyze` me avise cuando la historia aborda algo que la épica declara fuera de alcance
> **Para** corregir la historia o la épica antes de implementar, y no descubrir el desvío en el code review o en la validación de la épica

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | Par `# 📖 Historia:` + `## Narrativa` del template actual; rol real (PO que planifica), acción concreta (aviso de `/story-analyze`) y beneficio claro (corregir antes de implementar). |
| Criterios de aceptación | 5 | Sección `## ✅ Criterios de aceptación (escenarios Gherkin)` con AC-1 (escenario principal) y AC-2 (escenario alternativo) nombrados como `###`. |
| Escenarios Gherkin | 5 | Dos escenarios en bloques `gherkin` con `Dado/Y/Cuando/Entonces`; AC-2 es un Esquema del escenario con tabla `Ejemplos` de 3 filas. |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 — se evalúa INVEST.

---

## Fase 2: Evaluación INVEST

_(Solo se completa si F_score ≥ 2.5)_

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 4 | Su única dependencia (STORY-213, sección `fuera-de-alcance` en `docs/templates/epic-template.md`) ya está entregada. No comparte archivos de cambio con STORY-215 (`epic-generate-stories`, `epic-generate-all-stories`), y la Regla-3 hace que ambas convivan en cualquier orden. |
| **N** – Negociable | 4 | Define el resultado observable en `analyze.md` y reutiliza piezas que existen (Pasos 5b/5c, Correlación 4, fila «Restricciones respetadas», tipo D WARNING); el cómo de la detección queda abierto. |
| **V** – Valiosa | 4 | Valor claro para el PO: el desvío respecto de la épica aparece en PLAN y no en code review o VALIDATE. Es observable (aparece o no el aviso), sin métrica cuantitativa. |
| **E** – Estimable | 4 | Superficie acotada y declarada (2 archivos de un mismo skill) sobre un paso existente; sin incertidumbre técnica relevante. |
| **S** – Small | 3 | 2 escenarios (el Esquema cuenta como uno; su tabla tiene 3 filas, sin bajar nivel) y 8 pasos en total: pequeña, en el ideal. |
| **T** – Testeable | 4 | Resultados concretos y verificables (❌ citando el elemento, tipo D, WARNING, ausencia de aviso). El juicio de «aborda» es semántico y la regla no fija cuándo un solapamiento parcial cuenta como abordaje. |

**INVEST_Score = (4 + 4 + 4 + 4 + 3 + 4) / 6 = 3.83 / 5.0**

---

## Resultado Final

**F – Formato:** 5.00 / 5.0
**I – Independencia:** 4 / 5
**N – Negociable:** 4 / 5
**V – Valiosa:** 4 / 5
**E – Estimable:** 4 / 5
**S – Small:** 3 / 5
**T – Testeable:** 4 / 5

**FINVEST Score:** 4.42 / 5.0

---

## Comentarios y Recomendaciones

- **S – Small (3):** el tamaño es adecuado para una sola entrega y no conviene dividirla. Mantener fuera de alcance, como ya declara la historia, cualquier extensión a otros skills (`/epic-analyze`, `/story-code-review`) en lugar de ampliar esta durante la planificación.
- **T – Testeable (4, opcional):** para que los evals de `skills/story-analyze/evals/evals.json` no dependan de un juicio ambiguo, considerar precisar en la Regla-2 qué cuenta como «abordar» (por ejemplo: la acción de la narrativa o el `Cuando`/`Entonces` de un AC coincide con el elemento excluido; una mención tangencial en el contexto no cuenta) y añadir a `Ejemplos` de AC-2 una fila con mención solo en `## Contexto y valor`.
- **Nota de veracidad:** se verificó en el filesystem que existen los Pasos 5b/5c, la Correlación 4, la fila «Restricciones respetadas» y el tipo D (WARNING) en `skills/story-analyze/SKILL.md`, y la clave `fuera-de-alcance` en `docs/templates/epic-template.md`.
