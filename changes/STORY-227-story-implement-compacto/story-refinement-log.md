---
type: refinement-log
story-id: STORY-227
improved: 2026-12-12
dimensions-improved: [I, E, S, T]
previous-score: 3.93
---

# Log de mejoras: STORY-227

## Resumen

- **Fecha:** 2026-12-12
- **Dimensiones mejoradas:** I, E, S, T
- **Score previo (FINVEST):** 3.93
- **Veredicto previo:** NEEDS-REFINEMENT

## Cambios por dimensión

### I – Independencia (score previo: 3)

**Recomendación aplicada:** anotar en la línea `Dependencia` que, si STORY-226 no ha cerrado, AC-3 toma el criterio de la Regla-2 y el AC-2 de STORY-226 ya aprobados; el resto de la historia (AC-1, AC-2, AC-4) no depende de ella.

**Cambio realizado:** en «Notas adicionales», la línea `Dependencia` ahora acota la dependencia de STORY-226 a AC-3, indica que este toma el criterio ya aprobado de su Regla-2 y su AC-2, y declara que AC-1, AC-2, AC-4 y AC-5 no dependen de ella.

---

### E – Estimable (score previo: 3)

**Recomendación aplicada:** anotar en `Notas adicionales` la línea base de anclas ya conocidas: `## Ciclo de corrección — ronda {N}` (línea 1099), `### Archivos fuera de lista blanca` (línea 1110), el campo `out_of_scope_files` de `cycle-status.json` y las citas del encabezado en `story-code-review/SKILL.md:709` y `story-verify/SKILL.md:608`.

**Cambio realizado:** se añadió en «Notas adicionales» la línea `Anclas conocidas (mínimo del inventario)` con esas anclas, el mensaje de estado no admitido (líneas 304 y 1257 de `SKILL.md`) y los dos consumidores del encabezado de rework.

---

### S – Small (score previo: 2)

**Recomendación aplicada:** no conviene dividirla. Compactar el skill y acortar su reporte son el mismo recorte; separar el rework dejaría el skill compactado a medias. Con un quinto escenario de error, S sigue en la banda 2, sin llegar a 1.

**Cambio realizado:** no se divide la historia. AC-3 fusiona en un solo paso «remite por ID sin copiar» y «no pega la salida de los comandos» (de 6 a 5 pasos), lo que compensa en parte los pasos del nuevo AC-5.

---

### T – Testeable (score previo: 3)

**Recomendación aplicada:** añadir un escenario de error con `Pero`, paralelo al AC-4 de STORY-226, con el literal `❌ La historia {story_id} no está en un estado válido para implementar`. En AC-3, decir dónde se declara el presupuesto de líneas del reporte. En AC-2, sustituir «los mismos campos que con la versión original» por la lista de campos inventariada en `design.md`.

**Cambio realizado:**
- Se añadió **AC-5 — Escenario de error – Estado no admitido**, con el literal del mensaje, los estados admitidos, la sugerencia de `/story-plan` y un `Pero` («`story.md` y `.tmp/` no cambian y no se invoca ningún subagente»). Regla-1 pasa a estar cubierta por AC-1, AC-2, AC-4 y AC-5.
- En AC-3, el presupuesto de líneas es ahora el que el `SKILL.md` compactado declara en el Paso 11b.
- En AC-2, los campos de los contratos son los inventariados en el `design.md` de la historia, y el estado final es explícito (`IMPLEMENT/DONE`, o `IMPLEMENT/IN-PROGRESS` si hay DoD-ERRORs) en lugar de «el mismo que con la versión original».

---
