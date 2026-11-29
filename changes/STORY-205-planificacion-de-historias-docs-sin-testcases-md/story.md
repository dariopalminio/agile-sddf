---
alwaysApply: false
type: story
id: STORY-205
kind: feat
slug: STORY-205-planificacion-de-historias-docs-sin-testcases-md
title: "Planificación de historias docs sin testcases.md"
status: CODE-REVIEW
substatus: DONE
parent: EPIC-031-optimizar-desglose-de-epicas
created: 2026-11-28
updated: 2026-11-29
related:
  - EPIC-031-optimizar-desglose-de-epicas
  - STORY-206-implementacion-y-verificacion-de-historias-docs-sin-tdd
---
[[EPIC-031-optimizar-desglose-de-epicas]]

# 📖 Historia: Planificación de historias docs sin testcases.md

## Narrativa
**Como** Solo Builder que planifica una historia `kind: docs`  
**Quiero** que `/story-plan` ejecute el diseño, las tareas y el análisis sin generar `testcases.md`, que cada tarea de `tasks.md` declare su comando de verificación (un `grep` o un gate) y que `/story-analyze` apruebe la planificación sin casos de prueba  
**Para** no especificar pruebas que no aportan nada a un cambio de Markdown

## Contexto y valor *(si aplica)*
Una historia que solo cambia Markdown pasa hoy por `testcases.md`, aunque su prueba real es un grep o el gate del repositorio. EPIC-030 esquivó a mano el recorrido completo: sus 7 historias suman 285 líneas, solo `story.md`. Parte del camino ya existe: `/story-plan` tiene `--only-tasks` (`skills/story-plan/SKILL.md:79`), `dod-story-plan` admite `tasks.md` sin `testcases.md` (`docs/guardrails/dod-story-plan.md:23`) y `/story-analyze` acepta `tasks.md` solo, con un aviso (`skills/story-analyze/SKILL.md:138`). Falta que el recorrido lo decida `kind: docs` y que cada tarea declare cómo se verifica.

## ✅ Criterios de aceptación (escenarios Gherkin)

### AC-1 - Escenario principal – Planificación de una historia docs
```gherkin
Dado una historia STORY-NNN con "kind: docs" en "SPECIFY/DONE" que solo cambia Markdown de "docs/guides/"
Cuando el usuario ejecuta "/story-plan STORY-NNN"
Entonces existen "design.md", "tasks.md" y "analyze.md", y no existe "testcases.md"
  Y cada tarea de "tasks.md" termina con "Verificación: `<comando>` → <resultado esperado>"
  Y "analyze.md" tiene "verdict: APPROVED" y "story.md" queda en "PLAN/DONE"
```

### AC-2 - Escenario alternativo / error – Tarea sin comando de verificación
```gherkin
Dado una historia STORY-NNN con "kind: docs" en "PLAN/IN-PROGRESS" cuyo "tasks.md" tiene una tarea sin "Verificación:"
Cuando el usuario ejecuta "/story-analyze STORY-NNN"
Entonces "analyze.md" registra un hallazgo ERROR que nombra esa tarea
  Y tiene "verdict: NEEDS-CHANGES"
  Pero "story.md" sigue en "PLAN/IN-PROGRESS"
```

### AC-3 - Escenario con datos – Los demás kind conservan el recorrido completo
```gherkin
Escenario: Recorrido completo fuera de la vía ligera
  Dado una historia STORY-NNN con "kind: <kind>" en "SPECIFY/DONE" que <superficie>
  Cuando el usuario ejecuta "/story-plan STORY-NNN"
  Entonces "/story-plan" genera "design.md", "tasks.md" y "testcases.md" y ejecuta "/story-analyze", como antes de esta épica
Ejemplos:
  | kind  | superficie                             |
  | feat  | cambia "skills/<skill>/SKILL.md"       |
  | chore | solo cambia Markdown de "docs/guides/" |
```

## Reglas (reglas de negocio) *(si aplica)*
- **Regla-1:** la vía ligera MUST activarse solo con `kind: docs`; con cualquier otro valor, `/story-plan` conserva `story-design → story-tasking → story-testcases → story-analyze`, aunque la historia solo cambie Markdown → cubierta por [AC-1, AC-3]
- **Regla-2:** en una historia `docs`, cada tarea de `tasks.md` MUST terminar con `` Verificación: `<comando>` → <resultado esperado> ``: un comando que no modifica archivos, se ejecuta desde `REPO_ROOT` y espera un conteo, un código de salida o un texto literal → cubierta por [AC-1, AC-2]
- **Regla-3:** `/story-analyze` MUST aprobar una historia `docs` sin `testcases.md` y registrar como ERROR cada tarea sin comando de verificación → cubierta por [AC-1, AC-2]

## ⚙️ Criterios no funcionales específicos *(si aplica)*
- **CNF-1 — Evals primero:** los casos de la vía ligera se escriben en el `evals/evals.json` de `story-plan`, `story-tasking` y `story-analyze` antes de cambiar sus `SKILL.md` (principio 11 de la constitución); `npm run test:eval` de esos skills se ejecuta a mano (principio 14).

- **CNF-2 — DoD sin cambios:** `docs/guardrails/dod-story-plan.md` ya admite `tasks.md` sin `testcases.md` y no se modifica.

- **CNF-3 — Gate verde:** `npm test` y `npm run verify:repository` pasan.

## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*
- Implementar y verificar historias `docs` sin TDD: STORY-206.
- Reducir `design.md`, que queda para una épica futura de optimización.
- Cambiar `/story-code-review`, `/story-acceptance` o sus gates para las historias `docs`.
- Reclasificar como `docs` las historias que ya existen.

## 🔗 Notas adicionales (Dependencias, supuestos y notas) *(si aplica)*
- **Origen:** generada por `/epic-generate-stories` el 2026-11-28 desde `changes/EPIC-031-optimizar-desglose-de-epicas/epic.md`, historia «Planificación de historias docs sin testcases.md».
- Cubre la parte de planificación de **CS-5** y de **SMOKE-4**, y **SMOKE-5**, de la épica; de **CS-6**, FR-036, FR-038 y FR-039; y de **CS-7**, los `evals.json` de `story-plan`, `story-tasking` y `story-analyze`.
- **Dependencia:** STORY-207, que admite `docs` en la enumeración de `kind` de la plantilla de historia y de NFR-009. STORY-206 va después de esta, porque lee el comando de verificación que esta historia escribe en `tasks.md` (épica, «Orden y coordinación»).
- **Supuesto:** el límite de una historia `docs` es el de ADR-0024: solo archivos `*.md` fuera de `skills/`, `docs/templates/`, `docs/guardrails/` y `docs/policies/`.
- **Rúbrica FINVEST:** se especifica con la rúbrica actual; si obtiene `SPLIT` antes de que se entregue STORY-203, decide el PO y lo registra en la historia (épica, «Orden y coordinación»).
- **Archivos de cambio:** `skills/story-plan/SKILL.md`, `skills/story-plan/evals/evals.json`, `skills/story-tasking/SKILL.md`, `skills/story-tasking/assets/tasks-template.md`, `skills/story-tasking/evals/evals.json`, `skills/story-analyze/SKILL.md`, `skills/story-analyze/evals/evals.json`, `docs/requirements/functional/FR-036-descomposicion-en-tareas-atomicas.md`, `docs/requirements/functional/FR-038-analisis-transversal-de-coherencia-gate-del-dod.md`, `docs/requirements/functional/FR-039-orquestacion-de-la-fase-de-planning.md`, `skills/story-analyze/assets/analyze-report-template.md`, `skills/story-plan/README.md`
