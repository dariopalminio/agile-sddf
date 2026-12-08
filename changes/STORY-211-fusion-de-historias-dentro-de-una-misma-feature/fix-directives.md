---
type: fix-directives
story: STORY-211
title: "Fix Directives: STORY-211"
date: 2026-12-07
max-severity: HIGH
round: 1
based-on: verify-report.md
---

# Fix Directives: STORY-211

## Resumen de bloqueantes

- **Story:** STORY-211 — Fusión de historias dentro de una misma feature
- **Veredicto de origen:** `NEEDS-CHANGES` (`verify-report.md`)
- **Severidad máxima:** HIGH
- **Total de hallazgos bloqueantes:** 1
- **Ronda:** 1

## Contexto y causa raíz

El eval TC-014 (`epic-generate-stories`, AC-2 fila 1) falló el 2026-12-07 20:35: el skill emitió
`C-1 (src/pedidos.js)` sin backticks en el prompt de fusión, en el resumen y en la línea `Origen`, y el
contrato (design D-7/F-2) fija `C-1 (`src/pedidos.js`)`. Ratio 0.75 < 0.9 → FAIL.

- No es del runner: `scripts/run-evals.js` hace match literal correcto y, en la misma salida, los backticks
  de contenido se conservan (`en `src/pedidos.js``, `Archivos de cambio:`).
- No es del eval: `design.md` (D-7, F-2) y `tasks.md` (T002) fijan la cadena con backticks.
- **Causa raíz:** `skills/epic-generate-stories/SKILL.md:193` define la etiqueta como meta-placeholder
  (`` `C-1 (<archivos compartidos entre backticks, separados por ", ">)` ``) y el bloque del prompt del Paso 2a
  (`SKILL.md:208-216`) usa `<criterios>` sin ejemplo renderizado. El único ejemplo con backticks está en otra
  sección (Paso 5, `SKILL.md:425`). El formato resultó no-determinista en el caso de un solo archivo: TC-009
  (dos archivos) sí lo renderizó con backticks; TC-014 (un archivo) lo tiró.

## Instrucciones de corrección

| # | Archivo:Línea | Dimensión | Severidad | Hallazgo | Acción requerida |
|---|---------------|-----------|-----------|----------|-----------------|
| 1 | `skills/epic-generate-stories/SKILL.md:193` y `:208-216` | Formato de contrato (etiqueta C-1) | HIGH | La etiqueta C-1 se define como meta-placeholder y sin ejemplo en el bloque del prompt; el renderizado de `C-1 (<ruta>)` con backticks es no-determinista cuando hay un solo archivo compartido (TC-014 FAIL; TC-009 con dos archivos sí lo renderiza) | 1) En la fila C-1 de la tabla de criterios (`:193`), reemplazar el meta-placeholder por formato fijo con doble backtick (convención de `SKILL.md:339`): `` ``C-1 (`<ruta>`[`, `<ruta>`…])`` `` — cada archivo compartido entre backticks, en el orden de la superficie. 2) En el Paso 2a modo manual (`:208-216`), añadir bajo el bloque del prompt un ejemplo renderizado con ruta neutra (no `src/pedidos.js`, para no solapar el escenario del eval) y una línea explícita: en la etiqueta C-1 cada archivo va entre backticks, incluso si es uno solo. 3) Crear `SKILL.md.bak` previo. 4) No tocar `evals.json` (TC-014 estricto se mantiene), ni `epic-generate-all-stories` (hereda por referencia), ni ADR-0024/FR-028 |

## Lista blanca de archivos permitidos para modificar

Los siguientes archivos pueden ser modificados al aplicar las correcciones:

- `skills/epic-generate-stories/SKILL.md`
- `skills/epic-generate-stories/SKILL.md.bak` (nuevo, backup previo a la edición)
- `changes/STORY-211-fusion-de-historias-dentro-de-una-misma-feature/design.md` (CR-003)
- `changes/STORY-211-fusion-de-historias-dentro-de-una-misma-feature/implement-report.md` (ronda 1, CR-003)
- `changes/STORY-211-fusion-de-historias-dentro-de-una-misma-feature/verify-report.md` (re-ejecuciones)
- `changes/STORY-211-fusion-de-historias-dentro-de-una-misma-feature/story.md` (frontmatter de estado)

No deben modificarse archivos fuera de esta lista sin previa aprobación.

## Ciclo de corrección

1. Ejecuta `/story-implement STORY-211` (o `/story-implement-tasks STORY-211` si la historia tiene `tasks.md`) para aplicar las correcciones de la tabla de instrucciones.
2. Limita los cambios a los archivos de la lista blanca.
3. Re-ejecuta `/story-code-review STORY-211`.
4. Si el veredicto es `APPROVED`, este archivo se elimina y la historia queda en `CODE-REVIEW/DONE`.
5. Continúa el pipeline (`/story-verify`, `/story-acceptance`) hasta volver a pasar el gate que generó `verify-report.md`.
