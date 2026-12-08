---
type: finvest-evaluation
story-id: STORY-213
finvest-score: 4.50
verdict: APPROVED
evaluated: 2026-12-06
---
# Evaluación FINVEST

## Veredicto

**Veredicto:** `APPROVED` — FINVEST 4.50 ≥ 4.0, sin dimensiones críticas

## Historia evaluada

> **Como** Product Owner que define una épica
> **Quiero** contar en la plantilla de épica con una sección opcional «Fuera de alcance» y que `/epic-creation` me ofrezca completarla
> **Para** dejar explícito qué no abordará la épica sin mezclarlo con las decisiones y acuerdos de las Notas

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | `# 📖 Historia:` + `## Narrativa` con rol concreto, acción del usuario y beneficio distinto de la acción |
| Criterios de aceptación | 5 | Sección presente con escenario principal (AC-1) y alternativo (AC-2) nombrados como `###` |
| Escenarios Gherkin | 5 | Dos escenarios en bloques `gherkin`; AC-2 es un Esquema del escenario con tabla `Ejemplos` |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 — se evalúa INVEST.

---

## Fase 2: Evaluación INVEST

_(Solo se completa si F_score ≥ 2.5)_

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 4 | No depende de historias pendientes: STORY-208 (plantilla agrupada) ya está implementada y la infraestructura de secciones opcionales existe |
| **N** – Negociable | 4 | Fija el título y la posición de la sección (decisión del PO), pero deja abierto el cómo en tests, guía y skills |
| **V** – Valiosa | 4 | Valor claro y observable para el PO: separar el fuera de alcance de las Notas; no cuantificado |
| **E** – Estimable | 4 | Superficie acotada y listada en «Archivos de cambio» (7 archivos, 2 `SKILL.md`), sin cambios de motor |
| **S** – Small | 3 | 2 escenarios y 9 pasos; la tabla de `Ejemplos` tiene 3 filas |
| **T** – Testeable | 5 | Posición de la sección y veredicto APPROVED verificables de forma exacta; el Esquema cubre los tres orígenes sin la sección |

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

- **S – Small (3):** el tamaño es adecuado para una entrega. Si en la planificación crece la superficie (por ejemplo, reglas de forma nuevas para la sección), mantenerlas fuera de alcance como ya declara la historia, en lugar de ampliar esta.
