---
type: roadmap
id: EPIC-034
title: "Roadmap: EPIC-034"
epic: EPIC-034
created: 2026-12-12
updated: 2026-12-12
---

# Roadmap: EPIC-034

| ID | Story | Intent | Scope boundary | Depends on |
|----|-------|--------|----------------|------------|
| R1 | STORY-223 | Guía de redacción lean en `best-practices-for-skills.md` y regla semántica en `gr-skill-creation-checklist.md`, para que las ocho historias apliquen el mismo criterio | Solo documentación: no compacta skills ni agrega scripts o linters de tamaño; no cambia las reglas deterministas del guardrail | — |
| R2 | STORY-224 | `story-design` con −30 % de bytes y `design.md` con presupuesto de líneas, sin repetir story.md ni la plantilla | No toca los skills que leen `design.md` ni los mensajes, estados o flags; no divide en `references/` | R1 |
| R3 | STORY-225 | `story-analyze` con −30 % de bytes y `analyze.md` que detalla solo hallazgos y resume lo superado | No cambia códigos, severidades ni veredicto; no compacta sus consumidores; no baja de 500 líneas | R1 |
| R4 | STORY-226 | `story-implement-tasks` con −30 % de bytes e `implement-report.md` con tareas por ID y estado, sin copiar tasks.md | No cambia las plantillas de `tasks.md` y `fix-directives.md` ni los comandos de verificación; no compacta `story-implement` | R1 |
| R5 | STORY-228 | `story-code-review` con −30 % de bytes, descripción ≤ 350 caracteres y una línea por hallazgo en `code-review-report.md` | No compacta los revisores ni cambia la delegación (`--sequential`, bloque de contexto); no baja de 500 líneas | R1 |
| R6 | STORY-229 | Los cuatro revisores con −30 % de bytes en conjunto y sus secciones compartidas idénticas | No toca SKILL.md ni la plantilla del reporte; no traslada `agents/`; no cambia invocación ni retorno | R1 |
| R7 | STORY-230 | `story-verify` y `qa-engineer.agent.md` con −30 % de bytes; `verify-report.md` con exit code y una línea por comando | No cambia la detección del modo ni los comandos; no traslada `agents/`; no toca `fix-directives.md` | R1 |
| R8 | STORY-231 | `story-delivery` con −30 % de bytes, < 500 líneas y descripción ≤ 350 caracteres con las mismas frases de invocación | No cambia el DoD de entrega ni los modelos batch/continuous; no compacta `delivery-report.md` ni `story-complete` | R1 |
| R9 | STORY-227 | `story-implement` con −30 % de bytes e `implement-report.md` TDD con el criterio ejecutivo de STORY-226 | No cambia la delegación en subagentes ni sus retornos, `fix-directives.md` ni los generadores; no baja de 500 líneas | R1, R4 |

## Notas

- **Orden:** sigue el «Orden sugerido» de las Notas de `epic.md`. STORY-227 va al final porque es el skill más grande y se compacta con los patrones ya probados.
- **Dependencias:** solo las que declara la nota «Dependencia» de cada story.md. Todas dependen de la guía (STORY-223).
- **R9 → R4 es parcial:** solo el AC-3 de STORY-227 depende de STORY-226. Si STORY-226 no ha cerrado, STORY-227 toma el criterio de su Regla-2 y su AC-2.
- **Relaciones que no son dependencias:**
  - STORY-224 y STORY-225 comparten la referencia de SMOKE-2. La guarda la primera de las dos que se implemente.
  - STORY-228 y STORY-229 comparten pruebas.
  - STORY-229 y STORY-230 cumplen CS-3 en conjunto.
