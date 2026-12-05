---
type: finvest-evaluation
story-id: STORY-211
finvest-score: 4.33
verdict: APPROVED
evaluated: 2026-12-05
---
# Evaluación FINVEST

## Veredicto

**Veredicto:** `APPROVED` — FINVEST 4.33 ≥ 4.0, sin dimensiones críticas

## Historia evaluada

> **Como** Product Owner que genera las historias de una épica agrupada por feature
> **Quiero** que `/epic-generate-stories` y `/epic-generate-all-stories` solo me propongan fusionar historias planificadas de una misma feature y conserven los encabezados de feature al asignar IDs
> **Para** que ninguna feature quede vacía ni una historia acabe bajo una feature que no implementa

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | `# 📖 Historia:` + `## Narrativa` con rol real (PO que genera las historias de una épica agrupada), acción concreta (limitar las fusiones a una feature y conservar los encabezados) y beneficio observable (ninguna feature vacía ni historia mal ubicada). |
| Criterios de aceptación | 5 | Sección `## ✅ Criterios de aceptación (escenarios Gherkin)` con escenario principal (AC-1) y escenario alternativo (AC-2) nombrados como `###`. |
| Escenarios Gherkin | 5 | Dos bloques ` ```gherkin ` con `Dado/Y/Cuando/Entonces`; AC-2 es un `Esquema del escenario:` con tabla `Ejemplos`. |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 — se evalúa INVEST.

---

## Fase 2: Evaluación INVEST

_(Solo se completa si F_score ≥ 2.5)_

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 2 | Depende de STORY-208 (en `SPECIFY/DONE`, no entregada): el formato agrupado y la aserción de `APPROVED` de AC-1 los introduce STORY-208. La regla de fusión por feature se puede implementar y probar sin ella; la dependencia está declarada en las notas. |
| **N** – Negociable | 4 | Restringe la revisión del desglose y fija la línea del resumen con la forma de las demás líneas `Fusión no propuesta`, sin fijar cómo se detecta la feature de cada línea. |
| **V** – Valiosa | 4 | Valor claro y observable: evita que una fusión vacíe una feature (defecto de `/epic-format-validation`) o deje una historia bajo una feature ajena. |
| **E** – Estimable | 4 | Superficie acotada y declarada: 2 `SKILL.md` y sus `evals.json` (4 archivos de cambio); `/epic-generate-all-stories` aplica el Paso 2a por referencia. |
| **S** – Small | 3 | 2 escenarios (el Esquema de AC-2 cuenta como uno; sus 3 filas son datos) con 9 pasos en total. Tamaño adecuado para una entrega. |
| **T** – Testeable | 5 | Condiciones exactas y automatizables: F2 bajo el mismo encabezado, encabezados byte a byte, `APPROVED`, fusión confirmada bajo un encabezado literal y la línea literal del resumen en `Ejemplos`. |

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

- **I – Independencia (2):** la dependencia de STORY-208 es intrínseca a la épica. Planificar e implementar STORY-211 después de entregar STORY-208.
- **S – Small (3):** el tamaño es correcto; no hace falta dividir. Mantener la tabla de AC-2 en 3 filas: con 4 o más, S puede bajar un nivel.
- **Cobertura Regla↔AC:** las cuatro reglas tienen un escenario que las ejercita. Regla-3 la cubre la fila 1 de AC-2, ahora con la fusión confirmada; Regla-2 y Regla-4, las filas 2 y 3 con la línea literal del resumen.
- **Regresión de épicas planas:** el non-goal de conservar C-1 a C-5 en épicas sin encabezados de feature no tiene escenario propio; lo cubren los casos existentes del `evals.json` de `/epic-generate-stories`, que deben seguir pasando.
