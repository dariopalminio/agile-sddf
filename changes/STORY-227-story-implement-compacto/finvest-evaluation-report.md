---
type: finvest-evaluation
story-id: STORY-227
finvest-score: 4.25
verdict: APPROVED
evaluated: 2026-12-12
---
# Evaluación FINVEST

## Veredicto

**Veredicto:** `APPROVED` — FINVEST 4.25 ≥ 4.0, sin dimensiones críticas

## Historia evaluada

> **Como** mantenedor de Agile-SDDF que implementa historias con el ciclo TDD de `/story-implement`
> **Quiero** que `skills/story-implement/SKILL.md` ocupe al menos un 30 % menos de bytes y que su `implement-report.md` siga el mismo criterio ejecutivo que el de `/story-implement-tasks`
> **Para** que el skill más grande del pipeline cueste menos tokens en cada historia sin romper el rework ni los contratos con sus subagentes

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | `# 📖 Historia:` + `## Narrativa` con rol real, entregable concreto (−30 % de bytes, reporte ejecutivo) y beneficio medible en tokens |
| Criterios de aceptación | 5 | Sección `## ✅ Criterios de aceptación (escenarios Gherkin)` con tres escenarios principales, uno alternativo (AC-4) y uno de error (AC-5), todos nombrados como `###` |
| Escenarios Gherkin | 5 | Cinco bloques ` ```gherkin ` bien formados con `Dado/Y/Cuando/Entonces`; AC-5 cierra con `Pero` |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 — se evalúa INVEST.

---

## Fase 2: Evaluación INVEST

_(Solo se completa si F_score ≥ 2.5)_

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 3 | La dependencia de STORY-226 quedó acotada a AC-3, con el criterio ya aprobado (STORY-226 en `SPECIFY/DONE`) como respaldo. Pero AC-1 compacta «según la guía de redacción lean» de STORY-223, que todavía no está entregada, y la historia se declara última de la épica |
| **N** – Negociable | 4 | Fija la meta (≤ 65 361 bytes, contratos y rework intactos) y deja abierto qué se recorta; el inventario de anclas y campos se delega a `design.md` |
| **V** – Valiosa | 4 | Es el skill más grande de la épica (1355 líneas y 93 374 bytes, verificados): el recorte de ≥ 28 KB por carga es el mayor ahorro de tokens; CNF-2 lo hace medible en el reporte (< 11 047 bytes) |
| **E** – Estimable | 4 | Las anclas conocidas están listadas con su línea y verificadas (`SKILL.md`:304, 1099, 1110, 1257; `story-code-review/SKILL.md:709`; `story-verify/SKILL.md:608`); los patrones de recorte ya se habrán probado en las seis historias previas |
| **S** – Small | 2 | Cinco escenarios (banda 4–5) con 24 pasos; AC-1 concentra 7. La superficie sigue siendo un solo skill y la forma de su reporte |
| **T** – Testeable | 4 | AC-1 tiene umbrales exactos (≤ 65 361 bytes, ≤ 350 caracteres, sin `triggers:`); AC-5 cita el literal del mensaje (verificado en la línea 304) y su `Pero` es observable; AC-2 compara claves inventariadas. Quedan dos puntos blandos: AC-4 dice «como con la versión original» y el presupuesto de AC-3 lo declara el propio `SKILL.md` |

**INVEST_Score = (3 + 4 + 4 + 4 + 2 + 4) / 6 = 3.50 / 5.0**

---

## Resultado Final

**F – Formato:** 5.00 / 5.0
**I – Independencia:** 3 / 5
**N – Negociable:** 4 / 5
**V – Valiosa:** 4 / 5
**E – Estimable:** 4 / 5
**S – Small:** 2 / 5
**T – Testeable:** 4 / 5

**FINVEST Score:** 4.25 / 5.0

---

## Comentarios y Recomendaciones

- **I – Independencia (3):** en la línea `Dependencia`, acotar también STORY-223: AC-1 necesita la guía entregada para «compactar según la guía de redacción lean»; si se quiere desacoplar, sustituir esa cláusula por los criterios verificables que ya fija AC-1 (bytes, frontmatter, anclas, pruebas), de modo que la guía oriente pero no condicione la aceptación.
- **S – Small (2):** no conviene dividirla (el recorte del skill y el de su reporte son el mismo cambio). Para no subir más el tamaño, aligerar AC-1: los dos pasos de frontmatter (`triggers:` y `description`) pueden ir en uno solo, como ya se hizo en AC-3.
- **T – Testeable (4, opcional):** en AC-4, cambiar «como con la versión original» por un resultado observable, p. ej. «y lo que toque fuera de la lista blanca queda en `### Archivos fuera de lista blanca`»; en AC-3, fijar el presupuesto de líneas al valor que declare STORY-226 para `/story-implement-tasks`, para que no lo decida el mismo cambio que se evalúa.
- **Cobertura de reglas:** Regla-2 → AC-2 y Regla-3 → AC-3 son reales. Regla-1 → AC-1, AC-2, AC-4, AC-5 es real para estados y mensajes (AC-2, AC-5) y para conducta del rework (AC-4); los flags (`--auto`, interactivo) siguen sin escenario propio, cubiertos solo de forma indirecta por las anclas de AC-1. No hay ningún «cubierta por» falso.
