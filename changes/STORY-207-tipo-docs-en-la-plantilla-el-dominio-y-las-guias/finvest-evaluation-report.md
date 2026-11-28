---
type: finvest-evaluation
story-id: STORY-207
finvest-score: 4.42
verdict: APPROVED
evaluated: 2026-11-28
---
# Evaluación FINVEST

## Veredicto

**Veredicto:** `APPROVED` — FINVEST 4.42 ≥ 4.0, sin dimensiones críticas

## Historia evaluada

> **Como** Solo Builder que crea una historia que solo cambia documentación
> **Quiero** que `/story-creation` me ofrezca el tipo `docs` al preguntar el tipo de la historia, y que la plantilla de historia y los documentos y skills que enumeran `kind` lo definan junto a `feat`, `fix`, `chore` y `hotfix`, con las líneas opcionales `Archivos de cambio` y `Tamaño (ADR-0024)` en la plantilla
> **Para** que mis historias de documentación declaren desde su creación el tipo que activa la vía ligera de ADR-0024, sin editar `kind` a mano

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | Encabezado `# 📖 Historia:` + `## Narrativa` y rol real. El `Quiero` nombra la acción de `/story-creation` y lo que deben definir la plantilla y los documentos que enumeran `kind`, sin repetir la lista de archivos. El `Para` es observable para quien crea la historia: nace con `kind: docs` y nadie edita `kind` a mano. |
| Criterios de aceptación | 5 | Sección `## ✅ Criterios de aceptación (escenarios Gherkin)` con `### AC-1` (principal), `### AC-2` (plantilla), `### AC-3` (creación) y `### AC-4` (alternativo / error), todos con nombre. |
| Escenarios Gherkin | 5 | Cuatro bloques ` ```gherkin ` con `Dado/Cuando/Entonces/Y`. AC-4 es un Esquema del escenario con tabla `Ejemplos` y `Pero`. |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 — se evalúa INVEST.

---

## Fase 2: Evaluación INVEST

_(Solo se completa si F_score ≥ 2.5)_

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 4 | Va primera en la épica y no depende de ninguna historia sin entregar: ADR-0024 está aceptado y el punto de partida está medido. Comparte las dos copias de la plantilla con STORY-203, donde el cambio es mecánico, y su AC-1 excluye las dos líneas de `epic-generate-*` que cambia STORY-202, así que se verifica sola. `related` nombra a las historias que dependen de su vocabulario. |
| **N** – Negociable | 4 | El `Quiero` no enumera documentos. AC-1 fija el contenido mínimo de la definición de Docs y de las filas `PLAN` e `IMPLEMENT`, no su redacción. Los literales que quedan (enumeración, anotaciones `escritor:` y grep) son criterios de éxito que fija ADR-0024. El diseño decide la redacción, `README.md:518` y si `/story-creation` escribe `Archivos de cambio`. |
| **V** – Valiosa | 4 | El `Para` es observable: las historias de documentación nacen con el tipo que activa la vía ligera y nadie edita `kind` a mano (AC-3). El ahorro de `testcases.md` y del TDD lo completan STORY-205 y STORY-206 dentro de la misma épica, que se entrega en batch. |
| **E** – Estimable | 4 | La superficie está enumerada (15 archivos de cambio) y medida: el grep de AC-1 devuelve 13 líneas en 11 archivos (verificado el 2026-11-28). La mayoría son altas mecánicas. Lo no mecánico (la definición de Docs, las dos filas del dominio, la regla de propuesta de `/story-creation` y sus evals) está acotado por ADR-0024. |
| **S** – Small | 2 | Cuatro escenarios, uno de ellos un Esquema con dos filas: la señal primaria cuenta 5 (4–5 → «Grande»), con 18 pasos en total. No conviene dividirla (C-4 de ADR-0024), y la superficie (2 `SKILL.md`, 15 archivos) no supera el umbral de ADR-0024. Esa conciliación todavía no está en la rúbrica (STORY-203). |
| **T** – Testeable | 5 | Cada paso tiene una comprobación objetiva. AC-1 usa un grep literal y fija el contenido que deben tener «Tipos de Story» (los cuatro directorios y `kind: docs`) y las filas `PLAN` e `IMPLEMENT` (sin `testcases.md`, comando de verificación por tarea, sin fase RED). AC-2 se verifica con literales y la comparación de las dos copias. AC-3 y AC-4 tienen condiciones booleanas que se automatizan con evals (CNF-1), y AC-4 es un Esquema con rutas concretas. |

**INVEST_Score = (4 + 4 + 4 + 4 + 2 + 5) / 6 = 3.83 / 5.0**

---

## Resultado Final

**F – Formato:** 5.00 / 5.0
**I – Independencia:** 4 / 5
**N – Negociable:** 4 / 5
**V – Valiosa:** 4 / 5
**E – Estimable:** 4 / 5
**S – Small:** 2 / 5
**T – Testeable:** 5 / 5

**FINVEST Score:** 4.42 / 5.0

---

## Comentarios y Recomendaciones

**S – Small (2):**
- Mantén la historia entera. C-4 de ADR-0024 obliga a que las piezas que verifica el grep de CS-1 vayan juntas, y separar AC-3 y AC-4 dejaría casi una micro-historia (C-3), que pagaría otra vez el costo fijo de una historia. Si al diseñar crece la regla de propuesta de `/story-creation`, revísalo antes de planificar las tareas.
