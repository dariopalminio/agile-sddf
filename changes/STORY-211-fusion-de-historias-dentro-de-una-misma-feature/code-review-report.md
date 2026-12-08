---
type: code-review-report
story: STORY-211
title: "Code Review Report: Fusión de historias dentro de una misma feature"
verdict: APPROVED
date: 2026-12-07
max-severity: LOW
reviewers:
  - tech-lead-reviewer
  - product-owner-reviewer
  - integration-reviewer
  - security-reviewer
---

# Code Review Report: STORY-211

## Veredicto

**Veredicto:** `APPROVED` — Sin hallazgos bloqueantes (severidad máxima: LOW).

Los cuatro revisores entregaron informes válidos con veredicto `approved` y ningún hallazgo HIGH o MEDIUM: el bloqueante de la ronda 1 (etiqueta C-1 sin backticks, TC-014) quedó resuelto por CR-003 y solo quedan LOW de consistencia de notación, de higiene del paquete y de fuerza de una aserción. 2 hallazgo(s) reportado(s) por más de un revisor se fusionaron.

## Resumen

| Campo | Valor |
|-------|-------|
| Historia | STORY-211 — Fusión de historias dentro de una misma feature |
| Severidad máxima detectada | LOW |
| Revisores | Tech-Lead-Reviewer, Product-Owner-Reviewer, Integration-Reviewer, Security-Reviewer |
| testcases.md | ⏭️ no encontrado — ejecuta /story-testcases para generar la especificación canónica |
| Guía de revisión | ✓ REVIEW.md |
| Hallazgos preexistentes | ✓ clasificación aplicada (base: origin/main@05976b9) — sin hallazgos PREEXISTENTE |
| Control de LOW | tope 5 LOW por revisor (REVIEW.md) · 0 LOW arrastrados de la ronda anterior omitidos (líneas sin cambios) |
| Fecha | 2026-12-07 |

---

## Hallazgos por dimensión

### Calidad de Código (Tech-Lead-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| LOW | skills/epic-generate-stories/SKILL.md:193 | La fila C-1 escribe la etiqueta como `` `C-1 (`<ruta>`…])` ``: dentro del code span de doble backtick hay un par extra de backticks simples, así que la etiqueta queda envuelta en backticks (`` `C-1 (`src/a.js`)` ``). El ejemplo del Paso 2a (`:219`), la forma fija del Paso 5 (`:435`), la del lote (`skills/epic-generate-all-stories/SKILL.md:327`) y TC-014 la escriben sin ellos, y tampoco coincide con la forma que pedía `fix-directives.md`. No rompe el eval (la aserción es una subcadena), pero deja dos formas para la misma etiqueta, la ambigüedad que motivó el rework. Reportado por: Tech-Lead-Reviewer (code-quality, LOW), Product-Owner-Reviewer (requirements-coverage, LOW), Integration-Reviewer (integration-architecture, LOW). | Quitar los backticks simples exteriores: ``` ``C-1 (`<ruta>`[`, `<ruta>`…])`` ``` (convención de `:349`), y lo mismo en los dos ejemplos «p. ej.» de la celda. |
| LOW | skills/epic-generate-stories/SKILL.md.bak:1 | El backup del rework (commit adf81d23) se versiona dentro del directorio fuente del skill: es el único `.bak` en un skill real (los demás están en `examples/` o `changes/archive/`). `package.json` publica `skills/` y `copyDir` (`scripts/install.js:139-166`) copia el directorio entero, así que esta copia obsoleta de 491 líneas, con el meta-placeholder C-1 antiguo, llega al tarball npm y a cada runtime instalado. No tiene impacto funcional ni expone secretos (los runtimes solo cargan `SKILL.md`), pero deja instrucciones de agente obsoletas en la superficie distribuida. Reportado por: Tech-Lead-Reviewer (code-quality, LOW), Integration-Reviewer (integration-architecture, LOW), Security-Reviewer (security, LOW). | Confirmar con el autor y sacarlo del control de versiones (el original se conserva en git, blob `e8a7c2cf`), o excluir `*.bak` de `skills/` en el empaquetado y la instalación. No eliminarlo en silencio durante esta revisión. |

