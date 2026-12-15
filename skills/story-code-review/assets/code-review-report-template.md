---
type: code-review-report
story: {{STORY_ID}}
title: "Code Review Report: {{STORY_TITLE}}"
verdict: {{VERDICT}}
date: {{DATE}}
max-severity: {{MAX_SEVERITY}}
reviewers:
  - tech-lead-reviewer
  - product-owner-reviewer
  - integration-reviewer
  - security-reviewer
---

# Code Review Report: {{STORY_ID}}
<!-- Presupuesto: ≤ 100 líneas. Una línea por hallazgo; citar el código por Archivo:Línea; remitir por ID (AC-n, TC-NN, #n); no copiar story.md, design.md, testcases.md ni los informes parciales; no pegar salida de comandos. -->

## Veredicto

**Veredicto:** `{{VERDICT}}` — {{VERDICT_REASON}}

{{DECISION_RATIONALE}}

## Resumen

| Campo | Valor |
|-------|-------|
| Historia | {{STORY_ID}} — {{STORY_TITLE}} |
| Severidad máxima detectada | {{MAX_SEVERITY}} |
| Revisores | Tech-Lead-Reviewer, Product-Owner-Reviewer, Integration-Reviewer, Security-Reviewer |
| testcases.md | {{TESTCASES_STATUS}} |
| Guía de revisión | {{REVIEW_STATUS}} |
| Hallazgos preexistentes | {{PREEXISTING_STATUS}} |
| Control de LOW | {{LOW_NOISE_STATUS}} |
| Fecha | {{DATE}} |

## Hallazgos por dimensión

### Calidad de Código (Tech-Lead-Reviewer)

{{TECH_LEAD_FINDINGS}}

### Cobertura de Requisitos (Product-Owner-Reviewer)

{{PRODUCT_OWNER_FINDINGS}}

### Integración y Arquitectura (Integration-Reviewer)

{{INTEGRATION_FINDINGS}}

### Seguridad (Security-Reviewer)

{{SECURITY_FINDINGS}}

### Nota de Tamaño de Cambio

{{CHANGE_SIZE_NOTE}}

### Cobertura de Casos de Prueba (testcases.md)

{{TESTCASES_COVERAGE_SECTION}}

## Siguiente acción

{{NEXT_ACTION}}

## Cumplimiento DoD — Fase CODE-REVIEW

{{DOD_CODE_REVIEW_SECTION}}
