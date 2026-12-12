---
type: finvest-evaluation
story-id: STORY-223
finvest-score: 4.33
verdict: APPROVED
evaluated: 2026-12-12
---
# Evaluación FINVEST

## Veredicto

**Veredicto:** `APPROVED` — FINVEST 4.33 ≥ 4.0, sin dimensiones críticas

## Historia evaluada

> **Como** mantenedor de Agile-SDDF que va a compactar los siete skills críticos del pipeline de historia y sus reportes
> **Quiero** una sección de redacción lean en `docs/guides/best-practices-for-skills.md` y una regla semántica en `docs/guardrails/gr-skill-creation-checklist.md` que remita a ella
> **Para** que las ocho historias de compactación de EPIC-034 apliquen el mismo criterio y lleguen al −30 % de bytes sin romper pruebas, gates ni evals

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | `# 📖 Historia:` + `## Narrativa` con rol real, entregable concreto (sección de la guía y regla del guardrail) y beneficio ligado a la meta medible de la épica |
| Criterios de aceptación | 5 | Sección `## ✅ Criterios de aceptación (escenarios Gherkin)` con tres escenarios principales y uno alternativo nombrados como `###` |
| Escenarios Gherkin | 5 | Cuatro bloques ` ```gherkin ` con `Dado/Cuando/Entonces/Y`; el alternativo es un Esquema del escenario con tabla `Ejemplos` y `Pero` |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 — se evalúa INVEST.

---

## Fase 2: Evaluación INVEST

_(Solo se completa si F_score ≥ 2.5)_

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 4 | No depende de ninguna historia ni comparte archivos con las otras ocho de la épica; ellas aplican la guía, así que fija el orden pero no se bloquea |
| **N** – Negociable | 4 | Lo que exige que cubra la guía sale de criterios ya acordados en la épica (CS-1 y CS-5); la estructura de la sección, sus ejemplos, la forma del inventario de anclas y la redacción de la regla quedan abiertos |
| **V** – Valiosa | 4 | El `Para` ata la guía a un resultado observable de la épica: −30 % de bytes en ocho historias sin romper pruebas, gates ni evals; el valor para el practitioner sigue siendo indirecto |
| **E** – Estimable | 4 | Una sección de guía y una regla en dos archivos conocidos; la única incertidumbre es el método para inventariar las anclas |
| **S** – Small | 2 | Cuatro escenarios con 21 pasos en total (señal primaria); la tabla de 4 filas de AC-4 no baja S a 1 por sí sola, y la superficie es de solo dos archivos |
| **T** – Testeable | 4 | AC-3 se verifica con `npm run verify:repository`; AC-4 da cuatro casos concretos con su lector; el resto se verifica leyendo la guía y la regla |

**INVEST_Score = (4 + 4 + 4 + 4 + 2 + 4) / 6 = 3.67 / 5.0**

---

## Resultado Final

**F – Formato:** 5.00 / 5.0
**I – Independencia:** 4 / 5
**N – Negociable:** 4 / 5
**V – Valiosa:** 4 / 5
**E – Estimable:** 4 / 5
**S – Small:** 2 / 5
**T – Testeable:** 4 / 5

**FINVEST Score:** 4.33 / 5.0

---

## Comentarios y Recomendaciones

- **S – Small (2):** no conviene dividirla. Su superficie son dos archivos, muy por debajo del umbral de ADR-0024, y separar la regla del guardrail dejaría una micro-historia de un solo archivo (C-3). Los cuatro escenarios verifican partes de una misma sección.
- **Cobertura de reglas:** Regla-2 → AC-4 ejercita sus cuatro familias (prueba, gate, eval y consumidor). Regla-3 → AC-3 es real. Regla-1 → AC-1 verifica las cuatro familias y AC-4 da un ejemplo de cada una; dos detalles de la regla no tienen un paso propio: las claves `not_contains` y `output_contains`, y la numeración de pasos. Si se quiere cobertura literal, basta con nombrarlos en el paso de anclas de AC-1.
- **Contexto:** la línea 111 de la guía ya pide un cuerpo conciso y mover el volumen a `references/`; la sección nueva convive con ella, porque dividir en `references/` queda fuera de esta épica.
