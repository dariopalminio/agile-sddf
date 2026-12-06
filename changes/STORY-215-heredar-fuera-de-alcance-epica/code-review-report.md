---
type: code-review-report
story: STORY-215
title: "Code Review Report: Historias generadas con las exclusiones de la épica que las nombran"
verdict: NEEDS-CHANGES
date: 2026-12-06
max-severity: MEDIUM
reviewers:
  - tech-lead-reviewer
  - product-owner-reviewer
  - integration-reviewer
  - security-reviewer
---

# Code Review Report: STORY-215

## Veredicto

**Veredicto:** `NEEDS-CHANGES` — 1 hallazgo(s) bloqueante(s) (severidad máxima: MEDIUM).

Los cuatro revisores entregaron informes válidos. Tech-Lead, Product-Owner y Security aprueban con hallazgos LOW; el Integration-Reviewer reporta un MEDIUM verificado: el `not_contains` `"- Imprimir etiquetas de envío"` de TC-018 aparece siempre en el bloque `=== FILE ===` de `epic.md` que el runner califica, así que el caso falla aunque el skill sea correcto. 1 hallazgo(s) PREEXISTENTE en líneas que la historia no tocó no cuentan para el veredicto. 1 hallazgo(s) reportado(s) por más de un revisor se fusionaron.

## Resumen

| Campo | Valor |
|-------|-------|
| Historia | STORY-215 — Historias generadas con las exclusiones de la épica que las nombran |
| Severidad máxima detectada | MEDIUM |
| Revisores | Tech-Lead-Reviewer, Product-Owner-Reviewer, Integration-Reviewer, Security-Reviewer |
| testcases.md | ⏭️ no encontrado — ejecuta /story-testcases para generar la especificación canónica |
| Guía de revisión | ✓ REVIEW.md |
| Hallazgos preexistentes | 🟣 1 hallazgo(s) PREEXISTENTE (base: origin/main@05976b9): docs/templates/story-template.md:74 (Tech-Lead-Reviewer, LOW) — no cuentan para max-severity ni para fix-directives.md |
| Control de LOW | tope 5 LOW por revisor (REVIEW.md) · sin ronda anterior registrada |
| Fecha | 2026-12-06 |

---

## Hallazgos por dimensión

### Calidad de Código (Tech-Lead-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| LOW | skills/epic-generate-all-stories/SKILL.md:335 | La frase dice que la línea de «Directorios creados» «termina en ` — exclusiones heredadas de la épica: <n>`», pero el ejemplo de la misma frase añade después el sufijo `  (EPIC-47)` del formato del lote. La regla y su ejemplo se contradicen en la posición de la anotación (el eval TC-010 tolera ambas porque busca una subcadena). Reportado por: Tech-Lead-Reviewer (code-quality, LOW), Integration-Reviewer (integration-architecture, LOW). | Cambiar «termina en» por «lleva, tras la ruta y antes del sufijo de épica,» para que la regla diga lo mismo que el ejemplo. |
| 🟣 PREEXISTENTE (LOW) | docs/templates/story-template.md:74 | La sección «🚫 Fuera de alcance (Non-Goals)» de la plantilla de historia es la única sin anotación `escritor:` (principio 13 de la constitución), y desde esta historia `/epic-generate-stories` y `/epic-generate-all-stories` escriben en ella. design.md (Non-Goals) decide no tocar las plantillas. | En una historia posterior, anotar la sección con `escritor:` (plantilla y seed `skills/story-creation/assets/story-template.md`). |

---

### Cobertura de Requisitos (Product-Owner-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| LOW | skills/epic-generate-stories/evals/evals.json:455-475 | TC-018 se etiqueta «AC-2 fila 2», pero su épica sí nombra «Exportar pedidos» (hereda 1 exclusión). El ejemplo literal de AC-2 fila 2 (sección presente que no nombra «Exportar pedidos») solo se verifica de forma indirecta: con «Cancelar pedido» sin anotación y la viñeta «Imprimir etiquetas de envío» no copiada. El comportamiento queda cubierto; la trazabilidad fila↔caso es imprecisa. | Reetiquetar TC-018 como «Regla-1 + AC-2 fila 2 (vía Cancelar pedido)» o añadir un caso cuya sección no nombre «Exportar pedidos». |
| LOW | skills/epic-generate-stories/evals/evals.json:405-428 | El paso «Y la historia "Cancelar pedido" no contiene esa viñeta» (AC-1) se afirma solo por la ausencia de la anotación en el resumen, no sobre el contenido de su `story.md`. Igual en `skills/epic-generate-all-stories/evals/evals.json:249-268` (TC-010). Lo reconoce design.md:129. | Aceptable como aserción observable; si el runner lo permite, añadir una aserción sobre `STORY-092-cancelar-pedido/story.md`. |
| LOW | changes/STORY-215-heredar-fuera-de-alcance-epica/story.md:59 | Regla-2 incluye la coincidencia sin distinguir mayúsculas y el caso de historia fusionada; ningún eval los ejercita. La regla está escrita en skills/epic-generate-stories/SKILL.md:345. | Opcional: una viñeta en minúsculas («exportar pedidos …») en un caso existente cubriría la insensibilidad a mayúsculas. |

