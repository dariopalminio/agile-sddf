---
type: code-review-report
story: STORY-214
title: "Code Review Report: Aviso de historia que aborda lo que la épica deja fuera de alcance"
verdict: APPROVED
date: 2026-12-06
max-severity: LOW
reviewers:
  - tech-lead-reviewer
  - product-owner-reviewer
  - integration-reviewer
  - security-reviewer
---

# Code Review Report: STORY-214

## Veredicto

**Veredicto:** `APPROVED` — Sin hallazgos bloqueantes (severidad máxima: LOW).

Los cuatro revisores entregaron informes válidos y aprobaron, sin hallazgos HIGH ni MEDIUM. Los cambios en `skills/story-analyze/SKILL.md` siguen las decisiones D-1…D-6 de `design.md`, y los evals TC-012…TC-016 cubren AC-1 y las tres filas de AC-2. 1 hallazgo reportado por más de un revisor se fusionó.

## Resumen

| Campo | Valor |
|-------|-------|
| Historia | STORY-214 — Aviso de historia que aborda lo que la épica deja fuera de alcance |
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
| LOW | skills/story-analyze/SKILL.md:416-423 | La regla genérica de la Correlación 4 («Si la verificación de la épica encontró desalineaciones, registrar como inconsistencia TIPO D», l. 416) sigue aplicando cuando «Restricciones respetadas» pasa a ❌ solo por una exclusión abordada, y la regla nueva (l. 418) añade además un D por elemento. El texto no aclara si el ❌ por exclusiones genera también el D genérico, así que el agente puede registrar el mismo desvío dos veces. No cambia el veredicto (D es WARNING). | Precisar en la l. 416 que las exclusiones abordadas solo generan los D independientes de la l. 418 y no un D genérico adicional |
| LOW | skills/story-analyze/evals/evals.json:313-318 | TC-012 (AC-1) no comprueba directamente la inconsistencia D: `❌` y `WARNING` pueden salir de otras filas del reporte (p. ej. un criterio DoD `⚠️`), y la cita del elemento puede salir solo de la fila «Restricciones respetadas». Una ejecución que cite el elemento sin registrar el D pasaría igual. Lo mismo ocurre en TC-016 (l. 405-409). Reportado por: Tech-Lead-Reviewer (code-quality, LOW), Product-Owner-Reviewer (requirements-coverage, LOW). | Añadir `**Tipo:** D` a `contains` en TC-012 y TC-016, igual que TC-013…TC-015 lo usan en `not_contains` |

---

### Cobertura de Requisitos (Product-Owner-Reviewer)

AC-1 lo cubre TC-012; las tres filas de `Ejemplos` de AC-2, TC-013, TC-014 y TC-015; Regla-1 (título por clave), TC-016. El contrato de `SKILL.md` (Pasos 2, 5b y 5c, Correlación 4 y Manejo de errores) implementa cada `Entonces`.

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| LOW | skills/story-analyze/evals/evals.json:366 | TC-014 prohíbe con `not_contains` cualquier aparición de «Devoluciones de pedidos entregados», algo más estricto que AC-2, que solo prohíbe una inconsistencia D que cite la sección. Un reporte correcto que enumere las exclusiones comprobadas como ✓ haría fallar el eval sin motivo. | Dejar solo `"**Tipo:** D"` en `not_contains`, o aceptar el riesgo como deliberado |
| LOW | changes/STORY-214-avisar-historia-fuera-de-alcance-epica/story.md:57 | La segunda rama de Regla-4 («no se encuentra la épica padre») no tiene un eval nuevo. Es el comportamiento previo del Paso 5a, que el cambio no toca, así que el hueco es menor. | Opcional: un caso sin `epic.md` que compruebe que no aparece la sección ni una D |

---

### Integración y Arquitectura (Integration-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| LOW | skills/story-analyze/SKILL.md:352 | El Paso 5b delimita la sección de exclusiones «hasta el siguiente `## `» sin precisar «fuera de bloques de código», como sí hacen `/epic-analyze` (`skills/epic-analyze/SKILL.md:185`) y el procedimiento §9 para el inicio de sección. Coincide con la redacción de design.md D-2, así que no es desviación del diseño; solo afecta a una épica con un bloque de código que contenga `## ` dentro de esa sección. | Añadir «fuera de bloques de código» al límite final de la sección para alinear la lectura con `/epic-analyze` |
| LOW | skills/story-analyze/SKILL.md:351 | El Paso 5b remite al procedimiento §9 de `domain-epic-lifecycle`, pero su punto 4 no enumera el caso «clave `fuera-de-alcance` repetida en el template» (§9: una clave repetida invalida el template); con dos marcadores, el título a tomar queda ambiguo. | Tratar la clave duplicada como «el template no declara la clave» (omisión silenciosa) o citarla explícitamente en el punto 4 |

---

### Seguridad (Security-Reviewer)

**Fuentes de checklist:** docs/guardrails/gr-ai-security-checklist.md, docs/guardrails/gr-code-security-checklist.md (21 reglas evaluadas)

| Severidad | Archivo:Línea | Regla | Descripción | Recomendación |
|-----------|---------------|-------|-------------|---------------|
| — | — | — | Sin hallazgos de seguridad | — |

---

### Nota de Tamaño de Cambio

---

### Cobertura de Casos de Prueba (testcases.md)

⏭️ testcases.md no encontrado — análisis de cobertura omitido. Considera ejecutar /story-testcases para generar la especificación canónica de pruebas.

---

## Siguiente acción

Historia en `CODE-REVIEW/DONE`. Siguiente paso: `/story-verify STORY-214`. Los 6 hallazgos LOW son mejoras opcionales.

---

## Cumplimiento DoD — Fase CODE-REVIEW

| # | Criterio | Estado | Severidad | Evidencia |
|---|---|---|---|---|
| 1 | Se cumplen los estándares del proyecto (`constitution.md`) | ✓ | — | Cubierto por Tech-Lead-Reviewer: sin hallazgos bloqueantes |
| 2 | Cada escenario Gherkin tiene correspondencia en el código | ✓ | — | Cubierto por Product-Owner-Reviewer: sin hallazgos bloqueantes |
| 3 | Los componentes respetan la arquitectura de `design.md` | ✓ | — | Cubierto por Integration-Reviewer: sin hallazgos bloqueantes |
| 4 | Sin tareas pendientes en `tasks.md` (si existe el archivo) | ✓ | — | tasks.md: 0 líneas `- [ ]` (16/16 `[x]`) |
| 5 | Metadatos frontmatter de `story.md` están completos y correctos | ✓ | — | type, id, slug, title, status, substatus, parent, created y updated presentes; `id` y `slug` coinciden con el directorio |

**Resumen:** 5/5 criterios ✓