---

### Cobertura de Requisitos (Product-Owner-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| LOW | skills/epic-generate-stories/evals/evals.json:366 | TC-014 busca `C-1 (`src/pedidos.js`)` en cualquier parte de la salida: basta con que aparezca una vez (prompt, resumen o línea `Origen`) para que la aserción pase. El fallo original afectaba a los tres sitios, así que la forma fija de la línea del resumen no se comprueba por separado. | Opcional: sustituir `C-1 (`src/pedidos.js`)` y `— aplicada` por la línea completa del resumen: `Fusión 1 · C-1 (`src/pedidos.js`) · «Cancelar pedido no enviado» + «Cancelar pedido pagado» — aplicada`. |

Cobertura de escenarios: AC-1 / Regla-1 → TC-013; AC-2 fila 1 / Regla-3 → TC-014 (en verde ×2 tras CR-003); AC-2 fila 2 / Regla-2 → TC-015; AC-2 fila 3 / Regla-4 → TC-009 de `epic-generate-all-stories`. Los cuatro escenarios tienen eval versionado y en verde.

---

### Integración y Arquitectura (Integration-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| — | — | Sin hallazgos propios: 2 fusionado(s) en code-quality | — |

El rework se ciñe a la lista blanca de `fix-directives.md` y CR-003 está documentado en `design.md`; `evals.json` y `epic-generate-all-stories` no cambian (el lote hereda el Paso 2a por referencia).

---

### Seguridad (Security-Reviewer)

**Fuentes de checklist:** docs/guardrails/gr-ai-security-checklist.md, docs/guardrails/gr-code-security-checklist.md (49 reglas evaluadas)

| Severidad | Archivo:Línea | Regla | Descripción | Recomendación |
|-----------|---------------|-------|-------------|---------------|
| — | — | — | Sin hallazgos propios: 1 fusionado(s) en code-quality | — |

Comprobación por bytes sobre los 7 archivos del alcance: sin caracteres invisibles, BOM, U+FEFF ni CR; UTF-8 válido. `epic.md` sigue tratado como dato no confiable y la fusión sigue condicionada a confirmación explícita.

---

### Nota de Tamaño de Cambio

ℹ️ Nota informativa: tamaño de cambio aceptable (7 archivos modificados) — sin acción requerida.

---

### Cobertura de Casos de Prueba (testcases.md)

⏭️ testcases.md no encontrado — análisis de cobertura omitido. Considera ejecutar /story-testcases para generar la especificación canónica de pruebas.

---

## Siguiente acción

Ejecutar `/story-verify STORY-211` para repetir el gate que originó la ronda 1 (`verify-report.md`). Los LOW no bloquean; el backup `skills/epic-generate-stories/SKILL.md.bak` queda a decisión del autor.

---

## Cumplimiento DoD — Fase CODE-REVIEW

| # | Criterio | Estado | Severidad | Evidencia |
|---|----------|--------|-----------|-----------|
| 1 | Se cumplen los estándares del proyecto (`constitution.md`) | ✓ | — | Cubierto por Tech-Lead-Reviewer: sin hallazgos que cuenten |
| 2 | Cada escenario Gherkin tiene correspondencia en el código | ✓ | — | Cubierto por Product-Owner-Reviewer: sin hallazgos que cuenten |
| 3 | Los componentes respetan la arquitectura de `design.md` | ✓ | — | Cubierto por Integration-Reviewer: sin hallazgos que cuenten |
| 4 | Sin tareas pendientes en `tasks.md` (si existe el archivo) | ✓ | — | tasks.md sin líneas `- [ ]` |
| 5 | Metadatos frontmatter de `story.md` están completos y correctos | ✓ | — | Campos requeridos presentes; `id` y `slug` coinciden con el directorio |

**Resumen:** 5/5 criterios ✓
