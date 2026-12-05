---
type: finvest-evaluation
story-id: STORY-204
finvest-score: 4.50
verdict: APPROVED
evaluated: 2026-11-28
---
# Evaluación FINVEST

## Veredicto

**Veredicto:** `APPROVED` — FINVEST 4.50 ≥ 4.0, sin dimensiones críticas

## Historia evaluada

> **Como** PO que revisa una épica antes de aprobarla
> **Quiero** que `/epic-analyze` emita un hallazgo WARNING cuando dos o más historias hijas cambian el mismo archivo, con el archivo y las historias
> **Para** reagrupar antes de planificar y no pagar varias veces el diseño, la revisión y la verificación del mismo `SKILL.md`

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | Encabezado `# 📖 Historia:` + `## Narrativa`. El rol es real: el PO es quien ejecuta `/epic-analyze` antes de aprobar la épica (descripción del skill), no el dueño del backlog que pide trabajo. El `Quiero` dice qué emite el skill y con qué datos, y el `Para` nombra el costo que evita. |
| Criterios de aceptación | 5 | Sección `## ✅ Criterios de aceptación (escenarios Gherkin)` con `### AC-1` (principal), `### AC-2` (alternativo / error) y `### AC-3` (con datos), todos con nombre. |
| Escenarios Gherkin | 5 | Tres bloques ` ```gherkin ` con `Dado/Cuando/Entonces/Y`. AC-3 es un Esquema del escenario con tabla `Ejemplos`. |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 — se evalúa INVEST.

---

## Fase 2: Evaluación INVEST

_(Solo se completa si F_score ≥ 2.5)_

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 4 | No comparte archivos de cambio con ninguna otra historia de la épica ni necesita que se entregue otra: sus fixtures declaran la línea `Archivos de cambio` a mano, y ADR-0024 fija el código, la severidad, la condición y el orden de DES-01. Las historias de EPIC-031 ya declaran esa línea, así que el aviso tiene datos reales desde que se entrega. La épica la ordena después de la historia del ADR (STORY-207), sin un bloqueo técnico. |
| **N** – Negociable | 4 | Fija criterios de éxito que vienen de CS-4 y de la fila de DES-01 de ADR-0024: código, severidad, un hallazgo por archivo y ninguna escritura. Deja al diseño cómo se lee la línea, dónde se describe la familia y cómo se presenta en el reporte. |
| **V** – Valiosa | 4 | El valor es claro y tiene evidencia: en EPIC-029, ya reagrupada, STORY-188 a STORY-191 cambiaron los mismos dos `SKILL.md` y cada una volvió a leerlos, diseñarlos, probarlos y revisarlos (ADR-0024). El aviso llega antes de aprobar la épica, cuando todavía no hay `design.md`. No fija una meta cuantitativa. |
| **E** – Estimable | 5 | La superficie es mínima y completa (`SKILL.md` y `evals.json`). El skill ya define cómo se añade una familia: prefijo, filas de catálogo y una clave opcional en el template (`skills/epic-analyze/SKILL.md:176`). El veredicto suma sus WARNING sin cambiar la regla (`:276`), y ADR-0024 da la fila completa de DES-01. En el orden de hallazgos solo hay que anteponer `DES-` en la regla de la línea `:174`. |
| **S** – Small | 2 | Tres escenarios, uno de ellos un Esquema con dos filas: la señal primaria cuenta 4 (4–5 → «Grande»), con 16 pasos. Es la historia de menor superficie de la épica (1 `SKILL.md`, 2 archivos) y no es una micro-historia (C-3: tiene 3 criterios y 2 archivos), así que no hay un corte útil. Con el conteo de ADR-0024, que implementa STORY-203, contaría 3 escenarios. |
| **T** – Testeable | 5 | Las condiciones son exactas y se automatizan con evals (CNF-1): presencia o ausencia de DES-01, ruta, ubicaciones, número de hallazgos, orden relativo a INT-05 y archivos sin cambios, con datos concretos en AC-3. Cada regla tiene escenario. AC-1 comprueba que `DES-` precede a `INT-` (Regla-3), y AC-2 incluye una historia sin la línea `Archivos de cambio` y referencias que solo son de contexto (Regla-2). |

**INVEST_Score = (4 + 4 + 4 + 5 + 2 + 5) / 6 = 4.00 / 5.0**

---

## Resultado Final

**F – Formato:** 5.00 / 5.0
**I – Independencia:** 4 / 5
**N – Negociable:** 4 / 5
**V – Valiosa:** 4 / 5
**E – Estimable:** 5 / 5
**S – Small:** 2 / 5
**T – Testeable:** 5 / 5

**FINVEST Score:** 4.50 / 5.0

---

## Comentarios y Recomendaciones

**S – Small (2):**
- Mantenla entera: con un solo `SKILL.md`, cualquier corte dejaría una micro-historia (C-3 de ADR-0024) que pagaría otra vez el costo fijo de una historia.

**T – Testeable (5):**
- Incluye en los evals (CNF-1) los otros dos archivos índice (`docs/decisions/README.md` y `CHANGELOG.md`) y una ruta de los artefactos de la propia historia, que Regla-2 también excluye.
