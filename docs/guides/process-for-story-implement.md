---
type: guide
slug: process-for-story-implement
title: "El Pipeline Completo de Implementación de una Historia"
date: 2026-11-05
status: null
substatus: null
parent: null
related:
  - sddf-commands-pipeline
  - branching-strategy-sddf-git-flow
  - state-machine
---
<!-- Referencias -->
[[sddf-commands-pipeline]] [[branching-strategy-sddf-git-flow]] [[state-machine]]

# El Pipeline Completo de Implementación de una Historia (Agile SDDF)

La historia recorre estos estados, y cada paso corresponde a un skill que escribe el estado de `story.md`:

```text
SPECIFY → PLAN → IMPLEMENT → CODE-REVIEW → VERIFY → DELIVER → COMPLETED
```

**1. Specify (Especificación)**
*   *¿Qué pasa?* Se define el comportamiento esperado: formato Como/Quiero/Para y criterios de aceptación en Gherkin. **No se toman decisiones técnicas todavía.**
*   *Artefacto:* `story.md`.
*   *Acción:* Se invoca `/story-specify`, que orquesta `story-creation`, `story-evaluation` (rúbrica FINVEST), `story-split` si la historia es demasiado grande y `story-refine` si necesita mejoras.
*   *Estado al terminar:* `SPECIFY/DONE`.

**2. Plan (Planificación de la Solución)**
*   *¿Qué pasa?* Se define *cómo* se va a construir la historia (tomando decisiones técnicas) y se audita que el plan sea coherente con lo especificado.
*   *Artefacto:* `design.md`, `tasks.md`, `testcases.md` y `analyze.md`.
*   *Acción:* Se invoca `/story-plan`, que encadena `story-design`, `story-tasking`, `story-testcases` y `story-analyze`. Con `NEEDS-CHANGES`, se corrige con `/story-fix-plan` y se vuelve a ejecutar `/story-analyze`.
*   *Estado al terminar:* `PLAN/DONE` con `APPROVED` (lista para implementar). Con `NEEDS-CHANGES` sigue en `PLAN/IN-PROGRESS`.

**3. Implement (Implementación)**
*   *¿Qué pasa?* Se escriben las pruebas y el código aplicando TDD (Rojo-Verde-Refactor) o listado de tareas y siguiendo el plan y la especificación.
*   *Artefacto:* `implement-report.md`, `tasks.md` actualizado y commits en la rama `<kind>/<story-id>-<slug>`, creada desde `main` (entrega `continuous`) o desde la rama `epic/` activa (entrega `batch`).
*   *Acción:* Se invoca `/story-implement`, que delega en los generadores de `sddf.config.yaml › implement`, o `/story-implement-tasks`, que avanza tarea por tarea y requiere `tasks.md`. Parte de `PLAN/DONE` (primera ejecución) o de `IMPLEMENT/TODO` con `fix-directives.md` (rework). La cola de listos se consulta en ese orden: primero `IMPLEMENT/TODO`, después `PLAN/DONE` ([[workflow-de-historia-sin-acceptance]], ADR-0025). Los commits siguen Conventional Commits.
*   *Estado al terminar:* `IMPLEMENT/DONE`, tras evaluar `dod-story-implement.md`.

**4. Code Review (Revisión de Código)**
*   *¿Qué pasa?* Se revisa la calidad del código y la implementación y se toma una decisión técnica sobre su aprobación. La actividad automática se encarga de verificar ciertos aspectos, mientras que los subagentes revisan en paralelo el código, los requisitos, la integración y la seguridad.
*   *Artefacto:* `code-review-report.md` y, si hay correcciones pendientes, `fix-directives.md`.
*   *Acción:* Se invoca `/story-code-review`. El Pull Request se abre según la [estrategia de branching](branching-strategy-sddf-git-flow.md), y `quality.yml` ejecuta el gate `verify:repository`. **Regla de oro:** en este repositorio los agentes nunca hacen push, PR ni merge; eso lo hace una persona.
*   *Estado al terminar:*
    *   `APPROVED`: `CODE-REVIEW/DONE`.
    *   `NEEDS-CHANGES`: `IMPLEMENT/TODO` + `fix-directives.md` con `based-on: code-review-report.md`. Se vuelve al paso 3, que aplica `fix-directives.md`, y el rework vuelve a pasar por el paso 4.
    *   `BLOCKED`: `IMPLEMENT/DONE`. Se repite la revisión cuando se despeje el bloqueo.

**5. Verify (Verificación)**
*   *¿Qué pasa?* Se hace el aseguramiento de calidad más costoso y completo: se comprueba con pruebas que la historia funciona y que no se rompió nada más regresivamente. Si hay automatización de pruebas de regresión, se ejecutan; de lo contrario, se realizan pruebas manuales.
*   *Artefacto:* `verify-report.md`.
*   *Acción:* Se invoca `/story-verify`, normalmente desde `CODE-REVIEW/DONE`. Desde `IMPLEMENT/DONE` también se admite, como mínimo aceptable. Con `--mode` se fuerza el modo manual o automático.
*   *Estado al terminar:*
     *   `APPROVED`: `VERIFY/DONE`; sigue `/story-delivery`.
     *   `NEEDS-CHANGES`: `IMPLEMENT/TODO` + `fix-directives.md` con `based-on: verify-report.md`. Se vuelve al paso 3, que aplica `fix-directives.md`, y el rework vuelve a pasar por el paso 4.
     *   `BLOCKED`: `VERIFY/BLOCKED`. Se reintenta el paso.

**6. Deliver (Entrega)**
*   *¿Qué pasa?* Se verifica el DoD de entrega y se toma la decisión de entrega a la línea principal mergeando, encendiendo flags de feature o realizando el despliegue correspondiente. Registra que el incremento está listo para producción (`batch`) o ya desplegado (`continuous`).
*   *Artefacto:* `CHANGELOG.md` actualizado, si el DoD lo exige. `delivery-report.md` solo se genera si se fuerza la entrega con `--force`.
*   *Acción:* Se invoca `/story-delivery`, que evalúa `dod-story-deliver.md` y pide confirmación humana. El skill no despliega nada. Con `--dry-run` se previsualiza el resultado sin escribir.
*   *Aceptación del PO:* La aceptación del Product Owner, si el equipo la exige, es un criterio de `docs/guardrails/dod-story-deliver.md` (ADR-0025).
*   *Estado al terminar:* `DELIVER/DONE`.

**7. Complete (Cierre y Archivado)**
*   *¿Qué pasa?* Se cierra administrativamente la historia y se archiva.
*   *Artefacto:* El directorio de la historia, movido a `changes/archive/<YYYY-MM-DD>-STORY-NNN-<slug>/`.
*   *Acción:* Se invoca `/story-complete`, que siempre pide confirmación humana, conserva el historial de git y actualiza las referencias a la historia en la documentación activa.
*   *Estado al terminar:* `COMPLETED/DONE`.

> **Cancelación:** una persona puede marcar `CANCELED` en cualquier estado activo; ningún skill escribe ese estado. Una historia `CANCELED/DONE` se archiva con `/story-complete` y conserva su status.
