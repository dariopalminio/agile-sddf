---
type: refinement-log
story-id: STORY-220
improved: 2026-12-08
dimensions-improved: [I, N, V, E, S]
previous-score: 3.85
---

# Log de mejoras: STORY-220

## Resumen

- **Fecha:** 2026-12-08
- **Dimensiones mejoradas:** I, N, V, E, S (y la observación de T)
- **Score previo (FINVEST):** 3.85
- **Veredicto previo:** NEEDS-REFINEMENT

## Cambios por dimensión

### I – Independencia (score previo: 2)

**Recomendación aplicada:** Declarar que la historia se planifica cuando STORY-217 esté en `COMPLETED` y declarar el orden con STORY-219: la etapa `acceptance` del DoD y el skill `story-acceptance` se retiran en la misma versión.

**Cambio realizado:** En `## 🔗 Notas adicionales`, la línea de dependencia quedó en «se planifica cuando STORY-217 esté en `COMPLETED`». Se agregó la nota «Orden con STORY-219», que pide retirar ambas cosas en la misma versión y registra el archivo que las dos historias comparten (`skills/story-delivery/README.md`). AC-2 conserva `VERIFY/DONE` para coincidir con el SMOKE-3 de la épica.

---

### N – Negociable (score previo: 3)

**Recomendación aplicada:** Mover a `## ⚙️ Criterios no funcionales` las verificaciones de repositorio de AC-1 (`npm test`, ningún artefacto de la etapa).

**Cambio realizado:** `npm test` salió de AC-1 y pasó a NFR-2, junto con `verify:repository`. La búsqueda de `dod-story-acceptance` quedó en NFR-1. La sección de criterios no funcionales ya no dice `[Por completar]`.

---

### V – Valiosa (score previo: 3)

**Recomendación aplicada:** Expresar el valor desde el equipo adoptante: que `sddf-constitution` y `sddf-init` no siembran un guardrail sin lector y que la aceptación del PO se expresa con un solo criterio.

**Cambio realizado:** La cláusula `Para` ahora dice que `sddf-init` y `sddf-constitution` no siembran un guardrail que ningún skill lee y que la aceptación del PO se expresa «con un solo criterio» en `dod-story-deliver.md`.

---

### E – Estimable (score previo: 3)

**Recomendación aplicada:** Completar la línea `Archivos de cambio`, definir el comportamiento de `migrate --from=dod-monolithic` con una sección `ACCEPTANCE` y el del proyecto consumidor que conserva la etapa legada, o citar STORY-221.

**Cambio realizado:**
- La línea `Archivos de cambio` tiene ahora 18 rutas.
- Se agregó el non-goal que deja el aviso de historias en `ACCEPTANCE/*` a STORY-221.
- Se registró la nota «Pendiente de decisión del PO». Recoge el comportamiento actual en los dos casos de proyecto consumidor: la clave `acceptance` como «etapa desconocida» en `memory-system check` y la sección monolítica como `[NO MIGRADO]`. Elegir el comportamiento deseado es una decisión de producto, así que no se inventó un escenario.

---

### S – Small (score previo: 3)

**Recomendación aplicada:** Al completar `Archivos de cambio`, revisar que la historia siga dentro del umbral de ADR-0024.

**Cambio realizado:** No se agregaron escenarios: siguen tres. La línea completa da 2 `SKILL.md` y 18 archivos de cambio no índice, dentro del umbral de ADR-0024 (≤ 5 y ≤ 20).

---

### T – Testeable (score previo: 4, observación)

**Recomendación aplicada:** Renombrar AC-2 como escenario de error, reescribir el `Cuando` de AC-1 como una acción y concretar «explican» en AC-3. Corregir la cobertura de Regla-2.

**Cambio realizado:**
- AC-1 ahora parte de un proyecto nuevo y su `Cuando` es `/sddf-init` y `/sddf-constitution`.
- AC-2 se renombró «Escenario alternativo / error – Aceptación del PO no confirmada bloquea la entrega».
- En AC-3, «explican» pasó a «muestran el criterio literal que se agrega».
- Regla-2 cita ahora «AC-1 y NFR-1». NFR-1 cubre `dod-rules.md`, los ejemplos `dod-*` y la entrada del índice `dod-story-checklist.md`.