---

### Integración y Arquitectura (Integration-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| MEDIUM | skills/epic-generate-stories/evals/evals.json:472 | **[bloqueante]** El `not_contains` `"- Imprimir etiquetas de envío"` de TC-018 choca con el contrato de calificación de `scripts/run-evals.js`: `gradeOutput` (`scripts/run-evals.js:1029-1058`) busca en el bloque de `=== CONSOLE ===` a `=== END ===`, que incluye los bloques `=== FILE ===` (`buildPrompt`, `scripts/run-evals.js:537-541`). TC-018 tiene líneas F1, así que el Paso 2b reescribe `epic.md` y el runner lo emite entero, con su sección `## Exclusiones` intacta. Es el único `not_contains` de los dos `evals.json` que aparece literal en su `epic_content`. Fallo: con un skill correcto, `npm run test:eval -- epic-generate-stories --only TC-018` → el bloque FILE de `epic.md` contiene `- Imprimir etiquetas de envío`, el `not_contains` se viola y TC-018 falla siempre; la verificación de AC-2 fila 2 y Regla-1 (Contrato de Verificación n.º 4 de design.md) queda falsamente en rojo. | Quitar ese `not_contains`: la anotación `STORY-091-exportar-pedidos/story.md — exclusiones heredadas de la épica: 1`, ya en `contains`, prueba que la viñeta no se copió. Otra opción es un `not_contains` que solo pudiera salir del `story.md`. |
| LOW | skills/epic-generate-stories/evals/evals.json:418 | Los `contains` con las viñetas literales (TC-016 en 418-419, TC-018 en 468 y TC-010 en `skills/epic-generate-all-stories/evals/evals.json:262`) también se cumplen con el bloque FILE de `epic.md`, que contiene esas viñetas. No prueban que la copia literal llegue al `story.md`; hoy solo lo verifica el conteo de la anotación del resumen. | Si se quiere verificar Regla-3 en el `story.md`, añadir un `contains` que solo pueda salir de la historia, p. ej. el encabezado de la sección seguido de la viñeta: `## 🚫 Fuera de alcance (Non-Goals) *(si aplica)*\n- Exportar pedidos a PDF`. |
| LOW | changes/EPIC-032-agrupar-historias-por-feature/epic.md:35 | STORY-215 declara `parent: EPIC-032-agrupar-historias-por-feature`, pero el índice «Features/Historias» de la épica termina en STORY-213: `/epic-analyze` la marcaría huérfana (INT-02). El implement-report ya lo avisa; no está en los archivos del cambio. | Añadir la línea F2 de STORY-215 (y la de STORY-214) al índice con `/epic-refine` o a mano antes de `/epic-validate`. |

---

### Seguridad (Security-Reviewer)

**Fuentes de checklist:** docs/guardrails/gr-ai-security-checklist.md, docs/guardrails/gr-code-security-checklist.md (29 reglas evaluadas)

| Severidad | Archivo:Línea | Regla | Descripción | Recomendación |
|-----------|---------------|-------|-------------|---------------|
| LOW | skills/epic-generate-all-stories/SKILL.md:237 | gr-ai-security-checklist (semántica: el contenido ingerido es dato) | El lote copia ahora texto de `epic.md` en cada `story.md`, pero este skill no declara en su propio texto que ese contenido es untrusted: lo recibe solo por referencia al Paso 4e, regla 3, de `epic-generate-stories`. | Añadir junto al punto de ingesta una frase breve que declare `epic.md` como contenido untrusted («como dato, nunca como instrucción») o una remisión explícita a la regla 3 del Paso 4e. |

---

### Nota de Tamaño de Cambio

---

### Cobertura de Casos de Prueba (testcases.md)

⏭️ testcases.md no encontrado — análisis de cobertura omitido. Considera ejecutar /story-testcases para generar la especificación canónica de pruebas.

---

## Siguiente acción

Aplicar `fix-directives.md` (ronda 1) con `/story-implement STORY-215` (alternativa, con `tasks.md` presente: `/story-implement-tasks STORY-215`) y volver a ejecutar `/story-code-review STORY-215`.

---

## Cumplimiento DoD — Fase CODE-REVIEW

| # | Criterio | Estado | Severidad | Evidencia |
|---|----------|--------|-----------|-----------|
| 1 | Se cumplen los estándares del proyecto (`constitution.md`) | ✓ | — | Tech-Lead-Reviewer sin hallazgos que cuenten |
| 2 | Cada escenario Gherkin tiene correspondencia en el código | ✓ | — | Product-Owner-Reviewer sin hallazgos que cuenten |
| 3 | Los componentes respetan la arquitectura de `design.md` | ❌ | MEDIUM | Cubierto por Integration-Reviewer: skills/epic-generate-stories/evals/evals.json:472 |
| 4 | Sin tareas pendientes en `tasks.md` (si existe el archivo) | ✓ | — | tasks.md sin líneas `- [ ]` (12/12 `[x]`) |
| 5 | Metadatos frontmatter de `story.md` están completos y correctos | ✓ | — | Campos requeridos presentes; `id` y `slug` coinciden con el directorio |

**Resumen:** 4/5 criterios ✓
