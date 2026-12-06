---
type: code-review-report
story: STORY-211
title: "Code Review Report: Fusión de historias dentro de una misma feature"
verdict: APPROVED
date: 2026-12-06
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

Los cuatro revisores entregaron informes válidos con veredicto `approved` y ningún hallazgo HIGH o MEDIUM; los 8 hallazgos son LOW de redacción o de solidez de los evals y no bloquean.

## Resumen

| Campo | Valor |
|-------|-------|
| Historia | STORY-211 — Fusión de historias dentro de una misma feature |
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
| LOW | skills/epic-generate-all-stories/SKILL.md:175 | La viñeta «Paso 2a» del lote enumera «superficie inferida, complejidad, C-1, C-3, C-4, umbral de tamaño y C-5» y añade «solo dentro de una misma feature». Leída al pie de la letra, el alcance por feature alcanza también a C-5, y eso contradice la regla de origen «C-5 no mira las features» (`skills/epic-generate-stories/SKILL.md:193`) y el supuesto de `story.md:70`. La composición es por referencia y la regla de origen es explícita, así que no rompe el comportamiento, pero es ambigua. | Limitar la cláusula a las fusiones, por ejemplo: «…; propone fusiones solo dentro de una misma feature (C-5 se sigue evaluando sobre todas las líneas F1) y las parejas de features distintas quedan como no propuestas». |
| LOW | skills/epic-generate-stories/SKILL.md:40 | La nota de terminología dice que en los Pasos 4 y 5 «feature» sigue designando la línea de historia. Sin embargo, el Paso 5 introduce la fila «Features distintas» (línea 414) y el párrafo de la línea 421, que usan «feature» en el sentido nuevo, el de encabezado de feature. La nota contradice el propio Paso 5. | Matizar la nota, por ejemplo: «…sigue designando la línea de historia que se genera, salvo en la forma fija `features distintas` del Paso 5». |
| LOW | skills/epic-generate-all-stories/SKILL.md:174 | La viñeta «Paso 2» del lote describe la feature como el «encabezado `### ` que precede a la línea». El origen (`skills/epic-generate-stories/SKILL.md:143`) la define con más precisión: el último encabezado anterior, identificado por su número de línea y no por su texto. Coincide con D-5 del diseño y, al ser una referencia, prevalece el origen. Es una paráfrasis que puede divergir. | Usar «(Paso 2 de `epic-generate-stories`: último encabezado `### ` anterior, por número de línea)» o remitir sin parafrasear. |

---

### Cobertura de Requisitos (Product-Owner-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| LOW | changes/STORY-211-fusion-de-historias-dentro-de-una-misma-feature/story.md:37 | El tercer `Entonces` de AC-1 («/epic-format-validation emite el veredicto APPROVED sobre la épica») no tiene prueba versionada ni repetible: según `implement-report.md:65` se comprobó con un script de un solo uso que no se versionó. TC-013 cubre los otros dos pasos (F2 bajo el mismo encabezado y encabezados idénticos). | Encadenar el gate de formato en el eval (por ejemplo, un caso de `epic-format-validation` con la épica que produce TC-013) o dejar documentado que este paso solo se comprueba a mano. |
| LOW | skills/epic-generate-stories/evals/evals.json:337 | En TC-013, la aserción de `STORY-072` no incluye su encabezado de feature. Si la historia quedara debajo de STORY-073, bajo «Consultar pedido», las demás aserciones `contains` seguirían cumpliéndose. Así, la parte de la Regla-1 «cada historia bajo su encabezado» queda débil para la segunda historia del grupo. | Afirmar el bloque contiguo `STORY-071` + `STORY-072` bajo `### Compras-Gestionar pedidos-Cancelar pedido:`. |
| LOW | skills/epic-generate-stories/evals/evals.json:324 | Los evals LLM nuevos (TC-013, TC-014 y TC-015 del skill individual y TC-009 de `skills/epic-generate-all-stories/evals/evals.json:223`) y los de regresión de la lista plana se han escrito, pero no se han ejecutado. Así lo permite la regla de ejecutar a criterio humano, y queda registrado como ⚠️ en el DoD de `implement-report.md:89`. La cobertura de AC-1 y AC-2 está especificada, pero ninguna ejecución la confirma todavía. | Ejecutar los comandos `npm run test:eval` que lista `implement-report.md:73-80` antes de ACCEPTANCE. |

