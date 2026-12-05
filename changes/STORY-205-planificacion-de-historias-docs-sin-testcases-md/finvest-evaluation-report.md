---
type: finvest-evaluation
story-id: STORY-205
finvest-score: 4.33
verdict: APPROVED
evaluated: 2026-11-28
---
# Evaluación FINVEST

## Veredicto

**Veredicto:** `APPROVED` — FINVEST 4.33 ≥ 4.0, sin dimensiones críticas

## Historia evaluada

> **Como** Solo Builder que planifica una historia `kind: docs`
> **Quiero** que `/story-plan` ejecute el diseño, las tareas y el análisis sin generar `testcases.md`, que cada tarea de `tasks.md` declare su comando de verificación (un `grep` o un gate) y que `/story-analyze` apruebe la planificación sin casos de prueba
> **Para** no especificar pruebas que no aportan nada a un cambio de Markdown

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | Encabezado `# 📖 Historia:` + `## Narrativa` y rol real. El `Quiero` nombra lo que hace cada uno de los tres skills con una historia `docs`, sin decidir cómo. El `Para` es observable: no se escribe `testcases.md` para un cambio de Markdown. |
| Criterios de aceptación | 5 | Sección `## ✅ Criterios de aceptación (escenarios Gherkin)` con `### AC-1` (principal), `### AC-2` (alternativo / error) y `### AC-3` (con datos), todos con nombre. |
| Escenarios Gherkin | 5 | Tres bloques ` ```gherkin ` con `Dado/Cuando/Entonces/Y`. AC-2 tiene `Pero` y AC-3 es un Esquema del escenario con tabla `Ejemplos`. |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 — se evalúa INVEST.

---

## Fase 2: Evaluación INVEST

_(Solo se completa si F_score ≥ 2.5)_

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 3 | Depende de STORY-207 (`SPECIFY/DONE`, sin entregar), que admite `docs` en la enumeración de `kind` de la plantilla y de NFR-009, y la épica la ordena después. La dependencia está desacoplada: sus fixtures pueden declarar `kind: docs` porque ningún script valida ese valor, y ADR-0024 fija el límite de `docs`, la línea `Verificación:` y el ERROR por su falta. No comparte archivos de cambio con otras historias. STORY-206 depende de esta, no al revés. |
| **N** – Negociable | 4 | Fija criterios de éxito que vienen de CS-5 y de ADR-0024: sin `testcases.md`, una línea de verificación con forma fija por tarea y un ERROR cuando falta. Deja al diseño cómo detecta `/story-plan` el `kind`, cómo genera `/story-tasking` el comando y cómo se presenta el hallazgo. |
| **V** – Valiosa | 4 | El valor es claro y tiene evidencia: las 7 historias de EPIC-030 suman 285 líneas, solo `story.md`, porque esquivaron a mano el recorrido completo, que cuesta unas 1.200 líneas por historia. La prueba real de un cambio de Markdown es un grep o el gate, no `testcases.md`. El ahorro del TDD lo completa STORY-206 en la misma épica, que se entrega en batch. No fija una meta cuantitativa. |
| **E** – Estimable | 4 | La superficie está enumerada (10 archivos, 3 `SKILL.md`) y los puntos de partida, verificados el 2026-11-28: `--only-tasks` en `skills/story-plan/SKILL.md:79`, `docs/guardrails/dod-story-plan.md:23` (ningún criterio del DoD PLAN exige `testcases.md`), el aviso de `skills/story-analyze/SKILL.md:138` y `PLAN/DONE` escrito solo por `story-analyze`. Queda una incertidumbre acotada: el ERROR nuevo es un tipo de hallazgo que hay que añadir a la regla de veredicto de `story-analyze`, que hoy solo cuenta los tipos A, B y E. |
| **S** – Small | 2 | Tres escenarios, uno de ellos un Esquema con dos filas: la señal primaria cuenta 4 (4–5 → «Grande»), con 13 pasos. No conviene dividirla: la superficie (3 `SKILL.md`, 10 archivos) no supera el umbral de ADR-0024, y un corte por skill pagaría otra vez el costo fijo de una historia. |
| **T** – Testeable | 5 | Las condiciones son exactas y se automatizan con evals (CNF-1): existencia de cada artefacto, forma literal de la línea `Verificación:`, `verdict`, estado de `story.md` y un ERROR que nombra la tarea. AC-3 es un Esquema con datos concretos, y su fila `chore` con solo Markdown prueba que la vía ligera se activa solo con `kind: docs`. Cada regla tiene escenario. Las condiciones que Regla-2 pone al comando (que no modifique archivos, que se ejecute desde `REPO_ROOT` y el tipo de resultado esperado) no tienen escenario propio. |

**INVEST_Score = (3 + 4 + 4 + 4 + 2 + 5) / 6 = 3.67 / 5.0**

---

## Resultado Final

**F – Formato:** 5.00 / 5.0
**I – Independencia:** 3 / 5
**N – Negociable:** 4 / 5
**V – Valiosa:** 4 / 5
**E – Estimable:** 4 / 5
**S – Small:** 2 / 5
**T – Testeable:** 5 / 5

**FINVEST Score:** 4.33 / 5.0

---

## Comentarios y Recomendaciones

**I – Independencia (3):**
- Planifícala después de entregar STORY-207, como pide la épica. Su diseño y sus evals pueden escribirse antes contra ADR-0024, que ya fija el límite de `docs` y la línea `Verificación:`.

**E – Estimable (4):**
- Decide en el diseño qué tipo de hallazgo es el ERROR nuevo y cómo entra en la regla de veredicto de `story-analyze`. Decide también si una historia `docs` conserva el aviso por la falta de `testcases.md` (`skills/story-analyze/SKILL.md:138`), que en ella es lo esperado.

**S – Small (2):**
- Mantenla entera: un corte por skill pagaría otra vez el costo fijo de una historia, y la superficie no supera el umbral de tamaño.

**T – Testeable (5):**
- Incluye en los evals de `story-tasking` (CNF-1) un caso que compruebe que los comandos generados no modifican archivos (Regla-2).
