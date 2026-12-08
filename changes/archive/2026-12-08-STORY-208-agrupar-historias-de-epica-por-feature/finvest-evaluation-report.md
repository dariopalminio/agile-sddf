---
type: finvest-evaluation
story-id: STORY-208
finvest-score: 4.50
verdict: APPROVED
evaluated: 2026-12-05
---
# Evaluación FINVEST

## Veredicto

**Veredicto:** `APPROVED` — FINVEST 4.50 ≥ 4.0, sin dimensiones críticas

## Historia evaluada

> **Como** Product Owner que desglosa una épica en historias
> **Quiero** agrupar las historias de la épica bajo la feature que implementan, identificada por su dominio y su capacidad
> **Para** saber qué features entrega la épica y qué historias implementan cada una sin abrir cada `story.md`

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | `# 📖 Historia:` + `## Narrativa` con rol real (PO que desglosa una épica), acción concreta (agrupar por feature) y beneficio observable (no abrir cada `story.md`). |
| Criterios de aceptación | 5 | Sección `## ✅ Criterios de aceptación (escenarios Gherkin)` con escenario principal (AC-1), escenario con datos (AC-2) y escenario alternativo/error (AC-3) nombrados como `###`. |
| Escenarios Gherkin | 5 | Tres bloques ` ```gherkin ` con `Dado/Y/Cuando/Entonces`; AC-2 y AC-3 son Scenario Outline con tabla `Ejemplos`. |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 — se evalúa INVEST.

---

## Fase 2: Evaluación INVEST

_(Solo se completa si F_score ≥ 2.5)_

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 4 | Es la historia base de EPIC-032: no depende de ninguna historia no entregada (STORY-212 ya está cerrada y es independiente). STORY-209, 210 y 211 dependen de ella, no al revés. |
| **N** – Negociable | 4 | Fija el formato del encabezado (`### <Dominio>-<Capacidad>-<Feature>:`), que es contrato de producto, pero deja abierto cómo lo detecta `/epic-format-validation` y cómo se redacta el comentario guía. |
| **V** – Valiosa | 4 | Valor claro y observable para el PO: el índice de la épica muestra qué features entrega y cuántas historias tiene cada una; alinea el índice con el modelo de la especificación viva. |
| **E** – Estimable | 4 | Superficie acotada (plantilla de épica, estructura de `epic.md` en el dominio del ciclo de vida, reglas de `/epic-format-validation`). El supuesto de que los demás skills ignoran los `###` está declarado y AC-2 lo verifica para `/epic-analyze`. |
| **S** – Small | 3 | 3 escenarios (dos Outline cuentan como uno cada uno). AC-1 acumula 4 `Y` sobre dos artefactos distintos (plantilla y documento de dominio); 17 pasos en total. |
| **T** – Testeable | 5 | Condiciones exactas y automatizables: títulos y encabezados literales, códigos de hallazgo INT-0x, línea 20 y corrección esperada literal en `Ejemplos`. |

**INVEST_Score = (4 + 4 + 4 + 4 + 3 + 5) / 6 = 4.00 / 5.0**

---

## Resultado Final

**F – Formato:** 5.00 / 5.0
**I – Independencia:** 4 / 5
**N – Negociable:** 4 / 5
**V – Valiosa:** 4 / 5
**E – Estimable:** 4 / 5
**S – Small:** 3 / 5
**T – Testeable:** 5 / 5

**FINVEST Score:** 4.50 / 5.0

---

## Comentarios y Recomendaciones

- **S – Small (3):** el tamaño es adecuado para una entrega. Para bajar la carga de AC-1, se puede mover la aserción sobre la estructura de `epic.md` del dominio del ciclo de vida a un escenario propio o a una regla; no es necesario dividir la historia.
- **Cobertura Regla↔AC (observación):** Regla-2 exige además que el encabezado «termine en `:`» y que ninguna de las tres partes esté vacía, pero AC-3 solo ejemplifica un encabezado con una sola parte. Agregar a AC-3 una fila con un encabezado sin `:` final o con una parte vacía (p. ej. `### Compras--Cancelar pedido:`) haría que «cubierta por AC-3» sea completa.
- **Formato menor:** AC-1 no tiene la línea `Escenario:` que sí tienen AC-2 y AC-3; agregarla da uniformidad a los bloques Gherkin.