AC-1 lo cubre TC-013, y las tres filas del Esquema de AC-2 las cubren TC-014 (fila 1), TC-015 (fila 2) y TC-009 del lote (fila 3), con la cadena exacta de la Regla-2 y la ubicación F2 bajo el encabezado que piden la Regla-1 y la Regla-3.

---

### Integración y Arquitectura (Integration-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| LOW | skills/epic-generate-stories/SKILL.md:38 | La viñeta nueva de «Qué no hace» («Mover una historia a otra feature ni validar la forma de los encabezados de feature → usar `/epic-format-validation`») no figura en D-6 y su remisión sugiere que `/epic-format-validation` mueve historias de feature, cuando ese gate solo valida la forma; mover una historia es manual (Risks/Trade-offs de design.md). Sin impacto funcional en la revisión del desglose. | Separar la remisión: «Mover una historia a otra feature (es manual) ni validar la forma de los encabezados de feature → usar `/epic-format-validation`», y registrar el añadido en CR-002 o en D-6. |
| LOW | skills/epic-generate-all-stories/SKILL.md:176 | La viñeta **Paso 2b** del lote solo dice «resto del archivo intacto salvo `updated:`» y no nombra los encabezados de feature ni la posición bajo su encabezado, que sí fija el Paso 2b del skill individual (D-4). Queda cubierto por la composición por referencia (D-5 no exigía tocar esta viñeta), pero el resumen inline del lote es menos explícito que su fuente. | Opcional: añadir «(encabezados de feature y resto del archivo intactos salvo `updated:`)» para alinear el resumen con D-4. |

D-1…D-8 están implementados en los componentes y ubicaciones que fija design.md; el lote hereda las reglas por referencia sin duplicarlas.

---

### Seguridad (Security-Reviewer)

**Fuentes de checklist:** docs/guardrails/gr-code-security-checklist.md, docs/guardrails/gr-ai-security-checklist.md (26 reglas evaluadas)

| Severidad | Archivo:Línea | Regla | Descripción | Recomendación |
|-----------|---------------|-------|-------------|---------------|
| — | — | — | Sin hallazgos de seguridad | — |

`ai-no-hidden-characters` se comprobó por bytes sobre los 6 archivos del alcance: 0 coincidencias.

---

### Nota de Tamaño de Cambio

ℹ️ Nota informativa: tamaño de cambio aceptable (6 archivos modificados) — sin acción requerida.

---

### Cobertura de Casos de Prueba (testcases.md)

⏭️ testcases.md no encontrado — análisis de cobertura omitido. Considera ejecutar /story-testcases para generar la especificación canónica de pruebas.

---

## Siguiente acción

Ejecuta `/story-verify STORY-211`. Antes de ACCEPTANCE, conviene ejecutar los evals LLM pendientes que lista `implement-report.md` (TC-013, TC-014, TC-015 y TC-009 del lote, más la regresión de la lista plana).

---

## Cumplimiento DoD — Fase CODE-REVIEW

| # | Criterio | Estado | Severidad | Evidencia |
|---|----------|--------|-----------|-----------|
| 1 | Se cumplen los estándares del proyecto (`constitution.md`) | ✓ | — | Cubierto por Tech-Lead-Reviewer: sin hallazgos que cuenten |
| 2 | Cada escenario Gherkin tiene correspondencia en el código | ✓ | — | Cubierto por Product-Owner-Reviewer: sin hallazgos que cuenten |
| 3 | Los componentes respetan la arquitectura de `design.md` | ✓ | — | Cubierto por Integration-Reviewer: sin hallazgos que cuenten |
| 4 | Sin tareas pendientes en `tasks.md` (si existe el archivo) | ✓ | — | tasks.md sin líneas `- [ ]` (19/19) |
| 5 | Metadatos frontmatter de `story.md` están completos y correctos | ✓ | — | type, id, slug, title, status, substatus, parent, created y updated presentes; id y slug coinciden con el directorio |

**Resumen:** 5/5 criterios ✓
