---
type: finvest-evaluation
story-id: STORY-203
finvest-score: 4.33
verdict: APPROVED
evaluated: 2026-11-28
---
# Evaluación FINVEST

## Veredicto

**Veredicto:** `APPROVED` — FINVEST 4.33 ≥ 4.0, sin dimensiones críticas

## Historia evaluada

> **Como** Solo Builder que especifica una historia que FINVEST considera demasiado grande
> **Quiero** que `/story-evaluation` no emita `SPLIT` cuando el ADR-0024 lo justifica (umbral de costo, excepción documentada o decisión del PO registrada en la historia) y no cuente como escenarios las filas de datos de un mismo escenario, que `/story-split` no divida cuando el corte comparte archivos o exige coordinar el orden entre hermanas y que `/story-specify` no invoque el split sobre una historia con esa decisión
> **Para** no aprobar a mano un veredicto `SPLIT` ni volver a partir lo que ya se reagrupó

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | Encabezado `# 📖 Historia:` + `## Narrativa` y rol real. El `Quiero` nombra los tres skills y lo que deja de pasar en cada uno. El `Para` es observable: ningún `SPLIT` se aprueba a mano, como pasó con STORY-190 y STORY-191. |
| Criterios de aceptación | 5 | Sección `## ✅ Criterios de aceptación (escenarios Gherkin)` con `### AC-1` (principal), `### AC-2` (alternativo / error), `### AC-3` (alternativo) y `### AC-4` (con datos), todos con nombre. |
| Escenarios Gherkin | 5 | Cuatro bloques ` ```gherkin ` con `Dado/Cuando/Entonces/Y`. AC-1 es un Esquema del escenario con tabla `Ejemplos` y AC-2, un escenario alternativo con `Pero`. |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 — se evalúa INVEST.

---

## Fase 2: Evaluación INVEST

_(Solo se completa si F_score ≥ 2.5)_

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 3 | La anotación `escritor:` de la línea `Tamaño (ADR-0024)` en las dos copias de la plantilla (CNF-3) depende de STORY-207 (`SPECIFY/DONE`, sin entregar), que crea esa línea, y la épica ordena esta historia después. El resto de la superficie (tres skills, sus evals, la plantilla del reporte y tres FR) no depende de STORY-207, porque ADR-0024 fija la forma de las dos líneas y las tres vías. Comparte con STORY-207 las dos copias de la plantilla, con un cambio mecánico en esta historia (C-1 no pide fusionarlas). |
| **N** – Negociable | 4 | Fija criterios de éxito que vienen de CS-3 y de ADR-0024: sin `SPLIT` cuando aplica una vía, el score de S se conserva, no hay valores de veredicto nuevos y las líneas tienen forma fija. Deja al diseño cómo evalúa `/story-split` C-1 a C-4 sobre su corte, cómo lee `/story-specify` la conciliación y dónde va en el reporte. |
| **V** – Valiosa | 4 | El valor es claro y tiene evidencia: STORY-190 y STORY-191 se aprobaron a mano («Se decide aprobar igual», «Se aprueba de todos modos») con un reporte que la tabla de veredicto no puede producir, y STORY-187, STORY-188 y STORY-193 subieron S por criterio propio. La historia quita ese paso manual y evita volver a partir lo reagrupado. No fija una meta cuantitativa. |
| **E** – Estimable | 4 | La superficie está enumerada (12 archivos, 3 `SKILL.md`) y los puntos de partida, verificados el 2026-11-28: `skills/story-evaluation/SKILL.md:151` y `:311`, `skills/story-specify/SKILL.md:205` y `skills/story-split/SKILL.md:90`. ADR-0024 fija las tres vías, los valores del umbral y las formas de las líneas. Queda una incertidumbre acotada: el umbral cuenta solo los cambios de complejidad local o estructural, pero la línea `Archivos de cambio` no declara la complejidad, y aplicar C-2 al corte de `/story-split` exige criterio. |
| **S** – Small | 2 | Cuatro escenarios, uno de ellos un Esquema con dos filas: la señal primaria cuenta 5 (4–5 → «Grande»), con 17 pasos. No conviene dividirla: separar `/story-evaluation` de `/story-specify` viola C-2, porque `/story-specify` seguiría invocando `/story-split` ante un `NEEDS-REFINEMENT` con `S – Small: 1 / 5` ya conciliado, y la superficie (3 `SKILL.md`, 12 archivos) no supera el umbral. Esa conciliación es justo lo que esta historia añade a la rúbrica. |
| **T** – Testeable | 5 | Las condiciones son exactas y se automatizan con evals (CNF-1): `verdict`, score de S, líneas literales, ningún directorio `STORY-*` nuevo y el conteo «3 escenarios, no 8». AC-1 es un Esquema con datos concretos que cubre la vía del umbral, la única automática, y la decisión del PO, y cada fila dice qué líneas tiene `story.md`, así que la vía esperada es la primera que aplica. AC-2 cubre la falta de vía, AC-3 el corte rechazado por C-1 y AC-4 el conteo de filas. Quedan sin escenario propio la lectura de la excepción documentada por `/story-evaluation` (AC-3 solo la escribe) y los casos C-2 a C-4 de Regla-4. |

**INVEST_Score = (3 + 4 + 4 + 4 + 2 + 5) / 6 = 3.67 / 5.0**

---

## Resultado Final

**F – Formato:** 5.00 / 5.0
**I – Independencia:** 3 / 5
**N – Negociable:** 4 / 5
**V – Valiosa:** 4 / 5
**E – Estimable:** 4 / 5
**S – Small:** 2 / 5
**T – Testeable:** 5 / 5

**FINVEST Score:** 4.33 / 5.0

---

## Comentarios y Recomendaciones

**I – Independencia (3):**
- Planifícala después de entregar STORY-207, como pide la épica. Solo la anotación de la plantilla necesita la línea `Tamaño (ADR-0024)`: el diseño y los evals de los tres skills pueden escribirse antes.

**E – Estimable (4):**
- Decide en el diseño cómo cuenta el umbral la complejidad cuando la línea `Archivos de cambio` no la declara. Por ejemplo, contar todos los archivos declarados da una cota superior: si no supera el umbral, la vía aplica sin clasificar cada cambio.

**S – Small (2):**
- Mantenla entera. Separar `/story-evaluation` de `/story-specify` viola C-2, y desprender `/story-split` pagaría el costo fijo de otra historia aunque la superficie no supera el umbral.

**T – Testeable (5):**
- Incluye en los evals (CNF-1) los casos sin escenario propio: en los de `story-evaluation`, una historia con la línea `Tamaño (ADR-0024): excepción C-<n>` que escribe AC-3; en los de `story-split`, cortes que violan C-2, C-3 y C-4 (Regla-4).
