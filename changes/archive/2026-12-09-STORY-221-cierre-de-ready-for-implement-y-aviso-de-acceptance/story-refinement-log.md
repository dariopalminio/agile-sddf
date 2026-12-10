---
type: refinement-log
story-id: STORY-221
improved: 2026-12-08
dimensions-improved: [I, E, S, T]
previous-score: 3.85
---

# Log de mejoras: STORY-221

## Resumen

- **Fecha:** 2026-12-08
- **Dimensiones mejoradas:** I, E, S, T
- **Score previo (FINVEST):** 3.85
- **Veredicto previo:** NEEDS-REFINEMENT

## Cambios por dimensión

### I – Independencia (score previo: 2)

**Recomendación aplicada:** declarar en Notas la dependencia de STORY-219: `fix-directives.md` pierde a `story-acceptance` como escritor allí y aquí `story-implement` y `story-implement-tasks` pierden el origen `acceptance-report.md`; deben entregarse en la misma versión (7.0.0). No planificar antes de que STORY-217 fije la ventana del aviso y la decisión de `epic-analyze`.

**Cambio realizado:** en `## 🔗 Notas adicionales` se añadió la dependencia con STORY-219 (misma versión 7.0.0) y, en la dependencia de STORY-217, que la historia no se planifica antes de que STORY-217 esté entregada.

---

### E – Estimable (score previo: 3)

**Recomendación aplicada:** añadir la línea `- **Archivos de cambio:**` con las rutas de `skill-preflight`, `story-implement`, `story-implement-tasks`, `epic-analyze`, `story-plan`, las dos referencias de `epic-refine` y, si sus casos nombran el valor, `skills/story-analyze/evals/evals.json`.

**Cambio realizado:** se añadió en Notas la línea `Archivos de cambio` con 17 rutas (5 `SKILL.md`), verificadas con `git grep` sobre los valores retirados. `skills/story-analyze/evals/evals.json` se incluye porque nombra `READY-FOR-IMPLEMENT` en dos casos.

---

### S – Small (score previo: 2)

**Recomendación aplicada:** no dividir; con 5 escenarios la historia sigue en S = 2. Preferir pasos `Y` dentro de escenarios existentes a escenarios nuevos.

**Cambio realizado:** la cobertura de `ACCEPTANCE` en `epic-analyze` se añadió como paso `Y` dentro de AC-4, y la comprobación estática de `story-plan` y `epic-refine` salió del Gherkin a NFR-2. Solo se añadió un escenario (AC-5, el origen de rework), y el total queda en 5 escenarios.

---

### T – Testeable (score previo: 3)

**Recomendación aplicada:** reescribir AC-4 en positivo (MAD-03) y mover la comprobación de `story-plan`/`epic-refine` a un NFR de `git grep`; el criterio de `epic-refine` es dejar de listar `ACCEPTANCE`; cubrir la retirada del origen de rework de aceptación; reemplazar `[Por completar]` por greps y gates; corregir la cobertura falsa de Regla-4.

**Cambio realizado:**
- AC-4 pasó a escenario alternativo con dos hijas (`READY-FOR-IMPLEMENT/DONE` y `ACCEPTANCE/DONE`). La primera queda `no-clasificable` → MAD-03, y la segunda recibe el tratamiento de ADR-0025, lo que cubre Regla-4.
- Nuevo AC-5: un `fix-directives.md` con `based-on: acceptance-report.md` produce el aviso de origen desconocido, y el skill no muestra `/story-acceptance` como gate.
- Nueva Regla-5, cubierta por AC-5 y NFR-2.
- Criterios no funcionales: NFR-1 (grep de `READY-FOR-*`, incluido el inexistente `READY-FOR-PLAN` de los README), NFR-2 (grep de `ACCEPTANCE`, `story-acceptance` y `acceptance-report` en los skills afectados, que cubre las referencias de `epic-refine`) y NFR-3 (`npm test` y `npm run verify:repository`).

---
