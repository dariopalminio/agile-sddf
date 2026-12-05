---
type: refinement-log
story-id: STORY-207
improved: 2026-11-28
dimensions-improved: [N, V, S]
previous-score: 3.97
---

# Log de mejoras: STORY-207

## Resumen

- **Fecha:** 2026-11-28
- **Dimensiones mejoradas:** N, V, S
- **Score previo (FINVEST):** 3.97
- **Veredicto previo:** NEEDS-REFINEMENT

## Cambios por dimensión

### N – Negociable (score previo: 3)

**Recomendación aplicada:** Saca del `Quiero` la lista de documentos, que ya está en `Archivos de cambio` y en el grep de AC-1. Conserva en los AC solo los literales que fija ADR-0024. La redacción de la definición de Docs y de la vía ligera queda para el diseño, y AC-1 verifica su contenido mínimo: el límite de los cuatro directorios y la activación única con `kind: docs`.

**Cambio realizado:** En la Narrativa, el `Quiero` deja de enumerar la constitución, el dominio, NFR-009, `README.md`, las guías y `/header-aggregation`, y pasa a decir «los documentos y skills que enumeran `kind`». La lista exacta sigue en la línea `Archivos de cambio` y el grep de AC-1 la verifica. En AC-1, el paso de «Tipos de Story» pasa de «define el tipo Docs con el límite de ADR-0024» a «define el tipo Docs con su límite (los cuatro directorios que excluye ADR-0024) y su activación única con "kind: docs"». Fija el contenido mínimo, alineado con Regla-2, y deja la redacción libre.

---

### V – Valiosa (score previo: 3)

**Recomendación aplicada:** Haz observable el `Para` para quien crea la historia. El beneficio de coordinación ya está en «Contexto y valor» y puede quedarse solo ahí.

**Cambio realizado:** El `Para` pasa de «clasificarla con un tipo que el harness ya describe y que las demás historias de la épica apliquen ADR-0024 sin reabrirlo en su `design.md`» a «que mis historias de documentación declaren desde su creación el tipo que activa la vía ligera de ADR-0024, sin editar `kind` a mano». El beneficio para la épica sigue en «Contexto y valor» («Las demás historias dependen de ese vocabulario…») y en la nota «Orden». «Contexto y valor» no se tocó.

---

### S – Small (score previo: 2)

**Recomendación aplicada:** No dividas: C-4 de ADR-0024 obliga a mantener juntas las piezas que verifica el grep de CS-1, y separar AC-3 y AC-4 dejaría casi una micro-historia (C-3). Opcional: une AC-3 y AC-4 en un Esquema del escenario con una fila por superficie.

**Cambio realizado:** Se aplica la recomendación principal, que es no dividir, y se notifica en el resumen. Los criterios de aceptación no cambian. La unión opcional de AC-3 y AC-4 no se aplica en modo automático: con la rúbrica actual no sube S (las filas cuentan como escenarios), quitaría el escenario alternativo / error nombrado que puntúa el formato y cambiaría la trazabilidad de Regla-2 y Regla-4. Esa decisión queda para el refinamiento con el PO.

---
