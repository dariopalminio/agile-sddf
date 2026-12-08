---
type: finvest-evaluation
story-id: STORY-210
finvest-score: 4.13
verdict: APPROVED
evaluated: 2026-12-05
---
# Evaluación FINVEST

## Veredicto

**Veredicto:** `APPROVED` — FINVEST 4.13 ≥ 4.0, sin dimensiones críticas

## Historia evaluada

> **Como** Product Owner que corrige una épica agrupada por feature
> **Quiero** que `/epic-improve` me proponga la corrección de un encabezado de feature mal formado o de una feature sin historias, y que `/epic-refine` no inserte una historia huérfana bajo una feature que no le corresponde
> **Para** llevar la épica a APPROVED sin reordenar el índice a mano

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 4 | `# 📖 Historia:` + `## Narrativa` con rol real y acción concreta. El `Quiero` une dos capacidades de dos skills distintos y el `Para` («sin reordenar el índice a mano») solo describe bien la parte de `/epic-refine`: la corrección de encabezados de `/epic-improve` no es un reordenamiento. |
| Criterios de aceptación | 5 | Sección `## ✅ Criterios de aceptación (escenarios Gherkin)` con escenario principal (AC-1) y dos escenarios alternativos (AC-2, AC-3) nombrados como `###`. |
| Escenarios Gherkin | 5 | Tres bloques ` ```gherkin ` con `Dado/Y/Cuando/Entonces`; AC-2 y AC-3 incluyen la rama alternativa con `Pero`. |

**F_score = (4 × 0.4) + (5 × 0.3) + (5 × 0.3) = 4.60 / 5.0**

✅ F_score ≥ 2.5 — se evalúa INVEST.

---

## Fase 2: Evaluación INVEST

_(Solo se completa si F_score ≥ 2.5)_

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 3 | Depende de STORY-208, aún no entregada: los dos defectos que `/epic-improve` debe corregir los define y emite `/epic-format-validation` tras esa historia. Es simulable con un `epic-format-validation-report.md` fijo en los evals, pero la categoría y la forma exacta del defecto aún no existen. |
| **N** – Negociable | 4 | Fija el qué (eliminar la feature vacía con confirmación, no inventar dominio ni capacidad, no asignar una feature ajena) y deja abierto cómo se presenta la elección de feature en el plan. |
| **V** – Valiosa | 4 | Valor claro y observable para el PO: sin esta historia, una épica agrupada con esos defectos no sale de NEEDS-REFINEMENT por la vía de `/epic-improve`, y `/epic-refine` deja huérfanas bajo features ajenas. |
| **E** – Estimable | 4 | Superficie acotada a dos skills y sus evals. La línea `Archivos de cambio` omite los catálogos donde viven las reglas que cambian (`skills/epic-improve/references/correction-rules.md` y `skills/epic-refine/references/int-corrections.md`, «Posición» de INT-02), lo que subestima levemente la superficie. |
| **S** – Small | 3 | 3 escenarios y 14 pasos. Combina dos skills independientes (`/epic-improve` en AC-1/AC-2 y `/epic-refine` en AC-3): es una costura natural de división si el equipo la necesitara. |
| **T** – Testeable | 4 | Condiciones exactas (encabezado literal, «byte a byte igual», posición antes del primer encabezado). AC-1 asume que la feature vacía es el único defecto de la épica para afirmar APPROVED, y la Regla-1 («solo con confirmación») no tiene la rama sin confirmación. |

**INVEST_Score = (3 + 4 + 4 + 4 + 3 + 4) / 6 = 3.67 / 5.0**

---

## Resultado Final

**F – Formato:** 4.60 / 5.0
**I – Independencia:** 3 / 5
**N – Negociable:** 4 / 5
**V – Valiosa:** 4 / 5
**E – Estimable:** 4 / 5
**S – Small:** 3 / 5
**T – Testeable:** 4 / 5

**FINVEST Score:** 4.13 / 5.0

---

## Comentarios y Recomendaciones

- **F – Formato (4):** alinear el `Para` con ambas capacidades, p. ej. «Para llevar la épica agrupada a APPROVED sin corregir encabezados ni reubicar historias a mano». Retirar la sección `## ⚙️ Criterios no funcionales específicos`, que solo tiene el placeholder `[Por completar]` (es opcional).
- **I – Independencia (3):** declarar en `## 🔗 Notas adicionales` la forma exacta de los dos defectos que STORY-208 emite (línea y corrección esperada: «al menos una historia F1, F2 o F3 bajo la feature» y `### <Dominio>-<Capacidad>-<Feature>:`, según su AC-3), para que los evals de `/epic-improve` puedan usar un reporte fijo sin esperar la entrega de STORY-208.
- **E – Estimable (4):** agregar a `Archivos de cambio` los catálogos `skills/epic-improve/references/correction-rules.md` y `skills/epic-refine/references/int-corrections.md`, donde viven las reglas que esta historia cambia.
- **S – Small (3):** el tamaño es adecuado para una entrega. Si el equipo prefiere entregas más finas, la división natural es por skill: `/epic-improve` (AC-1, AC-2) y `/epic-refine` (AC-3).
- **T – Testeable (4):** en el `Dado` de AC-1, precisar que la feature vacía es el **único** defecto del reporte, para que el APPROVED final sea atribuible a la corrección.
- **Cobertura Regla↔AC (observación):** la Regla-1 exige aplicar la eliminación «solo con confirmación», pero AC-1 solo cubre el camino confirmado. Agregar a AC-1 un `Pero` del estilo «Pero si el Product Owner no confirma el plan, "epic.md" no cambia» haría completa la cobertura que declara «cubierta por AC-1».
