---
type: finvest-evaluation
story-id: STORY-202
finvest-score: 4.33
verdict: APPROVED
evaluated: 2026-11-28
---
# Evaluación FINVEST

## Veredicto

**Veredicto:** `APPROVED` — FINVEST 4.33 ≥ 4.0, sin dimensiones críticas

## Historia evaluada

> **Como** Solo Builder que genera las historias de una épica
> **Quiero** que `/epic-generate-stories` y `/epic-generate-all-stories` revisen las historias planificadas antes de asignarles ID, me propongan fusionar las que cambian los mismos archivos, las micro-historias y la documentación que se valida en conjunto, me avisen si la épica mezcla objetivos y generen con `kind: docs` las historias que solo cambian documentación
> **Para** corregir el desglose cuando todavía no hay ningún `story.md` que reagrupar

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | Encabezado `# 📖 Historia:` + `## Narrativa` y rol real. El `Quiero` nombra los dos skills y lo que hacen antes de asignar IDs (proponer tres tipos de fusión, avisar de objetivos mezclados, generar `kind: docs`), sin decidir cómo. El `Para` es observable: el desglose se corrige antes de que exista un `story.md` que cancelar o renombrar. |
| Criterios de aceptación | 5 | Sección `## ✅ Criterios de aceptación (escenarios Gherkin)` con `### AC-1` (principal), `### AC-2` (alternativo / error) y `### AC-3` (alternativo), todos con nombre. |
| Escenarios Gherkin | 5 | Tres bloques ` ```gherkin ` con `Dado/Cuando/Entonces/Y`. AC-2 es un Esquema del escenario con tabla `Ejemplos` y `Pero`. |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 — se evalúa INVEST.

---

## Fase 2: Evaluación INVEST

_(Solo se completa si F_score ≥ 2.5)_

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 3 | Depende de STORY-207 (`SPECIFY/DONE`, sin entregar), que añade `docs` a la enumeración de `kind` y la línea `Archivos de cambio` a la plantilla, y la épica la ordena después. La dependencia está desacoplada: ADR-0024 (aceptado) fija la forma de la línea, el límite de `docs` y C-1 a C-5, ningún script del repositorio valida los valores de `kind` y su superficie (2 `SKILL.md`, 2 `evals.json`, FR-028 y FR-029) no comparte archivos con STORY-203 a STORY-207. Su diseño y sus evals pueden escribirse en paralelo. |
| **N** – Negociable | 4 | Fija criterios de éxito que vienen de CS-2 y de ADR-0024: qué se propone, que la fusión exige confirmación y que sin ella las líneas F1 quedan byte a byte iguales. Deja al diseño cómo se infiere la superficie de una línea F1, cómo se presenta la propuesta y cómo se redacta la línea fusionada. |
| **V** – Valiosa | 4 | El valor es claro y se apoya en datos medidos: EPIC-029 reagrupó a mano 14 historias en 8 y canceló 6, y cada historia cuesta entre 967 y 1.268 líneas de artefactos (ADR-0024). Corregir el desglose antes de asignar IDs evita cancelar, renombrar y reevaluar historias. No fija una meta cuantitativa, como las historias evitadas por épica. |
| **E** – Estimable | 4 | La superficie está enumerada (6 archivos) y los puntos de partida, verificados el 2026-11-28: `skills/epic-generate-stories/SKILL.md:69`, `skills/epic-generate-all-stories/SKILL.md:68` y las líneas de `kind` en `:261` y `:228`. ADR-0024 fija el contrato. Queda una incertidumbre acotada: cómo se aplica a una línea F1, que todavía no tiene criterios de aceptación, la rama de C-3 que los cuenta, y qué se escribe en `Archivos de cambio` cuando la línea y las notas de la épica no permiten inferir ningún archivo. |
| **S** – Small | 2 | Tres escenarios, uno de ellos un Esquema con tres filas: la señal primaria cuenta 5 (4–5 → «Grande»), con 16 pasos. No conviene dividirla: cualquier corte cambiaría los mismos dos `SKILL.md` con complejidad local en ambas partes (C-1 de ADR-0024), y la superficie (2 `SKILL.md`, 6 archivos) no supera el umbral de tamaño. Esa conciliación todavía no está en la rúbrica (STORY-203). |
| **T** – Testeable | 5 | Cada criterio de Regla-2 tiene escenario: la fusión confirmada por C-1 (AC-1), las propuestas sin confirmar por C-1, C-3 y C-4 con el criterio nombrado en el resumen (AC-2, Esquema con datos concretos) y el aviso de C-5 junto con los dos valores de `kind` (AC-3). Las condiciones son exactas y se automatizan con evals (CNF-1): número de líneas F2, comparación byte a byte con las líneas F1, contenido del resumen y valor de `kind`. La exclusión de las líneas F2 y F3 de Regla-1 no tiene escenario propio: CNF-2 impide que se reescriban, pero no que entren en una propuesta. |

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
- Conserva la dependencia en las notas y planifica la historia después de entregar STORY-207, como pide la épica. Si conviene adelantarla, su diseño y sus evals pueden escribirse contra ADR-0024, que ya fija la línea `Archivos de cambio` y el límite de `docs`.

**E – Estimable (4):**
- Decide, en Regla-2 o en el diseño, cómo se evalúa en una línea F1 la rama de C-3 que cuenta criterios de aceptación, y qué hace el skill cuando no puede inferir ningún archivo de cambio. ADR-0024 dice que una historia sin la línea no tiene superficie declarada, pero Regla-4 exige la línea en cada `story.md`.

**S – Small (2):**
- Mantén la historia entera. Un corte, como separar `kind: docs` de las fusiones, cambiaría los mismos dos `SKILL.md` con complejidad local en ambas partes, que C-1 de ADR-0024 pide fusionar, y la superficie no supera el umbral de tamaño.

**T – Testeable (5):**
- Incluye en los evals (CNF-1) un caso con una línea F2 que comparte un `SKILL.md` con una línea F1, para comprobar que la revisión la deja fuera de toda propuesta (Regla-1).
