---
type: code-review-report
story: STORY-210
title: "Code Review Report: Corrección de épicas agrupadas"
verdict: APPROVED
date: 2026-12-06
max-severity: LOW
reviewers:
  - tech-lead-reviewer
  - product-owner-reviewer
  - integration-reviewer
  - security-reviewer
---

# Code Review Report: STORY-210

## Veredicto

**Veredicto:** `APPROVED` — Sin hallazgos bloqueantes (severidad máxima: LOW).

El rework de la ronda 3 resuelve el bloqueante de `fix-directives.md`. `verifyEpic` cuenta ahora cada encabezado solo en la sección de la `ubicacion`, con `countInSection` sobre el `.bak` y sobre la relectura. Las dos variantes del caso con smoke tests terminan en `OK` y `node --test test/epic-improve.test.js` pasa 42/42. Los cuatro revisores aprueban y solo quedan mejoras LOW. 1 hallazgo(s) PREEXISTENTE en líneas que la historia no tocó no cuentan para el veredicto.

## Resumen

| Campo | Valor |
|-------|-------|
| Historia | STORY-210 — Corrección de épicas agrupadas |
| Severidad máxima detectada | LOW |
| Revisores | Tech-Lead-Reviewer, Product-Owner-Reviewer, Integration-Reviewer, Security-Reviewer |
| testcases.md | ⏭️ no encontrado — ejecuta /story-testcases para generar la especificación canónica |
| Guía de revisión | ✓ REVIEW.md |
| Hallazgos preexistentes | 🟣 1 hallazgo(s) PREEXISTENTE (base: origin/main@05976b9): skills/epic-improve/scripts/epic-improve.js:531-533 (Tech-Lead-Reviewer, LOW) — no cuentan para max-severity ni para fix-directives.md |
| Control de LOW | tope 5 LOW por revisor (REVIEW.md) · 0 LOW arrastrados de la ronda anterior omitidos (líneas sin cambios) |
| Fecha | 2026-12-06 |

---

## Hallazgos por dimensión

### Calidad de Código (Tech-Lead-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| LOW | skills/epic-improve/scripts/epic-improve.js:914 | `verifyEpic` vuelve a obtener el origen y el destino de cada `modificar` analizando el texto de `contenido` con `/^(.*) → (###\s.*)$/`. Como el primer grupo es voraz, un destino que contiene ` → ### ` se divide mal. Por ejemplo, con `--feature-heading "D-1=Datos-Exportar-CSV → ### PDF"`, `canonicalFeatureHeading` lo acepta porque tiene tres partes, pero la relectura revierte un plan correcto con «se esperaban -1 y hay 0». El motor de `HEAD` sí lo aplicaba. Es un caso artificial: `apply` restaura `epic.md` y no se pierden datos | Guardar `origen` y `destino` como campos de la corrección en `recordCorrection` y leerlos en `verifyEpic`, en lugar de volver a analizar `contenido`. Otra opción es que `canonicalFeatureHeading` rechace `→` |
| 🟣 PREEXISTENTE (LOW) | skills/epic-improve/scripts/epic-improve.js:531-533 | Un `seccion-faltante` de la primera sección del contrato (`## Objetivo`) no tiene ancla, así que `insertionAnchor` devuelve `null`. `insertSection` acepta ese `null`, pero `recordCorrection` lee `anchor.title` y lanza `TypeError`: `plan` y `apply` terminan con una traza en lugar de un código de error | Usar `anchor ? \`tras ## ${anchor.title}\` : 'antes de la primera sección'` en la `ubicacion`, en una historia aparte |

---

### Cobertura de Requisitos (Product-Owner-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| — | — | Todos los escenarios Gherkin cubiertos | — |

---

### Integración y Arquitectura (Integration-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| — | — | Arquitectura consistente con design.md | — |

---

### Seguridad (Security-Reviewer)

**Fuentes de checklist:** docs/guardrails/gr-code-security-checklist.md, docs/guardrails/gr-ai-security-checklist.md (49 reglas evaluadas)

| Severidad | Archivo:Línea | Regla | Descripción | Recomendación |
|-----------|---------------|-------|-------------|---------------|
| LOW | skills/epic-improve/scripts/epic-improve.js:951 | docs/guardrails/gr-code-security-checklist.md (semántica: validar entradas externas por forma) | `--feature-heading` acepta saltos de línea en el valor (`[\s\S]*`). `canonicalFeatureHeading` (`:355`) solo recorta los extremos de cada parte, así que `D-1=A-B\n## X-C` produce en el plan un `### A-B\n## X-C:` de varias líneas. `verifyEpic` lo rechaza después (VERIFY_FAILED) y restaura `epic.md` desde `.bak`: no hay exposición; la validación solo llega tarde | Rechazar en `parseArgs` o en `canonicalFeatureHeading` un valor con `\r` o `\n` y devolver el error de forma mal formada antes de planificar |

---

### Nota de Tamaño de Cambio



---

### Cobertura de Casos de Prueba (testcases.md)

⏭️ testcases.md no encontrado — análisis de cobertura omitido. Considera ejecutar /story-testcases para generar la especificación canónica de pruebas.

---

## Siguiente acción

Ejecuta `/story-verify STORY-210`. Los LOW (`epic-improve.js:914`, `:951`) y el PREEXISTENTE (`:531-533`) no bloquean. Puedes atenderlos aquí o en una historia aparte.

---

## Cumplimiento DoD — Fase CODE-REVIEW

| # | Criterio | Estado | Severidad | Evidencia |
|---|----------|--------|-----------|-----------|
| 1 | Se cumplen los estándares del proyecto (`constitution.md`) | ✓ | — | Tech-Lead-Reviewer: informe válido sin hallazgos que cuenten |
| 2 | Cada escenario Gherkin tiene correspondencia en el código | ✓ | — | Product-Owner-Reviewer: informe válido sin hallazgos que cuenten |
| 3 | Los componentes respetan la arquitectura de `design.md` | ✓ | — | Integration-Reviewer: informe válido sin hallazgos que cuenten |
| 4 | Sin tareas pendientes en `tasks.md` (si existe el archivo) | ✓ | — | tasks.md sin líneas `- [ ]` |
| 5 | Metadatos frontmatter de `story.md` están completos y correctos | ✓ | — | Campos requeridos presentes; `id` y `slug` coinciden con el directorio |

**Resumen:** 5/5 criterios ✓
