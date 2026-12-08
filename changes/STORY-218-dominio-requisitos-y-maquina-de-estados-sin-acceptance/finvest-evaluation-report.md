---
type: finvest-evaluation
story-id: STORY-218
finvest-score: 4.17
verdict: APPROVED
evaluated: 2026-12-08
---
# Evaluación FINVEST

## Veredicto

**Veredicto:** `APPROVED` — FINVEST 4.17 ≥ 4.0, sin dimensiones críticas

## Historia evaluada

> **Como** agente o practitioner que consulta la documentación de autoridad de SDDF para decidir la siguiente transición de una historia
> **Quiero** que la máquina de estados, los dominios y los requisitos describan el workflow sin `ACCEPTANCE`
> **Para** no recibir de la fuente de autoridad un estado y un skill que ya no existen

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | `# 📖 Historia:` + `## Narrativa` con rol real (agente o practitioner), acción concreta y beneficio observable. |
| Criterios de aceptación | 5 | Sección `## ✅ Criterios de aceptación (escenarios Gherkin)` con dos escenarios principales y un escenario alternativo nombrados como `###`. |
| Escenarios Gherkin | 5 | Tres bloques ` ```gherkin ` con `Dado/Cuando/Entonces/Y`; AC-3 usa `Pero`. |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 — se evalúa INVEST.

---

## Fase 2: Evaluación INVEST

_(Solo se completa si F_score ≥ 2.5)_

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 2 | Los tres escenarios parten de `Dado ADR-0025 aceptado`, que entrega STORY-217 (aún sin implementar). La secuencia del workflow ya está fijada en la épica, así que el trabajo se puede preparar, pero no cerrar antes de ADR-0025. |
| **N** – Negociable | 4 | Fija el resultado (qué describe cada documento) sin dictar la redacción de cada archivo. |
| **V** – Valiosa | 3 | Valor claro para quien consulta la fuente de autoridad, pero la historia no cita una medida verificable (p. ej. el `git grep` del criterio de salida de la épica). |
| **E** – Estimable | 4 | Cambio solo documental y con los archivos identificados. La línea `Archivos de cambio` mezcla rutas y nombres sueltos y omite los requisitos. |
| **S** – Small | 3 | 3 escenarios (señal primaria: pequeña). Suman 13 pasos y 18 archivos de documentación, por encima del rango típico de pasos, pero los cambios son repetitivos. |
| **T** – Testeable | 4 | Escenario principal y alternativo con `Pero`. «Describen el workflow sin ACCEPTANCE» se puede verificar con grep, aunque la historia no fija el comando ni el resultado esperado. |

**INVEST_Score = (2 + 4 + 3 + 4 + 3 + 4) / 6 = 3.33 / 5.0**

---

## Resultado Final

**F – Formato:** 5.00 / 5.0
**I – Independencia:** 2 / 5
**N – Negociable:** 4 / 5
**V – Valiosa:** 3 / 5
**E – Estimable:** 4 / 5
**S – Small:** 3 / 5
**T – Testeable:** 4 / 5

**FINVEST Score:** 4.17 / 5.0

---

## Comentarios y Recomendaciones

- **I – Independencia (2):** declarar explícitamente en `## 🔗 Notas adicionales` que la historia se planifica después de que STORY-217 llegue a `COMPLETED`. Además, retirar la salvedad «salvo que ADR-0025 decida lo contrario» de Regla-2: el contrato de salida de la épica (CS-1) ya fija FR-045 en `deprecated`, y AC-2 lo exige sin salvedad, así que la regla y el escenario se contradicen.
- **V – Valiosa (3):** volver medible el `Para`, por ejemplo añadiendo como criterio no funcional que `git grep -nE "story-acceptance|ACCEPTANCE/|acceptance-report" -- docs/domains docs/architecture/state-machine.md docs/requirements` solo devuelva FR-045 (deprecado). Así la sección `⚙️ Criterios no funcionales`, que hoy dice `[Por completar]`, deja de ser un placeholder.
- **S – Small (3):** el tamaño es aceptable. Para que no crezca, mantener en STORY-222 las menciones de `docs/architecture/memory-system.md` y `sdcl-sddf.md`, como ya indica Non-Goals.
- **E – Estimable (4), observación:** reescribir `Archivos de cambio` con rutas completas: `docs/architecture/state-machine.md`, los cinco `docs/domains/domain*.md` (hoy `domain` duplica a `docs/domains/domain.md`), `FR-004`, `FR-040` a `FR-046`, `NFR-006`, `NFR-017`, `NFR-018` y `docs/requirements/README.md`. Este último contiene el encabezado §2.1.7 «IMPLEMENT → ACCEPTANCE», que es la «categoría» que citan FR-040 a FR-046 y no figura en la lista.
- **T – Testeable (4), observación:** AC-3 mezcla dos cosas. Su `Pero` habla de los ADR aceptados, que no forman parte del alcance. Además, la misma línea 204 de `domain.md` enumera las etapas «`specify` … `acceptance`», y AC-3 solo corrige la referencia a `dod-story-release.md`. Conviene que AC-3 cubra la línea completa.
- **Contexto, precisión:** FR-004 y NFR-018 no describen el estado `ACCEPTANCE`, solo nombran `acceptance-report.md`. Conviene decirlo así en `Contexto y valor`.
