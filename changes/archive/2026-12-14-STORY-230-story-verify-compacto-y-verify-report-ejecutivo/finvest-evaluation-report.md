---
type: finvest-evaluation
story-id: STORY-230
finvest-score: 4.18
verdict: APPROVED
evaluated: 2026-12-12
---
# Evaluación FINVEST

## Veredicto

**Veredicto:** `APPROVED` — FINVEST 4.18 ≥ 4.0, sin dimensiones críticas

## Historia evaluada

> **Como** mantenedor de Agile-SDDF que verifica cada historia con `/story-verify`
> **Quiero** que `skills/story-verify/SKILL.md` y su agente `qa-engineer.agent.md` ocupen al menos un 30 % menos de bytes y que `verify-report.md` registre cada comando con su exit code y una línea de resumen, sin pegar su salida
> **Para** que la fase VERIFY cueste menos tokens sin perder la evidencia que leen `story-delivery`, `epic-validate` y el rework

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | `# 📖 Historia:` + `## Narrativa` del template actual; rol real, acción concreta y beneficio medible (≥ 30 % de bytes) |
| Criterios de aceptación | 5 | Sección presente con dos escenarios principales (AC-1, AC-2) y un escenario alternativo (AC-3) nombrados como `###` |
| Escenarios Gherkin | 4 | Tres escenarios en bloques ` ```gherkin ` bien formados, con `Y`; sin Esquema del escenario ni `Pero` |

**F_score = (5 × 0.4) + (5 × 0.3) + (4 × 0.3) = 4.70 / 5.0**

✅ F_score ≥ 2.5 — se evalúa INVEST.

---

## Fase 2: Evaluación INVEST

_(Solo se completa si F_score ≥ 2.5)_

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 3 | AC-1 compacta «según la guía de redacción lean» y AC-2 mide contra «el presupuesto de líneas declarado», ambos definidos por STORY-223 (SPECIFY/DONE, no entregada); CS-3 se cumple junto con STORY-229, pero sin bloqueo de orden |
| **N** – Negociable | 4 | Fija resultados (≤ 32 752 bytes, < 500 líneas, ≤ 3 290 bytes del agente, sin salida pegada) y deja abierto cómo compactar |
| **V** – Valiosa | 4 | Valor claro y medible en bytes del skill y del reporte; los bytes son un sustituto de los tokens. Parte de la premisa sobre los lectores del reporte no se sostiene (ver Comentarios) |
| **E** – Estimable | 4 | Dos archivos con línea base verificada (735 líneas / 46 789 bytes y 4 700 bytes; `triggers:` en la línea 8) y plantilla del reporte conocida; AC-2 y AC-3 exigen corridas de LLM de costo menos predecible |
| **S** – Small | 3 | 3 escenarios (rango ideal), pero 18 pasos en total y AC-1 concentra 8 pasos con 5 `Y` |
| **T** – Testeable | 4 | AC-1 es determinista (`wc -c`, `wc -l`, `npm test`); AC-2 no fija el presupuesto ni enumera las secciones que se conservan, y AC-3 compara contra «la versión original» sin nombrar el veredicto esperado |

**INVEST_Score = (3 + 4 + 4 + 4 + 3 + 4) / 6 = 3.67 / 5.0**

---

## Resultado Final

**F – Formato:** 4.70 / 5.0
**I – Independencia:** 3 / 5
**N – Negociable:** 4 / 5
**V – Valiosa:** 4 / 5
**E – Estimable:** 4 / 5
**S – Small:** 3 / 5
**T – Testeable:** 4 / 5

**FINVEST Score:** 4.18 / 5.0

---

## Comentarios y Recomendaciones

- **Veracidad de los lectores del reporte (importante):** el contexto, el `Para` y AC-2 dicen que leen `verify-report.md` `story-delivery`, `epic-validate` y, en el rework, `story-implement` y `story-implement-tasks`. En el filesystem:
  - `story-delivery` **no lo lee**: «No se lee `verify-report.md`» (`skills/story-delivery/SKILL.md:199`).
  - `epic-validate` lee **solo `verdict`** del frontmatter, y solo en `--mode manual` (`skills/epic-validate/SKILL.md:47`).
  - `story-implement` y `story-implement-tasks` **no lo leen**: el rework se activa solo con `fix-directives.md`, y `verify-report.md` aparece solo como valor de su `based-on`.
  - El lector real del cuerpo es el **propio `story-verify`** en cada reintento: relee frontmatter, `## Summary`, `## Findings` y `## Historial de Ejecuciones Anteriores` (`skills/story-verify/SKILL.md:473`).

  Corregir el contexto y el `Para`, y reescribir el último paso de AC-2 como, por ejemplo: «Y conserva el campo `verdict` del frontmatter (lo lee `epic-validate`) y las secciones `## Summary`, `## Findings` y `## Historial de Ejecuciones Anteriores` que relee `story-verify` en un reintento».
- **I – Independencia (3):** desacoplar AC-1 de STORY-223. Reemplazar «según la guía de redacción lean» por «Cuando el mantenedor los compacta» y dejar la guía como dependencia de orden en `## 🔗 Notas adicionales`. En AC-2, fijar el presupuesto en la historia (p. ej. «no supera <N> líneas, el presupuesto que declara su plantilla») para que no dependa de una cifra definida en otra historia.
- **S – Small (3):** aligerar AC-1. Mover «`npm test` y `npm run verify:repository` pasan, sin cambios en `test/` ni en los casos existentes de `evals.json`» a una regla o al DoD, y agrupar los umbrales del agente y del frontmatter en un solo paso. AC-1 bajaría de 8 a 5 pasos.
- **T – Testeable (4, opcional):** en AC-3, nombrar el resultado esperado en lugar de compararlo con «la versión original». Por ejemplo: «Entonces el veredicto es `NEEDS-CHANGES`, `story.md` pasa a `IMPLEMENT/TODO` y se escribe `fix-directives.md`». Es lo que hace hoy el skill cuando un comando termina con exit code distinto de 0 y reporta resultados con fallos. También conviene distinguir este caso del `BLOCKED`, que corresponde a un exit code distinto de 0 sin resultados.
- **Cobertura de reglas (observación):** Regla-2 («no cambiar estados, mensajes, flags, veredictos ni el rework») se marca cubierta por AC-1 y AC-3. AC-1 solo lo prueba si el inventario de anclas incluye esos literales, y AC-3 cubre un único camino de veredicto. Conviene indicar en AC-1 que las anclas incluyen estados, flags y mensajes de error, o añadirlo como `Y`.
- **Gherkin (F3 = 4, opcional):** un `Pero` en AC-3 (p. ej. «Pero no incluye la salida del comando de pruebas») llevaría F3 a 5.
