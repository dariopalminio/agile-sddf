---
type: code-review-report
story: STORY-213
title: "Code Review Report: Sección opcional «Fuera de alcance» en la épica"
verdict: APPROVED
date: 2026-12-06
max-severity: LOW
reviewers:
  - tech-lead-reviewer
  - product-owner-reviewer
  - integration-reviewer
  - security-reviewer
---

# Code Review Report: STORY-213

## Veredicto

**Veredicto:** `APPROVED` — Sin hallazgos bloqueantes (severidad máxima: LOW).

Los cuatro revisores entregaron informes válidos con `status: approved` y ninguno reportó un hallazgo HIGH o MEDIUM; los cinco criterios del DoD CODE-REVIEW se cumplen. 1 hallazgo(s) reportado(s) por más de un revisor se fusionaron.

## Resumen

| Campo | Valor |
|-------|-------|
| Historia | STORY-213 — Sección opcional «Fuera de alcance» en la épica |
| Severidad máxima detectada | LOW |
| Revisores | Tech-Lead-Reviewer, Product-Owner-Reviewer, Integration-Reviewer, Security-Reviewer |
| testcases.md | ⏭️ no encontrado — ejecuta /story-testcases para generar la especificación canónica |
| Guía de revisión | ✓ REVIEW.md |
| Hallazgos preexistentes | ✓ clasificación aplicada (base: origin/main@05976b9) — sin hallazgos PREEXISTENTE |
| Control de LOW | tope 5 LOW por revisor (REVIEW.md) · sin ronda anterior registrada |
| Fecha | 2026-12-06 |

---

## Hallazgos por dimensión

### Calidad de Código (Tech-Lead-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| LOW | docs/templates/epic-template.md:23 | La guía de la sección opcional empieza por «Opcional:», así que el Paso 2 de `/epic-creation` (`skills/epic-creation/SKILL.md:171`) también la marca como «opcional en contenido», una marca pensada para secciones obligatorias como Notas. El Paso 6 sigue escribiendo la sección solo si el usuario la completa, pero el Paso 5 no dice qué hacer si el usuario responde «sí» y luego «ninguna»: podría quedar `## Fuera de alcance` vacío. Reportado por: Tech-Lead-Reviewer (code-quality, LOW), Integration-Reviewer (integration-architecture, LOW). | Redactar la guía sin la palabra inicial «Opcional» (p. ej. «Solo si conviene…»), o aclarar en el Paso 5 que una respuesta vacía en una sección opcional la omite. Requiere cambiar ambas plantillas a la vez (UT-002). |

---

### Cobertura de Requisitos (Product-Owner-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| LOW | skills/epic-creation/evals/evals.json:302-381 | Los escenarios de comportamiento de AC-1 y AC-2 (TC-011, TC-012 y el TC-002 actualizado) dependen de evals de LLM que no se ejecutaron (`implement-report.md`), por la política de cuota de AGENTS.md. La cobertura determinista llega solo al contrato de la plantilla y a la migración. | Ejecutar `npm run test:eval -- epic-creation` (TC-002, TC-011, TC-012) antes de ACCEPTANCE, a criterio humano. |
| LOW | changes/STORY-213-seccion-opcional-fuera-de-alcance-en-la-epica/story.md:50 | Para el ejemplo «épica existente, sin esa sección» de AC-2, ninguna prueba ni eval comprueba que `/epic-format-validation` emita APPROVED leyendo la plantilla nueva. La cobertura es indirecta: el contrato marca la sección `obligatoria: false` (UT-003/UT-020), la migración no la inserta (UT-023) y el Paso 4b solo exige las obligatorias. | Opcional: añadir un eval en `skills/epic-format-validation/evals/evals.json` con la plantilla v2 real y una épica sin la sección, que espere APPROVED. |

---

### Integración y Arquitectura (Integration-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| LOW | skills/epic-format-validation/SKILL.md:270 | La regla «Para una sección ausente, usa el título previo en el orden del template» no distingue opcionales. Con la plantilla nueva, una épica sin `## Features/Historias` (y sin la opcional) recibiría `tras ## Fuera de alcance`, una sección que la épica no tiene. Sin impacto funcional: `/epic-improve` calcula su ancla con `insertionAnchor` (`skills/epic-improve/scripts/epic-improve.js:669-679`), que salta las secciones ausentes. | En una historia posterior, precisar «el título previo presente en la épica» (o «la obligatoria previa») en la ubicación de `seccion-faltante`. |

La implementación coincide con las decisiones D-1…D-6 de `design.md` y ningún consumidor de la plantilla se rompe (`/epic-format-validation`, `epic-improve.js`, `/epic-from-project-plan`, `memory-system migrate` y `scaffold`).

---

### Seguridad (Security-Reviewer)

**Fuentes de checklist:** [docs/guardrails/gr-code-security-checklist.md, docs/guardrails/gr-ai-security-checklist.md] (49 reglas evaluadas)

| Severidad | Archivo:Línea | Regla | Descripción | Recomendación |
|-----------|---------------|-------|-------------|---------------|
| — | — | — | Sin hallazgos de seguridad | — |

---

### Nota de Tamaño de Cambio

ℹ️ Nota informativa: tamaño de cambio aceptable (7 archivos modificados) — sin acción requerida.

---

### Cobertura de Casos de Prueba (testcases.md)

⏭️ testcases.md no encontrado — análisis de cobertura omitido. Considera ejecutar /story-testcases para generar la especificación canónica de pruebas.

---

## Siguiente acción

Ejecuta `/story-verify STORY-213`. Antes de ACCEPTANCE, considera ejecutar `npm run test:eval -- epic-creation` (TC-002, TC-011, TC-012), a criterio humano.

---

## Cumplimiento DoD — Fase CODE-REVIEW

| # | Criterio | Estado | Severidad | Evidencia |
|---|----------|--------|-----------|-----------|
| 1 | Se cumplen los estándares del proyecto (`constitution.md`) | ✓ | — | Cubierto por Tech-Lead-Reviewer: sin hallazgos bloqueantes |
| 2 | Cada escenario Gherkin tiene correspondencia en el código | ✓ | — | Cubierto por Product-Owner-Reviewer: sin hallazgos bloqueantes |
| 3 | Los componentes respetan la arquitectura de `design.md` | ✓ | — | Cubierto por Integration-Reviewer: sin hallazgos bloqueantes |
| 4 | Sin tareas pendientes en `tasks.md` (si existe el archivo) | ✓ | — | tasks.md sin líneas `- [ ]` |
| 5 | Metadatos frontmatter de `story.md` están completos y correctos | ✓ | — | Campos requeridos presentes; `id` y `slug` coinciden con el directorio |

**Resumen:** 5/5 criterios ✓
