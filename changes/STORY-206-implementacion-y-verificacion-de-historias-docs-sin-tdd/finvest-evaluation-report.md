---
type: finvest-evaluation
story-id: STORY-206
finvest-score: 4.17
verdict: APPROVED
evaluated: 2026-11-28
---
# Evaluación FINVEST

## Veredicto

**Veredicto:** `APPROVED` — FINVEST 4.17 ≥ 4.0, sin dimensiones críticas

## Historia evaluada

> **Como** Solo Builder que implementa una historia `kind: docs`
> **Quiero** que `/story-implement-tasks` aplique cada tarea sin generar tests y registre en `implement-report.md` su comando de verificación con el resultado, que `/story-implement` no ejecute la fase RED, que `/story-verify` use esos comandos como evidencia y que una tarea fuera del alcance de `docs` saque la historia de la vía ligera con un aviso
> **Para** verificar la documentación con lo que de verdad la prueba sin saltarme los gates

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | Encabezado `# 📖 Historia:` + `## Narrativa` y rol real. El `Quiero` nombra lo que hace cada uno de los tres skills con una historia `docs` y la salida de la vía ligera. El `Para` es observable: la evidencia son los comandos que prueban la documentación, y los gates se conservan. |
| Criterios de aceptación | 5 | Sección `## ✅ Criterios de aceptación (escenarios Gherkin)` con `### AC-1` (principal), `### AC-2` y `### AC-4` (alternativos) y `### AC-3` y `### AC-5` (alternativos / error), todos con nombre. |
| Escenarios Gherkin | 5 | Cinco bloques ` ```gherkin ` con `Dado/Cuando/Entonces/Y`. AC-4 y AC-5 son escenarios alternativos con `Pero`. |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 — se evalúa INVEST.

---

## Fase 2: Evaluación INVEST

_(Solo se completa si F_score ≥ 2.5)_

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 2 | Depende de STORY-205 (sin entregar), que escribe en `tasks.md` la línea `Verificación:` que esta historia lee, y la épica la ordena después. También depende de STORY-207 (`kind: docs`). Se puede simular: ADR-0024 fija la forma de la línea, y los fixtures pueden traer un `tasks.md` escrito a mano. Pero hasta que se entregue STORY-205, ninguna historia `docs` real llega a IMPLEMENT con esos comandos. No comparte archivos de cambio con otras historias. |
| **N** – Negociable | 4 | Fija criterios de éxito que vienen de CS-5 y de ADR-0024: sin pruebas ni fase RED, la tabla «Verificación por tarea» con sus columnas, los comandos como evidencia de VERIFY junto a las suites que ya exige el DoD y la salida con aviso sin cambiar `kind`. Deja al diseño cómo detecta cada skill el `kind`, cómo se ejecutan los comandos y cómo se presenta la evidencia. |
| **V** – Valiosa | 4 | El valor es claro: sin `testcases.md`, `/story-implement` genera igual las pruebas desde `story.md` y `design.md` (`skills/story-implement/SKILL.md:434`), así que planificar sin `testcases.md` (STORY-205) no basta. Esta historia quita la fase RED y la verificación por pruebas de un cambio de Markdown sin tocar los gates de revisión y aceptación. EPIC-030 muestra el costo de hoy: esquivó el recorrido a mano. No fija una meta cuantitativa. |
| **E** – Estimable | 3 | La superficie está enumerada (10 archivos, 3 `SKILL.md`) y los puntos de partida, verificados el 2026-11-28: `:434` y el paso de `NEEDS-CHANGES` a `IMPLEMENT/TODO` (`skills/story-verify/SKILL.md:31`). Regla-3 ya resuelve cómo convive la evidencia de los comandos con el modo `config-driven` (`:85`) y con el DoD VERIFY: las suites `required: true` se siguen aplicando y los comandos se suman. Pero el volumen es el mayor de la épica: los tres orquestadores suman 2.889 líneas y `story-implement` nombra la fase RED 61 veces. Además queda abierto cuándo detecta el ejecutor que una tarea sale del límite de `docs`: antes de aplicarla o por el diff. |
| **S** – Small | 2 | Cinco escenarios, ninguno un Esquema: la señal primaria cuenta 5 (4–5 → «Grande»), con 24 pasos. No conviene dividirla. Separar `/story-verify` de los ejecutores, o un ejecutor del otro, viola C-2 de ADR-0024: el contrato quedaría a medio cambiar, con una historia `docs` implementada sin pruebas y verificada por pruebas, o tratada distinto por cada ejecutor. Además, la superficie (3 `SKILL.md`, 10 archivos) no supera el umbral. |
| **T** – Testeable | 5 | Las condiciones son exactas y se automatizan con evals (CNF-1): ningún archivo de test, columnas y valores de la tabla, veredicto de `verify-report.md` con los comandos y las suites `required: true` como evidencia, estado de `story.md` y `tasks.md`, y un aviso que nombra la tarea y el archivo. Cada regla tiene escenario: el recorrido ligero completo (AC-1), el ejecutor sin fase RED (AC-2), un comando que falla en VERIFY (AC-3) y al implementar (AC-5), y la salida de la vía ligera desde `PLAN/DONE` (AC-4). La salida de la vía ligera solo se prueba con `/story-implement-tasks`. |

**INVEST_Score = (2 + 4 + 4 + 3 + 2 + 5) / 6 = 3.33 / 5.0**

---

## Resultado Final

**F – Formato:** 5.00 / 5.0
**I – Independencia:** 2 / 5
**N – Negociable:** 4 / 5
**V – Valiosa:** 4 / 5
**E – Estimable:** 3 / 5
**S – Small:** 2 / 5
**T – Testeable:** 5 / 5

**FINVEST Score:** 4.17 / 5.0

---

## Comentarios y Recomendaciones

**I – Independencia (2):**
- Planifícala después de entregar STORY-205, como pide la épica. Su diseño y sus evals pueden usar fixtures con un `tasks.md` escrito a mano con la línea `Verificación:` de ADR-0024.

**E – Estimable (3):**
- Decide en el diseño cuándo detecta el ejecutor que una tarea sale del límite de `docs`, y empieza por localizar los pasos de `story-implement` que dependen de la fase RED: es la parte con más volumen.

**S – Small (2):**
- Mantenla entera: cualquier corte entre `/story-verify` y los ejecutores, o entre los dos ejecutores, deja el contrato de la vía ligera a medio cambiar (C-2 de ADR-0024).

**T – Testeable (5):**
- Cubre en los evals de `story-implement` (CNF-1) la salida de la vía ligera, que AC-4 solo prueba con `/story-implement-tasks`.
