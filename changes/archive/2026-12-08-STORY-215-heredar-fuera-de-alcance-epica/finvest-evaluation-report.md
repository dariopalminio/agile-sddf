---
type: finvest-evaluation
story-id: STORY-215
finvest-score: 4.42
verdict: APPROVED
evaluated: 2026-12-06
---
# Evaluación FINVEST

## Veredicto

**Veredicto:** `APPROVED` — FINVEST 4.42 ≥ 4.0, sin dimensiones críticas

## Historia evaluada

> **Como** Product Owner que genera las historias de una épica con sección «Fuera de alcance»
> **Quiero** que cada historia generada reciba en su sección «🚫 Fuera de alcance» las exclusiones de la épica que la nombran
> **Para** que quien especifica, planifica o implementa la historia vea esos límites sin abrir `epic.md`

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | `# 📖 Historia:` + `## Narrativa` con rol concreto, acción observable por el usuario y beneficio distinto de la acción |
| Criterios de aceptación | 5 | Sección presente con escenario principal (AC-1) y alternativo (AC-2) nombrados como `###` |
| Escenarios Gherkin | 5 | Dos escenarios en bloques `gherkin`, ambos Esquemas del escenario con tabla `Ejemplos`; AC-1 usa `Y` en `Dado` y en `Entonces` |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 — se evalúa INVEST.

---

## Fase 2: Evaluación INVEST

_(Solo se completa si F_score ≥ 2.5)_

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 4 | Depende de STORY-213, ya implementada (CODE-REVIEW/DONE); es independiente de STORY-214 y puede entregarse en cualquier orden con ella |
| **N** – Negociable | 4 | Describe el comportamiento observable sin prescribir cómo se implementa; la Regla-2 fija el criterio de coincidencia (por nombre, como las viñetas de `notas`), una decisión de producto que la nota de supuesto deja abierta a discusión |
| **V** – Valiosa | 3 | El valor es claro (ver los límites de la épica desde la historia), pero cualitativo; la propia historia lo declara opcional («solo contexto») |
| **E** – Estimable | 4 | Superficie acotada y explícita: 2 `SKILL.md` y 2 `evals.json`; reutiliza una regla de coincidencia que ya existe en el Paso 2a |
| **S** – Small | 3 | 2 escenarios (cada Esquema cuenta como uno) y 8 pasos; tablas `Ejemplos` de 2 filas, sin bajada de nivel |
| **T** – Testeable | 5 | Esquemas con valores concretos, comprobación positiva («contiene») y negativa («no contiene») sobre texto literal; automatizable como eval |

**INVEST_Score = (4 + 4 + 3 + 4 + 3 + 5) / 6 = 3.83 / 5.0**

---

## Resultado Final

**F – Formato:** 5.00 / 5.0
**I – Independencia:** 4 / 5
**N – Negociable:** 4 / 5
**V – Valiosa:** 3 / 5
**E – Estimable:** 4 / 5
**S – Small:** 3 / 5
**T – Testeable:** 5 / 5

**FINVEST Score:** 4.42 / 5.0

---

## Comentarios y Recomendaciones

- **V – Valiosa (3):** concretar el beneficio en el `Para` con un efecto observable en el flujo, por ejemplo: «para que `/story-design` y `/story-implement` no propongan lo que la épica excluye». Así el valor deja de ser solo de lectura y se conecta con el aviso de STORY-214.
- **S – Small (3):** es el tamaño ideal. Mantener los dos escenarios: si en el refinamiento surgen casos nuevos (sobrescritura de un `story.md` existente en el Paso 4b, historias fusionadas con varias coincidencias), conviene llevarlos a reglas cubiertas por los escenarios existentes o a otra historia, en lugar de añadir un tercer `Cuando`.
- **N / E — observación:** la coincidencia «la viñeta contiene el nombre de la línea» puede dar falsos positivos con nombres cortos o genéricos (p. ej. una historia «Pedidos» casaría casi cualquier exclusión). No baja el score, pero conviene decidirlo antes de planificar: aceptar el riesgo (la copia es solo contexto) o acotarlo en la Regla-2.
