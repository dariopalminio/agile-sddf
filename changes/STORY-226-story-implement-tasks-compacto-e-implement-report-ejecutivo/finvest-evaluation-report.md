---
type: finvest-evaluation
story-id: STORY-226
finvest-score: 4.17
verdict: APPROVED
evaluated: 2026-12-12
---
# Evaluación FINVEST

## Veredicto

**Veredicto:** `APPROVED` — FINVEST 4.17 ≥ 4.0, sin dimensiones críticas

## Historia evaluada

> **Como** mantenedor de Agile-SDDF que implementa historias tarea por tarea con `/story-implement-tasks`
> **Quiero** que `skills/story-implement-tasks/SKILL.md` ocupe al menos un 30 % menos de bytes y que `implement-report.md` liste las tareas por ID y estado sin copiar `tasks.md`
> **Para** que implementar y revisar cada historia consuma menos tokens sin perder lo que leen `story-code-review` y `story-verify`

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | `# 📖 Historia:` + `## Narrativa` con rol real, entregable concreto (−30 % de bytes, tareas por ID y estado) y beneficio medible en tokens |
| Criterios de aceptación | 5 | Sección `## ✅ Criterios de aceptación (escenarios Gherkin)` con dos escenarios principales, uno alternativo y uno de error nombrados como `###` |
| Escenarios Gherkin | 5 | Cuatro bloques ` ```gherkin ` con `Dado/Y/Cuando/Entonces`; AC-4 es un escenario de error con `Pero` |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 — se evalúa INVEST.

---

## Fase 2: Evaluación INVEST

_(Solo se completa si F_score ≥ 2.5)_

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 3 | Depende de STORY-223 (guía de redacción lean), aún en SPECIFY; el acoplamiento es de orden, no de código, porque los criterios de recorte ya están en la épica |
| **N** – Negociable | 4 | Fija la meta (−30 %, tareas por ID, conservar lo que leen los consumidores) y deja abierto qué texto se recorta, el inventario de anclas y el valor del presupuesto de líneas |
| **V** – Valiosa | 4 | Ahorro medible de tokens: −30 % del skill (AC-1) y un reporte más corto que la mediana de 11 047 bytes (CNF-2); el reporte de STORY-219 repite 29 filas de `tasks.md` (verificado) |
| **E** – Estimable | 3 | `SKILL.md` grande (994 líneas, 58 509 bytes, verificados) con dos recorridos (TDD y vía ligera `kind: docs`) y consumidores externos (`story-code-review`, `story-verify`, evals); inventariar las anclas añade incertidumbre |
| **S** – Small | 2 | Cuatro escenarios (banda 4–5) con 21 pasos y varios `Y` en AC-1 y AC-2; la superficie es un skill y la forma de su reporte |
| **T** – Testeable | 4 | AC-1 tiene umbrales exactos (≤ 40 956 bytes, ≤ 350 caracteres, sin `triggers:`) y comandos; AC-3 nombra las columnas exactas; AC-2 depende de un presupuesto de líneas que la historia no cuantifica |

**INVEST_Score = (3 + 4 + 4 + 3 + 2 + 4) / 6 = 3.33 / 5.0**

---

## Resultado Final

**F – Formato:** 5.00 / 5.0
**I – Independencia:** 3 / 5
**N – Negociable:** 4 / 5
**V – Valiosa:** 4 / 5
**E – Estimable:** 3 / 5
**S – Small:** 2 / 5
**T – Testeable:** 4 / 5

**FINVEST Score:** 4.17 / 5.0

---

## Comentarios y Recomendaciones

- **I – Independencia (3):** la dependencia de STORY-223 es de orden. Para que la historia pueda empezar aunque la guía se retrase, basta con anotar en la línea `Dependencia` que, sin la guía, se aplica el criterio de recorte de la épica (CS-5).
- **E – Estimable (3):** conviene anotar en `Notas adicionales` la línea base de anclas ya conocidas: los encabezados `## Tabla de Estado por Tarea`, `## Verificación por tarea` y `## Correcciones de fix-directives.md (ronda <N>)` (líneas 692, 706 y 728 de `SKILL.md`), y la cita del último en `story-code-review/SKILL.md:709` y `story-verify/SKILL.md:608`. Así el inventario de `design.md` parte de un mínimo verificado.
- **S – Small (2):** no conviene dividirla. AC-1 (el skill) y AC-2/AC-3 (su salida) son dos caras del mismo recorte, y separar la vía ligera dejaría el skill compactado a medias. Para aligerarla, AC-1 puede agrupar en un solo paso los umbrales del frontmatter, y AC-3 y AC-4 tienen pocos pasos.
- **T – Testeable (4):** AC-2 dice «no supera el presupuesto de líneas declarado» sin decir dónde se declara ni cuánto vale. Conviene nombrar dónde vive (p. ej. la plantilla del reporte en el cuerpo de `SKILL.md`) para que el paso sea comprobable. AC-4 podría citar el literal `❌ La historia <story_id> no está en un estado válido para implementar.` (Paso 1d de `SKILL.md`, línea 283) en lugar de «el mismo mensaje que con la versión original».
- **Cobertura de reglas:** Regla-2 → AC-2 y Regla-3 → AC-3 son reales. Regla-1 → AC-1, AC-4 es parcial: AC-4 verifica un solo mensaje y AC-1 cubre la conducta indirectamente vía `npm test` y evals; los estados, flags y la transición bloqueada de la vía ligera no tienen un paso propio.
